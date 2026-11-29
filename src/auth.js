'use strict';
const crypto = require('crypto');
const { db } = require('./db');

const SESSION_DAYS = Number(process.env.SESSION_DAYS || 14);
const COOKIE = 'hcm_session';

/* ---------- passwords (scrypt, built into Node) ---------- */
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}
function verifyPassword(password, stored) {
  const [scheme, saltB64, hashB64] = String(stored).split('$');
  if (scheme !== 'scrypt' || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, 'base64');
  const actual = crypto.scryptSync(password, Buffer.from(saltB64, 'base64'), expected.length, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(expected, actual);
}
function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 8) return 'كلمة المرور يجب ألا تقل عن 8 أحرف';
  if (password.length > 200) return 'كلمة المرور طويلة جدًا';
  if (!/[A-Za-z\u0600-\u06FF]/.test(password) || !/\d/.test(password)) return 'كلمة المرور يجب أن تحتوي على حروف وأرقام';
  if (/^(.)\1+$/.test(password) || /^(12345678|password|qwerty)/i.test(password)) return 'كلمة المرور سهلة التخمين، اختر غيرها';
  return null;
}

/* ---------- users ---------- */
const publicUser = u => u && { id: u.id, email: u.email, name: u.name, title: u.title || '', role: u.role, totp: !!u.totp_enabled };
function createUser({ email, name, password, role = 'user', title = '' }) {
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO users (id, email, name, password_hash, role, title) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, String(email).trim().toLowerCase(), String(name).trim(), hashPassword(password), role, String(title || '').trim());
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
}
const userByEmail = email => db.prepare('SELECT * FROM users WHERE email = ?').get(String(email || '').trim().toLowerCase());
const userCount = () => db.prepare('SELECT COUNT(*) AS n FROM users').get().n;

/* ---------- sessions ---------- */
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
function createSession(userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, last_seen) VALUES (?, ?, ?, ?)')
    .run(sha(token), userId, Date.now() + SESSION_DAYS * 86400000, Date.now());
  return token;
}
function destroySession(token) { if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha(token)); }
// Sessions end after SESSION_DAYS, or after SESSION_IDLE_MINUTES without any activity (default 60).
const IDLE_MS = Math.max(5, Number(process.env.SESSION_IDLE_MINUTES || 60)) * 60000;
const sessCols = db.prepare('PRAGMA table_info(sessions)').all().map(c => c.name);
if (!sessCols.includes('last_seen')) db.exec('ALTER TABLE sessions ADD COLUMN last_seen INTEGER');
function userForToken(token) {
  if (!token) return null;
  const h = sha(token);
  const row = db.prepare(`SELECT u.*, s.expires_at, s.last_seen FROM sessions s JOIN users u ON u.id = s.user_id
                          WHERE s.token_hash = ?`).get(h);
  if (!row) return null;
  const now = Date.now();
  if (row.expires_at < now || row.disabled || (row.last_seen && now - row.last_seen > IDLE_MS)) { destroySession(token); return null; }
  if (!row.last_seen || now - row.last_seen > 60000) db.prepare('UPDATE sessions SET last_seen = ? WHERE token_hash = ?').run(now, h);
  return row;
}
setInterval(() => db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now()), 3600000).unref();

/* ---------- cookies ---------- */
function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
function cookieAttrs(req) {
  const secure = process.env.COOKIE_SECURE === 'true' || (process.env.COOKIE_SECURE !== 'false' && req.secure);
  return `Path=/; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;
}
function setSessionCookie(req, res, token) {
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(token)}; ${cookieAttrs(req)}; Max-Age=${SESSION_DAYS * 86400}`);
}
function clearSessionCookie(req, res) { res.setHeader('Set-Cookie', `${COOKIE}=; ${cookieAttrs(req)}; Max-Age=0`); }

/* ---------- middleware ---------- */
function attachUser(req, _res, next) {
  req.sessionToken = readCookie(req, COOKIE);
  req.user = userForToken(req.sessionToken);
  next();
}
function requireUser(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'unauthenticated' });
  next();
}

/* ---------- simple login throttling ---------- */
const attempts = new Map();
function throttled(key) {
  const now = Date.now(), entry = attempts.get(key);
  if (!entry || entry.reset < now) return false;
  return entry.count >= 10;
}
function recordFailure(key) {
  const now = Date.now(), entry = attempts.get(key);
  if (!entry || entry.reset < now) attempts.set(key, { count: 1, reset: now + 15 * 60000 });
  else entry.count++;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of attempts) if (v.reset < now) attempts.delete(k); }, 600000).unref();

module.exports = {
  hashPassword, verifyPassword, validatePassword, publicUser, createUser, userByEmail, userCount,
  createSession, destroySession, setSessionCookie, clearSessionCookie, attachUser, requireUser,
  throttled, recordFailure
};
