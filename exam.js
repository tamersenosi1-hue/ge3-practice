/* GE3 exam player + results */
(function (w) {
  'use strict';
  var G = w.GE3, U = G.ui, E = G.esc, $ = U.$, $$ = U.$$;
  var S = null, clock = null, recs = {};
  var MINS = { r: 60, w: 70, l: 45, s: 11 };

  function lMins(ex) {
    var t = 0, ok = true; ex.listening.sections.forEach(function (s) { if (s.dur) { t += 40 + 5 + 2 * s.dur + 5 + 3; } else { ok = false; } });
    return ok ? Math.ceil((t + 360) / 60) + 1 : 40;
  }
  /* ---------- start ---------- */
  G.startExam = function (o) {
    var ex = G.exam(o.exam), sk = o.skill, parts = o.parts;
    var list = [];
    if (sk === 'rw') { if (parts & 1) { list.push({ k: 'r', label: 'Reading' }); } if (parts & 2) { list.push({ k: 'w', label: 'Writing' }); } }
    else { if (parts & 1) { list.push({ k: 'l', label: 'Listening' }); } if (parts & 2) { list.push({ k: 's', label: 'Speaking' }); } }
    var mins = list.reduce(function (a, p) { return a + (p.k === 'l' ? lMins(ex) : MINS[p.k]); }, 0);
    S = { o: o, ex: ex, sk: sk, parts: parts, list: list, part: list[0].k, ans: {}, flags: {}, texts: { 1: '', 2: '' }, task: 1, spoke: {}, plays: {},
      t0: Date.now(), endAt: o.endAt || (Date.now() + mins * 60000), who: o.who || { nm: '', id: '', cl: '' }, cur: 1, size: 'm', contrast: 'bow', pass: null, done: false };
    buildShell(); renderPart(); tick(); clock = setInterval(tick, 500);
  };

  function buildShell() {
    var d = document.createElement('div'); d.className = 'exam'; d.id = 'exam'; d.setAttribute('data-contrast', 'bow'); d.setAttribute('data-size', 'm');
    d.innerHTML = '<div class="ex-top"><div class="ex-cand"><img src="english-with-dr-tamer.svg" alt=""><div><b>' + E(S.who.nm || 'Practice candidate') + '</b><span>Exam ' + S.ex.n + ' · ' + E(S.ex.title) + (S.o.mode === 'class' ? ' · Class test' : '') + '</span></div></div>' +
      '<div class="ex-timer" id="exTimer">--:--</div>' +
      '<div class="ex-tools"><button class="ex-btn" id="bSize" title="Text size" aria-label="Text size">A+</button><button class="ex-btn" id="bCon" title="Contrast" aria-label="Contrast">Contrast</button><button class="ex-btn" id="bExit" title="Exit">✕</button></div></div>' +
      '<div class="ex-part" id="exPart"></div><div class="ex-main" id="exMain"></div><div class="ex-nav" id="exNav"></div>';
    document.body.appendChild(d); document.body.style.overflow = 'hidden';
    $('#bSize').onclick = function () { S.size = S.size === 'm' ? 'l' : S.size === 'l' ? 'xl' : 'm'; d.setAttribute('data-size', S.size); $('#bSize').textContent = S.size === 'm' ? 'A+' : S.size === 'l' ? 'A++' : 'A'; };
    $('#bCon').onclick = function () { S.contrast = S.contrast === 'bow' ? 'wob' : S.contrast === 'wob' ? 'yob' : 'bow'; d.setAttribute('data-contrast', S.contrast); };
    $('#bExit').onclick = function () {
      if (S.o.mode === 'class') { askSubmit(); return; }
      U.confirm('Leave the exam?', 'Your answers will be lost. You can also submit now to see your marks.', 'Leave without saving', function () { teardown(); location.hash = S.o.skill; if (w.GE3.route) { w.GE3.route(); } }, true);
    };
    d.addEventListener('input', onInput); d.addEventListener('change', onInput); d.addEventListener('focusin', onFocus);
  }

  function teardown() {
    clearInterval(clock); stopAudio(); stopRec();
    var d = $('#exam'); if (d && d.parentNode) { d.parentNode.removeChild(d); }
    document.body.style.overflow = ''; S = S && Object.assign(S, { done: true });
    var c = $('.ctx'); if (c) { c.remove(); }
  }

  function tick() {
    if (!S || S.done) { return; }
    var rem = S.endAt - Date.now(), t = $('#exTimer'); if (!t) { return; }
    t.textContent = '⏱ ' + (rem >= 3600000 ? U.dur(rem) : G.mmss(rem / 1000)) + ' remaining';
    t.classList.toggle('low', rem < 300000);
    if (rem <= 0) { timeUp(); }
  }
  function timeUp() {
    if (!S || S.done) { return; } S.done = true; clearInterval(clock);
    stopAudio(); stopRec();
    var m = U.modal('<h3>⏱ Time is up</h3><p>Your answers are being submitted.</p><div class="acts"><button class="btn primary" id="tu">See my results</button></div>', { z: 400, noEsc: true, noBackdrop: true });
    $('#tu', m.el).onclick = function () { m.close(); finish(true); };
  }

  /* ---------- helpers: questions ---------- */
  function groupsFor(key) {
    var out = [], n = 0;
    if (key === 'r') {
      S.ex.reading.sections.forEach(function (g) { out.push({ g: g, from: n + 1, sec: 0, to: n + g.items.length }); n += g.items.length; });
    } else {
      S.ex.listening.sections.forEach(function (s, si) { var gs = []; s.qs.forEach(function (g) { gs.push({ g: g, from: n + 1, to: n + g.items.length }); n += g.items.length; }); out.push({ s: s, si: si, groups: gs }); });
    }
    return out;
  }
  function itemHTML(type, it, id, n, g, headings) {
    var v = S.ans[id], h = '<div class="q' + (type === 'tfng' || type === 'tf' ? ' tf' : '') + (S.flags[id] ? ' flagged' : '') + '" id="q-' + id + '" data-id="' + id + '"><div class="qt"><span class="qn">' + n + '</span><div>';
    if (type === 'mh') {
      h += E(it.label) + ' &nbsp;<select name="' + id + '"><option value="">–</option>' + headings.map(function (_, i) { return '<option value="' + (i + 1) + '"' + (String(v) === String(i + 1) ? ' selected' : '') + '>' + (i + 1) + '</option>'; }).join('') + '</select>';
    } else if (type === 'fill' && /_{3,}/.test(it.t)) {
      h += E(it.t).replace(/_{3,}/, '<input type="text" name="' + id + '" autocomplete="off" spellcheck="false" value="' + E(v || '') + '">');
    } else if (type === 'fill' || type === 'sa') {
      h += E(it.t) + '<br><input type="text" name="' + id + '" autocomplete="off" spellcheck="false" value="' + E(v || '') + '" style="margin-top:5px">';
    } else if (type === 'tfng') {
      h += E(it.t) + '</div></div><div class="opts">' + [['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']].map(function (p) { return '<label class="opt"><input type="radio" name="' + id + '" value="' + p[0] + '"' + (v === p[0] ? ' checked' : '') + '>' + p[1] + '</label>'; }).join('') + '</div>';
      return h + '</div>';
    } else if (type === 'tf') {
      h += E(it.t) + '</div></div><div class="opts">' + [['T', 'TRUE'], ['F', 'FALSE']].map(function (p) { return '<label class="opt"><input type="radio" name="' + id + '" value="' + p[0] + '"' + (v === p[0] ? ' checked' : '') + '>' + p[1] + '</label>'; }).join('') + '</div>';
      return h + '</div>';
    } else if (type === 'mcq') {
      h += E(it.t) + '</div></div><div class="opts">' + it.o.map(function (o, i) { var L = 'ABCD'[i]; return '<label class="opt"><input type="radio" name="' + id + '" value="' + L + '"' + (v === L ? ' checked' : '') + '><span><b>' + L + '</b> &nbsp;' + E(o) + '</span></label>'; }).join('') + '</div>';
      return h + '</div>';
    }
    return h + '</div></div></div>';
  }
  function groupHead(g, from, to) {
    return '<div class="gh"><b>Question' + (to > from ? 's ' + from + '–' + to : ' ' + from) + '</b>' + E(g.instr).split('|').join('<br>') + '</div>';
  }
  function exampleHTML(g) {
    var e = g.example; if (!e) { return ''; }
    if (g.table) { return ''; }
    return '<div class="exbox"><b><i>Example</i></b><p>' + E(e.t) + '</p>' + e.o.map(function (o, i) { var L = 'ABCD'[i], on = L === e.a; return '<div class="exo' + (on ? ' ok' : '') + '"><b>' + L + '</b> ' + E(o) + '</div>'; }).join('') + '</div>';
  }
  function splitRow(t) {
    var k = t.search(/_{3,}/), c = t.indexOf(':');
    if (c > -1 && c < k) { return [t.slice(0, c), t.slice(c + 1).trim()]; }
    return [t.slice(0, k).trim(), t.slice(k)];
  }
  function blankIn(txt, id, v) { return E(txt).replace(/_{3,}/, '<input type="text" name="' + id + '" autocomplete="off" spellcheck="false" value="' + E(v || '') + '">'); }
  function tableHTML(gp) {
    var g = gp.g, h = '<table class="ltbl"><tbody>';
    if (g.example) { h += '<tr class="exr"><td><b><i>Example:</i></b><br>' + E(g.example.l) + '</td><td><u>' + E(g.example.t) + '</u></td></tr>'; }
    g.items.forEach(function (it, i) {
      var n = gp.from + i, id = 'l' + n, v = S.ans[id], r = splitRow(it.t);
      h += '<tr class="q' + (S.flags[id] ? ' flagged' : '') + '" id="q-' + id + '" data-id="' + id + '"><td><b>' + E(r[0]) + '</b></td><td><b class="qn2">' + n + ')</b> ' + blankIn(r[1], id, v) + '</td></tr>';
    });
    return h + '</tbody></table>';
  }
  function notesHTML(gp) {
    var g = gp.g, h = '<div class="nbox">', cuts = [2, 4], buf = '';
    g.items.forEach(function (it, i) {
      var n = gp.from + i, id = 'l' + n, v = S.ans[id];
      buf += '<span class="q' + (S.flags[id] ? ' flagged' : '') + '" id="q-' + id + '" data-id="' + id + '">' + blankIn(it.t.replace(/_{3,}/, '(' + n + ') ____'), id, v) + '</span> ';
      if (cuts.indexOf(i + 1) > -1 || i === g.items.length - 1) { h += '<p>' + buf + '</p>'; buf = ''; }
    });
    return h + '</div>';
  }

  /* ---------- render parts ---------- */
  function renderPart() {
    var p = S.part, main = $('#exMain'), part = $('#exPart'), ex = S.ex, h = '';
    part.classList.remove('off');
    if (p === 'r') {
      part.innerHTML = '<b>Part 1 · Reading</b><span>You should spend about 60 minutes on Questions 1–25. Read the two passages and answer the questions.</span>';
      var rs = S.rsec || 0, rd = ex.reading, ps = rd.passages || [{ title: rd.title, paras: rd.paras, lettered: true, headings: rd.headings }], pp = ps[rs] || ps[0], firstN = 1, lastN = 0, lo = {};
      groupsFor('r').forEach(function (o) { if ((o.g.p || 0) === rs) { if (!lo.f) { lo.f = o.from; } lo.t = o.to; } });
      var tabs = '';
      if (ps.length > 1) {
        tabs = '<span class="lt-w">' + ps.map(function (x, i) { var f = 99, t = 0; groupsFor('r').forEach(function (o) { if ((o.g.p || 0) === i) { f = Math.min(f, o.from); t = o.to; } }); return '<button class="lt' + (i === rs ? ' on' : '') + '" data-rs="' + i + '">Section ' + (i + 1) + ' · Q' + f + '–' + t + '</button>'; }).join('') + '</span>';
      }
      var rbar = '<div class="lbar"><div class="lb-row"><div id="lps"><b>Reading · Section ' + (rs + 1) + ' of ' + ps.length + '</b><span>Answer Questions ' + lo.f + '–' + lo.t + '. You have 60 minutes for all 25 questions. No extra time is given at the end.</span></div>' + tabs + '<button class="btn small" id="lfull" title="Full screen">⛶</button></div></div>';
      var left = S.pass || ('<div class="passage"><h1>' + E(pp.title) + '</h1>' + pp.paras.map(function (t, i) { return '<p>' + (pp.lettered ? '<span class="pl">' + String.fromCharCode(65 + i) + '</span>' : '') + E(t) + '</p>'; }).join('') + '</div>');
      var right = groupsFor('r').filter(function (o) { return (o.g.p || 0) === rs; }).map(function (o) {
        var s = '<div class="qgroup">' + groupHead(o.g, o.from, o.to);
        if (o.g.type === 'mh') { s += '<div class="hbox"><b>List of headings</b><ol>' + pp.headings.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ol>' + (o.g.example ? '<p class="ex"><b>Example:</b> ' + E(o.g.example.label.replace('Paragraph ', '')) + ' = ' + o.g.example.a + '</p>' : '') + '</div>'; }
        if (o.g.box) { s += '<div class="hbox wbox"><b>Words</b><div class="wb">' + o.g.box.map(function (x) { return '<span>' + E(x) + '</span>'; }).join('') + '</div></div>'; }
        o.g.items.forEach(function (it, i) { s += itemHTML(o.g.type, it, 'r' + (o.from + i), o.from + i, o.g, pp.headings); });
        return s + '</div>';
      }).join('');
      main.innerHTML = '<div class="lwrap">' + rbar + '<div class="split" id="split"><div class="pane" id="pLeft">' + left + '</div><div class="divider" id="div"></div><div class="pane" id="pRight">' + right + '</div></div></div>';
      part.classList.add('off'); var rf = $('#lfull'); if (rf) { rf.onclick = lfull; }
      $$('[data-rs]').forEach(function (bt) { bt.onclick = function () { S.rsec = +bt.getAttribute('data-rs'); renderPart(); }; });
      dividerInit(); hlInit();
    } else if (p === 'w') {
      var t = S.task, T = t === 1 ? ex.writing.task1 : ex.writing.task2, min = t === 1 ? 150 : 250;
      part.innerHTML = '<b>Part 2 · Writing · Task ' + t + '</b><span>Task ' + t + ' of 2 · about ' + (t === 1 ? 25 : 45) + ' minutes · at least ' + min + ' words</span>';
      var lp = '<div class="passage"><h1>Writing Task ' + t + '</h1><p><i>You should spend about ' + (t === 1 ? 25 : 45) + ' minutes on this task.</i></p>' + (t === 2 ? '<p>Write about the following topic:</p>' : '') + '<p>' + E(T.prompt) + '</p>' + (t === 1 ? '<div class="qimg">' + U.svgChart(T.chart) + '</div><p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p><p><b>Write at least 150 words.</b></p>' : '<p>Give reasons for your answer and include any relevant examples from your own experience.</p><p><b>Write at least 250 words.</b></p>' + (S.o.mode === 'class' ? '' : '<div class="cue"><b>Ideas (practice mode only)</b><ul>' + T.ideas.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div>')) + '</div>';
      main.innerHTML = '<div class="split" id="split"><div class="pane" id="pLeft">' + lp + '</div><div class="divider" id="div"></div><div class="pane"><div class="w-area"><textarea id="wta" spellcheck="false" placeholder="Type your answer here…">' + E(S.texts[t]) + '</textarea><div class="w-count"><span>Minimum ' + min + ' words</span><span id="wcount"></span></div></div></div></div>';
      dividerInit(); wcUpdate();
    } else if (p === 'l') {
      var nQ = G.qlist(ex, 'l').length;
      part.innerHTML = '<b>Part 1 · Listening</b><span>There are ' + ex.listening.sections.length + ' sections. Each recording is played twice. Answer Questions 1–' + nQ + '.</span>';
      var hh = '<div class="lwrap"><div class="lbar" id="lpanel"></div><div class="single lsingle" id="lscroll"><div class="inner">';
      hh += '<div class="linfo" id="linfo"></div>';
      groupsFor('l').forEach(function (o) {
        var f = o.groups[0].from, t = o.groups[o.groups.length - 1].to;
        hh += '<div class="qgroup lsec" data-lsec="' + o.si + '" id="sec' + o.si + '"><h3 style="margin:0 0 4px">Section ' + (o.si + 1) + ' · Questions ' + f + '–' + t + '</h3><p>' + E(o.s.intro) + '</p>';
        o.groups.forEach(function (gp) { hh += groupHead(gp.g, gp.from, gp.to) + exampleHTML(gp.g); if (gp.g.table) { hh += tableHTML(gp); } else if (gp.g.notes) { hh += notesHTML(gp); } else { gp.g.items.forEach(function (it, i) { hh += itemHTML(gp.g.type, it, 'l' + (gp.from + i), gp.from + i, gp.g, null); }); } });
        hh += '</div>';
      });
      main.innerHTML = hh + '</div></div></div>';
      part.classList.add('off'); if (S.linfo === undefined) { S.linfo = true; }
      lpanelRender(); lshow(S.lsec || 0, true);
    } else {
      part.innerHTML = '<b>Part 2 · Speaking</b><span>Record your answers aloud. Tick each question when you have answered it.</span>';
      var sp = ex.speaking, hs = '<div class="single"><div class="inner">';
      hs += '<div id="sp1"><h3 style="margin:0 0 8px">Part 1 · Interview</h3>' + sp.part1.map(function (q, i) { return spCard('p1-' + i, q); }).join('') + '</div>';
      hs += '<div id="sp2" style="margin-top:22px"><h3 style="margin:0 0 8px">Part 2 · Long turn</h3><div class="cue"><b>' + E(sp.part2.topic) + '</b><p>You should say:</p><ul>' + sp.part2.bullets.map(function (b) { return '<li>' + E(b) + '</li>'; }).join('') + '</ul><p>' + E(sp.part2.end) + '</p></div>' +
        '<div class="sp-card" style="margin-top:10px"><div class="rec"><button class="btn small" id="prep">Start 1-minute preparation</button><b id="p2t">—</b></div></div>' + spCard('p2-0', 'Speak for 1–2 minutes on the topic above.') + '</div>';
      hs += '<div id="sp3" style="margin-top:22px"><h3 style="margin:0 0 8px">Part 3 · Discussion</h3>' + sp.part3.map(function (q, i) { return spCard('p3-' + i, q); }).join('') + '</div>';
      main.innerHTML = hs + '</div></div>';
      $('#prep').onclick = prepTimer;
      $$('[data-rec]').forEach(function (b) { b.onclick = function () { startRec(b.getAttribute('data-rec')); }; });
      $$('[data-recstop]').forEach(function (b) { b.onclick = stopRec; });
    }
    restoreFlags(); renderNav();
    var area = $('#exMain .single,#pRight'); if (area) { area.scrollTop = 0; }
  }
  function spCard(id, q) {
    return '<div class="sp-card" id="sp-' + id + '"><div>' + E(q) + '</div><div class="rec"><button class="btn small" data-rec="' + id + '">🎙 Record</button><button class="btn small" data-recstop="' + id + '" disabled>■ Stop</button><span class="muted" id="rs-' + id + '"></span><audio controls hidden id="au-' + id + '"></audio><label class="opt" style="margin-left:auto"><input type="checkbox" data-sp="' + id + '"' + (S.spoke[id] ? ' checked' : '') + '> I answered this</label></div></div>';
  }

  /* ---------- inputs ---------- */
  function onInput(e) {
    var t = e.target;
    if (t.id === 'wta') { S.texts[S.task] = t.value; wcUpdate(); renderNav(); return; }
    if (t.getAttribute && t.getAttribute('data-sp')) { S.spoke[t.getAttribute('data-sp')] = t.checked; renderNav(); return; }
    if (t.id === 'flagCur') { S.flags[curId()] = t.checked; var q = document.getElementById('q-' + curId()); if (q) { q.classList.toggle('flagged', t.checked); } renderNav(); return; }
    if (t.name && /^[rl]\d+$/.test(t.name)) { S.ans[t.name] = t.value; S.cur = +t.name.slice(1); renderNav(); }
  }
  function onFocus(e) { var q = e.target.closest && e.target.closest('.q'); if (q) { S.cur = +q.getAttribute('data-id').slice(1); renderNav(); } }
  function curId() { return S.part === 'r' ? 'r' + S.cur : S.part === 'l' ? 'l' + S.cur : 'w' + S.task; }
  function wcUpdate() {
    var n = U.wc(S.texts[S.task]), min = S.task === 1 ? 150 : 250, el = $('#wcount');
    if (el) { el.innerHTML = 'Words: <b class="' + (n >= min ? 'good' : '') + '">' + n + '</b>'; }
  }
  function restoreFlags() { var f = $('#flagCur'); if (f) { f.checked = !!S.flags[curId()]; } }

  /* ---------- navigator ---------- */
  function qCount(k) { return k === 'r' ? 25 : G.qlist(S.ex, 'l').length; }
  function answered(id) { var v = S.ans[id]; return v != null && String(v).trim() !== ''; }
  function renderNav() {
    var nav = $('#exNav'); if (!nav) { return; }
    var h = '<div class="nav-parts">';
    S.list.forEach(function (p) {
      var on = p.k === S.part;
      if (p.k === 'r' || p.k === 'l') {
        var n = qCount(p.k), a = 0, i; for (i = 1; i <= n; i++) { if (answered(p.k + i)) { a++; } }
        h += '<div class="np' + (on ? ' active' : '') + '" ' + (on ? '' : 'data-go="' + p.k + '" role="button" tabindex="0"') + '><span class="pl">' + p.label + '</span>';
        if (on) { for (i = 1; i <= n; i++) { var id = p.k + i; h += '<button class="qbtn' + (answered(id) ? ' ans' : '') + (S.cur === i ? ' cur' : '') + (S.flags[id] ? ' flag' : '') + '" data-q="' + i + '" aria-label="Question ' + i + '">' + i + '</button>'; } } else { h += '<span class="cnt">' + a + ' of ' + n + '</span>'; }
        h += '</div>';
      } else if (p.k === 'w') {
        h += '<div class="np' + (on ? ' active' : '') + '" ' + (on ? '' : 'data-go="w" role="button" tabindex="0"') + '><span class="pl">Writing</span>';
        [1, 2].forEach(function (t) { h += '<button class="qbtn' + (S.texts[t].trim() ? ' ans' : '') + (on && S.task === t ? ' cur' : '') + '" style="width:auto;padding:0 8px" data-task="' + t + '">Task ' + t + '</button>'; });
        h += '</div>';
      } else {
        var done = Object.keys(S.spoke).filter(function (k) { return S.spoke[k]; }).length;
        h += '<div class="np' + (on ? ' active' : '') + '" ' + (on ? '' : 'data-go="s" role="button" tabindex="0"') + '><span class="pl">Speaking</span>';
        if (on) { ['sp1', 'sp2', 'sp3'].forEach(function (id, i) { h += '<button class="qbtn" style="width:auto;padding:0 8px" data-sp-go="' + id + '">Part ' + (i + 1) + '</button>'; }); } else { h += '<span class="cnt">' + done + ' answered</span>'; }
        h += '</div>';
      }
    });
    h += '</div><div class="nav-right">';
    if (S.part === 'r' || S.part === 'l' || S.part === 'w') { h += '<label class="review"><input type="checkbox" id="flagCur"' + (S.flags[curId()] ? ' checked' : '') + '> <span>Flag for review</span></label>'; }
    if (S.part === 'r' || S.part === 'l') { h += '<button class="arrow" id="prv" aria-label="Previous question">◀</button><button class="arrow" id="nxt" aria-label="Next question">▶</button>'; }
    h += '<button class="submit" id="sub">Submit</button></div>';
    nav.innerHTML = h;
    $$('[data-go]', nav).forEach(function (b) { b.onclick = function () { S.part = b.getAttribute('data-go'); renderPart(); }; });
    $$('[data-q]', nav).forEach(function (b) { b.onclick = function () { goQ(+b.getAttribute('data-q')); }; });
    $$('[data-task]', nav).forEach(function (b) { b.onclick = function (ev) { ev.stopPropagation(); S.part = 'w'; S.task = +b.getAttribute('data-task'); renderPart(); }; });
    $$('[data-sp-go]', nav).forEach(function (b) { b.onclick = function () { var el = document.getElementById(b.getAttribute('data-sp-go')); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }; });
    var pv = $('#prv'), nx = $('#nxt'), n = qCount(S.part);
    if (pv) { pv.onclick = function () { goQ(Math.max(1, S.cur - 1)); }; nx.onclick = function () { goQ(Math.min(n, S.cur + 1)); }; }
    $('#sub').onclick = askSubmit;
    var cn = $('.qbtn.cur', nav); if (cn && cn.scrollIntoView) { try { cn.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { /* ignore */ } }
  }
  function goQ(i) {
    if (S.part === 'r') { var qq = G.qlist(S.ex, 'r')[i - 1]; if (qq && (qq.sec || 0) !== (S.rsec || 0)) { S.rsec = qq.sec || 0; S.cur = i; renderPart(); } }
    if (S.part === 'l') { var ql = G.qlist(S.ex, 'l')[i - 1]; if (ql && ql.sec !== undefined && (ql.sec || 0) !== (S.lsec || 0)) { lshow(ql.sec || 0, true); } }
    S.cur = i; renderNav();
    var q = document.getElementById('q-' + S.part + i); if (q) { q.scrollIntoView({ behavior: 'smooth', block: 'center' }); var inp = $('input,select', q); if (inp && inp.type !== 'radio') { inp.focus({ preventScroll: true }); } }
    $$('.q.cur').forEach(function (x) { x.classList.remove('cur'); }); if (q) { q.classList.add('cur'); }
  }

  /* ---------- split divider + highlighter ---------- */
  function dividerInit() {
    var d = $('#div'), sp = $('#split'); if (!d) { return; }
    var drag = false;
    function move(e) {
      if (!drag) { return; } var r = sp.getBoundingClientRect(), pt = e.touches ? e.touches[0] : e;
      var vertical = w.innerWidth <= 860;
      if (vertical) { var py = Math.min(80, Math.max(15, (pt.clientY - r.top) / r.height * 100)); sp.style.gridTemplateRows = py + '% 10px 1fr'; }
      else { var px = Math.min(75, Math.max(25, (pt.clientX - r.left) / r.width * 100)); sp.style.setProperty('--split', px + '%'); }
    }
    d.addEventListener('pointerdown', function (e) { drag = true; try { d.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } });
    d.addEventListener('pointermove', move);
    d.addEventListener('pointerup', function () { drag = false; });
  }
  function hlInit() {
    var L = $('#pLeft'); if (!L) { return; }
    L.addEventListener('mouseup', showHL); L.addEventListener('touchend', function () { setTimeout(showHL, 50); });
    L.addEventListener('click', function (e) { if (e.target.classList && e.target.classList.contains('hl')) { var m = e.target, p = m.parentNode; while (m.firstChild) { p.insertBefore(m.firstChild, m); } p.removeChild(m); p.normalize(); S.pass = $('#pLeft').innerHTML; } });
  }
  function showHL() {
    var old = $('.ctx'); if (old) { old.remove(); }
    var sel = w.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) { return; }
    var rg = sel.getRangeAt(0), L = $('#pLeft'); if (!L || !L.contains(rg.commonAncestorContainer)) { return; }
    var b = rg.getBoundingClientRect(), c = document.createElement('div'); c.className = 'ctx';
    c.style.left = Math.max(8, b.left + b.width / 2 - 45) + 'px'; c.style.top = Math.max(8, b.top - 40) + 'px';
    c.innerHTML = '<button>Highlight</button>'; document.body.appendChild(c);
    $('button', c).onclick = function () {
      var m = document.createElement('mark'); m.className = 'hl';
      try { rg.surroundContents(m); S.pass = L.innerHTML; } catch (e) { U.toast('Select text inside one paragraph'); }
      sel.removeAllRanges(); c.remove();
    };
  }

  /* ---------- listening audio: official exam procedure ---------- */
  var speakTok = 0, PREVIEW = 40, NOWLISTEN = 5, GAP2 = 5, TRANSFER = 360;
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function stopAudio() {
    speakTok++;
    if (S && S.seq) { clearInterval(S.seq.iv); clearTimeout(S.seq.to); S.seq.run = false; }
    try { if (S && S.aud) { S.aud.onended = null; S.aud.onerror = null; S.aud.pause(); } } catch (e) { /* ignore */ }
    try { if (w.speechSynthesis) { w.speechSynthesis.cancel(); } } catch (e2) { /* ignore */ }
  }
  function pickVoice(i) {
    var v = (w.speechSynthesis.getVoices() || []).filter(function (x) { return /^en/i.test(x.lang); });
    if (!v.length) { return null; }
    var gb = v.filter(function (x) { return /en[-_]GB/i.test(x.lang); }); var pool = gb.length ? gb : v;
    return pool[i % pool.length];
  }
  function beep() {
    try { var AC = w.AudioContext || w.webkitAudioContext, c = new AC(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(c.destination); o.start(); setTimeout(function () { o.stop(); c.close(); }, 350); } catch (e) { /* ignore */ }
  }
  function lset(msg, big, sub) { S.seq.msg = msg; S.seq.big = big; S.seq.sub = sub || ''; lpanelPaint(); }
  function lfull() {
    var d = document, el = d.documentElement;
    try { if (d.fullscreenElement) { d.exitFullscreen(); } else if (el.requestFullscreen) { el.requestFullscreen(); } } catch (e) { /* ignore */ }
  }
  function lshow(si, quiet) {
    S.lsec = si;
    $$('.lsec').forEach(function (x) { x.style.display = (+x.getAttribute('data-lsec') === si) ? '' : 'none'; });
    $$('[data-lt]').forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-lt') === si); });
    var sc = $('#lscroll'); if (sc && !quiet) { sc.scrollTop = 0; }
  }
  function lbarHTML(q) {
    var n = S.ex.listening.sections.length, i, tabs = '<span class="lt-w">';
    for (i = 0; i < n; i++) { tabs += '<button class="lt' + (i === (S.lsec || 0) ? ' on' : '') + (q && q.si === i && q.playing ? ' pl' : '') + '" data-lt="' + i + '">Section ' + (i + 1) + '</button>'; }
    tabs += '</span>';
    return tabs;
  }
  function lbind() {
    $$('[data-lt]').forEach(function (bt) { bt.onclick = function () { lshow(+bt.getAttribute('data-lt')); }; });
    var f = $('#lfull'); if (f) { f.onclick = lfull; }
    var inf = $('#linfob'); if (inf) { inf.onclick = function () { S.linfo = !S.linfo; linfoPaint(); }; }
  }
  function linfoPaint() {
    var el = $('#linfo'); if (!el) { return; }
    if (S.seq || !S.linfo) { el.style.display = 'none'; el.innerHTML = ''; return; }
    el.style.display = '';
    el.innerHTML = '<h3>Listening instructions</h3><ul><li>You will hear ' + S.ex.listening.sections.length + ' recordings. Each recording is played <b>twice</b>.</li><li>Before each recording you have <b>' + PREVIEW + ' seconds</b> to read the questions.</li><li>You cannot pause or replay the recordings.</li><li>At the end you have <b>6 minutes</b> to transfer your answers.</li><li>Use headphones and check your volume now.</li></ul>' + (S.lnote ? '<p class="lnote">' + E(S.lnote) + '</p>' : '');
  }
  function lpanelPaint() {
    var q = S && S.seq, el = $('#lps'); if (!q || !el) { return; }
    el.innerHTML = '<b>' + E(q.msg) + '</b>' + (q.sub ? '<span>' + E(q.sub) + '</span>' : '');
    var g = $('#lgoW'); if (g) { g.innerHTML = q.go ? '<button class="btn small primary" id="lgo">' + E(q.goLabel) + '</button>' : ''; }
    var gb = $('#lgo'); if (gb) { gb.onclick = function () { var f = q.go; q.go = null; if (f) { f(); } }; }
    var c = $('#lpc'); if (c) { c.textContent = q.big || ''; }
    var tw = $('.lt-w'); if (tw) { tw.outerHTML = lbarHTML(q); lbind(); }
  }
  function lpanelRender() {
    var el = $('#lpanel'); if (!el) { return; }
    var q = S.seq;
    if (!q) {
      el.innerHTML = '<div class="lb-row"><button class="btn primary small" id="lstart">▶ Start full test</button><span class="lone">' + S.ex.listening.sections.map(function (x, i) { return '<button class="btn small" data-one="' + i + '">▶ Section ' + (i + 1) + ' only</button>'; }).join('') + '</span><span class="lb-sp"></span>' + lbarHTML(null) + '<button class="btn small" id="linfob" title="Instructions">ⓘ</button><button class="btn small" id="lfull" title="Full screen">⛶</button></div>';
      $('#lstart').onclick = function () { S.lnote = ''; S.linfo = false; startSeq(); };
      $$('[data-one]').forEach(function (bt) { bt.onclick = function () { S.lnote = ''; S.linfo = false; startSeq(+bt.getAttribute('data-one')); }; });
      lbind(); linfoPaint();
      return;
    }
    el.innerHTML = '<div class="lb-row"><span class="dot' + (q.playing ? ' on' : '') + '" id="ldot"></span><div id="lps"></div><span id="lgoW"></span><div class="lp-c" id="lpc"></div>' + lbarHTML(q) + (q.only !== null && q.only !== undefined ? '<button class="btn small" id="lstop">■ Stop</button>' : '') + '<button class="btn small" id="lfull" title="Full screen">⛶</button></div>';
    var st = $('#lstop'); if (st) { st.onclick = function () { stopOne(''); }; }
    lbind(); lpanelPaint(); linfoPaint();
  }
  function startSeq(only) {
    var one = typeof only === 'number';
    S.seq = { si: one ? only : 0, run: true, msg: '', big: '', sub: '', only: one ? only : null };
    S.aud = new Audio(SILENT); try { S.aud.play(); } catch (e) { /* ignore */ }
    lpanelRender(); runSection(one ? only : 0);
  }
  function stopOne(note) { stopAudio(); S.seq = null; S.lnote = note || ''; S.linfo = !!note; lpanelRender(); }
  function countdown(sec, goLabel, done) {
    var q = S.seq, end = Date.now() + sec * 1000;
    clearInterval(q.iv);
    q.go = goLabel ? function () { clearInterval(q.iv); done(); } : null; q.goLabel = goLabel; lpanelPaint();
    function t() { var r = Math.max(0, Math.ceil((end - Date.now()) / 1000)); q.big = G.mmss(r); var c = $('#lpc'); if (c) { c.textContent = q.big; } if (r <= 0) { clearInterval(q.iv); q.go = null; done(); } }
    q.iv = setInterval(t, 250); t();
  }
  function showSection(si) { S.seq.si = si; lshow(si); }
  function after(sec, label, fn) {
    var q = S.seq; clearTimeout(q.to);
    q.goLabel = label; q.go = label ? function () { clearTimeout(q.to); fn(); } : null;
    q.to = setTimeout(function () { q.go = null; fn(); lpanelPaint(); }, sec * 1000); lpanelPaint();
  }
  function runSection(si) {
    var q = S.seq, secs = groupsFor('l'), o = secs[si], f = o.groups[0].from, t = o.groups[o.groups.length - 1].to;
    if (!q.run) { return; }
    showSection(si);
    lset('Section ' + (si + 1) + ': you have ' + PREVIEW + ' seconds to look at Questions ' + f + '–' + t + '.', '', 'Read the questions now. The recording starts automatically.');
    countdown(PREVIEW, '▶ I am ready: start the recording now', function () {
      if (!q.run) { return; }
      beep(); lset('Now listen.', '', 'Section ' + (si + 1) + ', Questions ' + f + '–' + t);
      after(NOWLISTEN, '', function () { playTwice(si, 1); });
    });
  }
  function playTwice(si, n) {
    var q = S.seq; if (!q.run) { return; }
    q.playing = true; var d = $('#ldot'); if (d) { d.classList.add('on'); }
    lset('Section ' + (si + 1) + ' · Recording ' + (n === 1 ? 'first' : 'second') + ' time', '', 'Listen carefully and answer as you listen.');
    playClip(si, function () {
      q.playing = false; d = $('#ldot'); if (d) { d.classList.remove('on'); }
      if (!q.run) { return; }
      if (n === 1) { lset('Now listen again.', '', 'The recording will play a second time.'); after(GAP2, '▶ Play the second time now', function () { playTwice(si, 2); }); }
      else if (q.only !== null && q.only !== undefined) { stopOne('End of Section ' + (si + 1) + '. Play it again or choose another section.'); }
      else if (si + 1 < S.ex.listening.sections.length) { lset('End of Section ' + (si + 1) + '.', '', 'The next section starts shortly.'); after(3, '', function () { runSection(si + 1); }); }
      else { endSeq(); }
    });
  }
  function endSeq() {
    var q = S.seq; lset('That is the end of the Listening Part.', '', 'You now have 6 minutes to transfer your answers onto the answer sheet. Then submit.');
    countdown(TRANSFER, 'Finish and submit now', function () { if (!q.run) { return; } q.run = false; lset('Time for checking is over.', '', 'Please submit your answers.'); askSubmit(); });
  }
  function playClip(si, done) {
    var sec = S.ex.listening.sections[si], tok = ++speakTok, a = S.aud, fell = false;
    function fallback() { if (fell || tok !== speakTok) { return; } fell = true; speakSection(si, tok, done); }
    if (!sec.audio) { fallback(); return; }
    a.onended = function () { if (tok === speakTok && !fell) { done(); } };
    a.onerror = fallback;
    a.src = sec.audio; var pr; try { pr = a.play(); } catch (e) { fallback(); return; }
    if (pr && pr.catch) { pr.catch(fallback); }
  }
  function speakSection(si, tok, done) {
    if (!w.speechSynthesis) { done(); return; }
    var sec = S.ex.listening.sections[si], speakers = {}, ns = 0, lines = [{ w: '', t: 'Section ' + (si + 1) + '. ' + sec.intro, narr: true }].concat(sec.script), i = 0;
    function next() {
      if (tok !== speakTok) { return; }
      if (i >= lines.length) { done(); return; }
      var ln = lines[i++], u = new SpeechSynthesisUtterance(ln.t); u.lang = 'en-GB'; u.rate = 0.92;
      if (ln.narr) { u.voice = pickVoice(0); u.pitch = 1; }
      else { if (!(ln.w in speakers)) { speakers[ln.w] = ns++; } var k = speakers[ln.w]; u.voice = pickVoice(k + 1); u.pitch = k % 2 ? 1.2 : 0.85; }
      u.onend = function () { setTimeout(next, ln.narr ? 1500 : 450); }; u.onerror = function () { setTimeout(next, 100); };
      w.speechSynthesis.speak(u);
    }
    next();
  }

  /* ---------- speaking recorder + timers ---------- */
  var mr = null, mstream = null;
  function startRec(id) {
    stopRec();
    if (!navigator.mediaDevices || !w.MediaRecorder) { setRS(id, 'Recording is not available here – speak aloud, then tick the box.'); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
      mstream = st; var chunks = []; mr = new MediaRecorder(st);
      mr.ondataavailable = function (e) { chunks.push(e.data); };
      mr.onstop = function () { var au = $('#au-' + id); if (au) { au.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); au.hidden = false; } st.getTracks().forEach(function (t) { t.stop(); }); };
      mr.start(); setRS(id, '● Recording…'); recs.cur = id;
      var s = $('[data-recstop="' + id + '"]'); if (s) { s.disabled = false; }
    }, function () { setRS(id, 'Microphone not available – speak aloud, then tick the box.'); });
  }
  function stopRec() {
    try { if (mr && mr.state !== 'inactive') { mr.stop(); } } catch (e) { /* ignore */ }
    if (recs.cur) { setRS(recs.cur, 'Saved on this device only'); var s = $('[data-recstop="' + recs.cur + '"]'); if (s) { s.disabled = true; } recs.cur = null; }
  }
  function setRS(id, t) { var e = $('#rs-' + id); if (e) { e.textContent = t; } }
  var prepId = null;
  function prepTimer() {
    clearInterval(prepId); var left = 60, el = $('#p2t'), phase = 'Preparation';
    function show() { if (el) { el.textContent = phase + ': ' + G.mmss(left); } }
    show(); prepId = setInterval(function () {
      left--; if (left <= 0) { if (phase === 'Preparation') { phase = 'Speak now'; left = 120; } else { clearInterval(prepId); if (el) { el.textContent = 'Time is up'; } return; } }
      show();
    }, 1000);
  }

  /* ---------- submit ---------- */
  function counts() {
    var o = { r: 0, l: 0 }, i; for (i = 1; i <= 25; i++) { if (answered('r' + i)) { o.r++; } } var nl = G.qlist(S.ex, 'l').length; for (i = 1; i <= nl; i++) { if (answered('l' + i)) { o.l++; } } o.nl = nl;
    o.fl = Object.keys(S.flags).filter(function (k) { return S.flags[k]; }).length; return o;
  }
  function askSubmit() {
    var c = counts(), msg = '';
    S.list.forEach(function (p) {
      if (p.k === 'r') { msg += '<li>Reading: ' + c.r + ' of 25 answered</li>'; }
      if (p.k === 'l') { msg += '<li>Listening: ' + c.l + ' of ' + c.nl + ' answered</li>'; }
      if (p.k === 'w') { msg += '<li>Writing: Task 1 ' + U.wc(S.texts[1]) + ' words, Task 2 ' + U.wc(S.texts[2]) + ' words</li>'; }
      if (p.k === 's') { msg += '<li>Speaking: ' + Object.keys(S.spoke).filter(function (k) { return S.spoke[k]; }).length + ' answers ticked</li>'; }
    });
    var m = U.modal('<h3>Submit your exam?</h3><ul>' + msg + (c.fl ? '<li>' + c.fl + ' flagged for review</li>' : '') + '</ul><p class="muted">You cannot change your answers after submitting.</p><div class="acts"><button class="btn" data-close>Go back</button><button class="btn primary" id="go">Submit now</button></div>', { z: 400 });
    $('#go', m.el).onclick = function () { m.close(); finish(false); };
  }

  function record() {
    var u = S.who, r = { v: 1, sk: S.sk, ex: S.ex.n, nm: u.nm || 'Guest', id: u.id || '', cl: u.cl || '', cd: S.o.session ? S.o.session.code : '', sn: u.sn || 0, t0: S.t0, t1: Date.now(), u: Math.round((Date.now() - S.t0) / 1000) };
    var k = S.sk === 'rw' ? 'r' : 'l', key = S.sk === 'rw' ? 'rd' : 'ls';
    if (S.parts & 1) {
      var b = '', s = 0; G.qlist(S.ex, k).forEach(function (q) { var ok = G.isRight(q.type, S.ans[q.id], q.item); b += ok ? '1' : '0'; if (ok) { s++; } });
      r[key] = { s: s, n: b.length, b: b };
    }
    if (S.parts & 2) {
      if (S.sk === 'rw') { r.w1 = S.texts[1]; r.w2 = S.texts[2]; }
      else { r.sp = ['p1-0', 'p1-1', 'p1-2', 'p1-3', 'p2-0', 'p3-0', 'p3-1', 'p3-2', 'p3-3'].map(function (x) { return S.spoke[x] ? '1' : '0'; }).join(''); }
    }
    return r;
  }

  function finish(auto) {
    if (!S) { return; }
    S.done = true; var snap = { r: record(), ans: S.ans, texts: S.texts, mode: S.o.mode, session: S.o.session, ex: S.ex, sk: S.sk, parts: S.parts, auto: auto };
    teardown();
    var code = G.packResult(snap.r); snap.code = code;
    var pc = snap.r.rd || snap.r.ls;
    G.addHist({ ex: snap.r.ex, sk: snap.r.sk, t: snap.r.t1, mode: snap.mode, pct: pc ? U.pct(pc.s, pc.n) : null, rd: snap.r.rd, ls: snap.r.ls, cd: snap.r.cd });
    if (G.cloud) { var rr = snap.r, wc = function (t) { return t ? U.wc(t) : 0; }; G.cloud.report({ ty: 'Exam · ' + G.partNames(snap.sk, snap.parts), ti: 'Exam ' + rr.ex + ': ' + snap.ex.title, sc: pc ? pc.s + '/' + pc.n : '', pc: pc ? U.pct(pc.s, pc.n) : null, mi: Math.round(rr.u / 6) / 10, wr: rr.w1 !== undefined ? 'Task 1: ' + wc(snap.texts[1]) + ' words · Task 2: ' + wc(snap.texts[2]) + ' words' : '', md: snap.mode === 'class' ? 'class' : 'practice' }); }
    if (snap.session) { var sub = G.store.get('sub', {}); sub[snap.session.code + (snap.r.sn ? '|#' + snap.r.sn : '|' + G.norm(snap.r.nm))] = code; G.store.set('sub', sub); }
    G.lastResult = snap; location.hash = 'result'; if (G.route) { G.route(); }
  }

  /* ---------- results page ---------- */
  G.pages = G.pages || {};
  G.pages.result = function (app) {
    var R = G.lastResult;
    if (!R) { app.innerHTML = '<div class="wrap"><div class="panel" style="margin-top:30px"><h3>No result to show</h3><p>Finish an exam to see your marks here.</p><a class="btn primary" href="#home">Home</a></div></div>'; return; }
    var r = R.r, ex = R.ex, showAns = R.mode !== 'class' || (R.session && R.session.showAns);
    var h = '<div class="page-head"><div class="wrap"><span class="eyebrow">' + (R.mode === 'class' ? 'Class test · ' + E(R.session.code) : 'Practice') + '</span><h1>Results · Exam ' + ex.n + ': ' + E(ex.title) + '</h1><p>' + E(r.nm) + (r.cl ? ' · ' + E(r.cl) : '') + ' · ' + G.fmtDT(r.t1) + (R.auto ? ' · time ran out, answers submitted automatically' : '') + '</p></div></div><div class="wrap" style="padding-top:22px">';
    var sc = r.rd || r.ls, skName = r.rd ? 'Reading' : 'Listening';
    h += '<div class="panel"><div class="res-top">';
    if (sc) { var p = U.pct(sc.s, sc.n), lv = G.levelOf(p); h += U.ring(p) + '<div><div class="eyebrow">' + skName + ' score</div><div class="stat"><span class="big">' + sc.s + ' / ' + sc.n + '</span></div><b class="' + lv.cls + '">' + lv.label + '</b></div>'; }
    if (r.w1 != null) { h += '<div><div class="eyebrow">Writing</div><p style="margin:4px 0">Task 1: <b>' + U.wc(r.w1) + '</b> words (min 150)<br>Task 2: <b>' + U.wc(r.w2) + '</b> words (min 250)</p><span class="muted">Marked by your teacher</span></div>'; }
    if (r.sp != null) { h += '<div><div class="eyebrow">Speaking</div><p style="margin:4px 0">' + (r.sp.match(/1/g) || []).length + ' of 9 questions answered</p><span class="muted">Assessed by your teacher</span></div>'; }
    h += '</div></div>';
    if (sc) { h += '<div class="panel"><h3>Performance by question type</h3>' + U.typeBars(G.typeStats([r])) + '</div>'; }
    if (R.mode === 'class') {
      h += '<div class="panel" style="border-color:var(--brand);border-width:2px"><h3>📤 Send this result code to your teacher</h3><p>Copy the code below and send it in your class WhatsApp / Teams chat. Your teacher will see your marks and writing.</p><textarea class="codeout" readonly id="rcode">' + E(R.code) + '</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn primary" id="cp">Copy result code</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(R.code) + '">Send via WhatsApp</a></div></div>';
    } else {
      h += '<div class="panel"><h3>Share with your teacher (optional)</h3><textarea class="codeout" readonly id="rcode" style="min-height:60px">' + E(R.code) + '</textarea><button class="btn small" id="cp" style="margin-top:8px">Copy result code</button></div>';
    }
    if (showAns) {
      if (sc) { h += '<div class="panel"><h3>Answer review</h3>' + reviewTable(R) + '</div>'; }
      if (r.w1 != null) { h += '<div class="panel"><h3>Writing: your answers and model answers</h3><p class="muted">Model answers are guides, not the only correct way to write.</p>' + [1, 2].map(function (t) { var T = t === 1 ? ex.writing.task1 : ex.writing.task2; return '<h4 style="margin:14px 0 4px">Task ' + t + '</h4><p><b>Prompt:</b> ' + E(T.prompt) + '</p><p><b>Your answer (' + U.wc(R.texts[t]) + ' words):</b></p><div class="notice" style="white-space:pre-wrap">' + E(R.texts[t] || '(no answer)') + '</div><p><b>Model answer:</b></p><div class="notice ok" style="white-space:pre-wrap">' + E(T.model) + '</div>'; }).join('') + '</div>'; }
      if (r.ls) { h += '<div class="panel"><h3>Recording transcripts</h3>' + ex.listening.sections.map(function (s, i) { return '<details style="margin-bottom:8px"><summary><b>Section ' + (i + 1) + '</b></summary><p class="muted">' + E(s.intro) + '</p>' + s.script.map(function (l) { return '<p style="margin:4px 0">' + (l.w ? '<b>' + E(l.w) + ':</b> ' : '') + E(l.t) + '</p>'; }).join('') + '</details>'; }).join('') + '</div>'; }
    } else { h += '<div class="notice">Your teacher chose to hide the correct answers for this test.</div>'; }
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:18px 0 30px"><a class="btn primary" href="#' + r.sk + '">Back to exams</a><a class="btn" href="#progress">My progress</a><a class="btn" href="#home">Home</a></div></div>';
    app.innerHTML = h;
    var cp = $('#cp'); if (cp) { cp.onclick = function () { U.copy(R.code, 'Result code copied'); var t = $('#rcode'); if (t) { t.select(); } }; }
  };
  function reviewTable(R) {
    var r = R.r, k = r.rd ? 'r' : 'l', b = (r.rd || r.ls).b, ql = G.qlist(R.ex, k), heads = R.ex.reading.headings;
    var rows = ql.map(function (q, i) {
      var g = R.ans[q.id], ok = b[i] === '1', gt = g == null || g === '' ? '—' : q.type === 'mh' ? 'Heading ' + g : q.type === 'tfng' || q.type === 'tf' ? { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[g] : q.type === 'mcq' ? g : g;
      var qt = q.type === 'mh' ? q.item.label : q.item.t;
      return '<tr><td>' + q.n + '</td><td>' + E(qt) + '</td><td>' + E(gt) + '</td><td><b>' + E(G.keyText(q)) + (q.type === 'mh' ? ' – ' + E(heads[q.item.a - 1]) : '') + '</b></td><td><span class="mk ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓' : '✗') + '</span></td></tr>';
    }).join('');
    return '<div class="tw"><table class="t"><thead><tr><th>#</th><th>Question</th><th>Your answer</th><th>Correct answer</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
})(window);
