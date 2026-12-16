/* GE3 study passes: personal login codes that unlock the practice pages for a number of days (set by the teacher).
   Works offline: the code itself carries start day, length in days and a seat number, protected by a checksum. */
(function (w) {
  'use strict';
  var G = w.GE3, U = G.ui, E = G.esc, $ = U.$, $$ = U.$$;
  var REQUIRE_LOGIN = true;                        // set to false to open the practice pages to everyone again
  var GATED = { rw: 1, ls: 1, act: 1, progress: 1 }; // pages that need a pass
  var AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', KEY = 0x5A3C96E1B7n, DAY = 86400000, OFF = 4 * 3600000, BASE = Date.UTC(2026, 0, 1);
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  G.pass = {};

  function chk(v) { return Number(((v ^ (v >> 7n) ^ (v >> 17n)) * 40503n) % 127n) & 127; }
  function dayOf(ms) { return Math.floor((ms + OFF - BASE) / DAY); }
  function startMs(day) { return BASE + day * DAY - OFF; }
  function fmtD(ms) { var d = new Date(ms + OFF); return d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  G.pass.fmtD = fmtD;

  /* ---- code make / parse ---- */
  G.pass.make = function (startDay, days, seat) {
    if (!(startDay >= 0 && startDay < 4096 && days >= 1 && days <= 400 && seat >= 1 && seat < 1024)) { return ''; }
    var v = ((BigInt(startDay) * 512n + BigInt(days)) * 1024n + BigInt(seat)) * 4n + 1n, x = ((v * 128n) + BigInt(chk(v))) ^ KEY, s = '', i;
    for (i = 0; i < 8; i++) { s = AL[Number(x & 31n)] + s; x >>= 5n; }
    return s.slice(0, 4) + '-' + s.slice(4);
  };
  G.pass.parse = function (txt) {
    var s = String(txt || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), x = 0n, i, k;
    if (s.length !== 8) { return null; }
    for (i = 0; i < 8; i++) { k = AL.indexOf(s[i]); if (k < 0) { return null; } x = x * 32n + BigInt(k); }
    x ^= KEY; var c = Number(x & 127n), v = x >> 7n;
    if (c !== chk(v) || (v & 3n) !== 1n) { return null; }
    v >>= 2n; var seat = Number(v & 1023n); v >>= 10n; var days = Number(v & 511n), st = Number(v >> 9n);
    if (seat < 1 || days < 1 || days > 400) { return null; }
    var cd = s.slice(0, 4) + '-' + s.slice(4), sm = startMs(st), em = startMs(st) + days * DAY - 1, ex = w.GE3_EXT && w.GE3_EXT[cd];
    return { code: cd, seat: seat, days: days, startMs: ex ? +ex.from : sm, endMs: ex ? +ex.to : em, ext: !!ex };
  };
  G.pass.revoked = function (code) { var r = w.GE3_REVOKED; return !!(r && r.indexOf && r.indexOf(code) >= 0); };
  G.pass.status = function (p, now) { now = now || Date.now(); if (G.pass.revoked(p.code)) { return 'revoked'; } return now < p.startMs ? 'before' : now > p.endMs ? 'expired' : 'ok'; };

  /* ---- gate ---- */
  G.pass.current = function () { var s = G.store.get('pass', null); if (!s || !s.code) { return null; } var p = G.pass.parse(s.code); if (!p) { return null; } p.nm = s.nm || ''; return p; };
  function isTeacherDevice() { return !!G.store.get('pinh', ''); }
  G.pass.isOpen = function () { var o = w.GE3_OPEN, n = Date.now(); return !!(o && o.from <= n && n <= o.to); };
  G.pass.hasAccess = function () { if (!REQUIRE_LOGIN || isTeacherDevice() || G.pass.isOpen()) { return true; } var p = G.pass.current(); return !!p && G.pass.status(p) === 'ok'; };
  G.pass.blocked = function (h) { return REQUIRE_LOGIN && !!GATED[h] && !G.pass.hasAccess(); };
  G.pass.decorate = function () {
    var cta = $('.head-cta'); if (!cta) { return; } var old = $('#passchip'); if (old) { old.remove(); }
    var p = G.pass.current(), el = document.createElement('a'); el.id = 'passchip';
    if (G.pass.isOpen() && !(p && G.pass.status(p) === 'ok')) { el.className = 'passchip'; el.href = '#home'; el.textContent = '🌍 Open for everyone until ' + fmtD(w.GE3_OPEN.to); cta.insertBefore(el, cta.firstChild); return; } el.className = 'passchip'; el.href = '#login';
    if (p && G.pass.status(p) === 'ok') { var left = Math.max(0, Math.ceil((p.endMs - Date.now()) / DAY)); el.textContent = '🔑 ' + (p.nm ? p.nm.split(' ')[0] + ' · ' : '') + left + (left === 1 ? ' day left' : ' days left'); el.title = 'Access until ' + fmtD(p.endMs); }
    else if (REQUIRE_LOGIN && !isTeacherDevice()) { el.textContent = '🔑 Student login'; }
    else { return; }
    cta.insertBefore(el, cta.firstChild);
  };

  /* ---- student login page ---- */
  G.pages.login = function (app, back) {
    var p = G.pass.current(), st = p ? G.pass.status(p) : '', who = G.store.get('who', { nm: '' }), msg = '';
    if (p && st === 'ok') { msg = '<div class="notice ok">✅ You are logged in' + (p.nm ? ' as <b>' + E(p.nm) + '</b>' : '') + '. Your access is valid until <b>' + fmtD(p.endMs) + '</b>.</div>'; }
    else if (p && st === 'expired') { msg = '<div class="notice bad">⏰ Your access ended on <b>' + fmtD(p.endMs) + '</b>. Ask your teacher for a new code.</div>'; }
    else if (p && st === 'revoked') { msg = '<div class="notice bad">🚫 Your access was cancelled by your teacher. Please speak to your teacher.</div>'; }
    else if (p && st === 'before') { msg = '<div class="notice warn">Your access starts on <b>' + fmtD(p.startMs) + '</b>.</div>'; }
    app.innerHTML = '<div class="wrap narrow" style="padding:34px 0"><div class="panel" style="border-top:6px solid #ffc400"><span class="eyebrow">Student login</span><h3 style="font-family:var(--display);font-size:28px;margin:4px 0 8px">🔑 Log in to practise at home</h3><p class="muted" style="margin-top:0">Type the personal code your teacher gave you. It works for a limited time, then it stops.</p>' + msg +
      '<div class="row"><label>Your name</label><input id="lgn" maxlength="30" value="' + E((p && p.nm) || who.nm || '') + '" placeholder="Your full name" autocomplete="name"></div><div class="row"><label>Your personal code</label><input id="lgc" maxlength="12" placeholder="XXXX-XXXX" autocomplete="off" style="letter-spacing:.12em;font-weight:700;text-transform:uppercase"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="lgo">Log in</button>' + (p ? '<button class="btn" id="lgout">Log out</button>' : '') + '<a class="btn" href="#home">Home</a></div><div id="lger"></div>' +
      '<p class="muted" style="font-size:13px;margin-bottom:0">Joining a class test or a live game? You do not need to log in. Use the code or PIN on the home page.</p>' + (G.cloud && G.cloud.on() ? '<p class="muted" style="font-size:13px;margin-bottom:0">🔒 When you practise while logged in, your name and your scores are sent to your teacher\'s progress sheet. They are deleted one week after your access ends.</p>' : '') + '</div></div>';
    var go = function () {
      var nm = $('#lgn').value.trim(), q = G.pass.parse($('#lgc').value), er = $('#lger');
      if (!nm && q) { er.innerHTML = '<div class="notice bad" style="margin-top:12px">Please type your name.</div>'; return; }
      if (!q) { var raw = $('#lgc').value.replace(/[^a-z0-9]/gi, ''); if (/^\d{5}$/.test(raw)) { location.hash = 'live-' + raw; return; } if ((raw.length === 8 || raw.length === 12) && G.parseStudent && G.parseStudent(raw)) { U.toast('That is a class code. Opening the class page…'); location.hash = 's-' + raw.toUpperCase().match(/.{4}/g).join('-'); return; } er.innerHTML = '<div class="notice bad" style="margin-top:12px">This code is not correct. Check it and try again.</div>'; return; }
      var s2 = G.pass.status(q);
      if (s2 === 'expired') { er.innerHTML = '<div class="notice bad" style="margin-top:12px">This code ended on <b>' + fmtD(q.endMs) + '</b>. Ask your teacher for a new one.</div>'; return; }
      if (s2 === 'revoked') { er.innerHTML = '<div class="notice bad" style="margin-top:12px">This code has been cancelled by your teacher.</div>'; return; }
      if (s2 === 'before') { er.innerHTML = '<div class="notice warn" style="margin-top:12px">This code starts on <b>' + fmtD(q.startMs) + '</b>. Come back then.</div>'; return; }
      G.store.set('pass', { code: q.code, nm: nm }); G.store.set('who', Object.assign({}, who, { nm: nm }));
      if (G.cloud) { G.cloud.report({ ty: 'Login', ti: 'Logged in to the website', md: 'login' }); } U.toast('Welcome, ' + nm.split(' ')[0] + '!'); location.hash = back && GATED[back] ? back : 'home'; if (G.route) { G.route(); }
    };
    $('#lgo').onclick = go; $('#lgc').onkeydown = $('#lgn').onkeydown = function (e) { if (e.key === 'Enter') { go(); } };
    var lo = $('#lgout'); if (lo) { lo.onclick = function () { G.store.set('pass', null); G.pages.login(app, back); G.pass.decorate(); }; }
  };

  /* ---- teacher tab ---- */
  function seatNext(n) { var c = +G.store.get('passseat', 0); var out = []; for (var i = 0; i < n; i++) { c = c % 1023 + 1; out.push(c); } G.store.set('passseat', c); return out; }
  function siteQrPanel() {
    var url = U.siteUrl();
    return '<div class="panel" style="border:2px solid var(--brand)"><h3>📱 Website QR for students</h3><p class="muted" style="margin-top:0">Students scan this with their phone camera. It opens the website. Then they type their <b>personal code</b> (Student login) or the <b>class code / PIN</b> (home page).</p>' +
      '<div style="display:grid;grid-template-columns:200px 1fr;gap:20px;align-items:center"><div style="width:200px;max-width:100%">' + G.qrSvg(url, 6) + '</div><div><p style="margin:0 0 8px;word-break:break-all"><b>' + E(url) + '</b></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="sqp">📽 Show on the board</button><button class="btn" id="sqc">Copy link</button><button class="btn" id="sqw">WhatsApp message</button></div></div></div></div>';
  }
  function wireSiteQr(b) {
    var url = U.siteUrl();
    $('#sqc', b).onclick = function () { U.copy(url, 'Link copied'); };
    $('#sqw', b).onclick = function () { U.copy('English with Dr. Tamer – GE3 Practice\n' + url + '\nTo study at home: tap Student login and type the personal code I gave you.\nFor class games: tap the box on the home page and type the code or PIN from the board.', 'Message copied'); };
    $('#sqp', b).onclick = function () {
      var d = document.createElement('div'); d.className = 'proj';
      d.innerHTML = '<button class="btn x" id="px">✕ Close</button><div class="card"><img class="l" src="english-with-dr-tamer.svg" alt=""><p style="margin:10px 0 0;font-size:24px"><b>Scan to open the website</b></p><div style="width:min(60vh,420px);margin:14px auto">' + G.qrSvg(url, 8) + '</div><p class="muted" style="margin:0;word-break:break-all;font-size:18px">' + E(url) + '</p><p style="margin:10px 0 0">Then type your <b>personal code</b> or the <b>class code</b></p></div>';
      document.body.appendChild(d);
      function close() { d.remove(); document.removeEventListener('keydown', k); } function k(e) { if (e.key === 'Escape') { close(); } }
      document.addEventListener('keydown', k); $('#px', d).onclick = close;
    };
  }
  G.pass.teacherTab = function (b) {
    var now = G.omanNowParts(), batches = G.store.get('passes', []);
    b.innerHTML = siteQrPanel() + '<div id="pgcloud"></div><div class="panel"><h3>🔑 Study passes (home access for a limited time)</h3><p class="muted" style="margin-top:0">Give each student a personal code. With it they log in on the website and can practise at home on any device until the code ends. After that day the code stops working.</p>' +
      '<div class="row"><label>Class / group (optional)</label><input id="pgl" placeholder="e.g. GE3 – Group B"></div>' +
      '<div class="row"><label>First day</label><input type="date" id="pgs" value="' + now.d + '"></div>' +
      '<div class="row"><label>Valid for (days)</label><span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input type="number" id="pgd" min="1" max="365" value="7" style="width:110px"><button class="btn small" data-d="3">3</button><button class="btn small" data-d="7">1 week</button><button class="btn small" data-d="14">2 weeks</button><button class="btn small" data-d="30">1 month</button><button class="btn small" data-d="90">3 months</button></span></div>' +
      '<div class="row"><label>Student names</label><textarea id="pgn" class="field" rows="7" placeholder="One student per line&#10;Fatma Al Balushi&#10;Salim Al Mashani"></textarea></div>' +
      '<button class="btn primary" id="pgmk">Create study passes</button><div id="pgerr"></div></div><div id="pgout"></div><div id="pgrev"></div><div id="pghist"></div>';
    wireSiteQr(b);
    $$('[data-d]', b).forEach(function (x) { x.onclick = function () { $('#pgd').value = x.getAttribute('data-d'); }; });
    $('#pgmk').onclick = function () {
      var names = $('#pgn').value.split(/\r?\n/).map(function (l) { return l.replace(/[,;\t].*$/, '').trim(); }).filter(Boolean).slice(0, 300), days = Math.round(+$('#pgd').value), ds = $('#pgs').value, er = $('#pgerr');
      if (!names.length) { er.innerHTML = '<div class="notice bad">Paste your student names first, one per line.</div>'; return; }
      if (!(days >= 1 && days <= 365) || !ds) { er.innerHTML = '<div class="notice bad">Choose the first day and 1–365 days.</div>'; return; }
      var ms = G.omanMs(ds, '00:00'), sd = dayOf(ms), seats = seatNext(names.length), rows = names.map(function (n, i) { return { nm: n, code: G.pass.make(sd, days, seats[i]) }; });
      if (rows.some(function (r) { return !r.code; })) { er.innerHTML = '<div class="notice bad">Could not create the codes. Check the date.</div>'; return; }
      var bt = { label: $('#pgl').value.trim(), startMs: startMs(sd), endMs: startMs(sd) + days * DAY - 1, days: days, made: Date.now(), rows: rows };
      var all = G.store.get('passes', []); all.unshift(bt); G.store.set('passes', all.slice(0, 40)); er.innerHTML = ''; $('#pgn').value = ''; show(bt, true); drawHist(); syncRoster(bt, true);
    };

    /* ---- online progress sheet ---- */
    function syncRoster(bt, quiet) {
      if (!G.cloud.ready()) { return Promise.resolve(); }
      var rows = bt.rows.map(function (r) { return { c: r.code, n: r.nm, l: bt.label || '' }; }), chunks = [], i;
      for (i = 0; i < rows.length; i += 10) { chunks.push(rows.slice(i, i + 10)); }
      var pr = Promise.resolve(); chunks.forEach(function (ch) { pr = pr.then(function () { return G.cloud.teacher('roster', { rows: ch }); }); });
      return pr.then(function () { if (!quiet) { U.toast('Students added to your progress sheet'); } }).catch(function (e) { U.toast('Progress sheet: ' + e.message); });
    }
    function cloudScriptText() { return w.GE3_SCRIPT || ''; }
    function drawCloud() {
      var el = $('#pgcloud'); if (!el) { return; }
      if (!w.GE3_SCRIPT && !w._gsLoading) { w._gsLoading = 1; var sc = document.createElement('script'); sc.src = 'cloudscript.js?v=1'; document.head.appendChild(sc); }
      var on = G.cloud.on(), ready = G.cloud.ready(), info = G.cloud.info || {}, fromFile = !!(w.GE3_CLOUD && String(w.GE3_CLOUD).trim()), cur = G.cloud.url();
      var h = '<div class="panel" style="border:2px solid #0d6efd"><h3>☁️ Progress sheet and instant settings</h3>';
      if (!on) {
        h += '<p class="muted" style="margin-top:0">Connect a free Google Sheet once. Then every student\'s practice appears in your sheet automatically, it deletes old rows by itself one week after each access period ends, and you set the access period straight from this page (no files to upload).</p>' +
          '<ol style="margin:0 0 12px 18px;padding:0;line-height:1.55"><li>Open <b>sheets.new</b> in Google Drive to make a new Google Sheet. Name it <i>GE3 progress</i>.</li><li>Click <b>Extensions → Apps Script</b>. Delete everything in the editor, click <b>Copy the script</b> below, and paste.</li><li>In the editor choose the function <b>setup</b> and click <b>Run</b>. Allow access when Google asks. Then open the new <b>Settings</b> tab in your sheet and copy the <b>teacher key</b> (a short code).</li><li>Click <b>Deploy → New deployment → Web app</b>. Execute as: <b>Me</b>. Who has access: <b>Anyone</b>. Click Deploy and copy the <b>Web app URL</b>.</li><li>Paste the URL and the teacher key here and click <b>Connect</b>.</li></ol>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn primary" id="cpcs">Copy the script</button></div>';
      } else {
        h += '<div class="notice ok" style="margin:0 0 10px">' + (ready ? '✅ Connected. ' : '⚠️ Link saved, but the teacher key is missing. ') + (info.rows != null ? 'Your sheet has <b>' + info.rows + '</b> progress row' + (info.rows === 1 ? '' : 's') + '. ' : '') + 'Rows are deleted automatically ' + (info.keep || 7) + ' days after a student\'s access ends.</div>';
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' + (info.sheet ? '<a class="btn primary" target="_blank" rel="noopener" href="' + E(info.sheet) + '">📊 Open my progress sheet</a>' : '') + '<button class="btn" id="cpsy">Add my saved students to the sheet</button><button class="btn" id="cppg">Delete expired rows now</button><button class="btn" id="cpcs">Copy the script</button></div>';
        if (!fromFile) {
          var m = /^https:\/\/([^.]+)\.github\.io\/([^\/#?]+)/.exec(U.siteUrl()), edit = m ? 'https://github.com/' + m[1] + '/' + m[2] + '/edit/main/config.js' : '';
          h += '<div class="notice warn" style="margin:0 0 10px"><b>One more step for students:</b> this link is only saved on this computer. Put it in the website file <b>config.js</b> so students\' devices use it too. <button class="btn small" id="cpcf">Copy config.js</button>' + (edit ? ' <a class="btn small" target="_blank" rel="noopener" href="' + edit + '">Open config.js on GitHub</a>' : '') + ' (or send the link to Claude and ask it to upload it).</div>';
        }
      }
      h += '<div class="row"><label>Web app URL</label><input id="cpu" value="' + E(cur) + '" placeholder="https://script.google.com/macros/s/…/exec"></div><div class="row"><label>Teacher key</label><input id="cpk" value="' + E(G.cloud.key()) + '" placeholder="From the Settings tab of your sheet" autocomplete="off"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="cpok">' + (on ? 'Save and test' : 'Connect') + '</button>' + (on ? '<button class="btn danger" id="cpoff">Disconnect this device</button>' : '') + '</div><div id="cperr"></div></div>';
      el.innerHTML = h;
      var cs = $('#cpcs', el); if (cs) { cs.onclick = function () { U.copy(cloudScriptText(), 'Script copied. Paste it into Apps Script.'); }; }
      var cf = $('#cpcf', el); if (cf) { cf.onclick = function () { U.copy("/* Online settings. */\nwindow.GE3_CLOUD = '" + G.cloud.url() + "';\n", 'config.js copied'); }; }
      $('#cpok', el).onclick = function () {
        var u = $('#cpu').value.trim(), k = $('#cpk').value.trim(), er = $('#cperr');
        if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)) { er.innerHTML = '<div class="notice bad" style="margin-top:10px">That does not look like a Web app URL. It starts with https://script.google.com/macros/s/ and ends with /exec</div>'; return; }
        if (!k) { er.innerHTML = '<div class="notice bad" style="margin-top:10px">Paste the teacher key from the Settings tab of your sheet.</div>'; return; }
        G.store.set('cloudurl', u); G.store.set('cloudkey', k); er.innerHTML = '<div class="notice" style="margin-top:10px">Testing…</div>';
        G.cloud.load(function (ok, cfg) {
          if (ok && cfg && cfg.keyOk) { U.toast('Connected'); drawCloud(); drawRev(); drawHist(); }
          else { er.innerHTML = '<div class="notice bad" style="margin-top:10px">' + (ok ? 'The link works, but the teacher key is wrong. Copy it again from the Settings tab.' : 'Could not reach your sheet. Check the URL, and that the Web app is deployed with access set to <b>Anyone</b>.') + '</div>'; }
        });
      };
      var off = $('#cpoff', el); if (off) { off.onclick = function () { G.store.set('cloudurl', ''); G.store.set('cloudkey', ''); G.cloud.info = null; U.toast('Disconnected on this device'); drawCloud(); drawRev(); }; }
      var sy = $('#cpsy', el); if (sy) { sy.onclick = function () { var all = G.store.get('passes', []), pr = Promise.resolve(); all.forEach(function (bt) { pr = pr.then(function () { return syncRoster(bt, true); }); }); pr.then(function () { U.toast('Saved students added to your sheet'); G.cloud.load(function () { drawCloud(); }); }); }; }
      var pg = $('#cppg', el); if (pg) { pg.onclick = function () { G.cloud.teacher('purge', {}).then(function (r) { U.toast((r.deleted || 0) + ' expired row(s) deleted'); G.cloud.load(function () { drawCloud(); }); }).catch(function (e) { U.toast(e.message); }); }; }
    }
    function changePeriod(bt, idx) {
      var first = (function () { var d = new Date(bt.startMs + OFF); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); })(), last = (function () { var d = new Date(bt.endMs + OFF); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); })();
      var m = U.modal('<h3>Change the access period</h3><p class="muted" style="margin:0 0 10px">' + (bt.label ? E(bt.label) + ' · ' : '') + bt.rows.length + ' student' + (bt.rows.length === 1 ? '' : 's') + '. The codes they already have work for the new dates. Nothing needs to be sent again.</p><div class="row"><label>First day</label><input type="date" id="cpf" value="' + first + '"></div><div class="row"><label>Last day (included)</label><input type="date" id="cpl" value="' + last + '"></div><div class="acts"><button class="btn" data-close>Cancel</button><button class="btn primary" id="cpgo">Save new period</button></div><div id="cpme"></div>', { wide: false });
      $('#cpgo', m.el).onclick = function () {
        var f = G.omanMs($('#cpf', m.el).value, '00:00'), t = G.omanMs($('#cpl', m.el).value, '00:00') + DAY - 1, er = $('#cpme', m.el);
        if (!(f < t)) { er.innerHTML = '<div class="notice bad">The last day must be after the first day.</div>'; return; }
        er.innerHTML = '<div class="notice">Saving…</div>'; var codes = bt.rows.map(function (r) { return r.code; }), pr = Promise.resolve(), i;
        for (i = 0; i < codes.length; i += 25) { (function (ch) { pr = pr.then(function () { return G.cloud.teacher('ext', { codes: ch, from: f, to: t }); }); })(codes.slice(i, i + 25)); }
        pr.then(function () { var all = G.store.get('passes', []); if (all[idx]) { all[idx].startMs = f; all[idx].endMs = t; all[idx].days = Math.max(1, Math.round((t - f + 1) / DAY)); G.store.set('passes', all); } m.close(); U.toast('New period saved on the website'); drawHist(); }).catch(function (e) { er.innerHTML = '<div class="notice bad">' + E(e.message) + '</div>'; });
      };
    }
    function show(bt, fresh) {
      var o = $('#pgout'); o.innerHTML = '<div class="panel" style="border:2px solid #d4112b"><span class="eyebrow">' + (fresh ? 'Passes ready' : 'Saved passes') + '</span><h3>' + (bt.label ? E(bt.label) + ' · ' : '') + bt.rows.length + ' student' + (bt.rows.length === 1 ? '' : 's') + '</h3><p style="margin:0 0 10px"><b>Valid:</b> ' + fmtD(bt.startMs) + ' → ' + fmtD(bt.endMs) + ' (' + bt.days + ' day' + (bt.days === 1 ? '' : 's') + ', Oman time)</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn primary" id="pgca">Copy all names + codes</button><button class="btn" id="pgcc">Copy codes only</button></div><div class="tw"><table class="t"><thead><tr><th>#</th><th>Student</th><th>Code</th><th></th></tr></thead><tbody>' +
        bt.rows.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + E(r.nm) + '</td><td><b style="letter-spacing:.08em">' + r.code + '</b></td><td><button class="btn small" data-c="' + i + '">Copy</button> <button class="btn small danger" data-k="' + i + '">' + (isRev(r.code) ? 'Cancelled' : 'Cancel access') + '</button> <a class="btn small" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg(bt, r)) + '">WhatsApp</a></td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="muted" style="font-size:13px;margin-bottom:0">Students open the website, click <b>Student login</b>, type their name and code. Each student should keep their own code private.</p></div>';
      $('#pgca').onclick = function () { U.copy(bt.rows.map(function (r) { return r.nm + ' – ' + r.code; }).join('\n') + '\nValid until ' + fmtD(bt.endMs), 'Copied'); };
      $('#pgcc').onclick = function () { U.copy(bt.rows.map(function (r) { return r.code; }).join('\n'), 'Codes copied'); };
      $$('[data-k]', o).forEach(function (x) { x.onclick = function () { var r = bt.rows[+x.getAttribute('data-k')]; if (isRev(r.code)) { U.toast('Already cancelled'); return; } U.confirm('Cancel access for ' + r.nm + '?', (G.cloud.ready() ? 'Their code stops working on the website straight away.' : 'Their code stops working as soon as you upload the updated cancel list to the website (see Cancelled access below).'), 'Cancel access', function () { var done = function () { var rv = G.store.get('revoked', []); rv.push({ code: r.code, nm: r.nm }); G.store.set('revoked', rv); show(bt, false); drawRev(); }; if (G.cloud.ready()) { G.cloud.teacher('revoke', { code: r.code, nm: r.nm }).then(function () { done(); U.toast('Cancelled on the website now'); }).catch(function (e) { U.toast(e.message); }); } else { done(); } }, true); }; });
      $$('[data-c]', o).forEach(function (x) { x.onclick = function () { U.copy(msg(bt, bt.rows[+x.getAttribute('data-c')]), 'Copied'); }; });
      if (fresh) { o.scrollIntoView({ behavior: 'smooth' }); }
    }
    function isRev(code) { return G.store.get('revoked', []).some(function (x) { return x.code === code; }); }
    function revText() { var o = G.store.get('passopen', null); return '/* Website access settings. Replace this file from Teacher > Study passes. */\nwindow.GE3_REVOKED = ' + JSON.stringify(G.store.get('revoked', []).map(function (x) { return x.code; })) + ';\nwindow.GE3_OPEN = ' + (o ? JSON.stringify({ from: o.from, to: o.to }) : 'null') + ';\n'; }
    function pad2(n) { return (n < 10 ? '0' : '') + n; }
    function toLocal(ms) { var d = new Date(ms + OFF); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) + 'T' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()); }
    function fromLocal(v) { var m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(v || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) - OFF : NaN; }
    function fmtDT(ms) { var d = new Date(ms + OFF); return fmtD(ms) + ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()); }
    function drawRev() {
      var rv = G.store.get('revoked', []), el = $('#pgrev'); if (!el) { return; }
      var ready = G.cloud.ready(), op = ready ? (w.GE3_OPEN || null) : G.store.get('passopen', null), now = Date.now();
      var m = /^https:\/\/([^.]+)\.github\.io\/([^\/#?]+)/.exec(U.siteUrl()), edit = m ? 'https://github.com/' + m[1] + '/' + m[2] + '/edit/main/revoked.js' : '';
      var link = edit ? 'Open <a target="_blank" rel="noopener" href="' + edit + '">revoked.js on GitHub</a>' : 'Open <b>revoked.js</b> on GitHub';
      var st = !op ? '<div class="notice">Not open. Students need their personal code.</div>' : (op.to < now ? '<div class="notice warn">Last open period ended on <b>' + fmtDT(op.to) + '</b>.</div>' : (op.from > now ? '<div class="notice warn">🌍 Scheduled: open for everyone from <b>' + fmtDT(op.from) + '</b> until <b>' + fmtDT(op.to) + '</b> (Oman time).</div>' : '<div class="notice ok">🌍 Open for everyone now, until <b>' + fmtDT(op.to) + '</b> (Oman time).</div>'));
      var h = '<div class="panel"><h3>🌍 Open for everyone</h3><p class="muted" style="margin-top:0">Let every student use the website without a code for a limited time. The open period closes by itself at the end time. Cancelled codes are ignored while it is open.</p>' + st +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0"><span><b>Open from now for:</b></span>' + [1, 3, 7, 14].map(function (d) { return '<button class="btn small" data-od="' + d + '">' + d + (d === 1 ? ' day' : ' days') + '</button>'; }).join('') + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0"><label style="display:flex;gap:6px;align-items:center">From <input type="datetime-local" id="pgof" value="' + toLocal(op && op.to > now ? op.from : now) + '"></label><label style="display:flex;gap:6px;align-items:center">Until <input type="datetime-local" id="pgot" value="' + toLocal(op && op.to > now ? op.to : now + 7 * DAY) + '"></label><button class="btn primary" id="pgos">Set open period</button>' + (op ? '<button class="btn" id="pgoc">Close now</button>' : '') + '</div>' +
        (ready ? (op ? '<p class="muted" style="margin:6px 0 0">✅ Saved on the website. It works on every student device straight away and closes by itself at the end time.</p>' : '') : op ? '<p style="margin:8px 0 6px"><b>To make it work for students:</b></p><ol style="margin:0 0 10px 18px;padding:0"><li>Click <b>Copy settings file</b>.</li><li>' + link + ', select everything in the editor, paste, and click <b>Commit changes</b>.</li><li>Within a few minutes every student device sees the change. It closes by itself at the end time. To close it earlier, click <b>Close now</b>, then copy and paste again.</li></ol><button class="btn primary" id="pgoy">Copy settings file</button>' : '') + (ready ? '' : '<p class="muted" style="font-size:13px;margin:10px 0 0">Tip: connect the progress sheet (above) and this works with one click, with no file to upload.</p>') + '</div>';
      h += '<div class="panel"><h3>🚫 Cancelled access</h3>' + (rv.length ? '<div class="tw"><table class="t"><thead><tr><th>Student</th><th>Code</th><th></th></tr></thead><tbody>' + rv.map(function (x, i) { return '<tr><td>' + E(x.nm) + '</td><td>' + x.code + '</td><td><button class="btn small" data-u="' + i + '">Restore</button></td></tr>'; }).join('') + '</tbody></table></div>' + (G.cloud.ready() ? '<p class="muted" style="margin:10px 0 0">✅ Cancellations are saved on the website straight away.</p>' : '<p style="margin:12px 0 6px"><b>To make the cancellation work for students:</b></p><ol style="margin:0 0 10px 18px;padding:0"><li>Click <b>Copy settings file</b>.</li><li>' + link + ', select everything in the editor, paste, and click <b>Commit changes</b>.</li><li>Within a few minutes the cancelled codes stop working on every student device that opens the website.</li></ol><button class="btn primary" id="pgrc">Copy settings file</button>') : '<p class="muted" style="margin:0">No cancelled codes. Use <b>Cancel access</b> next to a student above to stop their code before its end date.</p>') + '</div>';
      el.innerHTML = h;
      function setOpen(f, t) {
        if (!(f < t)) { U.toast('The end must be after the start'); return; }
        if (G.cloud.ready()) { G.cloud.teacher('open', { from: f, to: t }).then(function () { G.store.set('passopen', { from: f, to: t }); drawRev(); U.toast('Saved on the website'); }).catch(function (e) { U.toast(e.message); }); return; }
        G.store.set('passopen', { from: f, to: t }); drawRev();
      }
      $$('[data-od]', el).forEach(function (x) { x.onclick = function () { var n = Date.now(); setOpen(n - 60000, n + (+x.getAttribute('data-od')) * DAY); }; });
      var os = $('#pgos'); if (os) { os.onclick = function () { setOpen(fromLocal($('#pgof').value), fromLocal($('#pgot').value)); }; }
      var oc = $('#pgoc'); if (oc) { oc.onclick = function () { if (G.cloud.ready()) { G.cloud.teacher('open', {}).then(function () { G.store.set('passopen', null); drawRev(); U.toast('Closed on the website now'); }).catch(function (e) { U.toast(e.message); }); return; } G.store.set('passopen', null); drawRev(); U.toast('Closed. Now copy the settings file and upload it.'); }; }
      var oy = $('#pgoy'); if (oy) { oy.onclick = function () { U.copy(revText(), 'Settings file copied'); }; }
      var c = $('#pgrc'); if (c) { c.onclick = function () { U.copy(revText(), 'Settings file copied'); }; }
      $$('[data-u]', el).forEach(function (x) { x.onclick = function () { var a = G.store.get('revoked', []), r = a[+x.getAttribute('data-u')]; var fin = function () { a.splice(+x.getAttribute('data-u'), 1); G.store.set('revoked', a); drawRev(); }; if (G.cloud.ready() && r) { G.cloud.teacher('unrevoke', { code: r.code }).then(function () { fin(); U.toast('Restored on the website now'); }).catch(function (e) { U.toast(e.message); }); } else { fin(); } }; });
    }
    function msg(bt, r) { return 'Hello ' + r.nm.split(' ')[0] + ', your personal code for English with Dr. Tamer is ' + r.code + '. Open ' + U.siteUrl().replace(/#.*$/, '') + ' → Student login. Valid until ' + fmtD(bt.endMs) + '.'; }
    function drawHist() {
      var h = G.store.get('passes', []), el = $('#pghist'); if (!h.length) { el.innerHTML = ''; return; }
      el.innerHTML = '<h3 style="margin:20px 0 10px">Your study passes</h3><div class="tw"><table class="t"><thead><tr><th>Group</th><th>Students</th><th>Valid</th><th>Status</th><th></th></tr></thead><tbody>' + h.map(function (bt, i) {
        var n = Date.now(), st = n < bt.startMs ? '<span class="chip gold">Not started</span>' : n <= bt.endMs ? '<span class="chip ok">Active</span>' : '<span class="chip bad">Ended</span>';
        return '<tr><td>' + (bt.label ? E(bt.label) : '<span class="muted">–</span>') + '</td><td>' + bt.rows.length + '</td><td>' + fmtD(bt.startMs) + ' → ' + fmtD(bt.endMs) + '</td><td>' + st + '</td><td><button class="btn small" data-s="' + i + '">Show codes</button> ' + (G.cloud.ready() ? '<button class="btn small" data-p="' + i + '">Change period</button> ' : '') + '<button class="btn small danger" data-x="' + i + '">Delete</button></td></tr>';
      }).join('') + '</tbody></table></div><p class="muted" style="font-size:13px">Deleting a list here only removes it from this device. The codes already given to students keep working until their end date.</p>';
      $$('[data-p]', el).forEach(function (x) { x.onclick = function () { changePeriod(h[+x.getAttribute('data-p')], +x.getAttribute('data-p')); }; });
      $$('[data-s]', el).forEach(function (x) { x.onclick = function () { show(h[+x.getAttribute('data-s')], false); $('#pgout').scrollIntoView({ behavior: 'smooth' }); }; });
      $$('[data-x]', el).forEach(function (x) { x.onclick = function () { U.confirm('Delete this list?', 'It is removed from this device only. Codes already given out keep working until they end.', 'Delete', function () { var a = G.store.get('passes', []); a.splice(+x.getAttribute('data-x'), 1); G.store.set('passes', a); drawHist(); $('#pgout').innerHTML = ''; }, true); }; });
    }
    drawCloud(); drawHist(); drawRev();
    if (G.cloud.on()) { G.cloud.load(function (ok) { if (ok) { var rv = G.store.get('revoked', []), have = {}; rv.forEach(function (x) { have[x.code] = 1; }); (w.GE3_REVOKED || []).forEach(function (c) { if (!have[c] && (G.cloud.info && G.cloud.info.revoked || []).indexOf(c) >= 0) { rv.push({ code: c, nm: '' }); } }); G.store.set('revoked', rv); drawCloud(); drawRev(); drawHist(); } }); }
  };
})(window);
