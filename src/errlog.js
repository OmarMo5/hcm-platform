'use strict';
// Error log shown in Admin → System. Keeps the latest 500 entries.
const { db } = require('./db');
db.exec(`CREATE TABLE IF NOT EXISTS error_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, source TEXT NOT NULL, message TEXT NOT NULL,
  detail TEXT, user_id TEXT, url TEXT)`);
let recent = 0;
setInterval(() => { recent = 0; }, 60000).unref();
function log(source, message, detail, userId, url) {
  try {
    if (++recent > 120) return; // avoid flooding during a burst
    db.prepare('INSERT INTO error_log (at, source, message, detail, user_id, url) VALUES (?, ?, ?, ?, ?, ?)')
      .run(new Date().toISOString(), source, String(message).slice(0, 500), detail ? String(detail).slice(0, 4000) : null, userId || null, url ? String(url).slice(0, 300) : null);
    db.prepare('DELETE FROM error_log WHERE id <= (SELECT MAX(id) - 500 FROM error_log)').run();
  } catch (_) {}
}
// Server-side messages written with console.error also go to the log.
const original = console.error.bind(console);
console.error = (...args) => {
  original(...args);
  const text = args.map(a => a instanceof Error ? a.message : typeof a === 'string' ? a : JSON.stringify(a)).join(' ');
  const err = args.find(a => a instanceof Error);
  if (text.trim()) log('server', text, err?.stack);
};
const list = (limit = 100) => db.prepare('SELECT e.*, u.name AS user_name FROM error_log e LEFT JOIN users u ON u.id = e.user_id ORDER BY e.id DESC LIMIT ?').all(limit);
const clear = () => db.prepare('DELETE FROM error_log').run();
module.exports = { log, list, clear };
