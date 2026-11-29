'use strict';
// Web push notifications (phones and desktops). VAPID keys are created once in DATA_DIR/vapid.json.
const fs = require('fs');
const path = require('path');
const webpush = require('web-push');
const { db, DATA_DIR } = require('./db');

db.exec(`CREATE TABLE IF NOT EXISTS push_subs (
  endpoint TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, keys TEXT NOT NULL, ua TEXT, created_at TEXT NOT NULL)`);
const KEYFILE = path.join(DATA_DIR, 'vapid.json');
let keys;
try { keys = JSON.parse(fs.readFileSync(KEYFILE, 'utf8')); } catch (_) { keys = webpush.generateVAPIDKeys(); fs.writeFileSync(KEYFILE, JSON.stringify(keys), { mode: 0o600 }); }
webpush.setVapidDetails('mailto:' + (process.env.PUSH_CONTACT || process.env.SMTP_FROM?.match(/[^<\s]+@[^>\s]+/)?.[0] || 'hcm-platform@localhost'), keys.publicKey, keys.privateKey);

const publicKey = () => keys.publicKey;
function subscribe(userId, sub, ua) {
  if (!sub?.endpoint || !/^https:\/\//.test(sub.endpoint) || !sub.keys?.p256dh || !sub.keys?.auth) throw new Error('bad subscription');
  // only the browsers' push services, so the server never sends requests into the local network
  let host = ''; try { host = new URL(sub.endpoint).hostname; } catch (_) {}
  if (!/(^|\.)(fcm\.googleapis\.com|android\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com)$/.test(host)) throw new Error('unknown push service');
  // at most 10 devices per person: the oldest make room
  db.prepare('DELETE FROM push_subs WHERE user_id = ? AND endpoint != ? AND endpoint NOT IN (SELECT endpoint FROM push_subs WHERE user_id = ? ORDER BY created_at DESC LIMIT 9)').run(userId, sub.endpoint, userId);
  db.prepare(`INSERT INTO push_subs (endpoint, user_id, keys, ua, created_at) VALUES (?, ?, ?, ?, ?)
              ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, keys = excluded.keys, ua = excluded.ua`)
    .run(sub.endpoint, userId, JSON.stringify(sub.keys), String(ua || '').slice(0, 200), new Date().toISOString());
}
const unsubscribe = (userId, endpoint) => db.prepare('DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?').run(endpoint, userId);
const count = userId => db.prepare('SELECT COUNT(*) n FROM push_subs WHERE user_id = ?').get(userId).n;
async function send(userIds, payload) {
  const rows = userIds.length ? db.prepare(`SELECT * FROM push_subs WHERE user_id IN (${userIds.map(() => '?').join(',')})`).all(...userIds) : [];
  await Promise.all(rows.map(async r => {
    try { await webpush.sendNotification({ endpoint: r.endpoint, keys: JSON.parse(r.keys) }, JSON.stringify(payload), { TTL: 86400 }); }
    catch (e) { if (e.statusCode === 404 || e.statusCode === 410) db.prepare('DELETE FROM push_subs WHERE endpoint = ?').run(r.endpoint); }
  }));
}
module.exports = { publicKey, subscribe, unsubscribe, count, send };
