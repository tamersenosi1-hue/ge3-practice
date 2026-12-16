/* GE3 app: router, home, exam hubs, class join, my progress */
(function (w) {
  'use strict';
  var G = w.GE3, U = G.ui, E = G.esc, $ = U.$, $$ = U.$$;
  var app = $('#app');
  var SK = {
    rw: { name: 'Reading & Writing', icon: '📖', a: 'Reading', b: 'Writing', blurb: 'Read two passages, answer 25 questions, then write a graph description and an essay.', ma: 'Reading · 2 passages · 25 questions · 60 min', mb: 'Writing · 2 tasks · 70 min' },
    ls: { name: 'Listening & Speaking', icon: '🎧', a: 'Listening', b: 'Speaking', blurb: 'Listen to three recordings (each played twice), answer 25 questions in the official exam format, then record your speaking answers.', ma: 'Listening · 25 questions · about 25 min', mb: 'Speaking · 3 parts · 11 min' }
  };

  function who() { return G.store.get('who', { nm: '', id: '', cl: '' }); }
  function best(skill, n) { var b = null; G.store.get('hist', []).forEach(function (h) { if (h.sk === skill && h.ex === n && h.pct != null && (b == null || h.pct > b)) { b = h.pct; } }); return b; }

  /* ---------- router ---------- */
  function route() {
    U.clearTicks();
    var ex = $('#exam'); if (ex && !(G.lastResult === null)) { /* exam overlay stays until finished */ }
    var h = (location.hash || '#home').slice(1).toLowerCase(), m;
    var page = 'home';
    window.scrollTo(0, 0);
    if (G.pass && G.pass.blocked(h)) { G.pages.login(app, h); if (G.pass.decorate) { G.pass.decorate(); } $$('.nav a').forEach(function (x) { x.classList.remove('on'); }); return; }
    if ((m = /^s-([a-z0-9]{4})-?([a-z0-9]{4})(?:-?([a-z0-9]{4}))?$/.exec(h))) { page = 'join'; pageJoin(m[1] + '-' + m[2] + (m[3] ? '-' + m[3] : '')); }
    else if ((m = /^live-(\d{5})$/.exec(h))) { page = 'join'; pageHome(); if (G.live && G.live.join) { G.live.join(m[1]); } }
    else if (h === 'rw' || h === 'ls') { page = h; pageHub(h); }
    else if (h === 'join') { pageJoin(''); }
    else if (h === 'login') { G.pages.login(app, ''); }
    else if (h === 'progress') { pageProgress(); }
    else if (h === 'act') { pageAct(); }
    else if (h === 'actresult') { G.pages.actresult(app); }
    else if (h === 'teacher') { G.pages.teacher(app); }
    else if (h === 'result') { G.pages.result(app); }
    else { pageHome(); }
    if (G.pass && G.pass.decorate) { G.pass.decorate(); }
    $$('.nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + (page === 'join' ? 'join' : h === 'result' ? 'home' : h === 'actresult' ? 'act' : h || 'home')); });
  }
  G.route = route; w.addEventListener('hashchange', route);

  /* ---------- home ---------- */
  function pageHome() {
    app.innerHTML =
      '<section class="hero"><div class="wrap hero-grid"><div><span class="eyebrow">GE3 exam practice · 15 complete exams</span><h1>Practise like it is <em>exam day</em>.</h1><p>Full-length General English 3 exams with a real exam screen: split-view reading, timed writing, listening with audio and a speaking recorder. Your teacher can open a timed test with a code or QR.</p>' +
      '<form class="join-box" id="jf"><input id="jc" maxlength="14" placeholder="CODE or PIN" autocomplete="off" aria-label="Class code"><button class="btn gold" type="submit">Join test</button></form><div class="join-note">Your teacher gives you an 8-character code, a 5-digit game PIN, or a QR code in class. &nbsp;<a href="#login" style="color:#ffc400;font-weight:700">🔑 Student login for home practice</a></div></div>' +
      '<div class="tutor"><img class="pic" src="tamer.jpg" alt="Dr. Tamer"><div><b>Tamer Mohamed Elsenousy</b><span>English with Dr. Tamer</span><span>GE3 &amp; IELTS lecturer · CELTA · TEFL · MA (Keele)</span></div></div></div></section>' +
      '<div class="wrap"><div class="tiles">' + ['rw', 'ls'].map(function (k) { return '<a class="tile-big ' + k + '" href="#' + k + '"><div class="ico">' + SK[k].icon + '</div><div><h2>' + SK[k].name + '</h2><p>' + SK[k].blurb + '</p></div><span class="go">›</span></a>'; }).join('') + '<a class="tile-big ac tile-wide" href="#act"><div class="ico">🎮</div><div><h2>Class Activities</h2><p>Quick Kahoot-style games for grammar, vocabulary and writing. Join with a QR code and see who tops the podium.</p></div><span class="go">›</span></a></div>' +
      '<div class="sec"><h2 class="t">How a class test works</h2><p class="lead">Built for the classroom: your teacher decides when the test opens and closes.</p><div class="steps">' +
      '<div class="step"><div class="n">1</div><h3>Teacher shares a code</h3><p>Choose the exam, the start time and the length. The code and QR appear on the board.</p></div>' +
      '<div class="step"><div class="n">2</div><h3>Students join</h3><p>Scan the QR or type the code. The test opens at the start time and stops automatically.</p></div>' +
      '<div class="step"><div class="n">3</div><h3>Results and progress</h3><p>Students send a result code. The teacher sees marks, writing and progress for every student.</p></div></div></div>' +
      '<div class="sec"><h2 class="t">Everything you need to prepare</h2><p class="lead">Ideas taken from the best exam-practice sites: a realistic exam screen, instant feedback and a clear progress record.</p><div class="feats">' +
      [['🖥️', 'Real exam screen', 'Split passage and questions, highlighter, question navigator, flags and a countdown timer.'], ['✅', 'Instant marking', 'Scores, level and results by question type: matching headings, True/False/Not Given and more.'], ['🎧', 'Listening with audio', 'Two recordings, each played twice, with questions in the same order as the exam.'], ['🎙️', 'Speaking recorder', 'Preparation and talking timers, and a recorder to listen back to your own answers.'], ['✍️', 'Writing with word count', 'Graph description and essay tasks, with a model answer to study after you submit.'], ['📈', 'Progress tracking', 'See every attempt, your best scores and the question types to practise next.']].map(function (f) { return '<div class="feat"><div class="i">' + f[0] + '</div><h3>' + f[1] + '</h3><p>' + f[2] + '</p></div>'; }).join('') + '</div></div></div>';
    $('#jf').onsubmit = function (e) { e.preventDefault(); var v = $('#jc').value.replace(/[^a-z0-9]/gi, ''); if (/^\d{5}$/.test(v)) { location.hash = 'live-' + v; return; } if (v.length === 8 || v.length === 12) { location.hash = 's-' + v.match(/.{4}/g).join('-'); } else { U.toast('The code has 8 or 12 letters and numbers'); } };
  }

  function pageAct() { G.pages.act(app); }

  /* ---------- hubs ---------- */
  function pageHub(k) {
    var s = SK[k];
    app.innerHTML = '<div class="' + k + '-page"><div class="page-head"><div class="wrap"><span class="eyebrow">Practice</span><h1>' + s.icon + ' ' + s.name + '</h1><p>' + s.blurb + ' Choose an exam, or practise just one skill.</p></div></div><div class="wrap"><div class="cards">' +
      G.EXAMS.map(function (e) {
        var bs = best(k, e.n);
        return '<div class="xcard"><span class="no">Exam ' + e.n + '</span><h3>' + E(e.title) + '</h3><div class="meta"><span class="chip">' + s.ma + '</span><span class="chip">' + s.mb + '</span></div><div class="foot"><span class="best">' + (bs == null ? 'Not attempted' : 'Best: <b>' + bs + '%</b>') + '</span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="btn small" data-x="' + e.n + '" data-p="1">' + s.a + '</button><button class="btn small" data-x="' + e.n + '" data-p="2">' + s.b + '</button><button class="btn small primary" data-x="' + e.n + '" data-p="3">Full exam</button></span></div></div>';
      }).join('') + '</div></div></div>';
    $$('[data-x]').forEach(function (b) { b.onclick = function () { practiceStart(k, +b.getAttribute('data-x'), +b.getAttribute('data-p')); }; });
  }
  function practiceStart(k, n, p) {
    var u = who(), e = G.exam(n);
    var m = U.modal('<h3>Exam ' + n + ': ' + E(e.title) + '</h3><p>' + E(G.partNames(k, p)) + '. The timer starts when you press <b>Start</b>.</p><ul><li>Use the highlighter by selecting text in the passage.</li><li>Flag questions to come back to them.</li><li>' + (k === 'ls' ? 'Use headphones. The recordings play automatically, twice each, just like the real exam. You cannot pause them.' : 'You can change the text size and contrast at the top.') + '</li></ul><div class="row"><label>Your name</label><input id="pn" value="' + E(u.nm) + '" placeholder="Optional"></div><div class="acts"><button class="btn" data-close>Cancel</button><button class="btn primary" id="st">Start exam</button></div>');
    $('#st', m.el).onclick = function () { var v = $('#pn', m.el).value.trim(); u.nm = v; G.store.set('who', u); m.close(); G.startExam({ skill: k, exam: n, parts: p, mode: 'practice', who: u }); };
  }

  /* ---------- join a class test ---------- */
  function pageJoin(code) {
    var pf = code ? G.parseStudent(code) : null, c = pf && pf.c, sn = pf && pf.seat || null;
    if (c && c.act) { pageJoinAct(c); return; }
    if (c && c.ind && !sn) { pf = null; c = null; code = code + ' needs your personal 12-character code'; }
    if (!code || !c) {
      app.innerHTML = '<div class="wrap narrow" style="padding:36px 0"><div class="panel"><h3>Join a class test</h3>' + (code ? '<div class="notice bad">' + (/needs/.test(code) ? 'This test needs your <b>personal code</b> (12 characters, like XXXX-XXXX-XXXX). Ask your teacher for yours.' : (G.pass && G.pass.parse(code) ? 'This is a <b>personal study code</b>, not a class code. Use <a href="#login"><b>Student login</b></a> to practise at home.' : 'That code is not valid. Check it and try again.')) + '</div>' : '<p>Enter the 8-character code your teacher gave you, or scan the QR code on the board.</p>') + '<form id="jf2" style="display:flex;gap:8px"><input class="field" id="jc2" maxlength="14" placeholder="XXXX-XXXX-XXXX" style="font-size:22px;letter-spacing:.14em;font-weight:700;text-transform:uppercase" autocomplete="off"><button class="btn primary" type="submit">Continue</button></form></div></div>';
      $('#jf2').onsubmit = function (e) { e.preventDefault(); var v = $('#jc2').value.replace(/[^a-z0-9]/gi, ''); if (/^\d{5}$/.test(v)) { location.hash = 'live-' + v; return; } if (v.length === 8 || v.length === 12) { location.hash = 's-' + v.match(/.{4}/g).join('-'); } else { U.toast('The code has 8 or 12 letters and numbers'); } };
      return;
    }
    var u = who(), ex = G.exam(c.exam), sk = SK[c.skill];
    app.innerHTML = '<div class="wrap narrow" style="padding:30px 0"><div class="panel" style="border:2px solid var(--brand)"><span class="eyebrow">Class test · ' + c.code + (sn ? ' · personal code #' + sn : '') + '</span><h3 style="font-family:var(--display);font-size:26px;margin:4px 0">Exam ' + c.exam + ': ' + E(ex.title) + '</h3><p style="margin:0 0 10px">' + E(sk.name) + ' · ' + G.partNames(c.skill, c.parts) + ' · ' + c.durMin + ' minutes</p>' +
      '<div class="notice"><b>Opens:</b> ' + G.fmtDT(c.startMs) + ' (Oman time) &nbsp; <b>Closes:</b> ' + G.fmtTime(c.endMs) + '<div class="sess-status" style="margin-top:6px"><span class="chip" id="jst"></span><span class="big-timer" id="jtm"></span></div></div>' +
      '<div class="row"><label>Full name ' + (sn ? '' : '*') + '</label><input id="jn" value="' + E(u.nm) + '" autocomplete="name"></div><div class="row"><label>Student ID</label><input id="ji" value="' + E(u.id) + '"></div><div class="row"><label>Class / group</label><input id="jcl" value="' + E(u.cl) + '"></div>' +
      '<div id="jsub"></div><button class="btn primary" id="jgo" disabled>Start test</button><p class="muted" style="font-size:13px;margin-bottom:0">Timing uses your device clock. Everyone finishes at ' + G.fmtTime(c.endMs) + '. Do not close the page during the test.</p></div></div>';
    function state() { var n = Date.now(); return n < c.startMs ? 'before' : n <= c.endMs - 60000 ? 'open' : n <= c.endMs ? 'late' : 'closed'; }
    function upd() {
      var n = Date.now(), s = state(), st = $('#jst'), tm = $('#jtm'), go = $('#jgo'); if (!st) { return; }
      if (s === 'before') { st.textContent = 'Opens in'; st.className = 'chip gold'; tm.textContent = U.dur(c.startMs - n); }
      else if (s === 'open') { st.textContent = 'Open now · time left'; st.className = 'chip ok'; tm.textContent = U.dur(c.endMs - n); }
      else if (s === 'late') { st.textContent = 'Closing – less than a minute left'; st.className = 'chip bad'; tm.textContent = U.dur(c.endMs - n); }
      else { st.textContent = 'Closed'; st.className = 'chip bad'; tm.textContent = ''; }
      go.disabled = !(s === 'open' && (sn || $('#jn').value.trim().length > 1));
    }
    U.every(upd, 1000); $('#jn').addEventListener('input', upd);
    var subs = G.store.get('sub', {});
    function chkSub() { var k = sn ? c.code + '|#' + sn : c.code + '|' + G.norm($('#jn').value); var el = $('#jsub'); if (subs[k]) { el.innerHTML = '<div class="notice warn">This name has already submitted this test on this device. Your result code:<textarea class="codeout" readonly style="margin-top:6px">' + E(subs[k]) + '</textarea></div>'; $('#jgo').textContent = 'Start again anyway'; if (sn) { $('#jgo').textContent = 'Start again (your teacher will see both attempts)'; } } else { el.innerHTML = ''; $('#jgo').textContent = 'Start test'; } }
    $('#jn').addEventListener('input', chkSub); chkSub();
    $('#jgo').onclick = function () {
      if (state() !== 'open') { upd(); return; }
      var uu = { nm: $('#jn').value.trim() || ('Student #' + sn), id: $('#ji').value.trim(), cl: $('#jcl').value.trim(), sn: sn || 0 }; G.store.set('who', { nm: $('#jn').value.trim(), id: uu.id, cl: uu.cl });
      G.startExam({ skill: c.skill, exam: c.exam, parts: c.parts, mode: 'class', session: c, who: uu, endAt: c.endMs });
    };
  }

  function pageJoinAct(c) {
    var a = G.act(c.act), u = who();
    app.innerHTML = '<div class="wrap narrow" style="padding:30px 0"><div class="panel" style="border:2px solid #c8102e"><span class="eyebrow">Class activity · ' + c.code + '</span><h3 style="font-family:var(--display);font-size:28px;margin:4px 0">' + a.icon + ' ' + E(a.title) + '</h3><p style="margin:0 0 10px">' + E(a.blurb) + ' ' + a.qs.length + ' questions' + (c.tsec ? ' · ' + c.tsec + ' seconds each' : '') + '.</p>' +
      '<div class="notice"><b>Opens:</b> ' + G.fmtDT(c.startMs) + ' &nbsp; <b>Closes:</b> ' + G.fmtTime(c.endMs) + '<div class="sess-status" style="margin-top:6px"><span class="chip" id="jst"></span><span class="big-timer" id="jtm"></span></div></div>' +
      '<div class="row"><label>Your name *</label><input id="jn" value="' + E(u.nm) + '" maxlength="30" autocomplete="name" placeholder="The name shown on the podium"></div><button class="btn primary" id="jgo" disabled>Start</button><p class="muted" style="font-size:13px;margin-bottom:0">Faster correct answers earn more points. When you finish, send your code to your teacher.</p></div></div>';
    function upd() { var n = Date.now(), st = $('#jst'), tm = $('#jtm'), go = $('#jgo'); if (!st) { return; } var s = n < c.startMs ? 'before' : n <= c.endMs - 30000 ? 'open' : 'closed';
      if (s === 'before') { st.textContent = 'Opens in'; st.className = 'chip gold'; tm.textContent = U.dur(c.startMs - n); } else if (s === 'open') { st.textContent = 'Open now · time left'; st.className = 'chip ok'; tm.textContent = U.dur(c.endMs - n); } else { st.textContent = 'Closed'; st.className = 'chip bad'; tm.textContent = ''; }
      go.disabled = !(s === 'open' && $('#jn').value.trim().length > 0); }
    U.every(upd, 1000); $('#jn').addEventListener('input', upd);
    $('#jgo').onclick = function () { var nm = $('#jn').value.trim(); G.store.set('who', { nm: nm, id: u.id, cl: u.cl }); G.startActivity({ act: c.act, mode: 'class', session: c, who: { nm: nm }, endAt: c.endMs }); };
  }

  /* ---------- my progress ---------- */
  function pageProgress() {
    var hist = G.store.get('hist', []).slice().sort(function (a, b) { return a.t - b.t; }), sc = hist.filter(function (h) { return h.pct != null; });
    var h = '<div class="page-head"><div class="wrap"><span class="eyebrow">My progress</span><h1>Your practice record</h1><p>Saved on this device. Your teacher also sees your practice automatically when you are logged in with your personal code (deleted one week after your access ends), or when you send a result code.</p></div></div><div class="wrap" style="padding-top:22px">';
    if (!hist.length) { app.innerHTML = h + '<div class="panel"><h3>No exams yet</h3><p>Finish an exam and your scores will appear here.</p><a class="btn primary" href="#home">Choose an exam</a></div></div>'; return; }
    var avg = sc.length ? Math.round(sc.reduce(function (a, x) { return a + x.pct; }, 0) / sc.length) : 0, top = sc.length ? Math.max.apply(null, sc.map(function (x) { return x.pct; })) : 0;
    h += '<div class="stat-row"><div class="stat"><div class="lbl">Exams taken</div><div class="big">' + hist.length + '</div></div><div class="stat"><div class="lbl">Average score</div><div class="big">' + avg + '%</div></div><div class="stat"><div class="lbl">Best score</div><div class="big">' + top + '%</div></div></div>';
    if (sc.length > 1) { h += '<div class="panel"><h3>Score over time</h3><div class="chartbox">' + U.svgChart({ kind: 'line', title: 'Score per attempt (%)', unit: '%', labels: sc.map(function (x, i) { return (i + 1) + ''; }), series: [{ name: 'Score %', data: sc.map(function (x) { return x.pct; }) }], fixedMax: 100 }, 640, 280) + '</div></div>'; }
    h += '<div class="panel"><h3>Strengths and weak points</h3>' + U.typeBars(G.typeStats(hist)) + '<p class="muted" style="margin-bottom:0">Practise the red and empty bars first.</p></div>';
    h += '<div class="panel"><h3>All attempts</h3><div class="tw"><table class="t"><thead><tr><th>Date</th><th>Exam</th><th>Skill</th><th>Score</th><th>Type</th></tr></thead><tbody>' + hist.slice().reverse().map(function (x) { return '<tr><td>' + G.fmtDT(x.t) + '</td><td>Exam ' + x.ex + '</td><td>' + (x.sk === 'rw' ? 'Reading & Writing' : 'Listening & Speaking') + '</td><td>' + (x.pct == null ? '—' : '<b class="' + G.levelOf(x.pct).cls + '">' + x.pct + '%</b>') + '</td><td>' + (x.mode === 'class' ? 'Class test' : 'Practice') + '</td></tr>'; }).join('') + '</tbody></table></div><button class="btn small danger" id="clr" style="margin-top:12px">Clear my history</button></div></div>';
    app.innerHTML = h;
    $('#clr').onclick = function () { U.confirm('Clear history?', 'This deletes your saved scores on this device.', 'Clear', function () { G.store.set('hist', []); route(); }, true); };
  }

  route();
})(window);
