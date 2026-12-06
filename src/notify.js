'use strict';
// In-app notifications (bell) + optional email, generated on the server from data changes and a schedule.
const { db } = require('./db');
const events = require('./events');
const mailer = require('./mailer');
const rules = require('./rules');

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const periodLabel = p => { const [y, m] = String(p).split('-'); return (MONTHS[+m - 1] || m) + ' ' + y; };
const getConfig = () => { const r = db.prepare("SELECT data FROM docs WHERE path = 'config/app'").get(); return r ? JSON.parse(r.data) : null; };
const coName = (cfg, k) => (cfg?.companies || []).find(c => c.key === k)?.name || k;
const owners = cfg => [...new Set([...db.prepare("SELECT id FROM users WHERE role = 'owner' AND disabled = 0").all().map(r => r.id), ...(cfg?.admins || [])])];
const team = (cfg, k) => { const a = rules.accessMap(cfg)[k] || {}; return { managers: a.managers || [], hr: a.hr || [] }; };

function notify(userIds, { kind, title, body, link }, exclude) {
  const ids = [...new Set(userIds)].filter(id => id && id !== exclude);
  if (!ids.length) return;
  const users = db.prepare(`SELECT id, email, disabled, prefs FROM users WHERE id IN (${ids.map(() => '?').join(',')})`).all(...ids).filter(u => !u.disabled);
  const now = new Date().toISOString();
  const ins = db.prepare('INSERT INTO notifications (user_id, kind, title, body, link, created_at) VALUES (?, ?, ?, ?, ?, ?)');
  for (const u of users) ins.run(u.id, kind, title, body || '', link || '', now);
  events.sendTo(users.map(u => u.id), { notify: true });
  // push to installed apps / browsers that subscribed (unless switched off in preferences)
  const pushTo = users.filter(u => { let pr = {}; try { pr = JSON.parse(u.prefs || '{}'); } catch (_) {} return pr.push !== false; }).map(u => u.id);
  if (pushTo.length) require('./push').send(pushTo, { title, body: body || '', url: '/' + (link ? '#' + link : ''), tag: kind + ':' + (link || '') }).catch(() => {});
  if (mailer.enabled()) {
    const url = mailer.appUrl() ? mailer.appUrl() + '/' + (link ? '#' + link : '') : null;
    for (const u of users) {
      let pr = {}; try { pr = JSON.parse(u.prefs || '{}'); } catch (_) {}
      if (pr.email && pr.email[kind] === false) continue;
      if (pr.digest) db.prepare('INSERT INTO digest_queue (user_id, title, body, link, created_at) VALUES (?, ?, ?, ?, ?)').run(u.id, title, body || '', link || '', now);
      else mailer.send(u.email, title, body || '', url, 'فتح الملف في المنصة');
    }
  }
}

/** Called after a successful commit with the changes it made. */
function onChanges(actor, changes) {
  let cfg;
  try {
    for (const c of changes) {
      const [col, id] = c.path.split('/');
      if (col === 'actions') {
        cfg = cfg || getConfig();
        const a = c.next, prev = c.prev;
        if (a) {
          const co = coName(cfg, a.company), link = 'co-' + a.company + '/actions';
          if (a.owner && a.owner !== prev?.owner) notify([a.owner], { kind: 'action', title: 'أُسند إليك إجراء تصحيحي · ' + co, body: a.title + (a.due ? ' · الاستحقاق ' + a.due : ''), link }, actor.id);
          if (prev && a.status !== prev.status && ['done', 'cancelled'].includes(a.status)) notify([a.createdBy, a.owner], { kind: 'action', title: (a.status === 'done' ? 'اكتمل إجراء تصحيحي · ' : 'أُلغي إجراء تصحيحي · ') + co, body: a.title, link }, actor.id);
          const newUpd = (a.updates || []).slice((prev?.updates || []).length);
          if (prev && newUpd.length) notify([a.createdBy, a.owner], { kind: 'action', title: 'تحديث على إجراء تصحيحي · ' + co, body: a.title + ' — ' + String(newUpd[newUpd.length - 1].text || '').slice(0, 120), link }, actor.id);
        }
        continue;
      }
      const newNotes = col === 'subs' && c.next ? (c.next.comments || []).slice((c.prev?.comments || []).length) : [];
      if (newNotes.length) {
        cfg = cfg || getConfig();
        const k = c.next.company, t = team(cfg, k), thread = c.next.comments || [];
        const SEC = { qiwa: 'قوى', professions: 'توطين المهن', mudad: 'مدد', gosi: 'التأمينات الاجتماعية', muqeem: 'مقيم', chi: 'الضمان الصحي', hadaf: 'هدف', certs: 'الشهادات', summary: 'الملف' };
        const reviewersOwn = c.next.status === 'endorsed' || (c.next.status === 'submitted' && !t.managers.length) ? owners(cfg) : [];
        for (const n of newNotes) {
          const who = db.prepare('SELECT name FROM users WHERE id = ?').get(n.by)?.name || '';
          const to = [...t.hr, ...(c.next.preparers || []), c.next.submittedBy, ...t.managers, ...thread.map(x => x.by), ...reviewersOwn];
          notify(to, { kind: 'comment', title: 'ملاحظة على ملف ' + coName(cfg, k) + ' · ' + (SEC[n.sec] || n.sec), body: who + ': ' + String(n.text).slice(0, 140),
            link: 'co-' + k + '/monthly/' + c.next.period + (n.sec && n.sec !== 'summary' ? '/' + n.sec : '') }, n.by);
        }
      }
      if (col === 'subs' && c.next && c.next.status !== c.prev?.status) {
        cfg = cfg || getConfig();
        const k = c.next.company, p = c.next.period, co = coName(cfg, k), t = team(cfg, k), link = 'co-' + k + '/monthly/' + p;
        const who = db.prepare('SELECT name FROM users WHERE id = ?').get(actor.id)?.name || '';
        if (c.next.status === 'submitted') {
          const to = t.managers.length ? t.managers : owners(cfg);
          notify(to, { kind: 'submitted', title: 'ملف ' + co + ' بانتظار اعتمادك', body: periodLabel(p) + ' · أرسله ' + who, link }, actor.id);
        } else if (c.next.status === 'endorsed') {
          notify(owners(cfg), { kind: 'endorsed', title: 'ملف ' + co + ' جاهز للاعتماد النهائي', body: periodLabel(p) + ' · اعتمده مدير الشركة ' + who, link }, actor.id);
        } else if (c.next.status === 'returned') {
          const to = [...t.hr, ...(c.next.preparers || []), c.next.submittedBy];
          notify(to, { kind: 'returned', title: 'أُعيد ملف ' + co + ' للتعديل', body: periodLabel(p) + (c.next.reviewNote ? ' · ' + c.next.reviewNote : ''), link }, actor.id);
        }
      } else if (col === 'approved' && c.next && !c.prev && !c.next.sample) {
        cfg = cfg || getConfig();
        const k = c.next.company, t = team(cfg, k);
        const sub = db.prepare('SELECT data FROM docs WHERE path = ?').get('subs/' + id);
        const preparers = sub ? JSON.parse(sub.data).preparers || [] : [];
        notify([...t.hr, ...t.managers, ...preparers], { kind: 'approved', title: 'اعتُمد ملف ' + coName(cfg, k) + ' نهائيًا', body: periodLabel(c.next.period) + ' · الإصدار ' + (c.next.version || 1), link: 'co-' + k + '/monthly/' + c.next.period }, actor.id);
      }
    }
  } catch (e) { console.error('[notify]', e); }
}

/* ---------- scheduled reminders ---------- */
const once = key => db.prepare('INSERT OR IGNORE INTO notif_keys (key, created_at) VALUES (?, ?)').run(key, new Date().toISOString()).changes > 0;
const dayDiff = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(new Date().toDateString())) / 86400000);
function reminders() {
  try {
    const cfg = getConfig();
    if (!cfg || !(cfg.companies || []).length) return;
    const now = new Date(), prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const P = prev.getFullYear() + '-' + String(prev.getMonth() + 1).padStart(2, '0');
    const left = dayDiff(new Date(now.getFullYear(), now.getMonth(), cfg.deadlineDay || 5));
    for (const co of cfg.companies) {
      const t = team(cfg, co.key);
      // submission deadline
      if ([3, 1, 0].includes(left)) {
        const sub = db.prepare('SELECT data FROM docs WHERE path = ?').get('subs/' + P + '_' + co.key);
        const approved = db.prepare('SELECT 1 FROM docs WHERE path = ?').get('approved/' + P + '_' + co.key);
        const st = sub ? JSON.parse(sub.data).status : 'none';
        if (!approved && !['submitted', 'endorsed'].includes(st) && once(`deadline:${co.key}:${P}:${left}`))
          notify(t.hr, { kind: 'deadline', title: 'تذكير: آخر موعد لإرسال ملف ' + co.name, body: (left === 0 ? 'اليوم آخر موعد لإرسال بيانات ' : 'باقي ' + left + (left === 1 ? ' يوم' : ' أيام') + ' على آخر موعد لإرسال بيانات ') + periodLabel(P), link: 'co-' + co.key + '/monthly/' + P });
      }
      // certificates from the latest approved file
      const last = db.prepare("SELECT data FROM docs WHERE collection = 'approved' AND company = ? ORDER BY json_extract(data, '$.period') DESC LIMIT 1").get(co.key);
      for (const c of last ? JSON.parse(last.data).certificates || [] : []) {
        if (!c.expiry_date) continue;
        const d = dayDiff(new Date(c.expiry_date + 'T00:00:00'));
        const bucket = d <= 0 ? 0 : d <= 7 ? 7 : d <= 30 ? 30 : null;
        if (bucket == null || !once(`cert:${co.key}:${c.certificate}:${c.expiry_date}:${bucket}`)) continue;
        notify([...t.hr, ...owners(cfg)], { kind: 'cert', title: c.certificate + ' لـ' + co.name + (d < 0 ? ' منتهية' : d === 0 ? ' تنتهي اليوم' : ' تنتهي خلال ' + d + ' يوم'),
          body: 'تاريخ الانتهاء ' + c.expiry_date + ' · ' + (c.platform || ''), link: 'co-' + co.key });
      }
    }
  } catch (e) { console.error('[reminders]', e); }
}
function obligationsAndExpiries() {
  try {
    const cfg = getConfig(); if (!cfg) return;
    const now = new Date(), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), ym = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    const obs = cfg.obligations || [{ id: 'gosi', name: 'سداد اشتراكات التأمينات الاجتماعية', day: 15 }, { id: 'wps', name: 'رفع ملف حماية الأجور في مدد', day: 10 }];
    for (const o of obs) {
      const left = Math.min(o.day, dim) - now.getDate();
      if (![3, 0].includes(left)) continue;
      for (const co of cfg.companies || []) {
        if (o.companies?.length && !o.companies.includes(co.key)) continue;
        if (!once('ob:' + o.id + ':' + co.key + ':' + ym + ':' + left)) continue;
        notify(team(cfg, co.key).hr, { kind: 'obligation', title: (left ? 'بعد 3 أيام: ' : 'اليوم: ') + o.name, body: co.name, link: 'calendar' });
      }
    }
    if (!cfg.features?.expiries) return;
    for (const r of db.prepare("SELECT data FROM docs WHERE collection = 'expiries'").all()) {
      const x = JSON.parse(r.data); if (!x.expiry) continue;
      const d = dayDiff(new Date(x.expiry + 'T00:00:00')), bucket = d <= 0 ? 0 : d <= 7 ? 7 : d <= 30 ? 30 : null;
      if (bucket == null || !once('exp:' + x.id + ':' + x.expiry + ':' + bucket)) continue;
      const kind = { iqama: 'إقامة', permit: 'رخصة عمل', visa: 'تأشيرة' }[x.type] || 'وثيقة';
      notify(team(cfg, x.company).hr, { kind: 'expiry', title: kind + ' ' + x.name + (d < 0 ? ' منتهية' : d === 0 ? ' تنتهي اليوم' : ' تنتهي خلال ' + d + ' يوم'), body: coName(cfg, x.company) + ' · ' + x.expiry, link: 'co-' + x.company + '/expiries' });
    }
  } catch (e) { console.error('[obligations]', e); }
}
function overdueActions() {
  try {
    const cfg = getConfig(), today = new Date().toISOString().slice(0, 10);
    for (const r of db.prepare("SELECT data FROM docs WHERE collection = 'actions'").all()) {
      const a = JSON.parse(r.data);
      if (!a.due || a.due >= today || !['open', 'progress'].includes(a.status)) continue;
      const week = Math.floor(Date.now() / (7 * 86400000));
      if (!once('overdue:' + a.id + ':' + week)) continue;
      notify([a.owner, a.createdBy], { kind: 'action', title: 'إجراء تصحيحي متأخر · ' + coName(cfg, a.company), body: a.title + ' · كان مستحقًا ' + a.due, link: 'co-' + a.company + '/actions' });
    }
  } catch (e) { console.error('[actions]', e); }
}
function digests() {
  try {
    if (!mailer.enabled() || new Date().getHours() < 8) return;
    const today = new Date().toISOString().slice(0, 10);
    for (const { user_id } of db.prepare('SELECT DISTINCT user_id FROM digest_queue').all()) {
      if (!once('digest:' + user_id + ':' + today)) continue;
      const u = db.prepare('SELECT email, disabled FROM users WHERE id = ?').get(user_id);
      const items = db.prepare('SELECT * FROM digest_queue WHERE user_id = ? ORDER BY id').all(user_id);
      db.prepare('DELETE FROM digest_queue WHERE user_id = ?').run(user_id);
      if (!u || u.disabled || !items.length) continue;
      const text = items.map(i => '• ' + i.title + (i.body ? ' — ' + i.body : '')).join('\n');
      mailer.send(u.email, 'ملخص اليوم: ' + items.length + (items.length === 1 ? ' إشعار' : ' إشعارات') + ' من منصة الامتثال', text, mailer.appUrl() ? mailer.appUrl() + '/' : null, 'فتح المنصة');
    }
  } catch (e) { console.error('[digest]', e); }
}
// Weekly: remind admins to download a backup when none was downloaded in the last OFFSITE_DAYS days,
// because the automatic backups live on the same server as the data.
function offsiteReminder() {
  try {
    const backup = require('./backup');
    if (new Date().getHours() < 9 || !backup.list().length || !backup.offsiteDue()) return;
    // at most once every OFFSITE_DAYS days (counted from the last reminder, not by calendar week)
    const prev = db.prepare("SELECT MAX(created_at) AS at FROM notif_keys WHERE key LIKE 'offsite:%'").get()?.at;
    if (prev && Date.now() - new Date(prev) < backup.OFFSITE_DAYS * 86400000) return;
    if (!once('offsite:' + new Date().toISOString().slice(0, 10))) return;
    const last = backup.lastDownload();
    notify(owners(getConfig()), { kind: 'backup', title: 'نزّل نسخة احتياطية واحفظها خارج الخادم',
      body: (last ? 'آخر تنزيل كان ' + last.at.slice(0, 10) : 'لم تُنزَّل أي نسخة بعد') + ' · الإدارة ← النظام ← النسخ الاحتياطي ← «نسخة كاملة»', link: 'admin' });
  } catch (e) { console.error('[offsite]', e); }
}
function startScheduler() {
  setTimeout(offsiteReminder, 35000).unref();
  setInterval(offsiteReminder, 3600000).unref();
  setInterval(digests, 3600000).unref();
  setTimeout(digests, 20000).unref();
  setTimeout(reminders, 15000).unref();
  setTimeout(overdueActions, 25000).unref();
  setTimeout(obligationsAndExpiries, 30000).unref();
  setInterval(obligationsAndExpiries, 3600000).unref();
  setInterval(overdueActions, 3600000).unref();
  setInterval(reminders, 3600000).unref();
}
module.exports = { offsiteReminder, notify, onChanges, reminders, digests, overdueActions, obligationsAndExpiries, startScheduler };
