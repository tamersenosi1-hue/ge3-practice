/* Builds the reading, writing-graph and listening activities from the 15 exams, plus speaking quizzes */
(function (w) {
  'use strict';
  var A = w.ACTS = w.ACTS || [], X = w.EXAMS || [];
  A.forEach(function (a) { a.group = 'rw'; a.cat = 'Writing quizzes'; });
  function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var TF = ['True', 'False', 'Not given'], TFK = { T: 0, F: 1, NG: 2 };

  /* ---- 7: Task 2 essay skills (static) ---- */
  A.push({ n: 7, group: 'rw', cat: 'Writing quizzes', icon: '✍️', title: 'Essay Skills (Task 2)', blurb: 'Structure, opinion and style for Writing Task 2.', qs: [
    ['How many paragraphs does a typical Task 2 essay have?', 'Four or five', 'One', 'Ten', 'Two'],
    ['Where should you state your opinion clearly?', 'In the introduction and conclusion', 'Only in the middle', 'Nowhere', 'In the title only'],
    ['A topic sentence…', 'introduces the main idea of a paragraph', 'ends the essay', 'lists all your sources', 'repeats the question'],
    ['Which is the best way to start an example?', 'For example, in Oman many families…', 'Because I like it', 'Example is good', 'So yes'],
    ['Which phrase gives an opinion?', 'In my view', 'According to the graph', 'Firstly', 'In 2019'],
    ['"To what extent do you agree?" means you should…', 'give your opinion and reasons', 'describe a graph', 'retell a story', 'list five facts'],
    ['Which is a good concluding sentence?', 'In conclusion, I believe the benefits outweigh the drawbacks.', 'Also, another thing is cars.', 'Thank you for reading.', 'The end.'],
    ['What should you do before writing?', 'Plan your ideas for a few minutes', 'Start without thinking', 'Count the words only', 'Copy the question'],
    ['Which sentence is more formal?', 'Children should not spend too long online.', 'Kids shouldn\'t be online loads.', 'Kids on phones is bad stuff.', 'No phones for kids, ok?'],
    ['Which linking word shows contrast?', 'However', 'Moreover', 'Therefore', 'For instance'],
    ['On this site, Task 2 asks for at least how many words?', '250', '100', '25', '1000'],
    ['Which is a reason sentence?', 'This is because people have more free time.', 'Good.', 'Many.', 'In 2020.']] });

  X.forEach(function (e, ei) {
    /* ---- reading activity from exam ---- */
    var r = e.reading, qs = [], hs = r.headings;
    r.sections.forEach(function (g) {
      g.items.forEach(function (it) {
        if (g.type === 'mh') { var wrong = sh(hs.filter(function (_, i) { return i !== it.a - 1; })).slice(0, 3), o = sh([hs[it.a - 1]].concat(wrong)); qs.push({ q: it.label + ': which heading fits best?', o: o, a: o.indexOf(hs[it.a - 1]), T: 30 }); }
        else if (g.type === 'tfng') { qs.push({ q: it.t + ' (True / False / Not given)', o: TF, a: TFK[it.a], fixed: true, T: 25 }); }
        else if (g.type === 'mcq') { qs.push({ q: it.t, o: it.o, a: 'ABCD'.indexOf(it.a), T: 25 }); }
      });
    });
    A.push({ n: ei < 10 ? 8 + ei : 50 + ei, group: 'rw', cat: 'Reading quizzes', icon: '📖', title: 'Reading: ' + e.title, blurb: 'Exam ' + e.n + ' passage "' + r.title + '": ' + qs.length + ' questions like the exam (headings, True/False/Not given, multiple choice) from two passages, as in the exam.', ordered: true, T: 25,
      passage: (r.passages || [{ title: r.title, paras: r.paras, lettered: true }]).map(function (ps, si) { return '<b>Reading Section ' + (si + 1) + ': ' + ps.title + '</b>' + ps.paras.map(function (p, i) { return '<p>' + (ps.lettered ? '<b>' + String.fromCharCode(65 + i) + '</b> ' : '') + p + '</p>'; }).join(''); }).join('<hr>'), qs: qs });

    /* ---- graph quiz from exam ---- */
    var c = e.writing.task1.chart, S = c.series, L = c.labels, gq = [], u = c.unit || '', last = L.length - 1, timey = /^\d{4}/.test(L[0]);
    function arg(f) { var best = -1, vals = S.map(function (s) { return f(s); }), m = Math.max.apply(null, vals); if (vals.filter(function (v) { return v === m; }).length !== 1) { return -1; } return vals.indexOf(m); }
    function names(correct) { var o = S.map(function (s) { return s.name; }); return { o: o, a: correct }; }
    var h0 = arg(function (s) { return s.data[0]; }), hl = arg(function (s) { return s.data[last]; });
    if (h0 >= 0) { var n0 = names(h0); gq.push({ q: 'Which was highest in ' + L[0] + '?', o: n0.o, a: n0.a, fixed: true }); }
    if (hl >= 0) { var n1 = names(hl); gq.push({ q: 'Which was highest in ' + L[last] + '?', o: n1.o, a: n1.a, fixed: true }); }
    var lo = arg(function (s) { return -s.data[last]; }); if (lo >= 0) { var n2 = names(lo); gq.push({ q: 'Which was lowest in ' + L[last] + '?', o: n2.o, a: n2.a, fixed: true }); }
    function nums(v) { var set = {}, out = [v]; set[v] = 1; [5, -5, 10, 3, -3, 8, 2].forEach(function (d) { var x = v + d; if (out.length < 4 && x >= 0 && !set[x]) { set[x] = 1; out.push(x); } }); out = sh(out); var suf = /^%/.test(u) ? '%' : (u ? ' ' + u.toLowerCase() : ''); return { o: out.map(function (x) { return x + suf; }), a: out.indexOf(v) }; }
    [[0, Math.floor(L.length / 2)], [S.length > 1 ? 1 : 0, last], [S.length > 2 ? 2 : 0, 1]].forEach(function (p) { var s = S[p[0]], v = s.data[p[1]], nn = nums(v); gq.push({ q: 'What was the value for "' + s.name + '" in ' + L[p[1]] + '?', o: nn.o, a: nn.a }); });
    if (timey) S.slice(0, 3).forEach(function (s) { var d = s.data, inc = d.every(function (x, i) { return !i || x >= d[i - 1]; }), dec = d.every(function (x, i) { return !i || x <= d[i - 1]; }), flat = Math.max.apply(null, d) - Math.min.apply(null, d) <= 2;
      if (inc !== dec || flat) { var ans = flat ? 2 : inc ? 0 : 1; gq.push({ q: 'Between ' + L[0] + ' and ' + L[last] + ', "' + s.name + '"…', o: ['increased', 'decreased', 'stayed stable', 'changed direction many times'], a: ans, fixed: true }); } });
    var bi = arg(function (s) { return s.data[last] - s.data[0]; }); if (timey && bi >= 0) { var n3 = names(bi); gq.push({ q: 'Which showed the biggest increase from ' + L[0] + ' to ' + L[last] + '?', o: n3.o, a: n3.a, fixed: true }); }
    var s0 = S[0], mx = Math.max.apply(null, s0.data); if (s0.data.filter(function (x) { return x === mx; }).length === 1) { var lab = sh(L.filter(function (_, i) { return i !== s0.data.indexOf(mx); })).slice(0, 3), oo = sh([L[s0.data.indexOf(mx)]].concat(lab)); gq.push({ q: (timey ? 'In which year' : 'In which group') + ' was "' + s0.name + '" highest?', o: oo, a: oo.indexOf(L[s0.data.indexOf(mx)]) }); }
    var others = X.filter(function (x) { return x.n !== e.n; }).map(function (x) { return x.writing.task1.chart.title; }), ot = sh(others).slice(0, 3), ao = sh([c.title].concat(ot)); gq.push({ q: 'What does this graph show?', o: ao, a: ao.indexOf(c.title) });
    var seen = {}; gq = gq.filter(function (q) { if (seen[q.q]) { return false; } seen[q.q] = 1; return true; }); gq.forEach(function (q) { q.chart = c; q.T = 20; });
    A.push({ n: ei < 10 ? 18 + ei : 96 + ei, group: 'rw', cat: 'Writing quizzes', icon: '📊', title: 'Task 1 Graph: ' + e.title, blurb: 'Read the Exam ' + e.n + ' Task 1 graph quickly and answer ' + gq.length + ' questions, the skill behind a good description.', qs: gq });

    /* ---- listening activity from exam ---- */
    var lq = [];
    e.listening.sections.forEach(function (sec, si) {
      var blk = { id: 'e' + e.n + 's' + si, intro: 'Section ' + (si + 1) + '. ' + sec.intro, script: sec.script, audio: sec.audio }, any = [];
      sec.qs.forEach(function (g) { g.items.forEach(function (it) {
        if (g.type === 'mcq') { any.push({ q: it.t, o: it.o, a: 'ABCD'.indexOf(it.a), blk: blk, T: 15 }); }
        else if (g.type === 'tf') { any.push({ q: it.t + ' (True / False)', o: ['True', 'False'], a: it.a === 'T' ? 0 : 1, fixed: true, blk: blk, T: 15 }); }
        else if (g.type === 'tfng') { any.push({ q: it.t + ' (True / False / Not given)', o: TF, a: TFK[it.a], fixed: true, blk: blk, T: 15 }); }
      }); });
      lq = lq.concat(any);
    });
    A.push({ n: ei < 10 ? 65 + ei : 101 + ei, group: 'ls', cat: 'Listening quizzes', icon: '🎧', title: 'Listening: ' + e.title, blurb: 'Exam ' + e.n + ': listen to the recordings (twice each) and answer ' + lq.length + ' questions. Use headphones.', ordered: true, listen: true, qs: lq });
  });

  /* ---- speaking quizzes (static) ---- */
  A.push({ n: 75, group: 'ls', cat: 'Speaking quizzes', icon: '💬', title: 'Best Reply', blurb: 'Choose the most natural and complete reply to the examiner.', qs: [
    ['Examiner: Do you enjoy travelling?', 'Yes, I do, because I love discovering new places and cultures.', 'Yes.', 'Travelling is expensive for everybody.', 'I am enjoying travelling since yesterday.'],
    ['Examiner: Tell me about your hometown.', 'I come from Salalah, which is famous for its cool weather in summer.', 'Salalah.', 'My hometown no good.', 'It is a place I am born.'],
    ['You do not understand the question. What do you say?', 'Sorry, could you repeat the question, please?', 'What?', 'I don\'t speak.', '(stay silent)'],
    ['You need time to think. What do you say?', 'That\'s an interesting question. Let me think for a moment.', 'Umm umm umm umm.', 'I do not know anything.', 'Next question.'],
    ['Examiner: Do you prefer studying alone or with friends?', 'I prefer studying with friends because we can explain things to each other.', 'Friends.', 'I prefer study alone because I am prefer.', 'Both are same thing.'],
    ['Which phrase gives an opinion?', 'In my opinion…', 'According to the chart…', 'First of all, the date is…', 'Once upon a time…'],
    ['Which phrase adds a reason?', 'The main reason is that…', 'Despite this…', 'On the other hand…', 'In conclusion…'],
    ['How can you extend a short answer?', 'Add a reason or an example', 'Repeat the same word', 'Speak faster', 'Ask the examiner a question'],
    ['Examiner: How often do you use social media?', 'Almost every day, mostly to keep in touch with my family.', 'Social media is the media.', 'Yes, I often.', 'Never ever not.'],
    ['Which is a good way to disagree politely?', 'I see your point, but I think…', 'You are wrong.', 'No.', 'That is stupid.'],
    ['Examiner: Describe your best friend.', 'My best friend is Ali. He is kind and funny, and we have known each other for years.', 'Friend good.', 'He is my friend who is friend.', 'Best friend best.'],
    ['Which phrase helps you give an example?', 'For instance…', 'However…', 'Therefore…', 'Meanwhile…']] });
  var stress = [['photograph', '1st syllable (PHO-to-graph)', '2nd syllable', '3rd syllable'], ['photographer', '2nd syllable (pho-TO-gra-pher)', '1st syllable', '3rd syllable'], ['important', '2nd syllable (im-POR-tant)', '1st syllable', '3rd syllable'], ['comfortable', '1st syllable (COM-for-ta-ble)', '2nd syllable', '3rd syllable'], ['environment', '2nd syllable (en-VI-ron-ment)', '1st syllable', '3rd syllable'], ['education', '3rd syllable (ed-u-CA-tion)', '1st syllable', '2nd syllable'], ['development', '2nd syllable (de-VEL-op-ment)', '1st syllable', '3rd syllable'], ['communicate', '2nd syllable (com-MU-ni-cate)', '1st syllable', '3rd syllable'], ['technology', '2nd syllable (tech-NOL-o-gy)', '1st syllable', '3rd syllable'], ['vegetable', '1st syllable (VEG-e-ta-ble)', '2nd syllable', '3rd syllable'], ['opinion', '2nd syllable (o-PIN-ion)', '1st syllable', '3rd syllable'], ['interesting', '1st syllable (IN-ter-est-ing)', '2nd syllable', '3rd syllable']];
  A.push({ n: 76, group: 'ls', cat: 'Speaking quizzes', icon: '🎤', title: 'Word Stress', blurb: 'Which syllable is stressed? Clear stress makes your speaking easier to understand.', qs: stress.map(function (x) { return ['Which syllable is stressed in "' + x[0] + '"?', x[1], x[2], x[3], 'No syllable is stressed']; }) });
  var mp = [['ship', 'sheep', 'chip', 'sip'], ['bit', 'beat', 'bet', 'bite'], ['full', 'fool', 'fall', 'foal'], ['bed', 'bad', 'bid', 'bud'], ['pen', 'pan', 'pin', 'pun'], ['cut', 'cat', 'cot', 'kit'], ['light', 'right', 'night', 'lied'], ['very', 'berry', 'vary', 'ferry'], ['pat', 'bat', 'pad', 'pit'], ['thin', 'sin', 'tin', 'fin'], ['walk', 'work', 'wake', 'woke'], ['live', 'leave', 'life', 'love']];
  A.push({ n: 77, group: 'ls', cat: 'Speaking quizzes', icon: '👂', title: 'Listen and Choose the Word', blurb: 'Listen to one word and choose what you heard. Trains the sounds that learners often mix up.', ordered: true, listen: true, qs: mp.map(function (x) { return { q: 'Which word did you hear?', o: [x[0], x[1], x[2], x[3]], a: 0, T: 10, blk: { id: 'mp' + x[0], intro: '', script: [{ w: '', t: x[0] }, { w: '', t: x[0] }] } }; }) });
  A.push({ n: 78, group: 'ls', cat: 'Speaking quizzes', icon: '🗣️', title: 'Part 2 Talk Phrases', blurb: 'Use the right phrase to start, organise and finish a long speaking turn.', qs: [
    ['Which phrase starts a talk?', 'I would like to talk about…', 'Finally, to sum up…', 'That is all.', 'Next question please.'],
    ['Which phrase shows the order of events?', 'First… then… after that…', 'Because of… although…', 'In my opinion…', 'For instance…'],
    ['Which phrase ends a talk?', 'So, that is why this place was special for me.', 'Firstly…', 'Let me start by saying…', 'I would like to talk about…'],
    ['Which phrase describes a place?', 'It is a beautiful place surrounded by mountains.', 'It is a beautiful.', 'Place beautiful mountains.', 'The place was beautifully.'],
    ['Which phrase talks about the past?', 'I went there with my family last summer.', 'I go there with my family last summer.', 'I am going there last summer.', 'I will went there last summer.'],
    ['Which phrase explains why?', 'The reason why I chose it is that…', 'On the contrary…', 'As a result of nothing…', 'Moreover however…'],
    ['You forget a word. What is the best thing to do?', 'Explain it in other words: "It is a thing you use to…"', 'Stop speaking', 'Say it in Arabic only', 'Say "I can\'t"'],
    ['Which phrase describes feelings?', 'I felt really excited and a little nervous.', 'I felt excitement nervous.', 'I am feeled happy.', 'Feelings is good.'],
    ['How long should the Part 2 long turn be?', 'About one to two minutes', 'Ten seconds', 'Fifteen minutes', 'Only one sentence'],
    ['What can you do in the one minute of preparation?', 'Write quick notes using the bullet points', 'Write the whole speech', 'Close your eyes', 'Ask for another topic'],
    ['Which is better?', 'It was a wonderful trip, and I would love to go back.', 'Trip good, go again.', 'Wonderful trip wonderful wonderful.', 'I was a trip.'],
    ['Which phrase gives a final comment?', 'All in all, it was an unforgettable experience.', 'Firstly, it was.', 'Meanwhile, the experience.', 'However, once.']] });
})(window);
