'use strict';
// Two-step verification (TOTP, RFC 6238), recovery codes and the sign-in log.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { db, DATA_DIR } = require('./db');

const cols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
if (!cols.includes('totp_secret')) db.exec("ALTER TABLE users ADD COLUMN totp_secret TEXT");
if (!cols.includes('totp_enabled')) db.exec("ALTER TABLE users ADD COLUMN totp_enabled INTEGER NOT NULL DEFAULT 0");
if (!cols.includes('totp_pending')) db.exec("ALTER TABLE users ADD COLUMN totp_pending TEXT");
if (!cols.includes('recovery_codes')) db.exec("ALTER TABLE users ADD COLUMN recovery_codes TEXT NOT NULL DEFAULT '[]'");
db.exec(`CREATE TABLE IF NOT EXISTS login_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, user_id TEXT, email TEXT, ip TEXT, ok INTEGER NOT NULL, method TEXT, reason TEXT)`);

/* ---------- 2FA secrets are stored encrypted (AES-256-GCM) ----------
   The key comes from TOTP_KEY, or from DATA_DIR/totp.key (created on first run). The key file is never
   part of the backups, so a copied database or backup file alone does not reveal anyone's codes.
   Moving the key into TOTP_KEY: paste the 64-character contents of totp.key as TOTP_KEY. Values sealed
   with the file key (or with an older TOTP_KEY form) still open and are re-sealed with the new key. */
const KEY_FILE = path.join(DATA_DIR, 'totp.key');
const HEX64 = /^[0-9a-f]{64}$/i;
const sha256 = s => crypto.createHash('sha256').update(s).digest();
const fileKey = () => { try { const t = fs.readFileSync(KEY_FILE, 'utf8').trim(); return HEX64.test(t) ? Buffer.from(t, 'hex') : null; } catch (_) { return null; } };
function loadKeys() {
  const env = (process.env.TOTP_KEY || '').trim();
  if (env) {
    const main = HEX64.test(env) ? Buffer.from(env, 'hex') : sha256(env);
    return { source: 'env', keys: [main, ...(HEX64.test(env) ? [sha256(env)] : []), fileKey()].filter(Boolean) };
  }
  if (!fs.existsSync(KEY_FILE)) fs.writeFileSync(KEY_FILE, crypto.randomBytes(32).toString('hex'), { mode: 0o600, flag: 'wx' });
  const k = fileKey();
  if (!k) throw new Error(KEY_FILE + ' is not a valid key (64 hex characters expected)');
  return { source: 'file', keys: [k] };
}
const { source: KEY_SOURCE, keys: KEYS } = loadKeys();
const KEY = KEYS[0];
if (KEY_SOURCE === 'file') console.log('[2fa] The 2FA key is in ' + KEY_FILE + ' and is not part of the backups — keep a copy of it somewhere safe, or put it in the TOTP_KEY setting.');
const PREFIX = 'enc1:';
function seal(plain) {
  if (!plain) return plain;
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', KEY, iv);
  const ct = Buffer.concat([c.update(String(plain), 'utf8'), c.final()]);
  return PREFIX + Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64');
}
// Returns { plain, key } — key is the index in KEYS that opened it (0 = current key).
function open(stored) {
  const b = Buffer.from(String(stored).slice(PREFIX.length), 'base64');
  for (let i = 0; i < KEYS.length; i++) {
    try {
      const d = crypto.createDecipheriv('aes-256-gcm', KEYS[i], b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28));
      return { plain: Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'), key: i };
    } catch (_) {}
  }
  return null; // wrong key: the code simply fails, and an admin can reset the user's 2FA
}
function unseal(stored) {
  if (!stored) return null;
  if (!String(stored).startsWith(PREFIX)) return stored; // older plaintext value (encrypted at start-up below)
  return open(stored)?.plain ?? null;
}
let unreadable = 0;
for (const u of db.prepare('SELECT id, totp_secret, totp_pending FROM users WHERE totp_secret IS NOT NULL OR totp_pending IS NOT NULL').all()) {
  // plaintext → sealed; sealed with an older key → sealed again with the current key
  const enc = v => {
    if (!v) return v;
    if (!String(v).startsWith(PREFIX)) return seal(v);
    const o = open(v);
    if (!o) { unreadable++; return v; }
    return o.key === 0 ? v : seal(o.plain);
  };
  const s = enc(u.totp_secret), p = enc(u.totp_pending);
  if (s !== u.totp_secret || p !== u.totp_pending) db.prepare('UPDATE users SET totp_secret = ?, totp_pending = ? WHERE id = ?').run(s, p, u.id);
}
if (unreadable) console.warn('[2fa] ' + unreadable + ' saved 2FA secret(s) cannot be opened with the current key (TOTP_KEY / totp.key changed?). Restore the old key, or reset 2FA for those users.');

/* ---------- base32 + TOTP ---------- */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const b32encode = buf => { let bits = 0, val = 0, out = ''; for (const b of buf) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } } if (bits) out += B32[(val << (5 - bits)) & 31]; return out; };
const b32decode = str => { let bits = 0, val = 0; const out = []; for (const ch of str.replace(/=+$/, '').toUpperCase()) { const i = B32.indexOf(ch); if (i < 0) continue; val = (val << 5) | i; bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } } return Buffer.from(out); };
function totp(secret, step) {
  const msg = Buffer.alloc(8); msg.writeBigUInt64BE(BigInt(step));
  const h = crypto.createHmac('sha1', b32decode(secret)).update(msg).digest(), o = h[h.length - 1] & 15;
  return String(((h.readUInt32BE(o) & 0x7fffffff) % 1000000)).padStart(6, '0');
}
const usedSteps = new Map(); // prevent reusing the same code twice
function verifyTotp(stored, code, userId) {
  const secret = unseal(stored);
  const c = String(code || '').replace(/\D/g, ''); if (c.length !== 6 || !secret) return false;
  const now = Math.floor(Date.now() / 30000);
  for (const s of [now - 1, now, now + 1]) {
    const a = Buffer.from(totp(secret, s)), b = Buffer.from(c);
    if (crypto.timingSafeEqual(a, b)) {
      const key = userId + ':' + s; if (usedSteps.has(key)) return false;
      usedSteps.set(key, Date.now() + 120000); return true;
    }
  }
  return false;
}
setInterval(() => { const t = Date.now(); for (const [k, v] of usedSteps) if (v < t) usedSteps.delete(k); }, 60000).unref();
const newSecret = () => b32encode(crypto.randomBytes(20));
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
function newRecoveryCodes() {
  const codes = Array.from({ length: 8 }, () => crypto.randomBytes(5).toString('hex').toUpperCase().replace(/(.{5})/, '$1-'));
  return { codes, hashes: codes.map(c => sha(c.replace(/-/g, ''))) };
}
function useRecoveryCode(user, code) {
  const h = sha(String(code || '').toUpperCase().replace(/[^A-F0-9]/g, ''));
  let list = []; try { list = JSON.parse(user.recovery_codes || '[]'); } catch (_) {}
  if (!list.includes(h)) return false;
  db.prepare('UPDATE users SET recovery_codes = ? WHERE id = ?').run(JSON.stringify(list.filter(x => x !== h)), user.id);
  return true;
}

/* ---------- second-step tickets (5 minutes) ---------- */
const tickets = new Map();
function issueTicket(userId) { const t = crypto.randomBytes(24).toString('base64url'); tickets.set(t, { userId, exp: Date.now() + 300000, tries: 0 }); return t; }
function readTicket(t) { const x = tickets.get(t); if (!x || x.exp < Date.now() || x.tries >= 6) { tickets.delete(t); return null; } return x; }
setInterval(() => { const n = Date.now(); for (const [k, v] of tickets) if (v.exp < n) tickets.delete(k); }, 60000).unref();

/* ---------- wrong second-step codes are counted per account, not per ticket ----------
   Signing in again with the password gives a new ticket but no new guesses:
   10 wrong codes within 15 minutes lock the second step of that account for 15 minutes. */
const FAIL_MAX = 10, FAIL_WINDOW = 15 * 60000;
const fails = new Map();
const lockedOut = userId => { const f = fails.get(userId); return !!(f && f.n >= FAIL_MAX && f.until > Date.now()); };
function codeFailed(userId) {
  const now = Date.now(), f = fails.get(userId);
  const next = f && f.until > now ? { n: f.n + 1, until: f.until } : { n: 1, until: now + FAIL_WINDOW };
  if (next.n >= FAIL_MAX) next.until = now + FAIL_WINDOW;
  fails.set(userId, next);
  return next.n >= FAIL_MAX;
}
const codeOk = userId => fails.delete(userId);
setInterval(() => { const n = Date.now(); for (const [k, v] of fails) if (v.until < n) fails.delete(k); }, 60000).unref();

/* ---------- sign-in log ---------- */
function logLogin(req, { user, email, ok, method, reason }) {
  db.prepare('INSERT INTO login_events (at, user_id, email, ip, ok, method, reason) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(new Date().toISOString(), user?.id || null, String(email || user?.email || '').slice(0, 200), req.ip || '', ok ? 1 : 0, method || 'password', reason || null);
  db.prepare('DELETE FROM login_events WHERE id <= (SELECT MAX(id) - 2000 FROM login_events)').run();
}
const loginLog = (limit = 200) => db.prepare('SELECT e.*, u.name AS user_name FROM login_events e LEFT JOIN users u ON u.id = e.user_id ORDER BY e.id DESC LIMIT ?').all(limit);

module.exports = { KEY_SOURCE, seal, totp, verifyTotp, lockedOut, codeFailed, codeOk, newSecret, newRecoveryCodes, useRecoveryCode, issueTicket, readTicket, tickets, logLogin, loginLog };
