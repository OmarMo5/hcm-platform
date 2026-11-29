'use strict';
// Live updates to open pages over Server-Sent Events.
const clients = new Set();
function add(res, userId) { const c = { res, userId }; clients.add(c); return () => clients.delete(c); }
function broadcast(paths) {
  if (!paths.length || !clients.size) return;
  const { db } = require('./db'), rules = require('./rules');
  const row = db.prepare("SELECT data FROM docs WHERE path = 'config/app'").get(), config = row ? JSON.parse(row.data) : {};
  const companyOf = p => (p.match(/^(?:subs|approved|approvedVersions)\/\d{4}-\d{2}_(.+?)(?:_v\d+)?$/) || [])[1];
  const ctxs = new Map();
  for (const c of clients) {
    if (!ctxs.has(c.userId)) { const u = db.prepare('SELECT * FROM users WHERE id = ?').get(c.userId); ctxs.set(c.userId, u ? rules.context(u, config) : null); }
    const ctx = ctxs.get(c.userId); if (!ctx) continue;
    const mine = paths.filter(p => { const co = companyOf(p); return !co || ctx.canView(co); });
    if (mine.length) c.res.write(`data: ${JSON.stringify({ paths: mine })}\n\n`);
  }
}
function sendTo(userIds, payload) {
  const set = new Set(userIds), msg = `data: ${JSON.stringify(payload)}\n\n`;
  for (const c of clients) if (set.has(c.userId)) c.res.write(msg);
}
setInterval(() => { for (const c of clients) c.res.write(': ping\n\n'); }, 25000).unref();
module.exports = { add, broadcast, sendTo };
