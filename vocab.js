/* Builds the unit vocabulary class activities (by unit and by part of the unit) from vocabdata.js */
(function (w) {
  'use strict';
  var V = w.VOCAB, A = w.ACTS = w.ACTS || [];
  if (!V) { return; }
  function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function parse(s) { var p = s.split('|'); return { w: p[0], pos: p[1], d: p[2], s: p[3] }; }
  var start = { rw: 28, ls: 79 };
  ['rw', 'ls'].forEach(function (g) {
    var B = V[g], id = start[g], all = [];
    B.units.forEach(function (U) {
      var pool = [];
      U.parts.forEach(function (P) { P.items = P.w.map(parse); pool = pool.concat(P.items); });
      U.parts.forEach(function (P) {
        var qs = [];
        function wrong(it) {
          var same = pool.filter(function (x) { return x.w !== it.w && x.pos === it.pos; }), other = pool.filter(function (x) { return x.w !== it.w && x.pos !== it.pos; });
          var c = sh(same).concat(sh(other)), out = [], seen = {}; seen[it.w] = 1;
          c.forEach(function (x) { if (out.length < 3 && !seen[x.w]) { seen[x.w] = 1; out.push(x.w); } });
          return out;
        }
        P.items.forEach(function (it) {
          var ws = wrong(it); if (ws.length < 3) { return; }
          qs.push(['Which word means: "' + it.d + '"?', it.w, ws[0], ws[1], ws[2]]);
          if (it.s && it.s.indexOf('___') >= 0) { var w2 = wrong(it); qs.push([it.s, it.w, w2[0], w2[1], w2[2]]); }
        });
        var a = { n: id++, group: g, cat: 'Vocabulary by unit', icon: '📚', unit: U.u, title: 'Unit ' + U.u + ' · ' + P.p, blurb: U.t + ': ' + P.items.length + ' words from the book (' + B.book + '). Match meanings and complete sentences.', T: 15, qs: qs };
        A.push(a); all = all.concat(P.items.map(function (it) { return { it: it, pool: pool }; }));
      });
    });
    // mixed review of the whole book
    var mq = [];
    sh(all).slice(0, 30).forEach(function (o) {
      var it = o.it, c = sh(o.pool.filter(function (x) { return x.w !== it.w; })), out = [], seen = {}; seen[it.w] = 1;
      c.forEach(function (x) { if (out.length < 3 && !seen[x.w]) { seen[x.w] = 1; out.push(x.w); } });
      if (out.length === 3) { mq.push([it.s && it.s.indexOf('___') >= 0 ? it.s : 'Which word means: "' + it.d + '"?', it.w, out[0], out[1], out[2]]); }
    });
    A.push({ n: id++, group: g, cat: 'Vocabulary by unit', icon: '🏆', unit: 99, title: 'Mixed review · all units', blurb: '30 random words from every unit of ' + B.book + '. Different every time you open the page.', T: 15, qs: mq });
  });
})(window);
