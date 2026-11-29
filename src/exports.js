'use strict';
// Evidence pack for auditors, the scheduled monthly report email, and attachment retention.
const { db } = require('./db');
const zip = require('./zip');
const mailer = require('./mailer');
const events = require('./events');

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const periodLabel = p => { const [y, m] = String(p).split('-'); return (MONTHS[+m - 1] || m) + ' ' + y; };
const getConfig = () => { const r = db.prepare("SELECT data FROM docs WHERE path = 'config/app'").get(); return r ? JSON.parse(r.data) : {}; };
const doc = path => { const r = db.prepare('SELECT data FROM docs WHERE path = ?').get(path); return r ? JSON.parse(r.data) : null; };
const FIELDS = [
  ['band', 'لون النطاق', 'قوى', 'band'], ['total_employees', 'إجمالي الموظفين', 'قوى', 'int'], ['saudi_counted', 'السعوديون المحتسبون في نطاقات', 'قوى', 'int'],
  ['saudi_not_counted', 'سعوديون غير محتسبين', 'قوى', 'int'], ['qiwa_rate', 'نسبة التوطين كما تظهر في قوى', 'قوى', 'pct'], ['required_rate', 'نسبة التوطين المطلوبة', 'قوى', 'pct'],
  ['contracts_documented', 'العقود الموثقة', 'قوى', 'pct'], ['open_violations', 'مخالفات مفتوحة', 'قوى', 'int'], ['permits_exp_30', 'رخص عمل تنتهي خلال 30 يوماً', 'قوى', 'int'],
  ['wps_compliance', 'الالتزام بحماية الأجور', 'مدد', 'pct'], ['gosi_subscribers', 'المشتركون في التأمينات', 'التأمينات الاجتماعية', 'int'], ['gosi_due_sar', 'المستحقات والغرامات (ر.س)', 'التأمينات الاجتماعية', 'sar'],
  ['iqama_exp_30', 'إقامات تنتهي خلال 30 يوماً', 'مقيم', 'int'], ['medical_coverage', 'تغطية التأمين الطبي', 'مجلس الضمان الصحي', 'pct'], ['hadaf_support_sar', 'دعم هدف المستحق (ر.س)', 'هدف', 'sar']];
const fmt = (t, v) => v == null || v === '' ? '' : t === 'pct' ? (v * 100).toFixed(1).replace(/\.0$/, '') + '%' : t === 'band' ? v : String(v);
// a cell starting with = + - @ is shown as text, so Excel never runs it as a formula
const csvCell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?%?$/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const csv = rows => '﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
const safe = s => String(s || 'file').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'file';
const actualRate = v => v?.qiwa_rate != null ? v.qiwa_rate : v?.total_employees ? v.saudi_counted / v.total_employees : null;
const PLAT = { qiwa: 'قوى', mudad: 'مدد', gosi: 'التأمينات', muqeem: 'مقيم', chi: 'الضمان الصحي', hadaf: 'هدف', professions: 'توطين المهن', other: 'أخرى' };

function fileBuffer(a) {
  if (!a?.fid) return null;
  let b64 = '';
  for (let i = 0; i < (a.chunks || 1); i++) { const c = doc('filechunks/' + a.fid + '_' + i); if (!c) return null; b64 += c.d; }
  return Buffer.from(b64, 'base64');
}
const extOf = a => a.kind === 'pdf' ? '.pdf' : a.kind === 'image' ? '.jpg' : '.csv';

/** ZIP with the approved files of one period (optionally one company), their attachments and the audit trail. */
function evidencePack(period, companyKey) {
  const cfg = getConfig(), entries = [], when = new Date();
  const cos = (cfg.companies || []).filter(c => !companyKey || c.key === companyKey);
  const summary = [['الشركة', 'الحالة', 'الإصدار', 'تاريخ الاعتماد', 'عدد المرفقات']];
  for (const c of cos) {
    const a = doc('approved/' + period + '_' + c.key), dir = safe(c.name) + '/';
    if (!a) { summary.push([c.name, 'غير معتمد', '', '', '']); continue; }
    summary.push([c.name, 'معتمد', a.version || 1, (a.approvedAt || '').slice(0, 10), (a.attachments || []).length]);
    entries.push({ name: dir + 'البيانات المعتمدة.csv', data: csv([['المؤشر', 'المنصة', 'القيمة'], ...FIELDS.map(([k, l, pl, t]) => [l, pl, fmt(t, a.values?.[k])])]) });
    if ((a.professions || []).length) entries.push({ name: dir + 'توطين المهن.csv', data: csv([['المجموعة المهنية', 'النسبة المطلوبة', 'حالة الالتزام', 'السعوديون الفعلي', 'السعوديون المطلوب'],
      ...a.professions.map(x => [x.name, fmt('pct', x.rate), x.status === 'compliant' ? 'ملتزمة' : 'غير ملتزمة', x.actual_saudis ?? '', x.required_saudis ?? ''])]) });
    if ((a.certificates || []).length) entries.push({ name: dir + 'الشهادات.csv', data: csv([['الشهادة', 'الجهة', 'تاريخ الانتهاء'], ...a.certificates.map(x => [x.certificate, x.platform, x.expiry_date || ''])]) });
    entries.push({ name: dir + 'مسار الاعتماد.csv', data: csv([['المرحلة', 'المستخدم', 'التاريخ'], ['الإرسال', userName(a.submittedBy), a.submittedAt || ''], ['اعتماد مدير الشركة', userName(a.endorsedBy), a.endorsedAt || ''], ['الاعتماد النهائي', userName(a.approvedBy), a.approvedAt || '']]) });
    (a.attachments || []).forEach((att, i) => { const buf = fileBuffer(att); if (buf) entries.push({ name: dir + 'المرفقات/' + (PLAT[att.platform] || 'أخرى') + ' - ' + String(i + 1).padStart(2, '0') + ' - ' + safe(att.name.replace(/\.(csv|xlsx|xls|pdf|png|jpe?g|webp)$/i, '')) + extOf(att), data: buf }); });
    entries.push({ name: dir + 'approved.json', data: JSON.stringify(a, null, 2) });
  }
  const audit = db.prepare("SELECT data FROM docs WHERE collection = 'audit'").all().map(r => JSON.parse(r.data))
    .filter(x => x.period === period && (!companyKey || x.company === companyKey)).sort((x, y) => String(x.at).localeCompare(String(y.at)));
  entries.push({ name: 'سجل التدقيق.csv', data: csv([['الوقت', 'المستخدم', 'الإجراء', 'الشركة', 'التفاصيل'], ...audit.map(x => [x.at, userName(x.by), x.action, coName(cfg, x.company), x.detail || ''])]) });
  entries.unshift({ name: 'ملخص.csv', data: csv(summary) },
    { name: 'اقرأني.txt', data: 'ملف أدلة الامتثال — ' + periodLabel(period) + '\r\nمنصة امتثال رأس المال البشري · مجموعة السلام القابضة\r\nأُعدّ في ' + when.toISOString().slice(0, 16).replace('T', ' ') + '\r\n\r\nيحتوي على البيانات المعتمدة نهائيًا لكل شركة ومرفقاتها ومسار اعتمادها وسجل التدقيق للفترة.\r\n' });
  return zip.build(entries);
}
const userName = id => id ? (db.prepare('SELECT name FROM users WHERE id = ?').get(id)?.name || id) : '';
const coName = (cfg, k) => (cfg.companies || []).find(c => c.key === k)?.name || k || '';

/* ---------- scheduled monthly report ---------- */
function reportHtml(period) {
  const cfg = getConfig(), esc = mailer.esc, rows = [];
  let emp = 0, sau = 0, gap = 0, n = 0;
  for (const c of cfg.companies || []) {
    const a = doc('approved/' + period + '_' + c.key);
    if (!a) { rows.push(`<tr><td>${esc(c.name)}</td><td colspan="5" style="color:#6C737F">لم يُعتمد بعد</td></tr>`); continue; }
    const v = a.values, ar = actualRate(v), req = v.required_rate, g = req != null ? Math.max(0, Math.ceil(req * v.total_employees - 1e-9) - v.saudi_counted) : 0;
    const wl = cfg.targets?.[c.key]?.wps ?? cfg.wpsLimit ?? 0.95;
    const num = x => Number.isFinite(+x) ? +x : 0;
    emp += num(v.total_employees); sau += num(v.saudi_counted); gap += num(g); n++;
    const bad = s => `style="color:#B42318;font-weight:bold"`;
    rows.push(`<tr><td>${esc(c.name)}</td><td>${esc(v.band || '')}</td><td ${ar < req ? bad() : ''}>${esc(fmt('pct', ar))} / ${esc(fmt('pct', req))}</td><td ${g ? bad() : ''}>${esc(num(g))}</td><td ${v.wps_compliance < wl ? bad() : ''}>${esc(fmt('pct', v.wps_compliance))}</td><td ${v.open_violations ? bad() : ''}>${esc(num(v.open_violations))}</td></tr>`);
  }
  const link = mailer.appUrl() ? `<p><a href="${mailer.appUrl()}/#report" style="display:inline-block;background:#484D86;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">فتح التقرير الكامل</a></p>` : '';
  return { n, html: `<!doctype html><html lang="ar" dir="rtl"><body style="font-family:Tahoma,Arial,sans-serif;background:#F3F4F6;margin:0;padding:20px">
<div style="max-width:720px;margin:auto;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden">
<div style="background:#484D86;color:#fff;padding:16px 20px"><b>تقرير امتثال رأس المال البشري · ${esc(periodLabel(period))}</b><br><small>مجموعة السلام القابضة</small></div>
<div style="padding:20px"><p>الموظفون <b>${esc(emp)}</b> · نسبة التوطين <b>${emp ? esc((sau / emp * 100).toFixed(1)) : '—'}%</b> · فجوة التوطين <b>${esc(gap)}</b> · الشركات المعتمدة <b>${n} من ${(cfg.companies || []).length}</b></p>
<table style="width:100%;border-collapse:collapse;font-size:14px" border="0" cellpadding="8"><thead><tr style="background:#F3F4F6;text-align:right"><th>الشركة</th><th>النطاق</th><th>التوطين / المطلوب</th><th>الفجوة</th><th>حماية الأجور</th><th>المخالفات</th></tr></thead>
<tbody>${rows.join('')}</tbody></table>${link}</div></div></body></html>` };
}
async function sendReport(period, recipients) {
  if (!mailer.enabled()) return { sent: 0, error: 'البريد غير مفعّل' };
  const { html, n } = reportHtml(period);
  const users = recipients.length ? db.prepare(`SELECT email FROM users WHERE disabled = 0 AND id IN (${recipients.map(() => '?').join(',')})`).all(...recipients) : [];
  let sent = 0;
  for (const u of users) if (await mailer.sendHtml(u.email, 'تقرير امتثال رأس المال البشري · ' + periodLabel(period), 'تقرير ' + periodLabel(period) + ' · ' + n + ' شركات معتمدة', html)) sent++;
  return { sent };
}
const once = key => db.prepare('INSERT OR IGNORE INTO notif_keys (key, created_at) VALUES (?, ?)').run(key, new Date().toISOString()).changes > 0;
function latestApprovedPeriod() { const r = db.prepare("SELECT MAX(json_extract(data, '$.period')) p FROM docs WHERE collection = 'approved'").get(); return r?.p || null; }
async function scheduledReport() {
  try {
    const cfg = getConfig(), rs = cfg.reportSchedule;
    if (!rs?.enabled || !mailer.enabled() || !(rs.recipients || []).length) return;
    const now = new Date(), prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const P = prev.getFullYear() + '-' + String(prev.getMonth() + 1).padStart(2, '0');
    if (rs.mode === 'allApproved') {
      const all = (cfg.companies || []).every(c => doc('approved/' + P + '_' + c.key));
      if (all && once('report:' + P)) await sendReport(P, rs.recipients);
    } else if (now.getDate() >= (rs.day || 10) && now.getHours() >= 9) {
      const p = latestApprovedPeriod(); if (p && once('report-day:' + now.getFullYear() + '-' + (now.getMonth() + 1))) await sendReport(p, rs.recipients);
    }
  } catch (e) { console.error('[report]', e); }
}

/* ---------- attachment retention ---------- */
function retentionScan(months) {
  const cut = new Date(); cut.setMonth(cut.getMonth() - months);
  const cutP = cut.getFullYear() + '-' + String(cut.getMonth() + 1).padStart(2, '0');
  const docs = db.prepare("SELECT path, data FROM docs WHERE collection IN ('approved', 'approvedVersions', 'subs')").all().map(r => ({ path: r.path, d: JSON.parse(r.data) }))
    .filter(x => x.d.period && x.d.period < cutP && (x.d.attachments || []).length && (x.path.startsWith('subs/') ? x.d.status === 'approved' : true));
  // never delete a file that is still referenced by a record outside this scope
  const inScope = new Set(docs.map(x => x.path));
  const stillUsed = new Set(db.prepare("SELECT path, data FROM docs WHERE collection IN ('approved', 'approvedVersions', 'subs')").all()
    .filter(r => !inScope.has(r.path)).flatMap(r => (JSON.parse(r.data).attachments || []).map(a => a.fid)).filter(Boolean));
  const fids = new Set(docs.flatMap(x => x.d.attachments.map(a => a.fid).filter(Boolean)).filter(f => !stillUsed.has(f)));
  let bytes = 0;
  for (const fid of fids) for (const r of db.prepare("SELECT data FROM docs WHERE path LIKE ?").all('filechunks/' + fid + '_%')) bytes += Math.floor(JSON.parse(r.data).d.length * 0.75);
  return { cutP, docs, fids, files: fids.size, bytes, periods: [...new Set(docs.map(x => x.d.period))].sort() };
}
function retentionRun(months, byUser) {
  const scan = retentionScan(months), now = new Date().toISOString(), changed = [];
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const fid of scan.fids) { const del = db.prepare('DELETE FROM docs WHERE path LIKE ?').run('filechunks/' + fid + '_%'); if (del.changes) changed.push('filechunks/' + fid); }
    for (const x of scan.docs) {
      const next = { ...x.d, attachmentsPurged: { at: now, count: x.d.attachments.length }, attachments: [] };
      db.prepare('UPDATE docs SET data = ?, version = version + 1, updated_at = ? WHERE path = ?').run(JSON.stringify(next), now, x.path); changed.push(x.path);
    }
    if (scan.files) db.prepare('INSERT INTO docs (path, collection, company, data, version, updated_at, updated_by) VALUES (?, ?, NULL, ?, 1, ?, ?)')
      .run('audit/' + require('crypto').randomUUID(), 'audit', JSON.stringify({ at: now, by: byUser || 'system', action: 'تطبيق سياسة الاحتفاظ', company: null, period: null, detail: 'حُذف ' + scan.files + ' مرفق لفترات قبل ' + periodLabel(scan.cutP) }), now, byUser || null);
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  if (changed.length) events.broadcast(changed.filter(p => !p.startsWith('filechunks/')).concat(['audit/x']));
  return { files: scan.files, bytes: scan.bytes, docs: scan.docs.length };
}
function scheduledRetention() {
  try { const r = getConfig().retention; if (r?.enabled && r.months >= 12) { const day = new Date().toISOString().slice(0, 10); if (once('retention:' + day)) retentionRun(r.months, null); } }
  catch (e) { console.error('[retention]', e); }
}
function startScheduler() {
  setTimeout(() => { scheduledReport(); scheduledRetention(); }, 40000).unref();
  setInterval(() => { scheduledReport(); scheduledRetention(); }, 3600000).unref();
}
module.exports = { evidencePack, sendReport, reportHtml, retentionScan, retentionRun, latestApprovedPeriod, startScheduler };
