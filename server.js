'use strict';
require('./src/env'); // Node version check + .env for hosts that start `node server.js` directly
// Running without a console window (as a Windows service), messages also go to data/logs/server.log.
if (!process.stdout.isTTY && process.env.LOG_TO_FILE !== 'false') {
  const fs0 = require('fs'), path0 = require('path');
  const dir = path0.join(process.env.DATA_DIR || path0.join(__dirname, 'data'), 'logs');
  try {
    fs0.mkdirSync(dir, { recursive: true });
    const file = path0.join(dir, 'server.log');
    try { if (fs0.statSync(file).size > 5 * 1024 * 1024) fs0.renameSync(file, file + '.1'); } catch (_) {}
    const out = fs0.createWriteStream(file, { flags: 'a' });
    for (const k of ['log', 'warn', 'error']) {
      const orig = console[k].bind(console);
      console[k] = (...a) => { orig(...a); out.write(new Date().toISOString() + ' ' + a.map(x => x instanceof Error ? x.stack : typeof x === 'string' ? x : JSON.stringify(x)).join(' ') + '\n'); };
    }
  } catch (_) {}
}
const path = require('path');
const fs = require('fs');
const express = require('express');
const { db, UPLOAD_DIR } = require('./src/db');
const auth = require('./src/auth');
const { router } = require('./src/api');
const notify = require('./src/notify');
const backup = require('./src/backup');
const tls = require('./src/tls');
const errlog = require('./src/errlog');

const PORT = Number(process.env.PORT || 3000);
const PUBLIC = path.join(__dirname, 'public');
// Asset id the frontend uses for the group logo in the top bar.
const BRAND_LOGO_ID = '7fae0a00b834aa5a9877625477c61cb8';

const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : process.env.TRUST_PROXY);

// Content-Security-Policy: scripts only from the platform itself (plus the exact inline scripts of our own pages)
// Browsers hash inline scripts with line endings normalized to LF, so a page saved with Windows (CRLF) endings must be hashed the same way.
const inlineScriptHashes = [...new Set(fs.readdirSync(PUBLIC).filter(f => f.endsWith('.html')).flatMap(f =>
  [...fs.readFileSync(path.join(PUBLIC, f), 'utf8').matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m => "'sha256-" + require('crypto').createHash('sha256').update(m[1].replace(/\r\n?/g, '\n')).digest('base64') + "'")))];
const CSP = ["default-src 'self'", "script-src 'self' " + inlineScriptHashes.join(' '), "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com", "img-src 'self' data: blob:", "frame-src 'self' blob:", "worker-src 'self'", "connect-src 'self'",
  "manifest-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"].join('; ');
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP);
  // HSTS only with an official certificate (with the built-in self-signed one it would lock people out)
  if (req.secure && process.env.HTTPS_CERT) res.setHeader('Strict-Transport-Security', 'max-age=15552000');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// CSRF guard: state-changing requests must come from our own origin.
app.use((req, res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  // browsers label requests sent by other websites; refuse them even when no Origin header is sent
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).json({ error: 'bad origin' });
  const origin = req.headers.origin;
  if (origin) {
    let host = null;
    try { host = new URL(origin).host; } catch (_) {}
    if (host !== req.headers.host) return res.status(403).json({ error: 'bad origin' });
  }
  next();
});

// Keep-alive / health check for a cron job or monitor (no data, no session needed).
// On cPanel, calling it every few minutes keeps the app from being stopped when idle,
// so daily backups, reminders and scheduled reports run on time.
app.get('/healthz', (_req, res) => { res.setHeader('Cache-Control', 'no-store'); res.json({ ok: true }); });

app.use(auth.attachUser);
app.use('/api', router);
// Unknown API addresses answer with a clear 404 instead of the sign-in page.
app.use('/api', (_req, res) => res.status(404).json({ error: 'not found' }));

// Brand logo: public so it can appear on the sign-in page too.
const brandLogo = () => ['logo.png', 'logo.jpg', 'logo.webp', 'logo.svg'].map(f => path.join(PUBLIC, f)).find(f => fs.existsSync(f));
// built-in logo files; ?theme=dark picks <name>-dark.* when it exists (light lettering for the dark theme)
const logoFile = (dir, name, dark) => [...(dark ? [name + '-dark'] : []), name].flatMap(n => ['png', 'svg', 'jpg', 'webp'].map(ext => path.join(dir, n + '.' + ext))).find(f => fs.existsSync(f));
app.get('/_blob/' + BRAND_LOGO_ID, (req, res) => res.sendFile(logoFile(path.join(PUBLIC, 'logos'), 'holding', req.query.theme === 'dark') || brandLogo()));
app.get('/brand-logo', (_req, res) => res.sendFile(brandLogo()));
app.get('/brand-logo-dark', (_req, res) => res.sendFile(logoFile(PUBLIC, 'logo-dark') || brandLogo()));

// Built-in company logos referenced by the default company list. Put the real
// files in public/logos/<company-key>.png|svg|jpg|webp to replace the placeholder.
const DEFAULT_LOGOS = {
  '94ba595883f3332eeda2d64c148724d1': 'contracting',
  'a23dd6e6a91ed5064eca9c0cffd62a58': 'trading',
  '88aefc5e8cf7311e57df8031717c2a86': 'logistics',
  '3e796898106d4e959e7b360bf42931f9': 'tech'
};
const companyLogo = (key, dark) => logoFile(path.join(PUBLIC, 'logos'), key, dark) || path.join(PUBLIC, 'logos', 'placeholder.svg');

// Uploaded assets (company logos) — signed-in users only.
app.get('/_blob/:id', (req, res) => {
  if (!req.user) return res.status(401).end();
  if (!/^[a-f0-9]{32}$/.test(req.params.id)) return res.status(404).end();
  if (DEFAULT_LOGOS[req.params.id]) return res.sendFile(companyLogo(DEFAULT_LOGOS[req.params.id], req.query.theme === 'dark'));
  const row = db.prepare('SELECT content_type FROM assets WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).end();
  res.setHeader('Content-Type', row.content_type);
  res.setHeader('Cache-Control', 'private, max-age=86400');
  if (row.content_type === 'image/svg+xml') res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'");
  res.sendFile(path.join(UPLOAD_DIR, req.params.id));
});

const noStore = res => res.setHeader('Cache-Control', 'no-store');
app.get(['/login', '/register', '/reset'], (req, res) => {
  if (req.user) return res.redirect('/');
  noStore(res);
  res.sendFile(path.join(PUBLIC, 'login.html'));
});
app.get('/logout', (req, res) => {
  // a link on another website must not sign people out
  const site = req.headers['sec-fetch-site'];
  if (!site || site === 'same-origin' || site === 'none') { auth.destroySession(req.sessionToken); auth.clearSessionCookie(req, res); }
  res.redirect('/login');
});
app.get(['/', '/index.html'], (req, res) => {
  if (!req.user) return res.redirect('/login');
  noStore(res);
  res.sendFile(path.join(PUBLIC, 'index.html'));
});
// Scripts and styles are revalidated on every load so updates reach browsers immediately.
app.use(express.static(PUBLIC, { index: false, maxAge: '1h', setHeaders: (res, file) => { if (/\.(js|css|html|webmanifest)$/.test(file)) res.setHeader('Cache-Control', 'no-cache'); } }));
app.use((_req, res) => res.redirect('/'));

// Unexpected errors are recorded in the error log (Admin → System) instead of failing silently.
app.use((err, req, res, _next) => {
  errlog.log('server', err.message || String(err), err.stack, req.user?.id, req.originalUrl);
  if (!res.headersSent) res.status(500).json({ error: 'server error' });
});
process.on('unhandledRejection', e => errlog.log('server', 'Unhandled: ' + (e?.message || e), e?.stack));
process.on('uncaughtException', e => { errlog.log('server', 'Uncaught: ' + e.message, e.stack); console.error(e); });

const HTTPS = process.env.HTTPS === 'true';
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 3443);
function banner(proto, port) {
  console.log(`HCM compliance platform listening on ${proto}://localhost:${port}`);
  console.log('');
  console.log('  On this computer:      ' + proto + '://localhost:' + port);
  const lan = tls.lanIPs();
  for (const ip of lan) console.log('  On the same network:   ' + proto + '://' + ip + ':' + port);
  if (!lan.length) console.log('  (No network connection found — connect to Wi-Fi to share the link.)');
  if (proto === 'https') console.log('  First visit on each device: the browser warns about the certificate — choose Advanced, then Proceed.');
  console.log('');
  if (auth.userCount() === 0) console.log('No accounts yet — the first account registered at /register becomes the platform owner.');
}
// A port already in use usually means the platform is already running in another window.
function portBusy(port, main) {
  return err => {
    if (err.code !== 'EADDRINUSE') throw err;
    if (!main) {
      console.warn(`  Note: port ${port} is in use (is start.bat still open?), so http://…:${port} will not redirect to https. Use the https link above.`);
      console.warn(`  ملاحظة: المنفذ ${port} مستخدم (ربما ما زالت نافذة start.bat مفتوحة)، فلن يتحول الرابط العادي إلى https. استخدم رابط https أعلاه.\n`);
      return;
    }
    console.error(`\n  Port ${port} is already in use — the platform is probably already running in another window.`);
    console.error(`  المنفذ ${port} مستخدم: المنصة تعمل غالبًا في نافذة أخرى. أغلق النافذة الأخرى ثم شغّل من جديد،`);
    console.error('  أو افتح الرابط من النافذة التي تعمل. ولا تشغّل start.bat و start-https.bat معًا.\n');
    process.exit(1);
  };
}
if (HTTPS) {
  require('https').createServer(tls.load(), app).on('error', portBusy(HTTPS_PORT, true))
    .listen(HTTPS_PORT, '0.0.0.0', () => banner('https', HTTPS_PORT));
  // Plain http on PORT only redirects to https.
  require('http').createServer((req, res) => {
    const host = (req.headers.host || 'localhost').replace(/:\d+$/, '');
    res.writeHead(301, { Location: `https://${host}:${HTTPS_PORT}${req.url}` }); res.end();
  }).on('error', portBusy(PORT, false)).listen(PORT, '0.0.0.0');
} else {
  app.listen(PORT, '0.0.0.0', () => banner('http', PORT)).on('error', portBusy(PORT, true));
}
// Clean shutdown (service stop, host restart, Ctrl+C) is handled in src/db.js, which folds the
// write-ahead log back into platform.db and closes it before exiting.

notify.startScheduler();
backup.startScheduler();
require('./src/exports').startScheduler();
