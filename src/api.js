'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');
const { db, UPLOAD_DIR } = require('./db');
const auth = require('./auth');
const rules = require('./rules');

const router = express.Router();
const json = express.json({ limit: '2mb' });

const events = require('./events');
const notify = require('./notify');
const mailer = require('./mailer');
const backup = require('./backup');
const errlog = require('./errlog');
const sec = require('./security');
const QR = require('qrcode');
const exportsMod = require('./exports');
const zip = require('./zip');
const broadcast = events.broadcast;

/* ---------- helpers ---------- */
const getConfig = () => {
  const row = db.prepare("SELECT data FROM docs WHERE path = 'config/app'").get();
  return row ? JSON.parse(row.data) : null;
};
const ctxFor = user => rules.context(user, getConfig());
const getDoc = p => db.prepare('SELECT * FROM docs WHERE path = ?').get(p);
const out = (p, row) => row
  ? { id: p.split('/')[1], exists: true, data: JSON.parse(row.data), version: row.version }
  : { id: p.split('/')[1], exists: false, data: null, version: 0 };
const FIELD = /^[A-Za-z_][A-Za-z0-9_]{0,40}$/;
const tls = require('./tls');
// per-address limits (sign-in failures, sign-ups, reset requests, error reports)
const hits = new Map();
const limited = (kind, who, max) => { const e = hits.get(kind + '|' + who); return !!e && e.reset > Date.now() && e.n >= max; };
const hit = (kind, who, ms) => { const k = kind + '|' + who, now = Date.now(), e = hits.get(k); if (!e || e.reset < now) hits.set(k, { n: 1, reset: now + ms }); else e.n++; };
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset < now) hits.delete(k); }, 600000).unref();
// verifying against this when the email is unknown keeps sign-in equally slow either way
const DUMMY_HASH = auth.hashPassword(crypto.randomBytes(12).toString('hex') + 'a1');
const sha256 = t => t ? crypto.createHash('sha256').update(t).digest('hex') : '';
// links in emails: APP_URL, or this machine's own address — never the Host header a request claims
function linkBase(req) {
  if (mailer.appUrl()) return mailer.appUrl();
  const host = String(req.get('host') || '').toLowerCase(), name = host.replace(/:\d+$/, '').replace(/^\[|\]$/g, '');
  const own = ['localhost', '127.0.0.1', ...tls.lanIPs()];
  return req.protocol + '://' + (own.includes(name) ? host : (tls.lanIPs()[0] || 'localhost') + ':' + req.socket.localPort);
}
// what a non-admin may see of the configuration
function configFor(ctx, data) {
  if (ctx.isOwner || !data) return data;
  const me = ctx.user.id, vis = k => ctx.isGroupViewer || !!ctx.roleIn(k), c = { ...data };
  c.access = Object.fromEntries(Object.entries(data.access || {}).filter(([k]) => vis(k)));
  c.assignments = Object.fromEntries(Object.entries(data.assignments || {}).filter(([k]) => vis(k)));
  c.admins = (data.admins || []).filter(x => x === me);
  c.groupViewers = (data.groupViewers || []).filter(x => x === me);
  delete c.reportSchedule; delete c.retention;
  if (!ctx.hasAnyRole && !ctx.isGroupViewer) c.targets = {};
  return c;
}
// an attachment piece is readable by its uploader, the owners and group viewers, and anyone who can see a record that uses it
function chunkVisible(ctx, id, data) {
  if (ctx.isOwner || ctx.isGroupViewer || data?.by === ctx.user.id) return true;
  const fid = '"' + id.replace(/_\d+$/, '') + '"';
  return db.prepare("SELECT data FROM docs WHERE (path BETWEEN 'subs/' AND 'subs/~' OR path BETWEEN 'approved/' AND 'approved/~' OR path BETWEEN 'approvedVersions/' AND 'approvedVersions/~' OR path BETWEEN 'actions/' AND 'actions/~') AND instr(data, ?) > 0")
    .all(fid).some(r => { try { return ctx.canView(JSON.parse(r.data).company); } catch (_) { return false; } });
}

/* ---------- auth endpoints ---------- */
// Self-registration is limited to company email: unset means asc.sa, an empty value means any domain.
const allowedDomains = (process.env.ALLOWED_EMAIL_DOMAINS ?? 'asc.sa').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
const signupOpen = () => process.env.ALLOW_SIGNUP !== 'false' || auth.userCount() === 0;

router.get('/auth/config', (_req, res) => {
  res.json({ signup: signupOpen(), firstRun: auth.userCount() === 0, domains: allowedDomains, mail: mailer.enabled(), google: googleEnabled() });
});

router.post('/auth/register', json, (req, res) => {
  const { email, name, password } = req.body || {};
  if (!signupOpen()) return res.status(403).json({ error: 'التسجيل مغلق. اطلب من مسؤول المنصة إنشاء حسابك.' });
  if (auth.userCount() > 0 && limited('register', req.ip, 10)) return res.status(429).json({ error: 'محاولات كثيرة، حاول بعد 15 دقيقة' });
  const e = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 200) return res.status(400).json({ error: 'البريد الإلكتروني غير صالح' });
  if (allowedDomains.length && !allowedDomains.includes(e.split('@')[1])) return res.status(400).json({ error: 'يُسمح فقط ببريد العمل: ' + allowedDomains.join('، ') });
  const n = String(name || '').trim();
  if (n.length < 2 || n.length > 80) return res.status(400).json({ error: 'الاسم مطلوب (2–80 حرفًا)' });
  const pwErr = auth.validatePassword(password);
  if (pwErr) return res.status(400).json({ error: pwErr });
  if (auth.userByEmail(e)) return res.status(409).json({ error: 'يوجد حساب بهذا البريد' });
  // The very first account becomes the platform owner (Head of Human Capital).
  const user = auth.createUser({ email: e, name: n, password, role: auth.userCount() === 0 ? 'owner' : 'user' });
  hit('register', req.ip, 3600000);
  auth.setSessionCookie(req, res, auth.createSession(user.id));
  res.json({ user: auth.publicUser(user) });
});

router.post('/auth/login', json, (req, res) => {
  const { email, password } = req.body || {};
  const key = (req.ip || '') + '|' + String(email || '').toLowerCase();
  if (auth.throttled(key) || limited('login', req.ip, 20)) return res.status(429).json({ error: 'محاولات كثيرة، حاول بعد 15 دقيقة' });
  const user = auth.userByEmail(email);
  const passOk = auth.verifyPassword(String(password || ''), user ? user.password_hash : DUMMY_HASH);
  if (!user || user.disabled || !passOk) {
    auth.recordFailure(key); hit('login', req.ip, 15 * 60000);
    sec.logLogin(req, { user, email, ok: false, reason: !user ? 'unknown email' : user.disabled ? 'disabled' : 'wrong password' });
    return res.status(401).json({ error: 'البريد أو كلمة المرور غير صحيحة' });
  }
  if (user.totp_enabled) return res.json({ need2fa: true, ticket: sec.issueTicket(user.id) });
  sec.logLogin(req, { user, ok: true });
  auth.setSessionCookie(req, res, auth.createSession(user.id));
  res.json({ user: auth.publicUser(user) });
});
// Second step: a code from the authenticator app, or a recovery code.
router.post('/auth/2fa', json, (req, res) => {
  const t = sec.readTicket(String(req.body?.ticket || ''));
  if (!t) return res.status(401).json({ error: 'انتهت مهلة التحقق، سجّل الدخول من جديد' });
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(t.userId);
  if (!user || user.disabled) return res.status(401).json({ error: 'الحساب غير متاح' });
  if (sec.lockedOut(user.id)) return res.status(429).json({ error: 'رموز خاطئة كثيرة، حاول بعد 15 دقيقة' });
  const code = String(req.body?.code || '').trim();
  const ok = /^\d{6}$/.test(code.replace(/\s/g, '')) ? sec.verifyTotp(user.totp_secret, code, user.id) : sec.useRecoveryCode(user, code);
  if (!ok) {
    t.tries++;
    const locked = sec.codeFailed(user.id);
    sec.logLogin(req, { user, ok: false, method: '2fa', reason: locked ? 'wrong code (locked 15 min)' : 'wrong code' });
    return res.status(locked ? 429 : 401).json({ error: locked ? 'رموز خاطئة كثيرة، حاول بعد 15 دقيقة' : 'الرمز غير صحيح' });
  }
  sec.codeOk(user.id);
  sec.tickets.delete(String(req.body.ticket));
  sec.logLogin(req, { user, ok: true, method: '2fa' });
  auth.setSessionCookie(req, res, auth.createSession(user.id));
  res.json({ user: auth.publicUser(user) });
});

/* ---------- Google sign-in (OpenID Connect, authorization code flow) ---------- */
const googleEnabled = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
const G_AUTH = () => process.env.GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth';
const G_TOKEN = () => process.env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token';
const gDomains = () => (process.env.GOOGLE_ALLOWED_DOMAINS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
const gRedirect = req => (mailer.appUrl() || `${req.protocol}://${req.get('host')}`) + '/api/auth/google/callback';
const gStates = new Map();
setInterval(() => { const n = Date.now(); for (const [k, v] of gStates) if (v < n) gStates.delete(k); }, 60000).unref();
const backToLogin = (res, msg) => res.redirect('/login?error=' + encodeURIComponent(msg));
router.get('/auth/google', (req, res) => {
  if (!googleEnabled()) return backToLogin(res, 'الدخول بحساب Google غير مفعّل');
  const state = crypto.randomBytes(16).toString('base64url');
  gStates.set(state, Date.now() + 600000);
  const d = gDomains();
  const q = new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID, redirect_uri: gRedirect(req), response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account', ...(d.length === 1 ? { hd: d[0] } : {}) });
  res.redirect(G_AUTH() + '?' + q);
});
router.get('/auth/google/callback', async (req, res) => {
  try {
    const { code, state, error } = req.query;
    if (error) return backToLogin(res, 'أُلغي الدخول بحساب Google');
    if (!state || !gStates.has(state)) return backToLogin(res, 'انتهت صلاحية طلب الدخول، حاول مرة أخرى');
    gStates.delete(state);
    const r = await fetch(G_TOKEN(), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code: String(code || ''), client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET, redirect_uri: gRedirect(req), grant_type: 'authorization_code' }) });
    const tok = await r.json().catch(() => ({}));
    if (!r.ok || !tok.id_token) { errlog.log('server', 'Google token exchange failed: ' + (tok.error || r.status)); return backToLogin(res, 'تعذّر التحقق من حساب Google'); }
    // The ID token comes straight from Google's token endpoint over TLS, so its claims can be trusted after these checks.
    const claims = JSON.parse(Buffer.from(String(tok.id_token).split('.')[1] || '', 'base64url').toString('utf8') || '{}');
    if (claims.aud !== process.env.GOOGLE_CLIENT_ID || !['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) || (claims.exp || 0) * 1000 < Date.now())
      return backToLogin(res, 'رمز الدخول من Google غير صالح');
    const email = String(claims.email || '').toLowerCase();
    if (!email || claims.email_verified === false) return backToLogin(res, 'بريد حساب Google غير موثّق');
    const d = gDomains().length ? gDomains() : allowedDomains;
    if (d.length && !d.includes(email.split('@')[1]) && !d.includes(String(claims.hd || '').toLowerCase())) { sec.logLogin(req, { email, ok: false, method: 'google', reason: 'domain not allowed' }); return backToLogin(res, 'يُسمح فقط بحسابات: ' + d.join('، ')); }
    let user = auth.userByEmail(email);
    if (!user) {
      if (process.env.GOOGLE_AUTO_CREATE === 'false') { sec.logLogin(req, { email, ok: false, method: 'google', reason: 'no account' }); return backToLogin(res, 'لا يوجد حساب بهذا البريد في المنصة. اطلب من مسؤول المنصة إضافتك.'); }
      user = auth.createUser({ email, name: String(claims.name || email.split('@')[0]).slice(0, 80), password: crypto.randomBytes(24).toString('base64url') + 'a1', role: auth.userCount() === 0 ? 'owner' : 'user' });
    }
    if (user.disabled) { sec.logLogin(req, { user, ok: false, method: 'google', reason: 'disabled' }); return backToLogin(res, 'الحساب معطّل'); }
    if (user.totp_enabled) return res.redirect('/login?ticket=' + encodeURIComponent(sec.issueTicket(user.id)));
    sec.logLogin(req, { user, ok: true, method: 'google' });
    auth.setSessionCookie(req, res, auth.createSession(user.id));
    res.redirect('/');
  } catch (e) { errlog.log('server', 'Google sign-in: ' + e.message, e.stack); backToLogin(res, 'تعذّر الدخول بحساب Google'); }
});

// Password reset by email (only when SMTP is configured).
router.post('/auth/forgot', json, (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const key = 'forgot|' + (req.ip || '') + '|' + email;
  if (auth.throttled(key) || limited('forgot', req.ip, 20)) return res.status(429).json({ error: 'محاولات كثيرة، حاول بعد 15 دقيقة' });
  auth.recordFailure(key); hit('forgot', req.ip, 3600000);
  if (!mailer.enabled()) return res.status(400).json({ error: 'إعادة التعيين بالبريد غير مفعّلة. تواصل مع مسؤول المنصة.' });
  const user = auth.userByEmail(email);
  if (user && !user.disabled) {
    const token = crypto.randomBytes(32).toString('base64url');
    db.prepare('INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
      .run(crypto.createHash('sha256').update(token).digest('hex'), user.id, Date.now() + 3600000);
    const base = linkBase(req);
    mailer.send(user.email, 'إعادة تعيين كلمة المرور', 'طلبت إعادة تعيين كلمة المرور لحسابك في منصة امتثال رأس المال البشري. الرابط صالح لمدة ساعة واحدة، وإذا لم تطلب ذلك فتجاهل هذه الرسالة.',
      base + '/reset?token=' + token, 'تعيين كلمة مرور جديدة');
  }
  // Same answer whether or not the account exists.
  res.json({ ok: true });
});
router.post('/auth/reset', json, (req, res) => {
  const { token, password } = req.body || {};
  const row = db.prepare('SELECT * FROM password_resets WHERE token_hash = ?').get(crypto.createHash('sha256').update(String(token || '')).digest('hex'));
  if (!row || row.used || row.expires_at < Date.now()) return res.status(400).json({ error: 'الرابط غير صالح أو منتهي. اطلب رابطًا جديدًا.' });
  const pwErr = auth.validatePassword(password);
  if (pwErr) return res.status(400).json({ error: pwErr });
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(auth.hashPassword(password), row.user_id);
  db.prepare('UPDATE password_resets SET used = 1 WHERE user_id = ?').run(row.user_id);
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(row.user_id);
  // The email link proves only the mailbox: an account with 2FA still needs its app code to get in.
  const u = db.prepare('SELECT id, totp_enabled FROM users WHERE id = ?').get(row.user_id);
  if (u?.totp_enabled) return res.json({ ok: true, need2fa: true, ticket: sec.issueTicket(u.id) });
  auth.setSessionCookie(req, res, auth.createSession(row.user_id));
  res.json({ ok: true });
});

router.post('/auth/logout', (req, res) => {
  auth.destroySession(req.sessionToken);
  auth.clearSessionCookie(req, res);
  res.json({ ok: true });
});

router.post('/auth/password', auth.requireUser, json, (req, res) => {
  const { current, next } = req.body || {};
  if (!auth.verifyPassword(String(current || ''), req.user.password_hash)) return res.status(400).json({ error: 'كلمة المرور الحالية غير صحيحة' });
  const pwErr = auth.validatePassword(next);
  if (pwErr) return res.status(400).json({ error: pwErr });
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(auth.hashPassword(next), req.user.id);
  // a new password signs out every other device
  db.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?').run(req.user.id, sha256(req.sessionToken));
  res.json({ ok: true });
});

/* ---------- everything below requires a session ---------- */
router.use(auth.requireUser);

const must2fa = user => { if (user.totp_enabled) return false; const ctx = ctxFor(user); return !!(ctx.config?.require2faAdmins && ctx.isOwner); };
router.use((req, res, next) => {
  if (!must2fa(req.user) || /^\/(me|2fa\/|auth\/logout|events|client-error)/.test(req.path)) return next();
  res.status(403).json({ error: '2fa_required' });
});
router.get('/me', (req, res) => res.json({ ...auth.publicUser(req.user), must2fa: must2fa(req.user) }));
/* settings page: the account's sessions and recent sign-ins; end the other sessions */
const tokenHash = t => t ? crypto.createHash('sha256').update(t).digest('hex') : '';
router.get('/me/security', (req, res) => {
  const now = Date.now(), idle = Math.max(5, Number(process.env.SESSION_IDLE_MINUTES || 60)), cur = tokenHash(req.sessionToken);
  const live = db.prepare('SELECT token_hash, last_seen FROM sessions WHERE user_id = ? AND expires_at > ?').all(req.user.id, now).filter(x => !x.last_seen || now - x.last_seen <= idle * 60000);
  const logins = db.prepare('SELECT at, ip, ok, method, reason FROM login_events WHERE user_id = ? ORDER BY id DESC LIMIT 8').all(req.user.id).map(x => ({ ...x, ok: !!x.ok }));
  res.json({ idleMinutes: idle, sessions: live.length, others: live.filter(x => x.token_hash !== cur).length, logins, must2fa: must2fa(req.user) });
});
router.post('/me/logout-others', (req, res) => {
  const ended = db.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?').run(req.user.id, tokenHash(req.sessionToken)).changes;
  res.json({ ok: true, ended });
});

/* ---------- two-step verification setup ---------- */
router.post('/2fa/setup', async (req, res) => {
  const secret = sec.newSecret();
  db.prepare('UPDATE users SET totp_pending = ? WHERE id = ?').run(sec.seal(secret), req.user.id);
  const uri = `otpauth://totp/${encodeURIComponent('منصة الامتثال:' + req.user.email)}?secret=${secret}&issuer=${encodeURIComponent('HCM ASG')}&digits=6&period=30`;
  res.json({ secret: secret.replace(/(.{4})/g, '$1 ').trim(), uri, qr: await QR.toString(uri, { type: 'svg', margin: 1, width: 200 }) });
});
router.post('/2fa/enable', json, (req, res) => {
  const u = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!u.totp_pending || !sec.verifyTotp(u.totp_pending, req.body?.code, u.id)) return res.status(400).json({ error: 'الرمز غير صحيح، تأكد من وقت الجوال وحاول مرة أخرى' });
  const { codes, hashes } = sec.newRecoveryCodes();
  db.prepare('UPDATE users SET totp_secret = totp_pending, totp_pending = NULL, totp_enabled = 1, recovery_codes = ? WHERE id = ?').run(JSON.stringify(hashes), u.id);
  sec.logLogin(req, { user: u, ok: true, method: '2fa-setup', reason: 'enabled' });
  res.json({ ok: true, recovery: codes });
});
router.post('/2fa/disable', json, (req, res) => {
  const u = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!auth.verifyPassword(String(req.body?.password || ''), u.password_hash)) return res.status(400).json({ error: 'كلمة المرور غير صحيحة' });
  if (ctxFor(u).config?.require2faAdmins && ctxFor(u).isOwner) return res.status(400).json({ error: 'التحقق بخطوتين إلزامي للمسؤولين ولا يمكن إيقافه' });
  db.prepare("UPDATE users SET totp_enabled = 0, totp_secret = NULL, recovery_codes = '[]' WHERE id = ?").run(u.id);
  sec.logLogin(req, { user: u, ok: true, method: '2fa-setup', reason: 'disabled' });
  res.json({ ok: true });
});
const PREF_KINDS = ['submitted', 'endorsed', 'returned', 'approved', 'comment', 'deadline', 'cert', 'action', 'obligation', 'expiry'];
const push = require('./push');
router.get('/push/key', (req, res) => res.json({ key: push.publicKey(), subscribed: push.count(req.user.id) }));
router.post('/push/subscribe', json, (req, res) => { try { push.subscribe(req.user.id, req.body?.subscription, req.headers['user-agent']); res.json({ ok: true }); } catch (e) { res.status(400).json({ error: 'اشتراك غير صالح' }); } });
router.post('/push/unsubscribe', json, (req, res) => { push.unsubscribe(req.user.id, String(req.body?.endpoint || '')); res.json({ ok: true }); });
router.post('/push/test', (req, res) => { push.send([req.user.id], { title: 'إشعار تجريبي', body: 'الإشعارات الفورية تعمل على هذا الجهاز', url: '/' }).then(() => res.json({ ok: true })); });
router.get('/me/prefs', (req, res) => {
  let prefs = {}; try { prefs = JSON.parse(req.user.prefs || '{}'); } catch (_) {}
  res.json({ prefs, mail: mailer.enabled() });
});
router.put('/me/prefs', json, (req, res) => {
  const email = {};
  for (const k of PREF_KINDS) if (typeof req.body?.email?.[k] === 'boolean') email[k] = req.body.email[k];
  const prefs = { email, digest: !!req.body?.digest, push: req.body?.push !== false };
  db.prepare('UPDATE users SET prefs = ? WHERE id = ?').run(JSON.stringify(prefs), req.user.id);
  res.json({ prefs });
});

router.post('/users/profiles', json, (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.slice(0, 500).map(String) : [];
  const result = {};
  if (ids.length) {
    const rows = db.prepare(`SELECT id, name, title FROM users WHERE id IN (${ids.map(() => '?').join(',')})`).all(...ids);
    for (const r of rows) result[r.id] = { id: r.id, name: r.name, title: r.title || '' };
  }
  res.json(result);
});

router.get('/users/search', (req, res) => {
  if (!ctxFor(req.user).isOwner) return res.status(403).json({ error: 'forbidden' });
  const q = String(req.query.q || '').trim();
  const like = '%' + q.replace(/[%_\\]/g, m => '\\' + m) + '%';
  const rows = db.prepare(`SELECT id, name, email FROM users WHERE disabled = 0 AND (name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\')
                           ORDER BY name LIMIT 20`).all(like, like);
  const ctx = ctxFor(req.user);
  res.json(rows.map(r => ({ id: r.id, name: r.name, isMe: r.id === req.user.id, ...(ctx.isOwner ? { email: r.email } : {}) })));
});

/* ---------- user management (owner and platform admins) ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const adminRow = u => ({ id: u.id, name: u.name, email: u.email, title: u.title || '', role: u.role, disabled: !!u.disabled, createdAt: u.created_at, totp: !!u.totp_enabled });
function requireAdmin(req, res, next) {
  req.ctx = ctxFor(req.user);
  if (!req.ctx.isOwner) return res.status(403).json({ error: 'إدارة المستخدمين متاحة لمدير رأس المال البشري ومسؤولي المنصة فقط' });
  next();
}
function validateProfile(body, { requirePassword }) {
  const out = {};
  if (body.name !== undefined) {
    out.name = String(body.name || '').trim();
    if (out.name.length < 2 || out.name.length > 80) return { error: 'الاسم مطلوب (2–80 حرفًا)' };
  }
  if (body.email !== undefined) {
    out.email = String(body.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(out.email) || out.email.length > 200) return { error: 'البريد الإلكتروني غير صالح' };
  }
  if (body.title !== undefined) {
    out.title = String(body.title || '').trim();
    if (out.title.length > 100) return { error: 'المسمى الوظيفي طويل جدًا' };
  }
  if (requirePassword || (body.password !== undefined && body.password !== '')) {
    const err = auth.validatePassword(body.password);
    if (err) return { error: err };
    out.password = body.password;
  }
  if (body.disabled !== undefined) out.disabled = !!body.disabled;
  return { out };
}

router.get('/admin/users', requireAdmin, (_req, res) => {
  // last successful sign-in (password, 2FA or Google) for the users list
  const last = new Map(db.prepare("SELECT user_id, MAX(at) AS last FROM login_events WHERE ok = 1 AND user_id IS NOT NULL AND method != '2fa-setup' GROUP BY user_id").all().map(r => [r.user_id, r.last]));
  res.json(db.prepare('SELECT * FROM users ORDER BY disabled, name').all().map(u => ({ ...adminRow(u), lastLogin: last.get(u.id) || null })));
});

router.post('/admin/users', requireAdmin, json, (req, res) => {
  const { out, error } = validateProfile({ ...req.body, name: req.body?.name ?? '', email: req.body?.email ?? '' }, { requirePassword: true });
  if (error) return res.status(400).json({ error });
  if (auth.userByEmail(out.email)) return res.status(409).json({ error: 'يوجد حساب بهذا البريد' });
  const user = auth.createUser({ email: out.email, name: out.name, title: out.title, password: out.password });
  res.json(adminRow(user));
});

router.patch('/admin/users/:id', requireAdmin, json, (req, res) => {
  const target = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!target) return res.status(404).json({ error: 'المستخدم غير موجود' });
  if (target.role === 'owner' && !req.ctx.isRealOwner) return res.status(403).json({ error: 'لا يعدّل حساب المالك إلا المالك نفسه' });
  const { out, error } = validateProfile(req.body || {}, { requirePassword: false });
  if (error) return res.status(400).json({ error });
  if (out.disabled && target.id === req.user.id) return res.status(400).json({ error: 'لا يمكنك تعطيل حسابك' });
  if (out.password && target.id === req.user.id) return res.status(400).json({ error: 'غيّر كلمة مرورك من «الإعدادات» ← «تغيير كلمة المرور» (تُطلب كلمة المرور الحالية)' });
  if (out.disabled && target.role === 'owner') return res.status(400).json({ error: 'لا يمكن تعطيل حساب المالك' });
  if (out.email && out.email !== target.email) {
    const other = auth.userByEmail(out.email);
    if (other && other.id !== target.id) return res.status(409).json({ error: 'يوجد حساب آخر بهذا البريد' });
  }
  const sets = [], vals = [];
  for (const k of ['name', 'email', 'title']) if (out[k] !== undefined) { sets.push(k + ' = ?'); vals.push(out[k]); }
  if (out.disabled !== undefined) { sets.push('disabled = ?'); vals.push(out.disabled ? 1 : 0); }
  if (out.password) { sets.push('password_hash = ?'); vals.push(auth.hashPassword(out.password)); }
  if (sets.length) db.prepare(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`).run(...vals, target.id);
  // Signing the user out everywhere when they are disabled or their password is reset.
  if (out.disabled || (out.password && target.id !== req.user.id)) db.prepare('DELETE FROM sessions WHERE user_id = ?').run(target.id);
  res.json(adminRow(db.prepare('SELECT * FROM users WHERE id = ?').get(target.id)));
});

/* ---------- notifications ---------- */
router.get('/notifications', (req, res) => {
  const items = db.prepare('SELECT id, kind, title, body, link, created_at AS at, read_at AS readAt FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 50').all(req.user.id);
  const unread = db.prepare('SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL').get(req.user.id).n;
  res.json({ items, unread });
});
router.post('/notifications/read', json, (req, res) => {
  const now = new Date().toISOString();
  if (req.body?.all) db.prepare('UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL').run(now, req.user.id);
  else for (const id of (Array.isArray(req.body?.ids) ? req.body.ids : []).slice(0, 100))
    db.prepare('UPDATE notifications SET read_at = ? WHERE id = ? AND user_id = ? AND read_at IS NULL').run(now, Number(id), req.user.id);
  res.json({ ok: true });
});

/* ---------- system: backups, email, https (owner and admins) ---------- */
router.post('/client-error', json, (req, res) => {
  if (limited('client-error', req.user.id, 30)) return res.json({ ok: true });
  hit('client-error', req.user.id, 60000);
  const b = req.body || {};
  errlog.log('client', String(b.message || 'error').slice(0, 500), [b.stack, b.ua].filter(Boolean).join('\n'), req.user.id, b.url);
  res.json({ ok: true });
});
router.get('/admin/errors', requireAdmin, (_req, res) => res.json(errlog.list(100)));
router.get('/admin/logins', requireAdmin, (_req, res) => res.json(sec.loginLog(200)));
router.get('/admin/evidence', requireAdmin, (req, res) => {
  const period = String(req.query.period || ''), company = req.query.company ? String(req.query.company) : null;
  if (!/^\d{4}-\d{2}$/.test(period)) return res.status(400).json({ error: 'فترة غير صالحة' });
  const buf = exportsMod.evidencePack(period, company);
  db.prepare('INSERT INTO docs (path, collection, company, data, version, updated_at, updated_by) VALUES (?, ?, ?, ?, 1, ?, ?)')
    .run('audit/' + crypto.randomUUID(), 'audit', company, JSON.stringify({ at: new Date().toISOString(), by: req.user.id, action: 'تنزيل ملف الأدلة', company, period, detail: Math.round(buf.length / 1024) + ' ك.ب' }), new Date().toISOString(), req.user.id);
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="evidence-${period}${company ? '-' + company : ''}.zip"; filename*=UTF-8''${encodeURIComponent('ملف-الأدلة-' + period + '.zip')}`);
  res.end(buf);
});
/* manual reminder from the approvals page: to HR (not sent, draft or returned) or the company manager (waiting for them); once a day per file */
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
router.post('/admin/remind', requireAdmin, json, (req, res) => {
  const cfg = getConfig(), company = String(req.body?.company || ''), period = String(req.body?.period || '');
  const co = (cfg?.companies || []).find(c => c.key === company);
  if (!co || !/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) return res.status(400).json({ error: 'طلب غير صالح' });
  if (getDoc('approved/' + period + '_' + company)) return res.status(409).json({ error: 'الملف معتمد نهائيًا' });
  const subRow = getDoc('subs/' + period + '_' + company), st = subRow ? JSON.parse(subRow.data).status : 'none';
  const acc = rules.accessMap(cfg)[company] || {}, managers = acc.managers || [], hr = acc.hr || [];
  if (st === 'endorsed' || (st === 'submitted' && !managers.length)) return res.status(409).json({ error: 'الملف بانتظار اعتمادك أنت' });
  const toManager = st === 'submitted', to = toManager ? managers : hr;
  if (!to.length) return res.status(409).json({ error: toManager ? 'لا يوجد مدير لهذه الشركة' : 'لا يوجد ممثل موارد بشرية لهذه الشركة' });
  const now = new Date().toISOString(), key = 'remind:' + company + ':' + period + ':' + now.slice(0, 10);
  if (db.prepare('INSERT OR IGNORE INTO notif_keys (key, created_at) VALUES (?, ?)').run(key, now).changes === 0) return res.json({ ok: true, already: true });
  const [y, m] = period.split('-'), label = MONTHS_AR[+m - 1] + ' ' + y;
  const title = toManager ? 'تذكير: ملف ' + co.name + ' لشهر ' + label + ' بانتظار اعتمادك' : st === 'returned' ? 'تذكير: ملف ' + co.name + ' لشهر ' + label + ' معاد للتعديل' : 'تذكير: أرسل ملف ' + co.name + ' لشهر ' + label;
  notify.notify(to, { kind: toManager ? 'submitted' : 'deadline', title, body: 'تذكير من مدير رأس المال البشري عبر صفحة الاعتمادات', link: 'co-' + company + '/monthly/' + period }, req.user.id);
  db.prepare('INSERT INTO docs (path, collection, company, data, version, updated_at, updated_by) VALUES (?, ?, ?, ?, 1, ?, ?)')
    .run('audit/' + crypto.randomUUID(), 'audit', company, JSON.stringify({ at: now, by: req.user.id, action: 'إرسال تذكير', company, period, detail: toManager ? 'إلى مدير الشركة' : 'إلى ممثل الموارد البشرية' }), now, req.user.id);
  broadcast(['audit/x']);
  res.json({ ok: true, sent: to.length, to: toManager ? 'manager' : 'hr' });
});
router.post('/admin/report/send', requireAdmin, json, async (req, res) => {
  const p = String(req.body?.period || exportsMod.latestApprovedPeriod() || '');
  const rs = ctxFor(req.user).config?.reportSchedule || {};
  const r = await exportsMod.sendReport(p, Array.isArray(req.body?.recipients) ? req.body.recipients : rs.recipients || []);
  r.error ? res.status(400).json(r) : res.json({ ...r, period: p });
});
router.get('/admin/report/preview', requireAdmin, (req, res) => { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(exportsMod.reportHtml(String(req.query.period || exportsMod.latestApprovedPeriod() || '')).html); });
router.get('/admin/retention/preview', requireAdmin, (req, res) => { const m = Math.max(12, Number(req.query.months) || 36); const r = exportsMod.retentionScan(m); res.json({ months: m, files: r.files, bytes: r.bytes, periods: r.periods, before: r.cutP }); });
router.post('/admin/retention/run', requireAdmin, json, (req, res) => {
  if (!req.ctx.isRealOwner) return res.status(403).json({ error: 'تطبيق سياسة الاحتفاظ للمالك فقط' });
  const m = Math.max(12, Number(req.body?.months) || 36);
  try { res.json(exportsMod.retentionRun(m, req.user.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});
router.post('/admin/users/:id/reset-2fa', requireAdmin, (req, res) => {
  const t = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!t) return res.status(404).json({ error: 'غير موجود' });
  if (t.role === 'owner' && !req.ctx.isRealOwner) return res.status(403).json({ error: 'لا يعدّل حساب المالك إلا المالك نفسه' });
  db.prepare("UPDATE users SET totp_enabled = 0, totp_secret = NULL, totp_pending = NULL, recovery_codes = '[]' WHERE id = ?").run(t.id);
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(t.id);
  res.json({ ok: true });
});
router.delete('/admin/errors', requireAdmin, (_req, res) => { errlog.clear(); res.json({ ok: true }); });
router.get('/admin/system', requireAdmin, (req, res) => {
  res.json({ mail: mailer.enabled(), mailMode: process.env.SMTP_HOST === 'log' ? 'log' : mailer.enabled() ? 'smtp' : 'off', appUrl: mailer.appUrl(),
    https: req.secure, backupDir: backup.DIR, backupKeep: backup.KEEP, backups: backup.list(), totpKey: sec.KEY_SOURCE, lastDownload: backup.lastDownload(), offsiteDays: backup.OFFSITE_DAYS });
});
router.post('/admin/backups', requireAdmin, (_req, res) => {
  try { res.json(backup.run()); } catch (e) { res.status(500).json({ error: 'تعذّر إنشاء النسخة: ' + e.message }); }
});
router.get('/admin/backups/:name', requireAdmin, async (req, res) => {
  const file = backup.fileOf(req.params.name);
  if (!file || !fs.existsSync(file)) return res.status(404).json({ error: 'غير موجودة' });
  backup.markDownloaded(req.user.id);
  if (req.query.full !== '1') return res.download(file);
  // full copy: database + uploaded logos in one ZIP, streamed from disk
  const zipName = req.params.name.replace(/^platform-/, 'hcm-backup-').replace(/\.db$/, '.zip');
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="' + zipName + '"');
  res.setHeader('Cache-Control', 'no-store');
  try { await zip.streamFiles(res, backup.fullFiles(req.params.name)); res.end(); }
  catch (e) { errlog.log('server', 'backup download: ' + e.message, e.stack, req.user.id, req.originalUrl); res.destroy(); }
});
router.post('/admin/test-mail', requireAdmin, async (req, res) => {
  if (!mailer.enabled()) return res.status(400).json({ error: 'البريد غير مفعّل' });
  const ok = await mailer.send(req.user.email, 'رسالة تجريبية من المنصة', 'إذا وصلتك هذه الرسالة فإعدادات البريد تعمل.', mailer.appUrl() || null);
  ok ? res.json({ ok: true, to: req.user.email }) : res.status(500).json({ error: 'تعذّر الإرسال، راجع إعدادات SMTP' });
});

router.get('/events', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
  res.write('retry: 3000\n\n');
  req.on('close', events.add(res, req.user.id));
});

/* ---------- documents ---------- */
router.get('/db/doc', (req, res) => {
  const p = String(req.query.path || '');
  const parts = rules.splitPath(p);
  if (!parts || !rules.COLLECTIONS.has(parts.collection)) return res.status(400).json({ error: 'bad path' });
  const row = getDoc(p);
  const ctx = ctxFor(req.user);
  if (row && !rules.canRead(ctx, parts.collection, JSON.parse(row.data))) return res.status(403).json({ error: 'forbidden' });
  if (row && parts.collection === 'filechunks' && !chunkVisible(ctx, parts.id, JSON.parse(row.data))) return res.status(403).json({ error: 'forbidden' });
  // files of companies you cannot see: the same answer whether they exist or not
  if (!row && ['subs', 'approved', 'approvedVersions'].includes(parts.collection)) { const m = parts.id.match(/^\d{4}-\d{2}_(.+?)(?:_v\d+)?$/); if (m && !ctx.canView(m[1])) return res.status(403).json({ error: 'forbidden' }); }
  if (row && parts.collection === 'config') { const r = out(p, row); r.data = configFor(ctx, r.data); return res.json(r); }
  res.json(out(p, row));
});

router.post('/db/query', json, (req, res) => {
  const { collection, where, orderBy, limit } = req.body || {};
  if (!rules.canQuery(collection)) return res.status(403).json({ error: 'forbidden' });
  const ctx = ctxFor(req.user);
  const params = [collection];
  let sql = 'SELECT path, data, version FROM docs WHERE collection = ?';
  for (const w of Array.isArray(where) ? where.slice(0, 5) : []) {
    if (!FIELD.test(w.field) || w.op !== '==') return res.status(400).json({ error: 'unsupported filter' });
    if (w.field === 'company') { sql += ' AND company IS ?'; params.push(w.value ?? null); }
    else { sql += ` AND json_extract(data, '$.${w.field}') IS ?`; params.push(w.value ?? null); }
  }
  if (orderBy) {
    if (!FIELD.test(orderBy.field)) return res.status(400).json({ error: 'bad orderBy' });
    sql += ` ORDER BY json_extract(data, '$.${orderBy.field}') ${orderBy.dir === 'desc' ? 'DESC' : 'ASC'}`;
  }
  const max = Math.min(Number(limit) || 5000, 5000);
  const docs = [];
  for (const row of db.prepare(sql).iterate(...params)) {
    const data = JSON.parse(row.data);
    if (!rules.canRead(ctx, collection, data)) continue;
    docs.push({ id: row.path.split('/')[1], exists: true, data, version: row.version });
    if (docs.length >= max) break;
  }
  res.json({ docs });
});

/**
 * Atomic commit used for every write: plain set/update/delete/add and transactions.
 * body: { reads: [{path, version}], writes: [{op:'set'|'update'|'delete', path, data}] }
 * If any read document changed since it was read -> 409 so the client retries.
 */
const commit = db.transaction((user, reads, writes) => {
  const ctx = ctxFor(user);
  for (const r of reads) {
    const row = getDoc(r.path);
    if ((row ? row.version : 0) !== (r.version || 0)) { const e = new Error('conflict'); e.status = 409; throw e; }
  }
  const now = new Date().toISOString();
  const changed = [], changes = [];
  const pending = new Map(); // apply writes to an in-memory view so later writes see earlier ones
  const current = p => pending.has(p) ? pending.get(p) : (row => row ? JSON.parse(row.data) : null)(getDoc(p));
  for (const w of writes) {
    const parts = rules.splitPath(w.path);
    if (!parts) { const e = new Error('bad path ' + w.path); e.status = 400; throw e; }
    const prev = current(w.path);
    let next = null, op = w.op;
    if (op === 'update') {
      if (!prev) { const e = new Error('document does not exist: ' + w.path); e.status = 404; throw e; }
      next = { ...prev, ...(w.data || {}) }; op = 'set';
    } else if (op === 'set') {
      if (!w.data || typeof w.data !== 'object' || Array.isArray(w.data)) { const e = new Error('bad data'); e.status = 400; throw e; }
      next = w.data;
    } else if (op !== 'delete') { const e = new Error('bad op'); e.status = 400; throw e; }
    const verdict = rules.checkWrite(ctx, parts.collection, parts.id, op, next, prev);
    if (!verdict.ok) { const e = new Error('forbidden: ' + verdict.reason); e.status = 403; throw e; }
    if (op === 'delete') {
      db.prepare('DELETE FROM docs WHERE path = ?').run(w.path);
      pending.set(w.path, null);
      changes.push({ path: w.path, prev, next: null });
    } else {
      const data = verdict.data;
      db.prepare(`INSERT INTO docs (path, collection, company, data, version, updated_at, updated_by)
                  VALUES (@path, @collection, @company, @data, 1, @now, @by)
                  ON CONFLICT(path) DO UPDATE SET company = @company, data = @data, version = version + 1,
                  updated_at = @now, updated_by = @by`)
        .run({ path: w.path, collection: parts.collection, company: typeof data.company === 'string' ? data.company : null,
               data: JSON.stringify(data), now, by: user.id });
      pending.set(w.path, data);
      changes.push({ path: w.path, prev, next: data });
    }
    changed.push(w.path);
  }
  return { changed, changes };
});

router.post('/db/commit', json, (req, res) => {
  const reads = Array.isArray(req.body?.reads) ? req.body.reads.slice(0, 50) : [];
  const writes = Array.isArray(req.body?.writes) ? req.body.writes.slice(0, 50) : [];
  if (!writes.length) return res.json({ ok: true });
  try {
    const { changed, changes } = commit(req.user, reads, writes);
    broadcast([...new Set(changed)]);
    res.json({ ok: true });
    setImmediate(() => notify.onChanges(req.user, changes));
  } catch (e) {
    res.status(e.status || 500).json({ error: e.status ? e.message : 'server error' });
    if (!e.status) console.error(e);
  }
});

/* ---------- assets (company logos) ---------- */
router.post('/assets', express.raw({ type: () => true, limit: '12mb' }), (req, res) => {
  const ctx = ctxFor(req.user);
  if (!ctx.isOwner) return res.status(403).json({ error: 'owner only' });
  const type = String(req.headers['content-type'] || 'application/octet-stream').split(';')[0];
  if (!/^image\/(png|jpeg|gif|webp|svg\+xml)$/.test(type)) return res.status(400).json({ error: 'images only' });
  if (!req.body?.length) return res.status(400).json({ error: 'empty' });
  const id = crypto.randomBytes(16).toString('hex');
  fs.writeFileSync(path.join(UPLOAD_DIR, id), req.body);
  db.prepare('INSERT INTO assets (id, content_type, size, created_by) VALUES (?, ?, ?, ?)').run(id, type, req.body.length, req.user.id);
  res.json({ id, sizeBytes: req.body.length });
});

module.exports = { router };
