'use strict';
/*
 * Server-side access rules. These mirror the permission model of the frontend
 * (owner / platform admins / company managers / HR / group viewers) so that a
 * user cannot read or change data outside their scope by calling the API directly.
 */

// figures in a monthly file: numbers (or empty); the band from the fixed list
const NUM_FIELDS = new Set(['total_employees', 'saudi_counted', 'saudi_not_counted', 'qiwa_rate', 'required_rate', 'contracts_documented', 'open_violations',
  'permits_exp_30', 'wps_compliance', 'gosi_subscribers', 'gosi_due_sar', 'iqama_exp_30', 'medical_coverage', 'hadaf_support_sar']);
const BANDS = ['بلاتيني', 'أخضر مرتفع', 'أخضر متوسط', 'أخضر منخفض', 'أحمر'];
// attachments: what each kind may declare itself as (never a web page)
const ATT_TYPES = { pdf: ['application/pdf'], image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'], csv: ['text/csv', 'text/plain'], excel: ['text/csv'] };
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
function cleanSub(next, prev) {
  if (next.values !== undefined && !same(next.values, prev?.values)) {
    if (!next.values || typeof next.values !== 'object' || Array.isArray(next.values)) return 'bad values';
    for (const [k, v] of Object.entries(next.values)) {
      if (NUM_FIELDS.has(k)) {
        if (v === '' || v == null) { next.values[k] = null; continue; }
        const n = typeof v === 'number' ? v : (typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN);
        if (!Number.isFinite(n)) return 'bad value for ' + k;
        next.values[k] = n;
      } else if (k === 'band') { if (v != null && v !== '' && !BANDS.includes(v)) return 'bad band'; }
      else if (v != null && typeof v === 'object') return 'bad value for ' + k;
      else if (typeof v === 'string' && v.length > 300) return 'value too long: ' + k;
    }
  }
  if (next.attachments !== undefined && !same(next.attachments, prev?.attachments)) {
    if (!Array.isArray(next.attachments) || next.attachments.length > 60) return 'bad attachments';
    const known = new Set((prev?.attachments || []).map(a => JSON.stringify(a)));
    for (const a of next.attachments) {
      if (known.has(JSON.stringify(a))) continue; // unchanged older entries
      if (!a || typeof a !== 'object' || !ATT_TYPES[a.kind]) return 'bad attachment kind';
      if (a.contentType && !ATT_TYPES[a.kind].includes(a.contentType)) return 'bad attachment type';
      if (a.fid != null && !/^[A-Za-z0-9-]{8,64}$/.test(String(a.fid))) return 'bad attachment id';
      if (String(a.name || '').length > 300) return 'attachment name too long';
    }
  }
  return null;
}
const COLLECTIONS = new Set(['config', 'subs', 'approved', 'approvedVersions', 'audit', 'filechunks', 'actions', 'importmaps', 'expiries']);

function accessMap(config) {
  const c = config || {};
  const a = JSON.parse(JSON.stringify(c.access || {}));
  for (const co of c.companies || []) {
    a[co.key] = { managers: a[co.key]?.managers || [], hr: a[co.key]?.hr || [] };
  }
  for (const [k, ids] of Object.entries(c.assignments || {})) {
    if (a[k]) a[k].hr = [...new Set([...(a[k].hr || []), ...ids])];
  }
  return a;
}

function context(user, config) {
  const access = accessMap(config);
  const isRealOwner = user.role === 'owner';
  const isOwner = isRealOwner || (config?.admins || []).includes(user.id);
  const isGroupViewer = (config?.groupViewers || []).includes(user.id);
  const roleIn = company => {
    const a = access[company];
    if (!a) return null;
    if ((a.managers || []).includes(user.id)) return 'manager';
    if ((a.hr || []).includes(user.id)) return 'hr';
    return null;
  };
  const seesAll = isOwner || isGroupViewer;
  const hasAnyRole = Object.values(access).some(a => (a.managers || []).includes(user.id) || (a.hr || []).includes(user.id));
  return {
    user, config, isRealOwner, isOwner, isGroupViewer, roleIn, hasAnyRole,
    canView: company => seesAll || (!!company && !!roleIn(company))
  };
}

function splitPath(path) {
  if (typeof path !== 'string' || path.length > 300) return null;
  const parts = path.split('/');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  if (!/^[A-Za-z0-9_.:\-]+$/.test(parts[1])) return null;
  return { collection: parts[0], id: parts[1] };
}

/** May the user read this document? */
function canRead(ctx, collection, data) {
  switch (collection) {
    case 'config': return true; // needed by every signed-in user to resolve their own scope
    case 'filechunks': return ctx.isOwner || ctx.isGroupViewer || ctx.hasAnyRole; // ids are random UUIDs referenced from records the user can see
    case 'subs':
    case 'approved':
    case 'approvedVersions':
      return ctx.canView(data?.company);
    case 'audit':
      return data?.company ? ctx.canView(data.company) : (ctx.isOwner || ctx.isGroupViewer);
    case 'actions':
    case 'importmaps':
      return ctx.canView(data?.company);
    case 'expiries': // personal data: only the company's own team and the owners, and only when the feature is on
      return !!ctx.config?.features?.expiries && (ctx.isOwner || !!ctx.roleIn(data?.company));
    default: return false;
  }
}

/** May the user list a whole collection via a query? */
const canQuery = collection => ['subs', 'approved', 'approvedVersions', 'audit', 'actions', 'importmaps', 'expiries'].includes(collection);

/**
 * Check (and if needed sanitise) one write. Returns {ok, data} or {ok:false, reason}.
 * op: 'set' | 'delete' ('update' is merged into 'set' before this is called).
 */
function checkWrite(ctx, collection, id, op, next, prev) {
  const deny = reason => ({ ok: false, reason });
  if (!COLLECTIONS.has(collection)) return deny('unknown collection');
  if (ctx.isGroupViewer && !ctx.isOwner && !(collection === 'audit')) return deny('read-only role');

  switch (collection) {
    case 'config': {
      if (id !== 'app') return deny('unknown config');
      if (!ctx.isOwner) return deny('owner only');
      if (op === 'delete') return deny('cannot delete config');
      const data = { ...next };
      // Only the real owner may change who the platform admins are.
      if (!ctx.isRealOwner) data.admins = prev?.admins || [];
      return { ok: true, data };
    }
    case 'subs': {
      const company = next?.company ?? prev?.company;
      if (prev && next && prev.company !== next.company) return deny('company cannot change');
      if (!company) return deny('missing company');
      if (!id.endsWith('_' + company)) return deny('id/company mismatch');
      const role = ctx.isOwner ? 'owner' : ctx.roleIn(company);
      if (!['owner', 'hr', 'manager'].includes(role)) return deny('no role in company');
      if (op === 'delete') return role === 'owner' ? { ok: true } : deny('owner only');
      const bad = cleanSub(next, prev); if (bad) return deny(bad);
      if (role === 'owner') return { ok: true, data: next };
      // the approval workflow, enforced here and not only in the browser
      const uid = ctx.user.id, ps = prev?.status || 'none', ns = next.status || 'none', changed = k => !same(prev?.[k], next[k]);
      if (changed('comments')) { // append-only; new notes in your own name
        const pc = prev?.comments || [], nc = next.comments;
        if (!Array.isArray(nc) || nc.length < pc.length || !same(nc.slice(0, pc.length), pc) || nc.slice(pc.length).some(c => !c || c.by !== uid)) return deny('comments are append-only');
      }
      if (changed('history')) { // the history keeps its earlier entries; new ones are in your own name, stamped now
        const ph = prev?.history || [], nh = next.history;
        if (!Array.isArray(nh) || nh.length > 60) return deny('bad history');
        let keep = Math.min(nh.length, ph.length);
        while (keep > 0 && !same(nh.slice(0, keep), ph.slice(ph.length - keep))) keep--;
        const added = nh.slice(keep), now = Date.now();
        // the app keeps the latest 40 entries, so only the oldest ones may fall off, and only past that size
        if (keep < Math.min(ph.length, 40)) return deny('earlier history entries cannot be removed');
        if (added.length > 2 || added.some(h => !h || h.by !== uid || typeof h.action !== 'string' || h.action.length > 200 || !(Math.abs(Date.parse(h.at) - now) < 10 * 60000)))
          return deny('history entries are added in your own name only');
      }
      if (ns === ps) {
        if (role === 'manager' || ['submitted', 'endorsed', 'approved'].includes(ps))
          for (const k of new Set([...Object.keys(prev || {}), ...Object.keys(next)])) if (k !== 'comments' && changed(k)) return deny('only notes can be added now');
      } else if (role === 'hr') {
        if (!['none', 'draft', 'returned'].includes(ps) || !['draft', 'submitted', 'returned'].includes(ns) || (ns === 'returned' && ps !== 'returned')) return deny('status change not allowed');
        if (ns === 'submitted' && next.submittedBy !== uid) return deny('submit in your own name');
      } else {
        if (ps !== 'submitted' || !['endorsed', 'returned'].includes(ns)) return deny('status change not allowed');
        if (ns === 'endorsed' && (next.endorsedBy !== uid || prev.submittedBy === uid || prev.updatedBy === uid || (prev.preparers || []).includes(uid))) return deny('endorse in your own name, and not a file you prepared');
        if (ns === 'returned' && next.reviewedBy !== uid) return deny('return in your own name');
        // a manager records a decision; the figures and attachments stay exactly as submitted
        const may = new Set(['status', 'history', 'comments', 'endorsedBy', 'endorsedAt', 'endorseNote', 'reviewedBy', 'reviewedAt', 'reviewNote']);
        for (const k of new Set([...Object.keys(prev || {}), ...Object.keys(next)])) if (!may.has(k) && changed(k)) return deny('a decision cannot change ' + k);
      }
      if (role === 'hr') for (const k of ['endorsedBy', 'endorsedAt', 'endorseNote', 'reviewedBy', 'reviewedAt', 'reviewNote', 'lastApprovedVersion']) {
        const was = prev?.[k] ?? null, now = next[k] ?? null;
        if (was !== now && now !== null && !(k === 'lastApprovedVersion' && now === (was || 0))) return deny(k + ' is set by the reviewer');
      }
      return { ok: true, data: next };
    }
    case 'approved':
    case 'approvedVersions': {
      if (!ctx.isOwner) return deny('owner only');
      return { ok: true, data: next };
    }
    case 'audit': {
      if (op !== 'set' || prev) return deny('audit log is append-only');
      if (next?.company ? !ctx.canView(next.company) : !(ctx.isOwner || ctx.isGroupViewer || ctx.hasAnyRole)) return deny('no access');
      return { ok: true, data: { ...next, by: ctx.user.id, at: new Date().toISOString() } };
    }
    case 'actions': {
      const company = next?.company ?? prev?.company;
      if (prev && next && prev.company !== next.company) return deny('company cannot change');
      if (!company) return deny('missing company');
      const team = ctx.isOwner || ['hr', 'manager'].includes(ctx.roleIn(company));
      if (!team) return deny('no role in company');
      if (op === 'delete' && !(ctx.isOwner || prev?.createdBy === ctx.user.id)) return deny('only the owner or creator can delete');
      return { ok: true, data: next && !prev ? { ...next, createdBy: ctx.user.id } : next && prev ? { ...next, createdBy: prev.createdBy } : next };
    }
    case 'importmaps': {
      const company = next?.company ?? prev?.company;
      if (!company || !id.startsWith(company + '_')) return deny('bad id');
      if (!(ctx.isOwner || ['hr', 'manager'].includes(ctx.roleIn(company)))) return deny('no role in company');
      return { ok: true, data: next };
    }
    case 'expiries': {
      if (!ctx.config?.features?.expiries) return deny('feature disabled');
      const company = next?.company ?? prev?.company;
      if (prev && next && prev.company !== next.company) return deny('company cannot change');
      if (!(ctx.isOwner || ctx.roleIn(company) === 'hr')) return deny('hr or owner only');
      return { ok: true, data: next };
    }
    case 'filechunks': {
      if (!(ctx.isOwner || ctx.hasAnyRole)) return deny('no role');
      if (op === 'delete') return (ctx.isOwner || prev?.by === ctx.user.id) ? { ok: true } : deny('not yours');
      if (prev) return deny('chunks are immutable');
      if (typeof next?.d !== 'string' || next.d.length > 200000) return deny('bad chunk');
      return { ok: true, data: { ...next, by: ctx.user.id } };
    }
  }
  return deny('denied');
}

module.exports = { COLLECTIONS, accessMap, context, splitPath, canRead, canQuery, checkWrite };
