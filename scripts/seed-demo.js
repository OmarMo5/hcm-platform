#!/usr/bin/env node
'use strict';
/*
 * Fills the platform with demo data: users for every company and complete monthly files.
 * Existing accounts, companies, logos and files are kept; only missing pieces are added.
 *
 *   npm run demo                (uses ./data)
 *   DATA_DIR=path npm run demo  (another data folder)
 *
 * All demo accounts use the password printed at the end. Run it on a copy for testing,
 * not on the live platform data.
 */
const crypto = require('crypto');
require('../src/env');
const { db } = require('../src/db');
const auth = require('../src/auth');

const PASSWORD = process.env.DEMO_PASSWORD || 'Demo@2026';
const now = new Date();
const iso = d => d.toISOString();
const pad = n => String(n).padStart(2, '0');
const periodOf = (y, m) => y + '-' + pad(m + 1);
const shift = (p, k) => { const [y, m] = p.split('-').map(Number); const d = new Date(y, m - 1 + k, 1); return periodOf(d.getFullYear(), d.getMonth()); };
const OPEN = periodOf(new Date(now.getFullYear(), now.getMonth() - 1, 1).getFullYear(), new Date(now.getFullYear(), now.getMonth() - 1, 1).getMonth());
const HISTORY = [6, 5, 4, 3, 2, 1].map(k => shift(OPEN, -k));
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const label = p => MONTHS[+p.split('-')[1] - 1] + ' ' + p.split('-')[0];
const dayIn = (p, day, hour = 10) => { const [y, m] = p.split('-').map(Number); return new Date(y, m, day, hour, 15); }; // a day in the month after the period
const addDays = n => { const d = new Date(now); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

// deterministic pseudo random
let seed = 20261110;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = arr => arr[Math.floor(rnd() * arr.length)];

if (db.prepare("SELECT 1 FROM docs WHERE path = 'config/app' AND json_extract(data, '$.demo') = 1").get()) {
  console.error('Demo data was already added to this data folder.'); process.exit(1);
}

/* ---------- helpers to write records ---------- */
const putDoc = (path, data, by) => {
  const [collection] = path.split('/');
  db.prepare(`INSERT INTO docs (path, collection, company, data, version, updated_at, updated_by) VALUES (?, ?, ?, ?, 1, ?, ?)
              ON CONFLICT(path) DO UPDATE SET company = excluded.company, data = excluded.data, version = version + 1, updated_at = excluded.updated_at, updated_by = excluded.updated_by`)
    .run(path, collection, typeof data.company === 'string' ? data.company : null, JSON.stringify(data), iso(now), by || null);
};
const getDoc = path => { const r = db.prepare('SELECT data FROM docs WHERE path = ?').get(path); return r ? JSON.parse(r.data) : null; };
const storeFile = (text, by) => {
  const fid = crypto.randomUUID(), b64 = Buffer.from('﻿' + text, 'utf8').toString('base64');
  putDoc('filechunks/' + fid + '_0', { d: b64, i: 0, n: 1, by }, by);
  return { fid, chunks: 1, size: Buffer.byteLength('﻿' + text) };
};
const audit = (at, by, action, company, period, detail) =>
  putDoc('audit/' + crypto.randomUUID(), { at: iso(at), by, action, company: company || null, period: period || null, detail: detail || null }, by);

/* ---------- config ---------- */
const cfg = getDoc('config/app') || {};
const DEFAULT_COMPANIES = [
  { key: 'holding', name: 'مجموعة السلام القابضة', logo: '7fae0a00b834aa5a9877625477c61cb8' },
  { key: 'contracting', name: 'السلام للمقاولات والديكورات', logo: '94ba595883f3332eeda2d64c148724d1' },
  { key: 'trading', name: 'شركة السلام', logo: 'a23dd6e6a91ed5064eca9c0cffd62a58' },
  { key: 'logistics', name: 'أسوة', logo: '88aefc5e8cf7311e57df8031717c2a86' },
  { key: 'tech', name: 'السلام للبحث والتطوير', logo: '3e796898106d4e959e7b360bf42931f9' }];
cfg.companies = cfg.companies && cfg.companies.length ? cfg.companies : DEFAULT_COMPANIES;
cfg.access = cfg.access || {};
for (const c of cfg.companies) cfg.access[c.key] = { managers: cfg.access[c.key]?.managers || [], hr: cfg.access[c.key]?.hr || [] };
cfg.groupViewers = cfg.groupViewers || [];
cfg.admins = cfg.admins || [];
cfg.targets = cfg.targets || {};
cfg.deadlineDay = cfg.deadlineDay || 5;
cfg.unlocked = { ...(cfg.unlocked || {}), [OPEN]: true }; // keep the open period available for entry during the demo

// company profiles used to generate realistic numbers
const PROFILE = {
  holding:     { size: 42,  rate: 0.35, actual: 0.48, note: 'إدارة شركات · صغيرة', wps: 0.95, profs: [['المهن المحاسبية', 0.5, 3], ['المهن الإدارية المساندة', 1, 4], ['المهن القانونية', 0.7, 1]] },
  contracting: { size: 310, rate: 0.24, actual: 0.262, note: 'مقاولات · كبيرة فئة أ', wps: 0.95, profs: [['المهن الهندسية', 0.3, 12], ['مهن المشتريات', 0.7, 3], ['مهن إدارة المشاريع', 0.4, 5], ['المهن الإدارية المساندة', 1, 6]] },
  trading:     { size: 176, rate: 0.30, actual: 0.335, note: 'تجارة جملة وتجزئة · متوسطة فئة ج', wps: 0.97, profs: [['مهن المبيعات', 0.7, 9], ['مهن التسويق', 0.6, 3], ['مهن خدمة العملاء', 1, 5], ['المهن المحاسبية', 0.5, 2]] },
  logistics:   { size: 128, rate: 0.28, actual: 0.262, note: 'نقل وخدمات لوجستية · متوسطة فئة ب', wps: 0.95, profs: [['مهن المشتريات', 0.7, 2], ['المهن الإدارية المساندة', 1, 4], ['مهن خدمة العملاء', 1, 3]] },
  tech:        { size: 58,  rate: 0.40, actual: 0.56, note: 'بحث وتطوير وتقنية · صغيرة', wps: 0.95, profs: [['وظائف هندسة الاتصالات وتقنية المعلومات', 0.25, 8], ['المهن الهندسية', 0.3, 4], ['مهن إدارة المشاريع', 0.4, 2]] }
};
const profileOf = (c, i) => PROFILE[c.key] || { size: 60 + i * 20, rate: 0.3, actual: 0.36, note: '', wps: 0.95, profs: [['المهن الإدارية المساندة', 1, 3]] };
cfg.companies.forEach((c, i) => {
  const pr = profileOf(c, i), t = cfg.targets[c.key] || {};
  cfg.targets[c.key] = { ...t, rate: t.rate ?? pr.rate, wps: t.wps ?? pr.wps, note: t.note || pr.note, updatedAt: iso(now) };
});

/* ---------- users ---------- */
const owner = db.prepare("SELECT * FROM users WHERE role = 'owner' ORDER BY created_at LIMIT 1").get()
  || auth.createUser({ email: 'owner@demo.local', name: 'مدير رأس المال البشري', password: PASSWORD, role: 'owner', title: 'مدير رأس المال البشري' });
const created = [];
const ensureUser = (email, name, title) => {
  let u = auth.userByEmail(email);
  if (!u) { u = auth.createUser({ email, name, title, password: PASSWORD }); created.push(u); }
  return u;
};
const admin = ensureUser('admin@demo.local', 'ريم الشهري', 'مسؤولة منصة الامتثال');
const group = ensureUser('ceo@demo.local', 'عبدالله السبيعي', 'الرئيس التنفيذي للمجموعة');
if (!cfg.admins.includes(admin.id)) cfg.admins.push(admin.id);
if (!cfg.groupViewers.includes(group.id)) cfg.groupViewers.push(group.id);

const PEOPLE = {
  holding:     { hr: ['hr.holding@demo.local', 'نورة القحطاني', 'أخصائية موارد بشرية'], manager: null },
  contracting: { hr: ['hr.contracting@demo.local', 'خالد الغامدي', 'أخصائي موارد بشرية أول'], manager: ['gm.contracting@demo.local', 'سعد العتيبي', 'المدير العام'] },
  trading:     { hr: ['hr.trading@demo.local', 'مها الدوسري', 'أخصائية موارد بشرية'], manager: ['gm.trading@demo.local', 'تركي المطيري', 'المدير العام'] },
  logistics:   { hr: ['hr.logistics@demo.local', 'عمر الزهراني', 'منسق موارد بشرية'], manager: ['gm.logistics@demo.local', 'ماجد الحربي', 'المدير التنفيذي'] },
  tech:        { hr: ['hr.tech@demo.local', 'لمى العنزي', 'أخصائية موارد بشرية'], manager: ['gm.tech@demo.local', 'يوسف الشمري', 'المدير العام'] }
};
// add an HR representative where a company has none, and a manager where none is set (holding stays without one,
// so its files go straight to final approval)
for (const c of cfg.companies) {
  const a = cfg.access[c.key], pp = PEOPLE[c.key] || { hr: ['hr.' + c.key + '@demo.local', 'ممثل الموارد البشرية - ' + c.name, 'أخصائي موارد بشرية'], manager: null };
  if (!a.hr.length) a.hr.push(ensureUser(...pp.hr).id);
  if (!a.managers.length && pp.manager) a.managers.push(ensureUser(...pp.manager).id);
}
cfg.demo = 1;
putDoc('config/app', cfg, owner.id);

/* ---------- monthly files ---------- */
const BAND = (ar, req) => ar >= req * 1.5 ? 'بلاتيني' : ar >= req * 1.15 ? 'أخضر مرتفع' : ar >= req * 1.05 ? 'أخضر متوسط' : ar >= req ? 'أخضر منخفض' : 'أحمر';
const PLAT = { qiwa: 'قوى', mudad: 'مدد', gosi: 'التأمينات الاجتماعية', muqeem: 'مقيم / أبشر أعمال', chi: 'مجلس الضمان الصحي', hadaf: 'هدف', professions: 'توطين المهن' };
const CERTS = [['شهادة السعودة', 'قوى'], ['شهادة التأمينات', 'التأمينات الاجتماعية'], ['شهادة الزكاة', 'هيئة الزكاة والضريبة'], ['السجل التجاري', 'المركز السعودي للأعمال'], ['وثيقة التأمين الطبي', 'مجلس الضمان الصحي'], ['رخصة البلدية', 'بلدي']];

function valuesFor(c, i, step) {
  const pr = profileOf(c, i), req = cfg.targets[c.key].rate;
  const total = Math.round(pr.size * (0.94 + step * 0.012) + (rnd() - 0.5) * 3);
  const ar = Math.max(0.05, pr.actual - 0.02 + step * 0.006 + (rnd() - 0.5) * 0.01);
  const sc = Math.round(total * ar), snc = Math.round(1 + rnd() * 3);
  const wps = Math.min(1, pr.wps + 0.01 - (c.key === 'logistics' && step === 6 ? 0.03 : 0) + (rnd() - 0.5) * 0.02);
  return {
    band: BAND(sc / total, req), total_employees: total, saudi_counted: sc, saudi_not_counted: snc, qiwa_rate: +(sc / total).toFixed(4), required_rate: req,
    contracts_documented: +Math.min(1, 0.95 + rnd() * 0.05).toFixed(3), open_violations: rnd() < 0.2 ? 1 : 0, permits_exp_30: Math.round(rnd() * Math.max(1, total / 60)),
    wps_compliance: +wps.toFixed(3), gosi_subscribers: total - (rnd() < 0.25 ? 1 : 0), gosi_due_sar: rnd() < 0.15 ? Math.round(500 + rnd() * 3000) : 0,
    iqama_exp_30: Math.round(rnd() * Math.max(1, total / 45)), medical_coverage: +Math.min(1, 0.96 + rnd() * 0.04).toFixed(3), hadaf_support_sar: Math.round(sc * (300 + rnd() * 200) / 100) * 100
  };
}
function professionsFor(c, i, v) {
  return profileOf(c, i).profs.map(([name, rate, workers]) => {
    const total = Math.max(1, Math.round(workers * (0.9 + rnd() * 0.3))), req = Math.ceil(total * rate);
    const short = (c.key === 'logistics' && name === 'المهن الإدارية المساندة') || (c.key === 'contracting' && name === 'مهن المشتريات') ? 1 : 0;
    const act = Math.max(0, req - short), saud = act, non = Math.max(0, total - saud);
    return { name, rate, status: act >= req ? 'compliant' : 'non', saudis_total: saud, non_saudi: non, total_workers: saud + non,
      saudis_min_wage: Math.max(0, saud - (rnd() < 0.3 ? 1 : 0)), saudis_accredited: name.includes('هندس') || name.includes('المحاسبية') ? saud : 0, required_saudis: req, actual_saudis: act };
  });
}
const certsFor = (c, i) => CERTS.slice(0, 4 + (i % 3)).map(([certificate, platform], j) => ({ certificate, platform,
  expiry_date: addDays(j === 0 && i === 1 ? 12 : j === 1 && i === 3 ? 25 : j === 2 && i === 4 ? 48 : 70 + j * 45 + i * 9) }));
function attachmentsFor(c, v, profs, p, by, at) {
  const out = [];
  const add = (platform, rows) => {
    const text = 'البيان,القيمة\n' + rows.map(r => r.map(x => String(x).replace(/,/g, ' ')).join(',')).join('\n');
    out.push({ platform, by, at: iso(at), privacyAck: true, ...storeFile(text, by), name: 'إثبات ' + PLAT[platform] + ' - ' + c.name + ' - ' + label(p) + '.csv', kind: 'csv', contentType: 'text/csv' });
  };
  add('qiwa', [['لون النطاق', v.band], ['إجمالي الموظفين', v.total_employees], ['السعوديون المحتسبون', v.saudi_counted], ['نسبة التوطين', (v.qiwa_rate * 100).toFixed(1) + '%'], ['العقود الموثقة', (v.contracts_documented * 100).toFixed(1) + '%'], ['مخالفات مفتوحة', v.open_violations]]);
  add('mudad', [['الالتزام بحماية الأجور', (v.wps_compliance * 100).toFixed(1) + '%']]);
  add('gosi', [['المشتركون', v.gosi_subscribers], ['المستحقات (ر.س)', v.gosi_due_sar]]);
  add('muqeem', [['إقامات تنتهي خلال 30 يوماً', v.iqama_exp_30]]);
  add('chi', [['تغطية التأمين الطبي', (v.medical_coverage * 100).toFixed(1) + '%']]);
  if (profs.length) add('professions', profs.map(x => [x.name, x.actual_saudis + ' من ' + x.required_saudis + ' · ' + (x.status === 'compliant' ? 'ملتزمة' : 'غير ملتزمة')]));
  return out;
}
const REQ = ['qiwa', 'mudad', 'gosi', 'muqeem', 'professions'];

cfg.companies.forEach((c, i) => {
  const a = cfg.access[c.key], hr = a.hr[0], mgr = a.managers.find(id => id !== owner.id) || a.managers[0] || null;
  // final approver must differ from the company manager
  const approver = mgr === owner.id ? admin.id : owner.id;
  HISTORY.forEach((p, step) => {
    const id = p + '_' + c.key;
    if (getDoc('approved/' + id) || getDoc('subs/' + id)) return;
    const v = valuesFor(c, i, step), profs = professionsFor(c, i, v), certs = certsFor(c, i);
    const subAt = dayIn(p, 2 + (i % 3)), endAt = dayIn(p, 4), apAt = dayIn(p, 6 + (i % 2));
    const atts = attachmentsFor(c, v, profs, p, hr, subAt);
    const history = [{ at: iso(subAt), by: hr, action: 'إرسال' }, ...(mgr ? [{ at: iso(endAt), by: mgr, action: 'اعتماد مدير الشركة' }] : []), { at: iso(apAt), by: approver, action: 'اعتماد نهائي' }];
    const approved = { period: p, company: c.key, version: 1, values: v, certificates: certs, professions: profs, attachments: atts, verified: REQ, reviewNote: null,
      approvedBy: approver, approvedAt: iso(apAt), submittedBy: hr, submittedAt: iso(subAt), endorsedBy: mgr, endorsedAt: mgr ? iso(endAt) : null, endorseNote: null, withoutEndorsement: !mgr };
    putDoc('approved/' + id, approved, approver);
    putDoc('approvedVersions/' + id + '_v1', approved, approver);
    putDoc('subs/' + id, { period: p, company: c.key, status: 'approved', values: v, certificates: certs, professions: profs, attachments: atts, updatedAt: iso(apAt), updatedBy: approver,
      preparers: [hr], late: false, submittedAt: iso(subAt), submittedBy: hr, endorsedAt: mgr ? iso(endAt) : null, endorsedBy: mgr, reviewedBy: approver, reviewedAt: iso(apAt), lastApprovedVersion: 1, history }, approver);
    audit(subAt, hr, 'إرسال الملف الشهري', c.key, p);
    if (mgr) audit(endAt, mgr, 'اعتماد مدير الشركة', c.key, p, 'الإصدار 1 · بانتظار اعتماد مدير الشركة ← بانتظار الاعتماد النهائي');
    audit(apAt, approver, 'اعتماد نهائي', c.key, p, 'الإصدار 1 · ← معتمد');
  });

  // the open period: a different stage per company to show the whole workflow
  const id = OPEN + '_' + c.key;
  if (getDoc('subs/' + id) || getDoc('approved/' + id)) return; // keep files people already started
  const stage = mgr ? ({ contracting: 'endorsed', logistics: 'submitted', tech: 'returned' }[c.key] || 'submitted') : 'submitted';
  const v = valuesFor(c, i, 6), profs = professionsFor(c, i, v), certs = certsFor(c, i);
  const subAt = new Date(now.getTime() - (3 + i) * 3600000 * 5), endAt = new Date(subAt.getTime() + 3 * 3600000), retAt = new Date(subAt.getTime() + 20 * 3600000);
  const atts = attachmentsFor(c, v, profs, OPEN, hr, subAt).filter(x => !(stage === 'returned' && x.platform === 'mudad'));
  const history = [{ at: iso(subAt), by: hr, action: 'حفظ مسودة' }, { at: iso(subAt), by: hr, action: 'إرسال' }];
  const sub = { period: OPEN, company: c.key, status: stage, values: v, certificates: certs, professions: profs, attachments: atts, updatedAt: iso(subAt), updatedBy: hr,
    preparers: [hr], late: true, submittedAt: iso(subAt), submittedBy: hr, endorsedAt: null, endorsedBy: null, endorseNote: null, reviewNote: null, reviewedBy: null, reviewedAt: null,
    lastApprovedVersion: 0, history };
  audit(subAt, hr, 'إرسال الملف الشهري', c.key, OPEN);
  const n = (userIds, kind, title, body) => { for (const u of userIds) db.prepare('INSERT INTO notifications (user_id, kind, title, body, link, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(u, kind, title, body, 'co-' + c.key, iso(now)); };
  const owners = [owner.id, ...cfg.admins];
  if (stage === 'endorsed') {
    Object.assign(sub, { endorsedAt: iso(endAt), endorsedBy: mgr, endorseNote: 'تمت مراجعة الأرقام مع قوى ومدد.' });
    history.push({ at: iso(endAt), by: mgr, action: 'اعتماد مدير الشركة' });
    audit(endAt, mgr, 'اعتماد مدير الشركة', c.key, OPEN, 'بانتظار اعتماد مدير الشركة ← بانتظار الاعتماد النهائي');
    n(owners, 'endorsed', 'ملف ' + c.name + ' جاهز للاعتماد النهائي', label(OPEN));
  } else if (stage === 'returned') {
    Object.assign(sub, { reviewNote: 'لم يُرفق إثبات مدد، ونسبة حماية الأجور تحتاج تحديثًا من آخر تقرير.', reviewedBy: mgr, reviewedAt: iso(retAt) });
    history.push({ at: iso(retAt), by: mgr, action: 'إعادة من مدير الشركة' });
    audit(retAt, mgr, 'إعادة من مدير الشركة', c.key, OPEN, 'بانتظار اعتماد مدير الشركة ← أُعيد للتعديل · لم يُرفق إثبات مدد');
    n([hr], 'returned', 'أُعيد ملف ' + c.name + ' للتعديل', label(OPEN) + ' · لم يُرفق إثبات مدد');
  } else {
    n(mgr ? [mgr] : owners, 'submitted', 'ملف ' + c.name + ' بانتظار اعتمادك', label(OPEN));
  }
  putDoc('subs/' + id, sub, hr);
});

audit(now, owner.id, 'إضافة بيانات تجريبية', null, null, 'مستخدمون وملفات شهرية لكل الشركات');
db.exec('PRAGMA wal_checkpoint(TRUNCATE)');

/* ---------- summary ---------- */
console.log('\nDemo data added. Open period: ' + OPEN + ' · history: ' + HISTORY.join(', '));
console.log('Password for every new demo account: ' + PASSWORD + '\n');
const roleOf = id => {
  if (cfg.admins.includes(id)) return 'مسؤول المنصة';
  if (cfg.groupViewers.includes(id)) return 'قيادة المجموعة';
  return cfg.companies.flatMap(c => [...(cfg.access[c.key].managers.includes(id) ? ['مدير الشركة · ' + c.name] : []), ...(cfg.access[c.key].hr.includes(id) ? ['ممثل الموارد البشرية · ' + c.name] : [])]).join(' / ');
};
for (const u of created) console.log(u.email.padEnd(28) + u.name + ' — ' + roleOf(u.id));
