'use strict';
/*
 * Automated API tests. Run with:  npm test
 * Each run starts the real server on a free port with a fresh temporary data folder,
 * so it never touches the platform's own data.
 */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
let server, base, dataDir;

const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); }).on('error', reject);
});

before(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hcm-test-'));
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'server.js'], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(port), DATA_DIR: dataDir, HTTPS: 'false', SMTP_HOST: 'log', LOG_TO_FILE: 'false',
           ALLOW_SIGNUP: 'true', ALLOWED_EMAIL_DOMAINS: '', GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '', APP_URL: '' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let log = '';
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('server did not start:\n' + log)), 20000);
    const onData = d => { log += d; if (/listening on/.test(log)) { clearTimeout(t); resolve(); } };
    server.stdout.on('data', onData); server.stderr.on('data', onData);
    server.on('exit', code => { clearTimeout(t); reject(new Error('server exited ' + code + ':\n' + log)); });
  });
});

after(async () => {
  if (server && server.exitCode === null) {
    const done = new Promise(r => server.once('exit', r));
    server.kill('SIGTERM');
    await Promise.race([done, new Promise(r => setTimeout(r, 5000))]);
  }
  fs.rmSync(dataDir, { recursive: true, force: true });
});

/* ---------- a tiny client with its own cookie jar ---------- */
function client() {
  let cookie = '';
  const call = async (method, url, body, headers = {}) => {
    const res = await fetch(base + url, {
      method, redirect: 'manual',
      headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers },
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
    const set = res.headers.get('set-cookie');
    if (set) { const v = set.split(';')[0]; cookie = /=$/.test(v) ? '' : v; }
    const type = res.headers.get('content-type') || '';
    const data = type.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer());
    return { status: res.status, data, headers: res.headers };
  };
  return {
    get: (u, h) => call('GET', u, undefined, h),
    post: (u, b = {}, h) => call('POST', u, b, h),
    put: (u, b = {}) => call('PUT', u, b),
    patch: (u, b = {}) => call('PATCH', u, b),
    commit: writes => call('POST', '/api/db/commit', { writes }),
    doc: p => call('GET', '/api/db/doc?path=' + encodeURIComponent(p)),
    query: (collection, where) => call('POST', '/api/db/query', { collection, where }),
    cookie: () => cookie
  };
}
const register = async (email, name, password = 'Strong2026x') => {
  const c = client();
  const r = await c.post('/api/auth/register', { email, name, password });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  c.user = r.data.user;
  return c;
};

/* TOTP like an authenticator app would compute it */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const b32decode = s => { let bits = 0, val = 0; const out = []; for (const ch of s.replace(/\s/g, '').toUpperCase()) { val = (val << 5) | B32.indexOf(ch); bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } } return Buffer.from(out); };
const totp = (secret, offset = 0) => {
  const msg = Buffer.alloc(8); msg.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000) + offset));
  const h = crypto.createHmac('sha1', b32decode(secret)).update(msg).digest(), o = h[h.length - 1] & 15;
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1000000).padStart(6, '0');
};

/* ---------- shared state built up by the tests (they run in order) ---------- */
const S = {};
const config = extra => ({
  companies: [{ key: 'alpha', name: 'شركة ألفا' }, { key: 'beta', name: 'شركة بيتا' }],
  access: { alpha: { managers: [S.mgr.user.id], hr: [S.hr.user.id] }, beta: { managers: [], hr: [S.hrB.user.id] } },
  groupViewers: [S.viewer.user.id], admins: [], targets: {}, deadlineDay: 5, wpsLimit: 0.95,
  features: { expiries: false }, ...extra
});
const values = { total_employees: 100, saudi_counted: 30, required_rate: 0.25 };

/* ---------- accounts ---------- */
test('the first account becomes the owner, later ones are normal users', async () => {
  const anon = client();
  assert.equal((await anon.get('/api/auth/config')).data.firstRun, true);
  S.owner = await register('owner@test.sa', 'مالك المنصة');
  assert.equal(S.owner.user.role, 'owner');
  S.hr = await register('hr@test.sa', 'ممثل ألفا');
  S.mgr = await register('mgr@test.sa', 'مدير ألفا');
  S.hrB = await register('hrb@test.sa', 'ممثل بيتا');
  S.viewer = await register('viewer@test.sa', 'قيادة المجموعة');
  S.admin2 = await register('admin2@test.sa', 'مسؤول ثانٍ');
  assert.equal(S.hr.user.role, 'user');
  assert.equal((await anon.get('/api/auth/config')).data.firstRun, false);
});

test('password policy rejects weak passwords', async () => {
  const c = client();
  for (const pw of ['short1', 'abcdefghij', '12345678', '12345678abc']) {
    const r = await c.post('/api/auth/register', { email: 'weak@test.sa', name: 'ضعيف', password: pw });
    assert.equal(r.status, 400, pw);
  }
});

test('duplicate email is refused', async () => {
  const r = await client().post('/api/auth/register', { email: 'HR@test.sa', name: 'مكرر', password: 'Strong2026x' });
  assert.equal(r.status, 409);
});

test('login: wrong password fails, correct password signs in, logout ends the session', async () => {
  const c = client();
  assert.equal((await c.post('/api/auth/login', { email: 'hr@test.sa', password: 'Wrong2026x' })).status, 401);
  assert.equal((await c.get('/api/me')).status, 401);
  const r = await c.post('/api/auth/login', { email: 'hr@test.sa', password: 'Strong2026x' });
  assert.equal(r.status, 200);
  assert.equal((await c.get('/api/me')).data.email, 'hr@test.sa');
  await c.post('/api/auth/logout');
  assert.equal((await c.get('/api/me')).status, 401);
});

test('requests from another site are blocked (CSRF)', async () => {
  const r = await S.hr.post('/api/me/prefs', {}, { Origin: 'https://evil.example' });
  assert.equal(r.status, 403);
});

/* ---------- permissions ---------- */
test('only the owner can write the platform configuration', async () => {
  assert.equal((await S.hr.commit([{ op: 'set', path: 'config/app', data: config() }])).status, 403);
  assert.equal((await S.owner.commit([{ op: 'set', path: 'config/app', data: config() }])).status, 200);
});

test('HR writes only their own company; the group viewer is read-only', async () => {
  const sub = co => ({ company: co, period: '2026-01', status: 'draft', values });
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-01_alpha', data: sub('alpha') }])).status, 200);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-01_beta', data: sub('beta') }])).status, 403);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-01_beta', data: sub('alpha') }])).status, 403, 'id/company mismatch');
  assert.equal((await S.viewer.commit([{ op: 'set', path: 'subs/2026-01_alpha', data: sub('alpha') }])).status, 403);
  assert.equal((await S.hrB.commit([{ op: 'set', path: 'subs/2026-01_beta', data: sub('beta') }])).status, 200);
});

test('reads are limited to the companies a user belongs to', async () => {
  assert.equal((await S.hr.doc('subs/2026-01_beta')).status, 403);
  assert.equal((await S.hr.doc('subs/2026-01_alpha')).data.exists, true);
  const hrList = (await S.hr.query('subs')).data.docs.map(d => d.data.company);
  assert.deepEqual(hrList, ['alpha']);
  const viewerList = (await S.viewer.query('subs')).data.docs.map(d => d.data.company).sort();
  assert.deepEqual(viewerList, ['alpha', 'beta']);
});

test('the company cannot be changed on an existing file, and only the owner deletes', async () => {
  assert.equal((await S.hr.commit([{ op: 'delete', path: 'subs/2026-01_alpha' }])).status, 403);
  assert.equal((await S.owner.commit([{ op: 'update', path: 'subs/2026-01_alpha', data: { company: 'beta' } }])).status, 403);
});

test('final approval is owner-only', async () => {
  const a = { company: 'alpha', period: '2026-01', version: 1, values, approvedAt: new Date().toISOString(), attachments: [] };
  assert.equal((await S.mgr.commit([{ op: 'set', path: 'approved/2026-01_alpha', data: a }])).status, 403);
  assert.equal((await S.owner.commit([{ op: 'set', path: 'approved/2026-01_alpha', data: a }])).status, 200);
});

test('the audit log is append-only and records the real user', async () => {
  const r = await S.hr.commit([{ op: 'set', path: 'audit/t1', data: { company: 'alpha', period: '2026-01', action: 'اختبار', by: 'someone-else', at: new Date().toISOString() } }]);
  assert.equal(r.status, 200);
  assert.equal((await S.hr.doc('audit/t1')).data.data.by, S.hr.user.id);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'audit/t1', data: { company: 'alpha', action: 'تعديل' } }])).status, 403);
  assert.equal((await S.owner.commit([{ op: 'delete', path: 'audit/t1' }])).status, 403);
});

test('a stale transaction is rejected with 409', async () => {
  const cur = (await S.hr.doc('subs/2026-01_alpha')).data;
  const r = await S.hr.post('/api/db/commit', { reads: [{ path: 'subs/2026-01_alpha', version: cur.version - 1 }], writes: [{ op: 'update', path: 'subs/2026-01_alpha', data: { status: 'submitted' } }] });
  assert.equal(r.status, 409);
});

/* ---------- corrective actions ---------- */
test('corrective actions: team writes, creator recorded, other companies cannot see them', async () => {
  const act = { company: 'alpha', title: 'رفع نسبة التوطين', owner: S.mgr.user.id, due: '2026-02-01', status: 'open', createdBy: 'fake' };
  assert.equal((await S.hr.commit([{ op: 'set', path: 'actions/a1', data: act }])).status, 200);
  assert.equal((await S.hr.doc('actions/a1')).data.data.createdBy, S.hr.user.id);
  assert.equal((await S.hrB.doc('actions/a1')).status, 403);
  assert.equal((await S.hrB.commit([{ op: 'set', path: 'actions/a2', data: { ...act } }])).status, 403);
  assert.equal((await S.mgr.commit([{ op: 'update', path: 'actions/a1', data: { status: 'done' } }])).status, 200);
  assert.equal((await S.mgr.commit([{ op: 'delete', path: 'actions/a1' }])).status, 403, 'only creator or owner deletes');
  assert.equal((await S.hr.commit([{ op: 'delete', path: 'actions/a1' }])).status, 200);
});

test('the assignee is notified about a new action', async () => {
  const act = { company: 'alpha', title: 'تحديث العقود', owner: S.mgr.user.id, due: '2026-03-01', status: 'open' };
  assert.equal((await S.hr.commit([{ op: 'set', path: 'actions/a3', data: act }])).status, 200);
  let found = false;
  for (let i = 0; i < 20 && !found; i++) {
    const n = (await S.mgr.get('/api/notifications')).data;
    found = JSON.stringify(n).includes('تحديث العقود');
    if (!found) await new Promise(r => setTimeout(r, 100));
  }
  assert.ok(found, 'notification for the assignee');
});

/* ---------- importer mappings and document expiries ---------- */
test('import mappings must belong to the company in their id', async () => {
  assert.equal((await S.hr.commit([{ op: 'set', path: 'importmaps/alpha_qiwa', data: { company: 'alpha', map: { A: 'total_employees' } } }])).status, 200);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'importmaps/beta_qiwa', data: { company: 'alpha', map: {} } }])).status, 403);
});

test('document expiries: off by default, then visible to the company HR only', async () => {
  const e = { company: 'alpha', name: 'موظف', type: 'iqama', expiry: '2026-12-01' };
  assert.equal((await S.hr.commit([{ op: 'set', path: 'expiries/e1', data: e }])).status, 403);
  assert.equal((await S.owner.commit([{ op: 'set', path: 'config/app', data: config({ features: { expiries: true } }) }])).status, 200);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'expiries/e1', data: e }])).status, 200);
  assert.equal((await S.mgr.commit([{ op: 'set', path: 'expiries/e2', data: e }])).status, 403, 'manager cannot add');
  assert.equal((await S.viewer.query('expiries')).data.docs.length, 0, 'group viewer sees none');
  assert.equal((await S.hrB.doc('expiries/e1')).status, 403);
  assert.equal((await S.owner.query('expiries')).data.docs.length, 1);
});

/* ---------- two-factor authentication ---------- */
test('2FA: setup, sign in with a code, sign in with a recovery code once', async () => {
  const setup = await S.owner.post('/api/2fa/setup');
  assert.equal(setup.status, 200);
  S.secret = setup.data.secret;
  assert.equal((await S.owner.post('/api/2fa/enable', { code: '000000' })).status, 400);
  const en = await S.owner.post('/api/2fa/enable', { code: totp(S.secret) });
  assert.equal(en.status, 200);
  assert.equal(en.data.recovery.length, 8);

  const c = client();
  const step1 = await c.post('/api/auth/login', { email: 'owner@test.sa', password: 'Strong2026x' });
  assert.equal(step1.data.need2fa, true);
  assert.equal((await c.get('/api/me')).status, 401, 'no session before the second step');
  assert.equal((await c.post('/api/auth/2fa', { ticket: step1.data.ticket, code: '123456' })).status, 401);
  assert.equal((await c.post('/api/auth/2fa', { ticket: step1.data.ticket, code: totp(S.secret, 1) })).status, 200);
  assert.equal((await c.get('/api/me')).data.totp, true);

  const d = client();
  const t2 = (await d.post('/api/auth/login', { email: 'owner@test.sa', password: 'Strong2026x' })).data.ticket;
  assert.equal((await d.post('/api/auth/2fa', { ticket: t2, code: en.data.recovery[0] })).status, 200);
  const e = client();
  const t3 = (await e.post('/api/auth/login', { email: 'owner@test.sa', password: 'Strong2026x' })).data.ticket;
  assert.equal((await e.post('/api/auth/2fa', { ticket: t3, code: en.data.recovery[0] })).status, 401, 'recovery code works only once');
});

test('2FA can be required for admins: an admin without it is blocked until set up', async () => {
  const cfg = config({ features: { expiries: true }, admins: [S.admin2.user.id], require2faAdmins: true });
  assert.equal((await S.owner.commit([{ op: 'set', path: 'config/app', data: cfg }])).status, 200);
  assert.equal((await S.admin2.get('/api/me')).data.must2fa, true);
  assert.equal((await S.admin2.query('subs')).status, 403);
  assert.equal((await S.hr.query('subs')).status, 200, 'normal users are not affected');
  const setup = await S.admin2.post('/api/2fa/setup');
  assert.equal((await S.admin2.post('/api/2fa/enable', { code: totp(setup.data.secret) })).status, 200);
  S.admin2Secret = setup.data.secret;
  assert.equal((await S.admin2.query('subs')).status, 200);
});

test('security: 2FA secrets are stored encrypted, with the key outside the backups', async () => {
  const { DatabaseSync } = require('node:sqlite');
  const d = new DatabaseSync(path.join(dataDir, 'platform.db'), { readOnly: true });
  const rows = d.prepare('SELECT totp_secret FROM users WHERE totp_enabled = 1').all();
  d.close();
  assert.ok(rows.length >= 2);
  for (const r of rows) {
    assert.match(r.totp_secret, /^enc1:/);
    assert.ok(!r.totp_secret.includes(S.secret.replace(/\s/g, '')), 'the plain secret is not in the database');
  }
  assert.ok(fs.existsSync(path.join(dataDir, 'totp.key')));
});

test('the login log records failures and successes (admins only)', async () => {
  assert.equal((await S.hr.get('/api/admin/logins')).status, 403);
  const log = (await S.owner.get('/api/admin/logins')).data;
  assert.ok(log.some(x => x.email === 'hr@test.sa' && !x.ok));
  assert.ok(log.some(x => x.method === '2fa' && x.ok));
});

/* ---------- user management ---------- */
test('admins create users; disabling a user ends their sessions', async () => {
  assert.equal((await S.hr.post('/api/admin/users', { email: 'x@test.sa', name: 'س', password: 'Strong2026x' })).status, 403);
  const r = await S.owner.post('/api/admin/users', { email: 'new@test.sa', name: 'موظف جديد', title: 'أخصائي', password: 'Strong2026x' });
  assert.equal(r.status, 200);
  const c = client();
  assert.equal((await c.post('/api/auth/login', { email: 'new@test.sa', password: 'Strong2026x' })).status, 200);
  assert.equal((await S.owner.patch('/api/admin/users/' + r.data.id, { disabled: true })).status, 200);
  assert.equal((await c.get('/api/me')).status, 401);
  assert.equal((await client().post('/api/auth/login', { email: 'new@test.sa', password: 'Strong2026x' })).status, 401);
});
/* ---------- exports ---------- */
test('evidence pack is a ZIP with the approved data and is recorded in the audit log', async () => {
  assert.equal((await S.hr.get('/api/admin/evidence?period=2026-01')).status, 403);
  const r = await S.owner.get('/api/admin/evidence?period=2026-01&company=alpha');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'application/zip');
  assert.equal(r.data.subarray(0, 2).toString(), 'PK');
  assert.ok(r.data.includes(Buffer.from('approved.json')));
  const audit = (await S.owner.query('audit')).data.docs.map(d => d.data.action);
  assert.ok(audit.includes('تنزيل ملف الأدلة'));
});

test('monthly report preview lists the companies', async () => {
  const r = await S.owner.get('/api/admin/report/preview?period=2026-01');
  assert.equal(r.status, 200);
  const html = r.data.toString();
  assert.ok(html.includes('شركة ألفا') && html.includes('شركة بيتا'));
});

test('retention: preview for admins, never below 12 months, run is owner-only', async () => {
  const p = await S.owner.get('/api/admin/retention/preview?months=3');
  assert.equal(p.status, 200);
  assert.equal(p.data.months, 12);
  assert.equal((await S.admin2.post('/api/admin/retention/run', { months: 12 })).status, 403);
});

/* ---------- approvals page: reminders ---------- */
const waitFor = async (fn, tries = 20) => { for (let i = 0; i < tries; i++) { if (await fn()) return true; await new Promise(r => setTimeout(r, 100)); } return false; };
test('reminders: owner-only, to HR when nothing was sent, to the manager when it waits for them, once a day', async () => {
  assert.equal((await S.hr.post('/api/admin/remind', { company: 'alpha', period: '2026-02' })).status, 403);
  assert.equal((await S.owner.post('/api/admin/remind', { company: 'alpha', period: '2026-13' })).status, 400);
  assert.equal((await S.owner.post('/api/admin/remind', { company: 'nope', period: '2026-02' })).status, 400);
  assert.equal((await S.owner.post('/api/admin/remind', { company: 'alpha', period: '2026-01' })).status, 409, 'already approved');
  const r = await S.owner.post('/api/admin/remind', { company: 'alpha', period: '2026-02' });
  assert.equal(r.status, 200); assert.equal(r.data.to, 'hr'); assert.equal(r.data.sent, 1);
  assert.equal((await S.owner.post('/api/admin/remind', { company: 'alpha', period: '2026-02' })).data.already, true, 'once a day per file');
  assert.ok(await waitFor(async () => JSON.stringify((await S.hr.get('/api/notifications')).data).includes('تذكير: أرسل ملف شركة ألفا لشهر فبراير 2026')));
  assert.ok((await S.owner.query('audit')).data.docs.some(d => d.data.action === 'إرسال تذكير' && d.data.company === 'alpha'));
  // submitted and waiting for the company manager → the manager is reminded
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-03_alpha', data: { company: 'alpha', period: '2026-03', status: 'submitted', submittedBy: S.hr.user.id, values } }])).status, 200);
  const m = await S.owner.post('/api/admin/remind', { company: 'alpha', period: '2026-03' });
  assert.equal(m.status, 200); assert.equal(m.data.to, 'manager');
  assert.ok(await waitFor(async () => JSON.stringify((await S.mgr.get('/api/notifications')).data).includes('بانتظار اعتمادك')));
  // a company without a manager: a submitted file waits for the owner, so there is nobody to remind
  assert.equal((await S.hrB.commit([{ op: 'set', path: 'subs/2026-03_beta', data: { company: 'beta', period: '2026-03', status: 'submitted', submittedBy: S.hrB.user.id, values } }])).status, 200);
  assert.equal((await S.owner.post('/api/admin/remind', { company: 'beta', period: '2026-03' })).status, 409);
});

/* ---------- admin users list and the settings page ---------- */
test('the users list shows each user\'s last sign-in', async () => {
  const list = (await S.owner.get('/api/admin/users')).data;
  const hr = list.find(u => u.email === 'hr@test.sa');
  assert.ok(hr && hr.lastLogin, 'last sign-in recorded');
  assert.ok(!Number.isNaN(Date.parse(hr.lastLogin)));
});

test('settings: my sessions and recent sign-ins, and signing out the other devices', async () => {
  const other = client();
  assert.equal((await other.post('/api/auth/login', { email: 'hr@test.sa', password: 'Strong2026x' })).status, 200);
  const sec = (await S.hr.get('/api/me/security')).data;
  assert.equal(sec.idleMinutes, 60);
  assert.ok(sec.sessions >= 2 && sec.others >= 1, JSON.stringify(sec));
  assert.ok(sec.logins.some(l => !l.ok && l.reason === 'wrong password'), 'the failed attempt is listed');
  assert.ok(sec.logins.some(l => l.ok && l.method === 'password'));
  assert.ok(sec.logins.length <= 8);
  assert.ok(!JSON.stringify(sec).includes('owner@test.sa'), 'only my own sign-ins');
  const out = await S.hr.post('/api/me/logout-others');
  assert.equal(out.status, 200); assert.ok(out.data.ended >= 1);
  assert.equal((await other.get('/api/me')).status, 401, 'the other device is signed out');
  assert.equal((await S.hr.get('/api/me')).status, 200, 'this device stays signed in');
  assert.equal((await S.hr.get('/api/me/security')).data.others, 0);
});

test('static pages and the offline app files are served', async () => {
  const c = client();
  for (const [u, type] of [['/login', 'text/html'], ['/manifest.webmanifest', 'manifest'], ['/sw.js', 'javascript'], ['/offline.html', 'text/html']]) {
    const r = await c.get(u);
    assert.equal(r.status, 200, u);
    assert.ok((r.headers.get('content-type') || '').includes(type), u + ' ' + r.headers.get('content-type'));
  }
  assert.equal((await c.get('/')).status, 302, 'the app redirects to login when signed out');
});

test('the tab icon and the logos are served (with a dark-mode version)', async () => {
  const c = client();
  for (const [u, type] of [['/favicon.ico', 'image/'], ['/icons/favicon.svg', 'image/svg'], ['/icons/apple-touch-icon.png', 'image/png'], ['/brand-logo', 'image/'], ['/brand-logo-dark', 'image/png']]) {
    const r = await c.get(u);
    assert.equal(r.status, 200, u);
    assert.ok((r.headers.get('content-type') || '').startsWith(type), u + ' ' + r.headers.get('content-type'));
  }
  // built-in company logos need a signed-in user; ?theme=dark returns the light-lettering file
  const contracting = '94ba595883f3332eeda2d64c148724d1';
  assert.equal((await c.get('/_blob/' + contracting)).status, 401);
  const light = await S.hr.get('/_blob/' + contracting), dark = await S.hr.get('/_blob/' + contracting + '?theme=dark');
  assert.equal(light.status, 200); assert.equal(dark.status, 200);
  assert.ok(!light.data.equals(dark.data), 'a separate dark-mode file');
  const holding = await S.hr.get('/_blob/7fae0a00b834aa5a9877625477c61cb8');
  assert.equal(holding.status, 200); assert.equal(holding.headers.get('content-type'), 'image/png', 'the holding company has its own logo file');
});

/* ---------- security hardening (from the security audit) ---------- */
const http = require('node:http');
const zipText = buf => { const zlib = require('node:zlib'); let t = '';
  for (let i = 0; i < buf.length - 30; i++) if (buf.readUInt32LE(i) === 0x04034b50) { const m = buf.readUInt16LE(i + 8), cs = buf.readUInt32LE(i + 18), nl = buf.readUInt16LE(i + 26), xl = buf.readUInt16LE(i + 28);
    const body = buf.subarray(i + 30 + nl + xl, i + 30 + nl + xl + cs); try { t += (m === 8 ? zlib.inflateRawSync(body) : body).toString(); } catch (_) {} }
  return t; };

test('security: an account with no role sees a reduced configuration and cannot list users', async () => {
  assert.equal((await S.owner.commit([{ op: 'set', path: 'config/app', data: config({ reportSchedule: { recipients: [S.owner.user.id] } }) }])).status, 200);
  S.nobody = await register('nobody@test.sa', 'بلا صلاحية');
  const c = (await S.nobody.doc('config/app')).data.data;
  assert.deepEqual(c.access, {}); assert.deepEqual(c.groupViewers, []); assert.equal(c.reportSchedule, undefined);
  assert.deepEqual(c.companies.map(x => x.key), ['alpha', 'beta'], 'company names are still there for the screens');
  assert.deepEqual(Object.keys((await S.hr.doc('config/app')).data.data.access), ['alpha'], 'HR sees only its own company\'s team');
  assert.equal((await S.owner.doc('config/app')).data.data.access.beta.hr[0], S.hrB.user.id, 'the owner sees everything');
  assert.equal((await S.hr.get('/api/users/search?q=')).status, 403);
  assert.equal((await S.owner.get('/api/users/search?q=')).status, 200);
  // files of a company you cannot see: the same answer whether they exist or not
  assert.equal((await S.nobody.doc('subs/2026-01_alpha')).status, 403);
  assert.equal((await S.nobody.doc('subs/2099-01_alpha')).status, 403);
});

test('security: attachment pieces need a role to store, and access to a file that uses them to read', async () => {
  assert.equal((await S.nobody.commit([{ op: 'set', path: 'filechunks/junk_0', data: { d: 'AAAA' } }])).status, 403);
  const fid = crypto.randomUUID(), piece = 'filechunks/' + fid + '_0';
  assert.equal((await S.hr.commit([{ op: 'set', path: piece, data: { d: Buffer.from('%PDF-1.4 payroll').toString('base64') } }])).status, 200);
  assert.equal((await S.hr.doc(piece)).status, 200, 'the uploader');
  assert.equal((await S.mgr.doc(piece)).status, 403, 'not used by any file yet');
  const att = { kind: 'pdf', name: 'proof.pdf', contentType: 'application/pdf', fid, chunks: 1, size: 16 };
  const draft = attachments => ({ company: 'alpha', period: '2026-06', status: 'draft', values, attachments });
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-06_alpha', data: draft([att]) }])).status, 200);
  assert.equal((await S.mgr.doc(piece)).status, 200, 'the company manager, through the file');
  assert.equal((await S.viewer.doc(piece)).status, 200, 'the group viewer');
  assert.equal((await S.hrB.doc(piece)).status, 403, 'HR of another company');
  assert.equal((await S.nobody.doc(piece)).status, 403, 'no role');
  // an attachment can never declare itself as a web page
  const other = { ...att, fid: crypto.randomUUID() };
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-06_alpha', data: draft([att, { ...other, contentType: 'text/html' }]) }])).status, 403);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-06_alpha', data: draft([att, { ...other, kind: 'html' }]) }])).status, 403);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-06_alpha', data: draft([att, { ...other, fid: '../../x' }]) }])).status, 403);
  assert.equal((await S.hr.commit([{ op: 'set', path: 'subs/2026-06_alpha', data: draft([att, other]) }])).status, 200);
});

test('security: the approval workflow is enforced by the server', async () => {
  const id = 'subs/2026-07_alpha', base = { company: 'alpha', period: '2026-07', values, preparers: [S.hr.user.id], updatedBy: S.hr.user.id };
  const set = (c, data, path = id) => c.commit([{ op: 'set', path, data }]).then(r => r.status);
  const up = (c, data, path = id) => c.commit([{ op: 'update', path, data }]).then(r => r.status);
  assert.equal(await set(S.hr, { ...base, status: 'endorsed', endorsedBy: S.mgr.user.id }), 403, 'HR cannot mark it endorsed by the manager');
  assert.equal(await set(S.hr, { ...base, status: 'approved' }), 403, 'HR cannot mark it approved');
  assert.equal(await set(S.hr, { ...base, status: 'submitted', submittedBy: S.mgr.user.id }), 403, 'submit in your own name');
  assert.equal(await set(S.hr, { ...base, status: 'draft', values: { ...values, total_employees: '<img src=x onerror=alert(1)>' } }), 403, 'figures are numbers');
  assert.equal(await set(S.hr, { ...base, status: 'draft', values: { ...values, band: '<b>ذهبي</b>' } }), 403, 'the band comes from the list');
  assert.equal(await set(S.hr, { ...base, status: 'submitted', submittedBy: S.hr.user.id, values: { ...values, total_employees: '120', band: 'أخضر متوسط' } }), 200);
  assert.equal((await S.hr.doc(id)).data.data.values.total_employees, 120, 'numeric text is stored as a number');
  assert.equal(await up(S.hr, { values: { ...values, total_employees: 999 } }), 403, 'figures are locked while under review');
  assert.equal(await up(S.hr, { status: 'draft' }), 403, 'HR cannot pull it back from review');
  // notes: append-only, each in its writer's own name
  assert.equal(await up(S.hr, { comments: [{ id: 'c1', sec: 'general', by: S.hr.user.id, at: new Date().toISOString(), text: 'ملاحظة' }] }), 200);
  const c1 = (await S.hr.doc(id)).data.data.comments;
  assert.equal(await up(S.mgr, { comments: [{ ...c1[0], text: 'نص آخر' }] }), 403, 'an earlier note cannot be edited');
  assert.equal(await up(S.mgr, { comments: [] }), 403, 'or removed');
  assert.equal(await up(S.mgr, { comments: [...c1, { id: 'c2', by: S.hr.user.id, text: 'باسم غيري' }] }), 403, 'a note in someone else\'s name');
  assert.equal(await up(S.mgr, { comments: [...c1, { id: 'c2', by: S.mgr.user.id, text: 'اطلعت' }] }), 200);
  // the manager endorses or returns in their own name, and cannot touch the figures while doing it
  assert.equal(await up(S.mgr, { status: 'endorsed', endorsedBy: S.mgr.user.id, values: { ...values, total_employees: 1 } }), 403);
  assert.equal(await up(S.mgr, { status: 'approved' }), 403, 'final approval is not the manager\'s');
  assert.equal(await up(S.mgr, { status: 'endorsed', endorsedBy: S.hr.user.id }), 403);
  assert.equal(await up(S.mgr, { status: 'endorsed', endorsedBy: S.mgr.user.id, endorsedAt: new Date().toISOString(), endorseNote: null }), 200);
  assert.equal(await up(S.hr, { status: 'submitted', submittedBy: S.hr.user.id }), 403, 'nothing for HR to change now');
  assert.equal(await up(S.owner, { status: 'approved', reviewedBy: S.owner.user.id }), 200, 'the owner decides');
  // a manager who helped prepare a file cannot endorse it (separation of duties)
  const id2 = 'subs/2026-08_alpha';
  assert.equal(await set(S.hr, { ...base, period: '2026-08', status: 'submitted', submittedBy: S.hr.user.id, preparers: [S.hr.user.id, S.mgr.user.id] }, id2), 200);
  assert.equal(await up(S.mgr, { status: 'endorsed', endorsedBy: S.mgr.user.id }, id2), 403);
  assert.equal(await up(S.mgr, { status: 'returned', reviewedBy: S.mgr.user.id, reviewNote: 'أكمل المرفقات' }, id2), 200);
  // after a return HR fixes and resubmits; what the reviewer wrote stays as written
  assert.equal(await up(S.hr, { status: 'submitted', submittedBy: S.hr.user.id, reviewNote: 'تم' }, id2), 403);
  assert.equal(await up(S.hr, { status: 'submitted', submittedBy: S.hr.user.id, values: { ...values, total_employees: 101 } }, id2), 200);
});

test('security: a file\'s history keeps its entries and new ones are in the writer\'s own name', async () => {
  const id = 'subs/2026-09_alpha', now = () => new Date().toISOString();
  const set = data => S.hr.commit([{ op: 'set', path: id, data: { company: 'alpha', period: '2026-09', status: 'draft', values, ...data } }]).then(r => r.status);
  const mine = { at: now(), by: S.hr.user.id, action: 'حفظ مسودة' };
  assert.equal(await set({ history: [mine] }), 200);
  assert.equal(await set({ history: [mine, { at: now(), by: S.owner.user.id, action: 'اعتماد نهائي' }] }), 403, 'no entries in someone else\'s name');
  assert.equal(await set({ history: [] }), 403, 'earlier entries cannot be removed');
  assert.equal(await set({ history: [{ ...mine, action: 'شيء آخر' }] }), 403, 'or rewritten');
  assert.equal(await set({ history: [mine, { at: '2020-01-01T00:00:00Z', by: S.hr.user.id, action: 'قديم' }] }), 403, 'new entries are stamped now');
  assert.equal(await set({ history: [mine, { at: now(), by: S.hr.user.id, action: 'حفظ مسودة' }] }), 200);
});

test('security: the audit log records who and when from the server', async () => {
  const r = await S.hr.commit([{ op: 'set', path: 'audit/t1_' + crypto.randomUUID(), data: { company: 'alpha', at: '2020-01-01T00:00:00Z', by: S.owner.user.id, action: 'x' } }]);
  assert.equal(r.status, 200);
  const rows = (await S.owner.query('audit')).data.docs.map(d => d.data ?? d).filter(d => d.action === 'x');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].by, S.hr.user.id);
  assert.ok(Date.now() - Date.parse(rows[0].at) < 60000, 'time is the server\'s');
});

test('security: requests that the browser marks as sent from another website are refused', async () => {
  const c = client();
  assert.equal((await c.post('/api/auth/login', { email: 'mgr@test.sa', password: 'Strong2026x' }, { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
  assert.equal((await c.post('/api/auth/login', { email: 'mgr@test.sa', password: 'Strong2026x' }, { 'Sec-Fetch-Site': 'same-origin' })).status, 200);
});

test('security: an action keeps the person who created it', async () => {
  const act = { company: 'alpha', title: 'خطة', owner: S.mgr.user.id, due: '2026-09-01', status: 'open' };
  assert.equal((await S.hr.commit([{ op: 'set', path: 'actions/sec1', data: act }])).status, 200);
  assert.equal((await S.mgr.commit([{ op: 'update', path: 'actions/sec1', data: { createdBy: S.mgr.user.id, status: 'done' } }])).status, 200);
  const a = (await S.hr.doc('actions/sec1')).data.data;
  assert.equal(a.createdBy, S.hr.user.id); assert.equal(a.status, 'done');
});

test('security: exported CSV files never run spreadsheet formulas', async () => {
  await S.owner.commit([{ op: 'set', path: 'approved/2026-09_alpha', data: { company: 'alpha', period: '2026-09', version: 1, values: { total_employees: 10 }, approvedAt: new Date().toISOString(), attachments: [],
    professions: [{ name: '=HYPERLINK("http://evil.example","click")', rate: 0.5, status: 'compliant' }, { name: '-5', rate: 0.1, status: 'compliant' }] } }]);
  const r = await S.owner.get('/api/admin/evidence?period=2026-09&company=alpha');
  assert.equal(r.status, 200);
  const text = zipText(r.data);
  assert.ok(text.includes('HYPERLINK'), 'the profession is in the pack');
  assert.ok(!/(^|,|\n)"?=HYPERLINK/.test(text), 'shown as text, not a formula');
});

test('security: the page policy (CSP) allows exactly our own scripts', async () => {
  const r = await client().get('/login');
  const csp = r.headers.get('content-security-policy') || '';
  for (const part of ["default-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'self'"]) assert.ok(csp.includes(part), part);
  assert.ok(!/script-src[^;]*unsafe-inline/.test(csp), 'no inline scripts other than ours');
  for (const f of fs.readdirSync(path.join(ROOT, 'public')).filter(f => f.endsWith('.html')))
    for (const m of fs.readFileSync(path.join(ROOT, 'public', f), 'utf8').matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi))
      assert.ok(csp.includes("'sha256-" + crypto.createHash('sha256').update(m[1]).digest('base64') + "'"), 'inline script of ' + f + ' is allowed');
  for (const f of fs.readdirSync(path.join(ROOT, 'public')).filter(f => f.endsWith('.html')))
    assert.ok(!/<[^>]+\son[a-z]+\s*=/i.test(fs.readFileSync(path.join(ROOT, 'public', f), 'utf8')), f + ' has no inline event handlers');
  assert.equal(r.headers.get('strict-transport-security'), null, 'no HSTS over plain HTTP');
});

test('security: live updates announce only files the user can see', async () => {
  const ac = new AbortController(), seen = [];
  const r = await fetch(base + '/api/events', { headers: { Cookie: S.hrB.cookie() }, signal: ac.signal });
  const reader = r.body.getReader(), dec = new TextDecoder();
  const reading = (async () => { try { for (;;) { const { value, done } = await reader.read(); if (done) break; seen.push(dec.decode(value)); } } catch (_) {} })();
  await new Promise(res => setTimeout(res, 150));
  await S.hr.commit([{ op: 'update', path: 'subs/2026-06_alpha', data: { values: { ...values, total_employees: 111 } } }]);
  await S.hrB.commit([{ op: 'set', path: 'subs/2026-06_beta', data: { company: 'beta', period: '2026-06', status: 'draft', values } }]);
  await new Promise(res => setTimeout(res, 400)); ac.abort(); await reading;
  const all = seen.join('');
  assert.ok(all.includes('subs/2026-06_beta'), 'own company is announced');
  assert.ok(!all.includes('2026-06_alpha'), 'another company is not');
});

test('security: a new password signs out the other devices; admins change their own password only with the current one', async () => {
  const a = await register('pw@test.sa', 'تغيير كلمة المرور'), b = client();
  assert.equal((await b.post('/api/auth/login', { email: 'pw@test.sa', password: 'Strong2026x' })).status, 200);
  assert.equal((await a.post('/api/auth/password', { current: 'Strong2026x', next: 'Newer2026xy' })).status, 200);
  assert.equal((await a.get('/api/me')).status, 200, 'this device stays signed in');
  assert.equal((await b.get('/api/me')).status, 401, 'the other device is signed out');
  assert.equal((await S.owner.patch('/api/admin/users/' + S.owner.user.id, { password: 'Taken2026xyz' })).status, 400);
  assert.equal((await S.owner.patch('/api/admin/users/' + a.user.id, { password: 'Reset2026xyz' })).status, 200, 'resetting someone else\'s password still works');
});

test('security: push notifications go only to the browsers\' push services', async () => {
  const keys = { p256dh: 'BOr' + 'x'.repeat(60), auth: 'y'.repeat(22) };
  for (const endpoint of ['https://192.168.1.10/push', 'https://localhost:3000/x', 'https://evil.example/fcm.googleapis.com'])
    assert.equal((await S.hr.post('/api/push/subscribe', { subscription: { endpoint, keys } })).status, 400, endpoint);
  assert.equal((await S.hr.post('/api/push/subscribe', { subscription: { endpoint: 'https://fcm.googleapis.com/fcm/send/abc', keys } })).status, 200);
});

test('security: sign-out links from other websites are ignored', async () => {
  const c = client();
  assert.equal((await c.post('/api/auth/login', { email: 'mgr@test.sa', password: 'Strong2026x' })).status, 200);
  await c.get('/logout', { 'Sec-Fetch-Site': 'cross-site' });
  assert.equal((await c.get('/api/me')).status, 200, 'still signed in');
  await c.get('/logout', { 'Sec-Fetch-Site': 'same-origin' });
  assert.equal((await c.get('/api/me')).status, 401, 'the platform\'s own sign-out works');
});

test('security: password-reset links never use the host a request claims', async () => {
  let out = ''; const onOut = d => { out += d; }; server.stdout.on('data', onOut);
  const u = new URL(base), body = JSON.stringify({ email: 'hrb@test.sa' });
  const status = await new Promise((res, rej) => { const q = http.request({ host: u.hostname, port: u.port, path: '/api/auth/forgot', method: 'POST',
    headers: { Host: 'evil.example', 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, r => { r.resume(); res(r.statusCode); }); q.on('error', rej); q.end(body); });
  assert.equal(status, 200);
  assert.ok(await waitFor(async () => /\[mail\] hrb@test\.sa .*\/reset\?token=/.test(out)), 'reset email sent');
  server.stdout.off('data', onOut);
  assert.ok(!out.includes('evil.example'), 'the link points at the platform, not at the claimed host');
});

test('security: a password-reset link does not skip 2FA', async () => {
  let out = ''; const onOut = d => { out += d; }; server.stdout.on('data', onOut);
  assert.equal((await client().post('/api/auth/forgot', { email: 'admin2@test.sa' })).status, 200);
  assert.ok(await waitFor(async () => /\[mail\] admin2@test\.sa .*\/reset\?token=([\w-]+)/.test(out)), 'reset email sent');
  server.stdout.off('data', onOut);
  const token = out.match(/\[mail\] admin2@test\.sa .*\/reset\?token=([\w-]+)/)[1];
  const c = client();
  const r = await c.post('/api/auth/reset', { token, password: 'Fresh2026xyz' });
  assert.equal(r.status, 200);
  assert.equal(r.data.need2fa, true);
  assert.equal((await c.get('/api/me')).status, 401, 'no session from the email link alone');
  assert.equal((await c.post('/api/auth/2fa', { ticket: r.data.ticket, code: totp(S.admin2Secret, 1) })).status, 200);
  assert.equal((await c.get('/api/me')).status, 200);
});

test('security: wrong 2FA codes are limited per account, not per sign-in', async () => {
  let last = 0;
  for (let round = 0; round < 2; round++) {
    const c = client();
    const t = (await c.post('/api/auth/login', { email: 'admin2@test.sa', password: 'Fresh2026xyz' })).data.ticket;
    for (let i = 0; i < 5; i++) last = (await c.post('/api/auth/2fa', { ticket: t, code: '000000' })).status;
  }
  assert.equal(last, 429, 'the 10th wrong code locks the second step');
  const c = client();
  const t = (await c.post('/api/auth/login', { email: 'admin2@test.sa', password: 'Fresh2026xyz' })).data.ticket;
  assert.equal((await c.post('/api/auth/2fa', { ticket: t, code: totp(S.admin2Secret) })).status, 429, 'a new ticket does not bring new guesses');
  assert.equal((await c.get('/api/me')).status, 401);
});

/* ---------- backups and keep-alive ---------- */
const runNode = (args, env = {}) => require('node:child_process').spawnSync(process.execPath, ['--disable-warning=ExperimentalWarning', ...args],
  { cwd: ROOT, env: { ...process.env, DATA_DIR: dataDir, ...env }, encoding: 'utf8' });

test('keep-alive: /healthz answers without signing in', async () => {
  const r = await client().get('/healthz');
  assert.equal(r.status, 200);
  assert.deepEqual(r.data, { ok: true });
});

test('backups: the cron script makes a checked backup while the server runs', async () => {
  const before = (await S.owner.get('/api/admin/system')).data.backups.length;
  const r = runNode(['scripts/backup.js']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Backup OK: platform-/);
  const after = (await S.owner.get('/api/admin/system')).data;
  assert.equal(after.backups.length, before + 1);
  assert.equal(after.totpKey, 'file');
  // the copy opens and holds the accounts
  const { DatabaseSync } = require('node:sqlite');
  const d = new DatabaseSync(path.join(after.backupDir, after.backups[0].name), { readOnly: true });
  assert.ok(d.prepare('SELECT COUNT(*) AS n FROM users').get().n >= 3);
  d.close();
  // --if-needed: today's backup exists, so nothing new and no output
  const again = runNode(['scripts/backup.js', '--if-needed']);
  assert.equal(again.status, 0);
  assert.equal(again.stdout.trim(), '');
  assert.equal((await S.owner.get('/api/admin/system')).data.backups.length, before + 1);
});

test('backups: full download is a ZIP with the database, and is remembered', async () => {
  const sys = (await S.owner.get('/api/admin/system')).data;
  assert.equal(sys.lastDownload, null);
  const name = sys.backups[0].name;
  assert.equal((await S.hr.get('/api/admin/backups/' + name + '?full=1')).status, 403);
  const r = await S.owner.get('/api/admin/backups/' + name + '?full=1');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-disposition'), /hcm-backup-.*\.zip/);
  const z = r.data, db = fs.readFileSync(path.join(sys.backupDir, name));
  assert.equal(z.readUInt32LE(0), 0x04034b50);
  assert.equal(z.toString('utf8', 30, 30 + z.readUInt16LE(26)), 'platform.db');
  assert.ok(z.subarray(30 + 11, 30 + 11 + db.length).equals(db), 'the database is inside unchanged');
  assert.equal(z.readUInt32LE(14), require('node:zlib').crc32(db) >>> 0);
  assert.equal(z.readUInt32LE(z.length - 22), 0x06054b50);
  const after = (await S.owner.get('/api/admin/system')).data;
  assert.ok(after.lastDownload && after.lastDownload.by === S.owner.user.id);
});

test('unknown API addresses answer 404 JSON, not the sign-in page', async () => {
  const r = await S.owner.get('/api/no-such-thing');
  assert.equal(r.status, 404);
  assert.deepEqual(r.data, { error: 'not found' });
});

test('2FA key: pasting totp.key into TOTP_KEY keeps every code working', async () => {
  // work on a restored copy, as after moving servers: backup file + key, no totp.key in the folder
  const sys = (await S.owner.get('/api/admin/system')).data;
  const moved = fs.mkdtempSync(path.join(os.tmpdir(), 'hcm-moved-'));
  fs.copyFileSync(path.join(sys.backupDir, sys.backups[0].name), path.join(moved, 'platform.db'));
  const key = fs.readFileSync(path.join(dataDir, 'totp.key'), 'utf8').trim();
  const probe = `const sec = require('./src/security'); const { db } = require('./src/db');
    const u = db.prepare("SELECT id, totp_secret FROM users WHERE email = 'admin2@test.sa'").get();
    console.log(JSON.stringify({ src: sec.KEY_SOURCE, ok: sec.verifyTotp(u.totp_secret, process.argv[1], u.id), sealed: u.totp_secret }));`;
  const go = (code, env) => { const r = runNode(['-e', probe, code], { DATA_DIR: moved, LOG_TO_FILE: 'false', ...env }); assert.equal(r.status, 0, r.stderr); return { ...JSON.parse(r.stdout.trim().split('\n').pop()), err: r.stderr }; };
  const a = go(totp(S.admin2Secret), { TOTP_KEY: key });
  assert.equal(a.src, 'env');
  assert.equal(a.ok, true, 'the code still works with the key in TOTP_KEY');
  assert.ok(!fs.existsSync(path.join(moved, 'totp.key')), 'no new key file is made when TOTP_KEY is set');
  // a wrong key cannot open the secrets, and says so
  const b = go(totp(S.admin2Secret, -1), { TOTP_KEY: 'f'.repeat(64) });
  assert.equal(b.ok, false);
  assert.match(b.err, /cannot be opened with the current key/);
  fs.rmSync(moved, { recursive: true, force: true });
});

// keep last: it uses up this address's allowance
test('security: one address is slowed down after many failed sign-ins and sign-ups', async () => {
  let blocked = 0;
  for (let i = 0; i < 25; i++) if ((await client().post('/api/auth/login', { email: 'guess' + i + '@test.sa', password: 'Wrong2026x' })).status === 429) blocked++;
  assert.ok(blocked >= 4, blocked + ' of 25 blocked');
  let refused = 0;
  for (let i = 0; i < 12; i++) if ((await client().post('/api/auth/register', { email: 'bulk' + i + '@test.sa', name: 'حساب ' + i, password: 'Strong2026x' })).status === 429) refused++;
  assert.ok(refused > 0, 'sign-ups from one address are limited');
});
