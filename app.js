/* GE3 Exam Practice — single-page app, no dependencies */
(function () {
  'use strict';
  var EXAMS = (window.EXAMS || []).slice().sort(function (a, b) { return a.n - b.n; });
  var app = document.getElementById('app');
  var crumbs = document.getElementById('crumbs');
  var timerId = null;

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function store(k, v) { try { if (v === undefined) { return JSON.parse(localStorage.getItem('ge3.' + k)); } localStorage.setItem('ge3.' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function norm(s) { return String(s || '').toLowerCase().replace(/[.,;:!?'"()]/g, '').replace(/\s+/g, ' ').trim(); }
  function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function stopAudio() { if (window.speechSynthesis) { window.speechSynthesis.cancel(); } }

  function setCrumbs(parts) {
    crumbs.innerHTML = parts.map(function (p) { return '<a href="' + p[1] + '">' + esc(p[0]) + '</a>'; }).join('');
  }

  /* ---------- timer widget ---------- */
  function timerHTML(id, minutes) {
    return '<span class="timer" id="' + id + '" data-sec="' + minutes * 60 + '">' + fmt(minutes * 60) + '</span> ' +
      '<button class="btn alt" data-timer="' + id + '">Start / pause</button>';
  }
  function wireTimers(root) {
    $all('[data-timer]', root).forEach(function (b) {
      b.onclick = function () {
        var el = document.getElementById(b.getAttribute('data-timer'));
        if (timerId) { stopTimer(); return; }
        timerId = setInterval(function () {
          var s = parseInt(el.getAttribute('data-sec'), 10) - 1;
          if (s < 0) { stopTimer(); el.style.color = '#c0262d'; return; }
          el.setAttribute('data-sec', s); el.textContent = fmt(s);
        }, 1000);
      };
    });
  }

  /* ---------- question rendering & marking ---------- */
  // sections: [{type, instr, items}] ; headings optional list for 'mh'
  function renderQuestions(sections, headings, prefix) {
    var n = 0, html = '';
    sections.forEach(function (sec) {
      var first = n + 1, last = n + sec.items.length;
      html += '<div class="group"><b>Questions ' + first + (last > first ? '–' + last : '') + '</b>' + esc(sec.instr) + '</div>';
      if (sec.type === 'mh' && headings) {
        html += '<div class="card" style="padding:10px 16px;margin:6px 0"><b>List of headings</b><ol style="margin:6px 0 0;padding-left:22px">' +
          headings.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ol></div>';
      }
      sec.items.forEach(function (it) {
        n++;
        var id = prefix + n;
        html += '<div class="q" id="' + id + '" data-type="' + sec.type + '"><span class="qn">' + n + '.</span>';
        if (sec.type === 'mh') {
          html += esc(it.label) + ' &nbsp; <select name="' + id + '"><option value="">–</option>' +
            headings.map(function (h, i) { return '<option value="' + (i + 1) + '">' + (i + 1) + '</option>'; }).join('') + '</select>';
        } else if (sec.type === 'tfng') {
          html += esc(it.t) + '<div class="opts">' + ['T', 'F', 'NG'].map(function (v) {
            return '<label><input type="radio" name="' + id + '" value="' + v + '"> ' + { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[v] + '</label>';
          }).join('') + '</div>';
        } else if (sec.type === 'fill') {
          html += esc(it.t).replace('____', '<input type="text" name="' + id + '" autocomplete="off" spellcheck="false">');
        } else if (sec.type === 'sa') {
          html += esc(it.t) + '<br><input type="text" name="' + id + '" autocomplete="off" spellcheck="false">';
        } else if (sec.type === 'mcq') {
          html += esc(it.t) + '<div class="opts">' + it.o.map(function (o, i) {
            var L = 'ABCD'[i];
            return '<label><input type="radio" name="' + id + '" value="' + L + '"> <b>' + L + '.</b> ' + esc(o) + '</label>';
          }).join('') + '</div>';
        }
        html += '<div class="fb" hidden></div></div>';
      });
    });
    return html;
  }

  function getAnswer(el) {
    var inp = $('input[type=text]', el);
    if (inp) { return inp.value; }
    var sel = $('select', el);
    if (sel) { return sel.value; }
    var r = $('input[type=radio]:checked', el);
    return r ? r.value : '';
  }
  function isRight(type, given, item) {
    if (!given) { return false; }
    if (type === 'mh') { return String(given) === String(item.a); }
    if (type === 'tfng' || type === 'mcq') { return given === item.a; }
    var g = norm(given);
    return item.a.some(function (a) { return norm(a) === g; });
  }
  function showKey(type, item) {
    if (type === 'mh') { return 'Heading ' + item.a; }
    if (type === 'tfng') { return { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[item.a]; }
    if (type === 'mcq') { return item.a + '. ' + item.o['ABCD'.indexOf(item.a)]; }
    return item.a[0].toUpperCase() + (item.a.length > 1 ? '  (also: ' + item.a.slice(1).join(', ') + ')' : '');
  }
  function markAll(root, sections, prefix) {
    var n = 0, score = 0, total = 0;
    sections.forEach(function (sec) {
      sec.items.forEach(function (it) {
        n++; total++;
        var el = document.getElementById(prefix + n);
        var ok = isRight(sec.type, getAnswer(el), it);
        if (ok) { score++; }
        el.className = 'q ' + (ok ? 'right' : 'wrong');
        var fb = $('.fb', el); fb.hidden = false;
        fb.innerHTML = ok ? '<span class="ok">✓ Correct</span>' : '<span class="bad">✗ Answer:</span> ' + esc(showKey(sec.type, it)) + (it.why ? ' — <i>' + esc(it.why) + '</i>' : '');
        $all('input,select', el).forEach(function (x) { x.disabled = true; });
      });
    });
    return { score: score, total: total };
  }
  function countItems(sections) { return sections.reduce(function (a, s) { return a + s.items.length; }, 0); }
  function scoreBox(res, label) {
    var pct = Math.round(res.score / res.total * 100);
    var msg = pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good — a pass. Review the corrections.' : pct >= 50 ? 'Nearly there. Study the corrections and retry.' : 'Keep practising. Re-read the passage and check each answer.';
    return '<div class="card bandbox"><div class="score">' + res.score + ' / ' + res.total + '</div><div><b>' + label + ' — ' + pct + '%</b><br>' + msg + '</div></div>';
  }

  /* ---------- charts (SVG) ---------- */
  var COLORS = ['#1f5fbf', '#d9480f', '#2b8a3e', '#7048e8'];
  var DASH = ['', '6 4', '2 4', '10 3 2 3'];
  function chartSVG(c) {
    var W = 640, H = 340, L = 54, R = 20, T = 40, B = 70;
    var pw = W - L - R, ph = H - T - B, all = [];
    c.series.forEach(function (s) { all = all.concat(s.data); });
    var max = Math.max.apply(null, all), step = max > 100 ? 50 : max > 50 ? 10 : max > 20 ? 5 : 2;
    var top = Math.ceil(max / step) * step;
    var y = function (v) { return T + ph - v / top * ph; };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' + esc(c.title) + '" style="max-width:680px;font-family:inherit">';
    svg += '<text x="' + W / 2 + '" y="20" text-anchor="middle" font-weight="700" font-size="14" fill="#1d2433">' + esc(c.title) + '</text>';
    for (var v = 0; v <= top; v += step) {
      svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e4e8f1"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="#5d6678">' + v + '</text>';
    }
    svg += '<text transform="rotate(-90)" x="' + -(T + ph / 2) + '" y="14" text-anchor="middle" font-size="11" fill="#5d6678">' + esc(c.unit || '') + '</text>';
    var n = c.labels.length, gw = pw / n;
    c.labels.forEach(function (lb, i) {
      svg += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (T + ph + 16) + '" text-anchor="middle" font-size="11" fill="#5d6678">' + esc(lb) + '</text>';
    });
    if (c.kind === 'bar') {
      var k = c.series.length, bw = Math.min(34, gw * 0.8 / k);
      c.series.forEach(function (s, si) {
        s.data.forEach(function (d, i) {
          var x = L + gw * i + gw / 2 - bw * k / 2 + bw * si;
          svg += '<rect x="' + x + '" y="' + y(d) + '" width="' + (bw - 2) + '" height="' + (T + ph - y(d)) + '" fill="' + COLORS[si] + '"/>';
          svg += '<text x="' + (x + bw / 2 - 1) + '" y="' + (y(d) - 4) + '" text-anchor="middle" font-size="10" fill="#1d2433">' + d + '</text>';
        });
      });
    } else {
      c.series.forEach(function (s, si) {
        var pts = s.data.map(function (d, i) { return (L + gw * i + gw / 2) + ',' + y(d); });
        svg += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + COLORS[si] + '" stroke-width="2.5" stroke-dasharray="' + DASH[si] + '"/>';
        s.data.forEach(function (d, i) { svg += '<circle cx="' + (L + gw * i + gw / 2) + '" cy="' + y(d) + '" r="3.5" fill="' + COLORS[si] + '"/>'; });
      });
    }
    var lx = L;
    c.series.forEach(function (s, si) {
      svg += '<rect x="' + lx + '" y="' + (H - 22) + '" width="14" height="10" fill="' + COLORS[si] + '"/><text x="' + (lx + 20) + '" y="' + (H - 13) + '" font-size="12" fill="#1d2433">' + esc(s.name) + '</text>';
      lx += 30 + s.name.length * 6.6;
    });
    return svg + '</svg>';
  }

  /* ---------- pages ---------- */
  function home() {
    stopTimer(); stopAudio();
    setCrumbs([]);
    app.className = '';
    app.innerHTML = '<h1>General English 3 — Exam Practice</h1><p class="sub">Ten complete practice exams for each skill area. Choose where to start.</p>' +
      '<div class="hero">' +
      '<a class="big rw" href="#/rw"><div class="ico">📖✍️</div><b>Reading &amp; Writing</b><small>10 exams · 25 reading questions + Writing Tasks 1 &amp; 2</small></a>' +
      '<a class="big ls" href="#/ls"><div class="ico">🎧🗣️</div><b>Listening &amp; Speaking</b><small>10 exams · 2 listening sections + 3-part speaking test</small></a>' +
      '</div>' +
      '<div class="me"><img class="pic" src="img/tamer.jpg" alt="Tamer Mohamed Elsenousy"><div><b>Tamer Mohamed Elsenousy</b><span>Lecturer, General English &amp; IELTS<br>University of Technology and Applied Sciences, Salalah<br><i>English with Tamer</i></span></div><img class="lg" src="img/utas-logo.png" alt="UTAS logo"></div>' +
      '<div class="card"><b>How it works</b><ul><li>Answer the questions, press <b>Submit &amp; mark</b> to see your score and the correct answers.</li><li>Writing: write in the box, check the word count, then compare with a model answer.</li><li>Listening: the audio is read aloud by your device (works best in Chrome or Edge). Normal exam rule: you hear each section twice.</li><li>Speaking: use the timers and record yourself to listen back.</li><li>Your scores are saved in this browser.</li></ul></div>';
  }

  function hub(skill) {
    stopTimer(); stopAudio();
    var rw = skill === 'rw';
    setCrumbs([['Home', '#/']]);
    app.className = rw ? 'rw-page' : 'ls-page';
    var h = '<h1>' + (rw ? '📖✍️ Reading &amp; Writing' : '🎧🗣️ Listening &amp; Speaking') + '</h1><p class="sub">' +
      (rw ? 'Each exam: a reading passage with 25 questions, Writing Task 1 (graph description) and Writing Task 2 (essay).' : 'Each exam: two listening sections (' + 'about 20 questions) and a 3-part speaking test.') + '</p><div class="grid">';
    EXAMS.forEach(function (e) {
      var s1 = store(skill + '.' + e.n + '.a'), s2 = store(skill + '.' + e.n + '.b');
      var badge = '';
      if (s1) { badge = '<span class="badge done">' + (rw ? 'Reading ' : 'Listening ') + s1.score + '/' + s1.total + '</span>'; } else { badge = '<span class="badge">Not started</span>'; }
      h += '<a class="tile" href="#/' + skill + '/' + e.n + '"><div class="n">Exam ' + e.n + '</div><div class="t">' + esc(e.title) + '</div>' + badge + '</a>';
    });
    app.innerHTML = h + '</div>';
  }

  function examPage(skill, n) {
    stopTimer(); stopAudio();
    var e = EXAMS.filter(function (x) { return x.n === n; })[0];
    if (!e) { return hub(skill); }
    var rw = skill === 'rw';
    setCrumbs([['Home', '#/'], [rw ? 'Reading & Writing' : 'Listening & Speaking', '#/' + skill]]);
    app.className = rw ? 'rw-page' : 'ls-page';
    var tabs = rw ? ['Reading', 'Writing'] : ['Listening', 'Speaking'];
    app.innerHTML = '<h1>Exam ' + e.n + ': ' + esc(e.title) + '</h1><div class="tabs">' +
      tabs.map(function (t, i) { return '<button class="tab' + (i ? '' : ' on') + '" data-i="' + i + '">' + t + '</button>'; }).join('') + '</div><div id="pane"></div>';
    var render = rw ? [readingPane, writingPane] : [listeningPane, speakingPane];
    function show(i) {
      stopTimer(); stopAudio();
      $all('.tab').forEach(function (b, j) { b.className = 'tab' + (i === j ? ' on' : ''); });
      render[i]($('#pane'), e);
      window.scrollTo(0, 0);
    }
    $all('.tab').forEach(function (b) { b.onclick = function () { show(parseInt(b.getAttribute('data-i'), 10)); }; });
    show(0);
  }

  /* ----- Reading ----- */
  function readingPane(pane, e) {
    var r = e.reading;
    var paras = r.paras.map(function (p, i) { return '<p><span class="pl">' + 'ABCDEFGH'[i] + '</span>' + esc(p) + '</p>'; }).join('');
    pane.innerHTML = '<div class="bar">' + timerHTML('tm', 60) + '<span class="note">Suggested time: 60 minutes</span></div>' +
      '<div class="passage"><div class="text"><h2 style="margin-top:0">' + esc(r.title) + '</h2>' + paras + '</div>' +
      '<div><div id="qs">' + renderQuestions(r.sections, r.headings, 'r') + '</div>' +
      '<div class="bar" style="margin-top:16px"><button class="btn" id="sub">Submit &amp; mark</button><button class="btn alt" id="reset">Reset</button></div><div id="res"></div></div></div>';
    wireTimers(pane);
    $('#sub').onclick = function () {
      stopTimer();
      var res = markAll(pane, r.sections, 'r');
      store('rw.' + e.n + '.a', res);
      $('#res').innerHTML = scoreBox(res, 'Reading');
      $('#sub').disabled = true;
      $('#res').scrollIntoView({ behavior: 'smooth' });
    };
    $('#reset').onclick = function () { readingPane(pane, e); };
  }

  /* ----- Writing ----- */
  function writingPane(pane, e) {
    var w = e.writing;
    function box(id, min) {
      return '<textarea id="' + id + '" placeholder="Write your answer here…"></textarea><div class="wc low" id="' + id + 'c">0 words (minimum ' + min + ')</div>';
    }
    pane.innerHTML = '<div class="bar">' + timerHTML('tm', 60) + '<span class="note">Suggested: Task 1 — 20 min · Task 2 — 40 min</span></div>' +
      '<div class="card"><h2 style="margin-top:0">Writing Task 1</h2><p><i>You should spend about 20 minutes on this task.</i></p><p>' + esc(w.task1.prompt) + '</p>' +
      '<div class="chart">' + chartSVG(w.task1.chart) + '</div><p>Summarise the information by selecting and reporting the main features and make comparisons where relevant. <b>Write at least 150 words.</b></p>' +
      box('t1', 150) + '<p><button class="btn alt" id="m1">Show model answer</button></p><div id="mo1"></div></div>' +
      '<div class="card"><h2 style="margin-top:0">Writing Task 2</h2><p><i>You should spend about 40 minutes on this task.</i></p><p>' + esc(w.task2.prompt) + '</p>' +
      '<p>Give reasons for your answer and include relevant examples from your own knowledge or experience. <b>Write at least 250 words.</b></p>' +
      box('t2', 250) + '<p><button class="btn alt" id="m2">Show model answer &amp; ideas</button></p><div id="mo2"></div></div>' +
      '<div class="card"><b>Self-check</b><div class="cb"><label><input type="checkbox"> I answered every part of the task</label><label><input type="checkbox"> I used paragraphs with clear topic sentences</label><label><input type="checkbox"> I used linking words (however, in addition, as a result)</label><label><input type="checkbox"> I checked spelling, grammar and punctuation</label><label><input type="checkbox"> I met the minimum word count</label></div></div>';
    wireTimers(pane);
    [['t1', 150], ['t2', 250]].forEach(function (p) {
      var ta = $('#' + p[0]), c = $('#' + p[0] + 'c');
      var saved = store('rw.' + e.n + '.' + p[0] + 'text');
      if (saved) { ta.value = saved; }
      function upd() {
        var words = (ta.value.trim().match(/\S+/g) || []).length;
        c.textContent = words + ' words (minimum ' + p[1] + ')';
        c.className = 'wc ' + (words >= p[1] ? 'good' : 'low');
        store('rw.' + e.n + '.' + p[0] + 'text', ta.value);
      }
      ta.oninput = upd; upd();
    });
    $('#m1').onclick = function () { $('#mo1').innerHTML = '<div class="model"><b>Model answer</b> <span class="note">(a guide — your own answer should meet the minimum word count)</span>' + w.task1.model.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>'; };
    $('#m2').onclick = function () {
      $('#mo2').innerHTML = '<div class="model"><b>Key ideas</b><ul>' + w.task2.ideas.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><b>Model answer</b>' +
        w.task2.model.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
    };
  }

  /* ----- Listening ----- */
  function listeningPane(pane, e) {
    var L = e.listening, n0 = 0, html = '';
    var allSecs = [];
    L.sections.forEach(function (s, i) {
      var cnt = countItems(s.qs);
      html += '<div class="card"><h2 style="margin-top:0">Listening Section ' + (i + 1) + '</h2><p>' + esc(s.intro) + ' <b>Questions ' + (n0 + 1) + '–' + (n0 + cnt) + '.</b></p>' +
        '<div class="player" data-sec="' + i + '"><button class="btn play">▶ Play</button><button class="btn alt pause">⏸ Pause</button><button class="btn alt stop">⏹ Stop</button>' +
        '<label>Speed <select class="rate"><option value="0.8">Slow</option><option value="0.95" selected>Normal</option><option value="1.1">Fast</option></select></label>' +
        '<label>Voice <select class="voice"></select></label>' +
        '<span class="note plays">Plays used: 0 / 2</span></div>' +
        '<div class="note" style="margin-top:6px">Exam rule: you hear each section <b>twice</b>. <label><input type="checkbox" class="unl"> Unlimited plays (practice mode)</label></div>' +
        '<div id="lq' + i + '">' + renderQuestions(s.qs, null, 'l' + i + '_') + '</div></div>';
      n0 += cnt; allSecs.push(s);
    });
    pane.innerHTML = '<div class="bar">' + timerHTML('tm', 30) + '<span class="note">Suggested time: about 30 minutes</span></div>' +
      '<div class="card note">⚠️ The audio is generated by your device’s text-to-speech. If you hear nothing, check the volume and use Chrome or Edge. Read the questions first — you get 40 seconds before each section in the real exam.</div>' + html +
      '<div class="bar"><button class="btn" id="sub">Submit &amp; mark</button><button class="btn alt" id="reset">Reset</button></div><div id="res"></div><div id="scripts"></div>';
    wireTimers(pane);
    wireAudio(pane, L.sections);
    $('#sub').onclick = function () {
      stopTimer(); stopAudio();
      var tot = { score: 0, total: 0 };
      L.sections.forEach(function (s, i) {
        var r = markAll(pane, s.qs, 'l' + i + '_');
        tot.score += r.score; tot.total += r.total;
      });
      store('ls.' + e.n + '.a', tot);
      $('#res').innerHTML = scoreBox(tot, 'Listening');
      $('#scripts').innerHTML = '<h2>Audio scripts</h2>' + L.sections.map(function (s, i) {
        return '<div class="script"><b>Section ' + (i + 1) + '</b>' + s.script.map(function (l) { return '<p>' + (l.w ? '<b>' + esc(l.w) + ':</b> ' : '') + esc(l.t) + '</p>'; }).join('') + '</div>';
      }).join('');
      $('#sub').disabled = true;
      $('#res').scrollIntoView({ behavior: 'smooth' });
    };
    $('#reset').onclick = function () { listeningPane(pane, e); };
  }

  function wireAudio(pane, sections) {
    var synth = window.speechSynthesis;
    var supported = !!synth;
    function voices() { return supported ? synth.getVoices().filter(function (v) { return /^en/i.test(v.lang); }) : []; }
    function fillVoices() {
      var vs = voices();
      $all('.voice', pane).forEach(function (sel) {
        var cur = sel.value;
        sel.innerHTML = vs.length ? vs.map(function (v, i) { return '<option value="' + i + '">' + esc(v.name) + '</option>'; }).join('') : '<option>Default</option>';
        if (cur) { sel.value = cur; }
      });
    }
    if (supported) { fillVoices(); synth.onvoiceschanged = fillVoices; }
    $all('.player', pane).forEach(function (pl) {
      var idx = parseInt(pl.getAttribute('data-sec'), 10), plays = 0, playing = false;
      var info = $('.plays', pl);
      $('.play', pl).onclick = function () {
        if (!supported) { alert('Text-to-speech is not supported in this browser. Read the audio script after marking, or use Chrome/Edge.'); return; }
        if (synth.paused) { synth.resume(); return; }
        var unl = $('.unl', pl.parentNode).checked;
        if (!unl && plays >= 2) { info.textContent = 'Both plays used (2 / 2)'; return; }
        synth.cancel();
        plays++; info.textContent = 'Plays used: ' + plays + ' / 2';
        var vs = voices(), base = parseInt($('.voice', pl).value, 10) || 0;
        var rate = parseFloat($('.rate', pl).value), speakers = {}, k = 0;
        sections[idx].script.forEach(function (line) {
          var u = new SpeechSynthesisUtterance(line.t);
          var key = line.w || '_';
          if (!(key in speakers)) { speakers[key] = k++; }
          var sp = speakers[key];
          if (vs.length) { u.voice = vs[(base + sp * 3) % vs.length]; }
          u.rate = rate; u.pitch = sp % 2 ? 1.25 : 0.9; u.lang = 'en-GB';
          synth.speak(u);
        });
      };
      $('.pause', pl).onclick = function () { if (supported) { synth.paused ? synth.resume() : synth.pause(); } };
      $('.stop', pl).onclick = function () { if (supported) { synth.cancel(); } };
    });
  }

  /* ----- Speaking ----- */
  function speakingPane(pane, e) {
    var s = e.speaking;
    function qlist(arr, tag) {
      return arr.map(function (q, i) {
        return '<div class="card"><b>' + (i + 1) + '. ' + esc(q) + '</b><div class="rec" data-rec="' + tag + i + '"></div></div>';
      }).join('');
    }
    pane.innerHTML = '<div class="card"><h2 style="margin-top:0">Speaking test</h2><p>About 8–10 minutes. Speak aloud — don’t just read. Use the record button to listen back and check your fluency, pronunciation and ideas.</p></div>' +
      '<h2>Part 1 — Interview (about 3 minutes)</h2><p class="note">Answer each question in 2–4 sentences with a reason or example.</p>' + qlist(s.part1, 'p1_') +
      '<h2>Part 2 — Long turn</h2><div class="cue"><b>' + esc(s.part2.topic) + '</b><p>You should say:</p><ul>' + s.part2.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><p>' + esc(s.part2.end) + '</p></div>' +
      '<div class="bar" style="margin-top:10px"><span class="note">Preparation (1 min):</span>' + timerHTML('tp', 1) + '<span class="note">Speaking (2 min):</span>' + timerHTML('ts', 2) + '</div>' +
      '<div class="card"><div class="rec" data-rec="p2"></div></div>' +
      '<h2>Part 3 — Discussion (about 4 minutes)</h2><p class="note">Give extended answers: opinion, reason, example, and a comparison or prediction.</p>' + qlist(s.part3, 'p3_') +
      '<div class="card"><b>Self-check</b><div class="cb"><label><input type="checkbox"> I spoke without long pauses</label><label><input type="checkbox"> I gave reasons and examples</label><label><input type="checkbox"> I used a range of vocabulary and linking words</label><label><input type="checkbox"> I used past, present and future forms correctly</label></div></div>';
    // timers: both can run independently; share a single interval per click, so wire manually
    $all('[data-timer]', pane).forEach(function (b) {
      var el = document.getElementById(b.getAttribute('data-timer')), id = null;
      b.onclick = function () {
        if (id) { clearInterval(id); id = null; return; }
        id = setInterval(function () {
          var t = parseInt(el.getAttribute('data-sec'), 10) - 1;
          if (t < 0) { clearInterval(id); id = null; el.style.color = '#c0262d'; return; }
          el.setAttribute('data-sec', t); el.textContent = fmt(t);
        }, 1000);
      };
    });
    $all('.rec', pane).forEach(function (box) { recorder(box); });
  }

  function recorder(box) {
    var mr = null, chunks = [], stream = null;
    box.innerHTML = '<button class="btn rb">● Record</button><button class="btn alt sb" disabled>■ Stop</button><span class="note st"></span><audio controls hidden></audio>';
    var rb = $('.rb', box), sb = $('.sb', box), st = $('.st', box), au = $('audio', box);
    if (!navigator.mediaDevices || !window.MediaRecorder) { box.innerHTML = '<span class="note">Recording is not supported in this browser.</span>'; return; }
    rb.onclick = function () {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s; chunks = []; mr = new MediaRecorder(s);
        mr.ondataavailable = function (ev) { chunks.push(ev.data); };
        mr.onstop = function () {
          au.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
          au.hidden = false; st.textContent = 'Saved on this page only — listen back below.';
          stream.getTracks().forEach(function (t) { t.stop(); });
        };
        mr.start(); rb.disabled = true; sb.disabled = false; st.textContent = 'Recording…';
      }).catch(function () { st.textContent = 'Microphone access was blocked.'; });
    };
    sb.onclick = function () { if (mr && mr.state !== 'inactive') { mr.stop(); } rb.disabled = false; sb.disabled = true; };
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (!h[0]) { return home(); }
    if ((h[0] === 'rw' || h[0] === 'ls') && h[1]) { return examPage(h[0], parseInt(h[1], 10)); }
    if (h[0] === 'rw' || h[0] === 'ls') { return hub(h[0]); }
    home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
