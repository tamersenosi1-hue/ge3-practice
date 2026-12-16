/* Online progress sheet + instant settings (Google Sheet + Apps Script). Does nothing until config.js has a Web app link. */
(function (w) {
  'use strict';
  var G = w.GE3, DAY = 86400000;
  var FILE_REV = (w.GE3_REVOKED || []).slice();
  var C = G.cloud = {};
  C.url = function () { var u = String(G.store.get('cloudurl', '') || w.GE3_CLOUD || '').trim(); return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) ? u : ''; };
  C.on = function () { return !!C.url(); };
  C.key = function () { return String(G.store.get('cloudkey', '') || ''); };
  C.ready = function () { return C.on() && !!C.key(); };

  /* ---- settings from the sheet (open period, cancelled codes, extended periods) ---- */
  function apply(cfg) {
    if (!cfg || cfg.ok !== true) { return; }
    w.GE3_OPEN = cfg.open && cfg.open.from && cfg.open.to ? { from: +cfg.open.from, to: +cfg.open.to } : (w.GE3_OPEN || null);
    if (!cfg.open) { w.GE3_OPEN = null; }
    var rv = FILE_REV.slice(); (cfg.revoked || []).forEach(function (c) { if (rv.indexOf(c) < 0) { rv.push(c); } }); w.GE3_REVOKED = rv;
    w.GE3_EXT = cfg.ext || {};
  }
  C.cached = function () { var c = G.store.get('cloudcfg', null); if (c) { apply(c); } };
  function jget(q, ms) {
    var ctl = w.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) { ctl.abort(); } }, ms || 12000);
    return fetch(C.url() + '?' + q, ctl ? { signal: ctl.signal, cache: 'no-store' } : { cache: 'no-store' }).then(function (r) { clearTimeout(t); return r.json(); });
  }
  C.load = function (done) {
    if (!C.on()) { if (done) { done(false); } return; }
    var before = G.pass && G.pass.hasAccess ? G.pass.hasAccess() : null;
    jget('a=cfg&_=' + Date.now() + (C.key() ? '&key=' + encodeURIComponent(C.key()) : '')).then(function (cfg) {
      if (!cfg || cfg.ok !== true) { if (done) { done(false, cfg); } return; }
      var pub = { ok: true, open: cfg.open, revoked: cfg.revoked, ext: cfg.ext }; G.store.set('cloudcfg', pub); apply(pub); C.info = cfg;
      if (G.pass && G.pass.decorate) { G.pass.decorate(); }
      var after = G.pass && G.pass.hasAccess ? G.pass.hasAccess() : null;
      if (before !== after && /^#(rw|ls|act|progress|login)?$/.test(location.hash) && G.route) { G.route(); }
      if (done) { done(true, cfg); }
    }).catch(function () { if (done) { done(false); } });
  };

  /* ---- teacher actions (need the teacher key) ---- */
  C.teacher = function (action, d) {
    if (!C.on()) { return Promise.reject(new Error('not connected')); }
    return jget('a=' + action + '&key=' + encodeURIComponent(C.key()) + '&d=' + encodeURIComponent(JSON.stringify(d || {}))).then(function (r) {
      if (!r || r.ok !== true) { throw new Error(r && r.err === 'key' ? 'Wrong teacher key' : 'The sheet did not accept it'); }
      var pub = { ok: true, open: r.open, revoked: r.revoked, ext: r.ext }; if (action !== 'ping' || r.open !== undefined) { G.store.set('cloudcfg', pub); apply(pub); }
      return r;
    });
  };

  /* ---- student results -> sheet (queued on the device if offline) ---- */
  function rid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function post(o) { return fetch(C.url(), { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }); }
  C.flush = function () {
    if (!C.on() || (w.navigator && navigator.onLine === false)) { return; }
    var q = G.store.get('cloudq', []); if (!q.length) { return; }
    G.store.set('cloudq', []);
    q.forEach(function (o) { post(o).catch(function () { var a = G.store.get('cloudq', []); a.push(o); G.store.set('cloudq', a.slice(-60)); }); });
  };
  C.report = function (o) {
    try {
      if (!C.on() || G.store.get('pinh', '')) { return; }               // not on the teacher's own device
      var p = G.pass && G.pass.current ? G.pass.current() : null, who = G.store.get('who', { nm: '' });
      var rec = { a: 'rep', id: rid(), c: p ? p.code : '', nm: (p && p.nm) || who.nm || o.nm || 'Student', ty: o.ty, ti: o.ti, sc: o.sc || '', pc: o.pc == null ? null : o.pc, mi: o.mi == null ? null : o.mi, wr: o.wr || '', md: o.md || 'practice' };
      var q = G.store.get('cloudq', []); q.push(rec); G.store.set('cloudq', q.slice(-60)); C.flush();
    } catch (e) { /* never break the exam */ }
  };

  C.cached();
  if (C.on()) { setTimeout(function () { C.load(); C.flush(); }, 400); setInterval(function () { C.load(); }, 5 * 60 * 1000); w.addEventListener('online', C.flush); }
})(window);
