/*
 * Hosting runtime for the platform page.
 * Supplies window.claude.use('user' | 'db' | 'assets') backed by this site's own
 * server (accounts, SQLite database, live updates via Server-Sent Events), so the
 * page code works the same as it did in its original host.
 */
(function () {
  'use strict';
  // Browsers only provide crypto.randomUUID on secure pages (HTTPS or localhost).
  // When the platform is opened over the local network (http://192.168.x.x), supply it
  // from crypto.getRandomValues, which is available everywhere.
  if (window.crypto && typeof window.crypto.randomUUID !== 'function') {
    window.crypto.randomUUID = function () {
      const b = window.crypto.getRandomValues(new Uint8Array(16));
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      const hx = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
      return hx.slice(0, 8) + '-' + hx.slice(8, 12) + '-' + hx.slice(12, 16) + '-' + hx.slice(16, 20) + '-' + hx.slice(20);
    };
  }
  const clone = v => v == null ? v : JSON.parse(JSON.stringify(v));

  async function api(path, opts = {}) {
    const res = await fetch('/api' + path, {
      credentials: 'same-origin',
      headers: opts.body !== undefined ? { 'Content-Type': 'application/json' } : {},
      ...opts,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    });
    if (res.status === 401) { location.href = '/login?expired=1' + location.hash; throw new Error('unauthenticated'); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(data.error || 'HTTP ' + res.status); e.status = res.status; throw e; }
    return data;
  }

  const snap = d => ({ id: d.id, exists: !!d.exists, data: () => clone(d.data) });

  /* ---------------- live updates ---------------- */
  const subs = new Set();
  const notifyListeners = new Set();
  let es = null, pendingPaths = null, flushTimer = null;
  function connect() {
    if (es) return;
    es = new EventSource('/api/events');
    let wasDown = false;
    es.onopen = () => { if (wasDown) { wasDown = false; for (const s of subs) s.refresh(); } };
    es.onerror = () => { wasDown = true; };
    es.onmessage = e => {
      let msg; try { msg = JSON.parse(e.data); } catch (_) { return; }
      if (msg.notify) { for (const fn of notifyListeners) try { fn(); } catch (_) {} return; }
      pendingPaths = pendingPaths || new Set();
      for (const p of msg.paths || []) pendingPaths.add(p);
      clearTimeout(flushTimer);
      flushTimer = setTimeout(flush, 40);
    };
  }
  function flush() {
    const paths = pendingPaths; pendingPaths = null;
    if (!paths) return;
    for (const s of subs) if ([...paths].some(s.matches)) s.refresh();
  }
  function subscribe(matches, load, onNext, onError) {
    let alive = true, running = false, again = false;
    const s = {
      matches,
      async refresh() {
        if (!alive) return;
        if (running) { again = true; return; }
        running = true;
        try { const v = await load(); if (alive) onNext(v); }
        catch (err) { if (alive && err.message !== 'unauthenticated') { if (onError) onError(err); else console.error(err); } }
        finally { running = false; if (again && alive) { again = false; s.refresh(); } }
      }
    };
    subs.add(s); connect(); s.refresh();
    return () => { alive = false; subs.delete(s); };
  }

  /* ---------------- writes ---------------- */
  const commit = (writes, reads = []) => api('/db/commit', { method: 'POST', body: { writes, reads } });
  const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));

  /* ---------------- db ---------------- */
  function docRef(path) {
    return {
      path,
      id: path.split('/').pop(),
      async get() { return snap(await api('/db/doc?path=' + encodeURIComponent(path))); },
      set: data => commit([{ op: 'set', path, data: clone(data) }]),
      update: data => commit([{ op: 'update', path, data: clone(data) }]),
      delete: () => commit([{ op: 'delete', path }]),
      onSnapshot(next, error) {
        return subscribe(p => p === path, async () => snap(await api('/db/doc?path=' + encodeURIComponent(path))), next, error);
      }
    };
  }
  function query(collection, spec = { where: [], orderBy: null, limit: null }) {
    const run = async () => {
      const r = await api('/db/query', { method: 'POST', body: { collection, ...spec } });
      return { docs: r.docs.map(snap), size: r.docs.length, empty: !r.docs.length };
    };
    return {
      where: (field, op, value) => query(collection, { ...spec, where: [...spec.where, { field, op, value }] }),
      orderBy: (field, dir = 'asc') => query(collection, { ...spec, orderBy: { field, dir } }),
      limit: n => query(collection, { ...spec, limit: n }),
      get: run,
      onSnapshot(next, error) { return subscribe(p => p.startsWith(collection + '/'), run, next, error); },
      async add(data) { const ref = docRef(collection + '/' + newId()); await ref.set(data); return ref; },
      doc: id => docRef(collection + '/' + (id || newId()))
    };
  }
  const db = {
    collection: name => query(name),
    doc: docRef,
    async runTransaction(execute) {
      for (let attempt = 0; attempt < 6; attempt++) {
        const reads = new Map(), writes = [];
        const result = await execute({
          async get(ref) {
            const d = await api('/db/doc?path=' + encodeURIComponent(ref.path));
            if (!reads.has(ref.path)) reads.set(ref.path, d.version || 0);
            return snap(d);
          },
          set(ref, data) { writes.push({ op: 'set', path: ref.path, data: clone(data) }); },
          update(ref, data) { writes.push({ op: 'update', path: ref.path, data: clone(data) }); },
          delete(ref) { writes.push({ op: 'delete', path: ref.path }); }
        });
        try {
          await commit(writes, [...reads].map(([path, version]) => ({ path, version })));
          return result;
        } catch (e) {
          if (e.status !== 409) throw e;
          await new Promise(r => setTimeout(r, 80 * (attempt + 1)));
        }
      }
      throw new Error('Busy');
    }
  };

  /* ---------------- user ---------------- */
  let mePromise = null;
  const me = () => (mePromise = mePromise || api('/me'));
  const user = {
    id: async () => (await me()).id,
    name: async () => (await me()).name,
    email: async () => (await me()).email,
    isOwner: async () => (await me()).role === 'owner',
    can: async () => true, // the server enforces every write rule
    profiles: async ids => api('/users/profiles', { method: 'POST', body: { ids: [].concat(ids || []) } }),
    search: async q => api('/users/search?q=' + encodeURIComponent(q || ''))
  };

  /* ---------------- assets ---------------- */
  const assets = {
    async upload(blob, opts = {}) {
      const res = await fetch('/api/assets', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': opts.type || blob.type || 'application/octet-stream' }, body: blob
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'upload failed');
      return data;
    }
  };

  /* ---------------- downloads (Excel export) ---------------- */
  const downloads = {
    async save({ filename, data }) {
      const blob = data instanceof Blob ? data : new Blob([data]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename || 'download'; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      return { saved: true };
    }
  };

  const services = { user, db, assets, downloads };
  window.claude = Object.assign(window.claude || {}, { use: async name => services[name] || null });

  /* ---------------- notifications and account ---------------- */
  window.hcmNotify = {
    list: () => api('/notifications'),
    read: body => api('/notifications/read', { method: 'POST', body }),
    on: fn => { notifyListeners.add(fn); connect(); return () => notifyListeners.delete(fn); }
  };
  window.hcmAccount = {
    changePassword: (current, next) => api('/auth/password', { method: 'POST', body: { current, next } }),
    system: () => api('/admin/system'),
    backupNow: () => api('/admin/backups', { method: 'POST', body: {} }),
    testMail: () => api('/admin/test-mail', { method: 'POST', body: {} }),
    prefs: () => api('/me/prefs'),
    errors: () => api('/admin/errors'),
    me: () => api('/me'),
    sendReport: (period, recipients) => api('/admin/report/send', { method: 'POST', body: { period, recipients } }),
    retentionPreview: months => api('/admin/retention/preview?months=' + months),
    retentionRun: months => api('/admin/retention/run', { method: 'POST', body: { months } }),
    setup2fa: () => api('/2fa/setup', { method: 'POST', body: {} }),
    enable2fa: code => api('/2fa/enable', { method: 'POST', body: { code } }),
    disable2fa: password => api('/2fa/disable', { method: 'POST', body: { password } }),
    logins: () => api('/admin/logins'),
    reset2fa: id => api('/admin/users/' + id + '/reset-2fa', { method: 'POST', body: {} }),
    clearErrors: () => api('/admin/errors', { method: 'DELETE' }),
    savePrefs: prefs => api('/me/prefs', { method: 'PUT', body: prefs }),
    security: () => api('/me/security'),
    logoutOthers: () => api('/me/logout-others', { method: 'POST', body: {} })
  };

  /* ---------------- report browser errors to the server log ---------------- */
  let sentErrors = 0;
  const report = (message, stack) => {
    if (++sentErrors > 10) return;
    fetch('/api/client-error', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: String(message || '').slice(0, 500), stack: String(stack || '').slice(0, 3000), url: location.hash || location.pathname, ua: navigator.userAgent }) }).catch(() => {});
  };
  window.addEventListener('error', e => report(e.message, e.error && e.error.stack));
  window.addEventListener('unhandledrejection', e => report(e.reason && (e.reason.message || e.reason), e.reason && e.reason.stack));

  /* ---------------- installable app + push notifications ---------------- */
  const swReady = ('serviceWorker' in navigator) && window.isSecureContext ? navigator.serviceWorker.register('/sw.js').catch(() => null) : Promise.resolve(null);
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
  const b64ToBytes = s => { const p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
  window.hcmApp = {
    canInstall: () => !!installEvt,
    install: async () => { if (!installEvt) return false; installEvt.prompt(); const r = await installEvt.userChoice; installEvt = null; return r.outcome === 'accepted'; },
    pushSupported: () => ('serviceWorker' in navigator) && ('PushManager' in window) && window.isSecureContext,
    pushState: async () => { const reg = await swReady; const sub = reg && await reg.pushManager.getSubscription(); return { supported: window.hcmApp.pushSupported(), permission: window.Notification ? Notification.permission : 'denied', on: !!sub }; },
    enablePush: async () => {
      const reg = await swReady; if (!reg) throw new Error('المتصفح لا يدعم الإشعارات الفورية هنا (تحتاج HTTPS بشهادة موثوقة)');
      if ((await Notification.requestPermission()) !== 'granted') throw new Error('لم تُمنح صلاحية الإشعارات في المتصفح');
      const { key } = await api('/push/key');
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(key) });
      await api('/push/subscribe', { method: 'POST', body: { subscription: sub.toJSON() } });
      return true;
    },
    disablePush: async () => { const reg = await swReady; const sub = reg && await reg.pushManager.getSubscription(); if (sub) { await api('/push/unsubscribe', { method: 'POST', body: { endpoint: sub.endpoint } }); await sub.unsubscribe(); } },
    testPush: () => api('/push/test', { method: 'POST', body: {} })
  };

  /* ---------------- site session helpers ---------------- */
  // Signing in happens on /login, so skip the page's extra "enter platform" step.
  try { sessionStorage.setItem('hcm-entered', '1'); } catch (_) {}
  window.hcmSignOut = async () => {
    try { await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }); } catch (_) {}
    try { sessionStorage.removeItem('hcm-entered'); sessionStorage.removeItem('hcm-preview'); } catch (_) {}
    location.href = '/login?out=1';
  };
})();
