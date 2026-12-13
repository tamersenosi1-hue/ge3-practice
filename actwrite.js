/* Ten writing activities: 5 for Task 1 bar charts, 5 for Task 2 "To what extent do you agree or disagree?" */
(function (w) {
  'use strict';
  var A = w.ACTS = w.ACTS || [];
  function C(title, unit, sfx, labels, a, b) { return { kind: 'bar', title: title, unit: unit, sfx: sfx, labels: labels, series: [a, b] }; }
  var B = {
    dev: C('Average daily time spent on devices', 'Hours per day', ' hours', ['Phone', 'Laptop', 'Television', 'Tablet'], { name: 'Teenagers', data: [5, 3, 2, 1] }, { name: 'Adults', data: [3, 4, 3, 1] }),
    uni: C('Main reason for choosing a university', '% of students', '%', ['Location', 'Fees', 'Reputation', 'Courses', 'Friends'], { name: 'Male students', data: [20, 25, 15, 30, 10] }, { name: 'Female students', data: [10, 20, 30, 35, 5] }),
    mus: C('Visitors to five museums', 'Thousands of visitors', ' thousand', ['Art', 'History', 'Science', 'Maritime', 'Natural history'], { name: '2010', data: [120, 200, 150, 60, 90] }, { name: '2020', data: [180, 160, 300, 45, 135] }),
    fru: C('Fruit and vegetables eaten per person', 'Portions per day', ' portions', ['Italy', 'Japan', 'USA', 'India'], { name: '2000', data: [4, 3, 2, 5] }, { name: '2020', data: [5, 3, 3, 4] }),
    net: C('Households with internet access', '% of households', '%', ['North', 'South', 'East', 'West'], { name: '2010', data: [60, 40, 35, 55] }, { name: '2022', data: [92, 78, 70, 88] })
  };
  B.fru.tf = [['India had the highest value for "2000".', true], ['The lowest value for "2000" was in Italy.', false], ['The figure for Japan stayed the same in both years.', true], ['The figure for India rose between 2000 and 2020.', false]];
  B.net.tf = [['North had the highest value for "2010".', true], ['The lowest value for "2022" was in North.', false], ['The South showed the biggest increase between 2010 and 2022 (38 percentage points).', true], ['The West showed the biggest increase between 2010 and 2022.', false]];
  function sh(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (i * 7 + 3) % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniq(arr, f) { var m = Math.max.apply(null, arr.map(f)); var ix = []; arr.forEach(function (x, i) { if (f(x) === m) { ix.push(i); } }); return ix.length === 1 ? ix[0] : -1; }
  function amax(d) { var m = Math.max.apply(null, d), ix = []; d.forEach(function (x, i) { if (x === m) { ix.push(i); } }); return ix.length === 1 ? ix[0] : -1; }
  function amin(d) { var m = Math.min.apply(null, d), ix = []; d.forEach(function (x, i) { if (x === m) { ix.push(i); } }); return ix.length === 1 ? ix[0] : -1; }
  function fmt(c, v) { return v + (v === 1 ? c.sfx.replace(/s$/, '') : c.sfx); }
  function numOpts(c, v) { var set = {}, out = [v]; set[v] = 1;[1, -1, 2, 5, -5, 3, 10].forEach(function (d) { var x = v + d; if (out.length < 4 && x > 0 && !set[x]) { set[x] = 1; out.push(x); } }); return sh(out).map(function (x) { return fmt(c, x); }); }

  /* ---- 116: read the data ---- */
  function readQs(c, k) {
    var S0 = c.series[0], S1 = c.series[1], L = c.labels, qs = [], i;
    i = amax(S0.data); if (i >= 0) { qs.push({ q: 'Which category has the highest value for "' + S0.name + '"?', o: sh(L.filter(function (_, j) { return j !== i; }).slice(0, 3).concat([L[i]])), a: -1, ans: L[i], chart: c }); }
    var j = (k + 1) % L.length; qs.push({ q: 'What is the value for "' + S1.name + '" in ' + L[j] + '?', o: numOpts(c, S1.data[j]), ans: fmt(c, S1.data[j]), chart: c });
    var d = -1; L.forEach(function (_, m) { if (d < 0 && S0.data[m] !== S1.data[m] && Math.abs(S0.data[m] - S1.data[m]) >= 2 && m !== j) { d = m; } });
    var df = Math.abs(S0.data[d] - S1.data[d]); qs.push({ q: 'What is the difference between "' + S0.name + '" and "' + S1.name + '" for ' + L[d] + '?', o: numOpts(c, df), ans: fmt(c, df), chart: c });
    i = amin(S1.data); if (i >= 0) { qs.push({ q: 'Which category has the lowest value for "' + S1.name + '"?', o: sh(L.filter(function (_, m) { return m !== i; }).slice(0, 3).concat([L[i]])), ans: L[i], chart: c }); }
    return qs;
  }
  /* ---- 117: compare it ---- */
  var STD = ['much higher than', 'slightly higher than', 'the same as', 'lower than'], TWI = ['twice as high as', 'slightly higher than', 'the same as', 'lower than'];
  function cmpQs(c, k) {
    var L = c.labels, out = [], used = {};
    for (var n = 0; n < L.length * 2 && out.length < 4; n++) {
      var m = (n + k) % L.length; if (used[m]) { continue; }
      var a = c.series[0], b = c.series[1], x = a.data[m], y = b.data[m], keepLow = (out.length === 1);
      if (x < y && !keepLow) { var t = a; a = b; b = t; var tv = x; x = y; y = tv; }
      if (x > y && keepLow && out.length === 1) { var t2 = a; a = b; b = t2; var tv2 = x; x = y; y = tv2; }
      var ans, opts;
      if (x === y) { ans = 'the same as'; opts = STD; } else if (x < y) { ans = 'lower than'; opts = STD; } else if (x === 2 * y) { ans = 'twice as high as'; opts = TWI; } else if (x / y >= 1.5) { ans = 'much higher than'; opts = STD; } else if (x / y <= 1.2) { ans = 'slightly higher than'; opts = STD; } else { continue; }
      used[m] = 1;
      out.push({ q: 'In ' + L[m] + ', the figure for "' + a.name + '" (' + fmt(c, x) + ') was ______ the figure for "' + b.name + '" (' + fmt(c, y) + ').', o: sh(opts), ans: ans, chart: c });
    }
    return out;
  }
  /* ---- 118: true or false ---- */
  function tfQs(c) {
    if (c.tf) { return c.tf.map(function (x) { return { q: x[0], o: ['True', 'False'], ans: x[1] ? 'True' : 'False', fixed: true, chart: c }; }); }
    var S0 = c.series[0], S1 = c.series[1], L = c.labels, p = [], i, j;
    i = amax(S0.data); j = (i + 1) % L.length; p.push([L[i] + ' had the highest value for "' + S0.name + '".', true]); p.push([L[j] + ' had the highest value for "' + S0.name + '".', false]);
    var lw = amin(S1.data) >= 0 ? S1 : S0; i = amin(lw.data); j = (i + 2) % L.length; p.push(['The lowest value for "' + lw.name + '" was in ' + L[i] + '.', true]); p.push(['The lowest value for "' + lw.name + '" was in ' + L[j] + '.', false]);
    var s0 = S0.data.reduce(function (a, b) { return a + b; }, 0);
    p.push(['The combined total for "' + S0.name + '" was ' + fmt(c, s0) + '.', true]); p.push(['The combined total for "' + S0.name + '" was ' + fmt(c, s0 + 10) + '.', false]);
    var eq = -1; L.forEach(function (_, m) { if (S0.data[m] === S1.data[m]) { eq = m; } });
    var gm = -1; L.forEach(function (_, m) { if (gm < 0 && S0.data[m] > S1.data[m] && eq !== m) { gm = m; } });
    if (eq >= 0) { p.push(['"' + S0.name + '" and "' + S1.name + '" were equal in ' + L[eq] + '.', true]); }
    if (gm >= 0) { p.push(['In ' + L[gm] + ', "' + S1.name + '" was higher than "' + S0.name + '".', false]); p.push(['In ' + L[gm] + ', "' + S0.name + '" was higher than "' + S1.name + '".', true]); }
    var t = p.filter(function (x) { return x[1]; }), f = p.filter(function (x) { return !x[1]; }), pick = [t[0], f[1], t[2], f[2]];
    return pick.map(function (x) { return { q: x[0], o: ['True', 'False'], ans: x[1] ? 'True' : 'False', fixed: true, chart: c }; });
  }
  function build(list) { list.forEach(function (q) { if (q.ans !== undefined) { q.a = q.o.indexOf(q.ans); } }); return list; }
  function perChart(fn, names) { var out = []; names.forEach(function (nm, k) { out = out.concat(fn(B[nm], k)); }); return build(out); }

  /* ---- 119: overview & introduction (hand written, checked against the data) ---- */
  function mk(c, q, right, w1, w2, w3, T) { return { q: q, o: sh([right, w1, w2, w3]), ans: right, chart: c, T: T || 25 }; }
  var ovQs = build([
    mk(B.uni, 'Which is the best introduction for this chart?', 'The bar chart compares the proportion of male and female students who gave five different reasons for choosing a university.', 'This chart is about students and universities, and I think it is very interesting.', 'Male students gave 20% for location and female students gave 10% for location.', 'University is the best place for young people to study.'),
    mk(B.uni, 'Which is the best overview for this chart?', 'Overall, courses were the most popular reason for both groups, while friends were the least important; reputation mattered much more to women.', 'Overall, I think universities should lower their fees for everybody.', 'Overall, 20% of men chose location and 10% of women chose location.', 'Overall, the chart has two colours and five groups of bars.'),
    mk(B.uni, 'Which sentence does NOT belong in a Task 1 report on this chart?', 'In my opinion, students should choose a university only for its courses.', 'Reputation was chosen by 30% of women but only 15% of men.', 'Fees were more important for men (25%) than for women (20%).', 'Friends were the least popular reason for both groups.'),
    mk(B.uni, 'Which sentence describes a key feature with data?', 'Women were twice as likely as men to choose a university for its reputation (30% compared with 15%).', 'Women are better at choosing universities than men.', 'Reputation is a very good thing to think about.', 'Many students chose reputation, and some of them chose other things.'),
    mk(B.mus, 'Which is the best introduction for this chart?', 'The bar chart illustrates how many people visited five different museums in 2010 and in 2020.', 'Museums are a place where people go in their free time.', 'The science museum had 300 thousand visitors, which is the highest number.', 'I will describe the bar chart about museums in my city.'),
    mk(B.mus, 'Which is the best overview for this chart?', 'Overall, visitor numbers rose at most museums, with the science museum showing the biggest increase, while the history and maritime museums lost visitors.', 'Overall, the museums are very different, and some are bigger than others.', 'Overall, the art museum had 120 thousand visitors in 2010.', 'Overall, the government should spend more money on museums.'),
    mk(B.mus, 'Which sentence is the best comparison?', 'The science museum doubled its visitors from 150 thousand to 300 thousand, whereas the history museum fell from 200 thousand to 160 thousand.', 'The science museum was good and the history museum was not so good.', 'The science museum is more interesting than the history museum.', 'Both museums have a number in 2010 and a number in 2020.'),
    mk(B.mus, 'Which sentence is the best summary of the total?', 'In total, the five museums received 620 thousand visitors in 2010 and 820 thousand in 2020.', 'In total, there were a lot of visitors.', 'In total, I believe that museums are useful.', 'In total, the maritime museum was the smallest of all.'),
    mk(B.net, 'Which is the best introduction for this chart?', 'The bar chart compares the percentage of households with internet access in four regions in 2010 and 2022.', 'The chart is about the internet, which is used by many people today.', 'In 2010, the North had 60% and the South had 40%.', 'Households and regions have internet in the chart.'),
    mk(B.net, 'Which is the best overview for this chart?', 'Overall, internet access increased in every region, and the North had the highest figure in both years.', 'Overall, the internet is better in the North than in the South.', 'Overall, the South went from 40% to 78%.', 'Overall, this graph shows some numbers for four places.'),
    mk(B.net, 'Which sentence uses data and a comparison correctly?', 'The South had the biggest rise, from 40% to 78%, an increase of 38 percentage points, whereas the North rose by 32 points.', 'The South rose a lot more than the North because it has a better government.', 'The South rose from 40% to 78%, and the North was 60% and 92%.', 'The South is the region that people like because of the internet.'),
    mk(B.net, 'Which is the best conclusion or final sentence for the report?', 'In summary, every region improved considerably, although the East still had the lowest level of access in 2022 (70%).', 'In conclusion, I think that the internet is a great invention for all of us.', 'In summary, the figures are 92%, 78%, 70% and 88%.', 'To finish, the chart ends in 2022 and starts in 2010.')
  ]);

  /* ---- 120: language for describing bars ---- */
  var lgQs = build([
    mk(B.dev, 'Teenagers spent five hours a day on their phones, ______ adults spent only three hours.', 'whereas', 'because', 'so that', 'unless', 20),
    mk(B.dev, 'The time spent on tablets was ______ for both groups (one hour each).', 'the same', 'much higher', 'slightly lower', 'twice as long', 20),
    mk(B.dev, 'Adults spent four hours on laptops, ______ than teenagers (three hours).', 'one hour more', 'one hour fewer', 'three times more', 'less', 20),
    mk(B.dev, 'Which verb is best? The chart ______ the average time spent on four devices.', 'compares', 'is comparing to', 'compare', 'comparing', 20),
    mk(B.mus, 'The number of visitors to the science museum ______ from 150 thousand to 300 thousand.', 'doubled', 'halved', 'was stable', 'fluctuated', 20),
    mk(B.mus, 'The maritime museum was ______ popular museum in both years.', 'the least', 'the most', 'more', 'the less', 20),
    mk(B.mus, 'Visitors to the history museum ______ from 200 thousand to 160 thousand.', 'declined', 'soared', 'doubled', 'remained steady', 20),
    mk(B.mus, 'In 2020, the science museum attracted ______ the art museum (300 thousand and 180 thousand).', 'more visitors than', 'fewer visitors than', 'as many visitors as', 'less visitors than', 20),
    mk(B.fru, 'Italians ate five portions in 2020, ______ four portions in 2000.', 'compared with', 'because of', 'in order to', 'unless', 20),
    mk(B.fru, 'The figure for Japan ______ unchanged at three portions.', 'remained', 'rose', 'dropped', 'jumped', 20),
    mk(B.fru, 'Indian consumption ______ from five to four portions, the only decrease in the chart.', 'fell', 'grew', 'climbed', 'increased', 20),
    mk(B.fru, 'Which sentence has the correct form? ', 'The number of portions in the USA rose from two to three.', 'The number of portions in the USA were rose from two to three.', 'The number of portions in the USA rises from two to three in 2020.', 'The number of portions in the USA have raised from two until three.', 25)
  ]);

  var ACT = [
    { n: 116, icon: '🔎', title: 'Read the Data (Task 1 – Bar Chart)', blurb: 'Task 1 starts with reading the chart. Find the highest, the lowest, the values and the differences quickly.', qs: perChart(readQs, ['dev', 'uni', 'mus']) },
    { n: 117, icon: '⚖️', title: 'Compare It (Task 1 – Bar Chart)', blurb: 'Choose the correct comparison phrase (much higher than, twice as high as, the same as) for pairs of bars.', qs: perChart(cmpQs, ['uni', 'mus', 'dev']) },
    { n: 118, icon: '✅', title: 'True or False? (Task 1 – Bar Chart)', blurb: 'Check statements about the chart against the data before you write them in your report.', qs: perChart(tfQs, ['dev', 'fru', 'net']) },
    { n: 119, icon: '🧩', title: 'Introduction and Overview (Task 1 – Bar Chart)', blurb: 'Choose the best introduction, overview, comparison and summary for three bar charts.', qs: ovQs },
    { n: 120, icon: '✏️', title: 'Language Gap-fill (Task 1 – Bar Chart)', blurb: 'Complete sentences with the right trend verb, linking word or comparison to describe the bars.', qs: lgQs }
  ];
  /* extra practice for 117: more charts, more phrases (almost twice, five times, one portion higher, ...) */
  (function () {
    var STDX = ['much higher than', 'slightly higher than', 'the same as', 'lower than'];
    function x(c, q, ans, o) { return { q: q, o: sh(o), ans: ans, chart: c }; }
    var E = [
      x(B.dev, 'In Phone, the figure for "Teenagers" (5 hours) was ______ the figure for "Adults" (3 hours).', 'two hours more than', ['two hours more than', 'two hours fewer than', 'twice as many hours as', 'the same number of hours as']),
      x(B.dev, 'In Laptop, the figure for "Teenagers" (3 hours) was ______ the figure for "Adults" (4 hours).', 'lower than', ['higher than', 'lower than', 'the same as', 'twice as high as']),
      x(B.dev, 'Teenagers\' figure for Phone (5 hours) was ______ their figure for Tablet (1 hour).', 'five times as high as', ['five times as high as', 'slightly higher than', 'twice as high as', 'the same as']),
      x(B.fru, 'In Italy, the figure for "2020" (5 portions) was ______ the figure for "2000" (4 portions).', 'slightly higher than', STDX),
      x(B.fru, 'In India, the figure for "2020" (4 portions) was ______ the figure for "2000" (5 portions).', 'lower than', STDX),
      x(B.fru, 'In the USA, the figure for "2020" (3 portions) was ______ the figure for "2000" (2 portions).', 'one portion higher than', ['one portion higher than', 'one portion lower than', 'twice as high as', 'the same as']),
      x(B.net, 'In the North, the figure for "2022" (92%) was ______ the figure for "2010" (60%).', 'much higher than', STDX),
      x(B.net, 'In the South, the figure for "2022" (78%) was ______ the figure for "2010" (40%).', 'almost twice as high as', ['almost twice as high as', 'slightly higher than', 'the same as', 'lower than']),
      x(B.net, 'In the East, the figure for "2022" (70%) was ______ the figure for "2010" (35%).', 'twice as high as', TWI)
    ];
    ACT[1].qs = ACT[1].qs.concat(build(E));
  })();
  /* ---- Task 2 activities: [question, correct, wrong, wrong, wrong] ---- */
  ACT.push({ n: 121, icon: '🎯', title: 'Understand the Question (Task 2 – Agree/Disagree)', blurb: 'What does "To what extent do you agree or disagree?" ask you to do?', qs: [
    ['"To what extent do you agree or disagree?" asks you to…', 'give your opinion and say how strongly you hold it', 'describe a chart', 'tell a personal story', 'list only the advantages'],
    ['Which question asks for the degree of your agreement?', 'To what extent do you agree or disagree?', 'What are the causes and solutions?', 'Discuss both views.', 'Describe the process.'],
    ['Which answer is allowed in this type of essay?', 'I partly agree, because…', 'I do not have an opinion.', 'I will not answer the question.', 'Both views are exactly the same.'],
    ['Which is the "topic" in this prompt? "Some people think that governments should ban fast food. To what extent do you agree?"', 'banning fast food', 'a graph about food', 'your family', 'the history of food'],
    ['How many positions can you take?', 'Fully agree, partly agree, or disagree', 'Only agree', 'Only disagree', 'None, you must stay neutral'],
    ['Which word in the prompt shows that you must give an opinion?', 'agree', 'some people', 'governments', 'think'],
    ['Why must you read the prompt carefully?', 'To answer exactly the question that is asked', 'To copy it word for word', 'To count the words', 'To find the title'],
    ['What is the minimum length for Task 2 on this site?', '250 words', '150 words', '100 words', '500 words'],
    ['About how long should you spend on Task 2?', '45 minutes', '10 minutes', '25 minutes', '90 minutes'],
    ['Which is the main task of this essay type?', 'Argue your position with reasons and examples', 'Summarise the main features of a chart', 'Describe your daily routine', 'Write a formal email'],
    ['If you agree with only part of the statement, you should write…', 'I partly agree with this view.', 'I do not agree at all.', 'This essay has no view.', 'Everyone must agree.'],
    ['Which is NOT part of answering the question?', 'Repeating the prompt many times', 'Giving a clear position', 'Giving reasons', 'Giving relevant examples']] });
  ACT.push({ n: 122, icon: '🧭', title: 'Position and Thesis (Task 2 – Agree/Disagree)', blurb: 'Choose the thesis statement that answers the question clearly.', qs: [
    ['Prompt: "Homework should be banned." Which thesis is clearest?', 'I strongly disagree, because homework improves learning and builds good study habits.', 'Homework is a thing in schools.', 'Some people like homework and some do not.', 'Homework is difficult for many students and teachers.'],
    ['Prompt: "Cities should have fewer cars." Which thesis shows a partial opinion?', 'I partly agree, because fewer cars would reduce pollution, but some people still need them.', 'Cars are cars and cities are cities.', 'I think that a lot of cars exist.', 'There are cars in my city.'],
    ['Which thesis gives a clear reason?', 'I agree that students should wear uniforms because they reduce pressure to wear expensive clothes.', 'I agree that students should wear uniforms.', 'Uniforms are blue or grey.', 'Some students wear uniforms.'],
    ['Which thesis fits the prompt "Online learning is better than classroom learning. To what extent do you agree?"', 'I largely disagree, because classroom learning gives more support and communication.', 'Online learning happens on the internet.', 'This essay is about learning.', 'Learning is good for people.'],
    ['Which thesis is too vague?', 'Both sides have good points.', 'I strongly agree, because it saves money.', 'I disagree, because it harms health.', 'I partly agree, because it depends on age.'],
    ['Where should the thesis statement be?', 'At the end of the introduction', 'In the middle of paragraph three', 'After the conclusion', 'In the title only'],
    ['Which phrase starts a thesis?', 'In my opinion,', 'According to the graph,', 'Firstly,', 'For instance,'],
    ['Which thesis uses "to a large extent" correctly?', 'I agree to a large extent that museums should be free.', 'I agree to a large extent for museums free.', 'To a large extent I agreeing museums.', 'Large extent museums should free.'],
    ['Which thesis is off-topic for "Governments should spend more on public transport"?', 'Food in restaurants is expensive in many countries.', 'I strongly agree, because it reduces traffic.', 'I disagree, because roads are more important.', 'I partly agree, but only in big cities.'],
    ['Which is the best paraphrase of "Some people think that space exploration is a waste of money"?', 'It is argued by some that spending on space is not worthwhile.', 'Some people think that space exploration is a waste of money.', 'Space is far away and very big.', 'Money is wasted by space people.'],
    ['Which thesis is formal enough for an exam?', 'I firmly believe that governments should invest in renewable energy.', 'No way, governments must do it!', 'I reckon it\'s a cool idea.', 'Energy stuff is great, right?'],
    ['Which thesis keeps the same position all through the essay?', 'I disagree, and in this essay I will explain why the idea is unrealistic.', 'I agree, but I also disagree completely.', 'I have no position at all.', 'I agree in paragraph one and disagree in paragraph two.']] });
  ACT.push({ n: 123, icon: '💡', title: 'Ideas and Examples (Task 2 – Agree/Disagree)', blurb: 'Choose the idea or example that best supports the writer\'s position.', qs: [
    ['Position: "Schools should start later." Which idea supports it?', 'Teenagers need more sleep, so they concentrate better after a later start.', 'Some schools have large playgrounds.', 'Buses are yellow in many countries.', 'Teachers like coffee in the morning.'],
    ['Position: "Social media harms young people." Which idea supports it?', 'Cyberbullying can make teenagers feel afraid and unhappy.', 'Phones can take good photographs.', 'Many people have friends online.', 'Social media is free to join.'],
    ['Position: "Plastic should be banned." Which example is best?', 'In Rwanda, a ban on plastic bags led to cleaner streets.', 'Plastic is a material that is made in factories.', 'I have a plastic bottle in my bag.', 'Bags can be big or small.'],
    ['Which sentence adds a reason?', 'This is because families can save money on transport.', 'Families exist in all countries.', 'Money is paper or metal.', 'Transport takes people places.'],
    ['Which sentence gives a specific example?', 'For example, in Oman many families use air conditioning all summer.', 'There are many examples in the world.', 'Examples are important for essays.', 'Air is everywhere.'],
    ['Which idea is irrelevant to "Governments should invest in renewable energy"?', 'My favourite colour is blue.', 'Solar power can reduce pollution.', 'Wind farms create new jobs.', 'Renewable energy is cheaper in the long run.'],
    ['Which idea is the strongest counter-argument to "Technology makes people lazy"?', 'Technology allows people to learn new skills online at any time.', 'Technology is new.', 'People use phones.', 'Some computers are expensive.'],
    ['Which develops the idea "Remote work saves time"?', 'Employees do not travel for two hours every day, so they can rest or study.', 'Work is done in offices.', 'Time is measured in minutes.', 'Many people have jobs.'],
    ['Position: "Zoos should be closed." Which is a reason?', 'Animals cannot behave naturally in small cages.', 'Zoos have ticket offices.', 'There are zoos in big cities.', 'Children visit them on holidays.'],
    ['What makes an example convincing?', 'It is specific and related to the argument.', 'It is long and about something else.', 'It is a copy of the question.', 'It has no details.'],
    ['Position: "Online shopping is better than shopping in stores." Which supports it?', 'Customers can compare prices quickly and have goods delivered to their door.', 'Stores have doors and windows.', 'Some malls have cinemas.', 'Shopping is a word with eight letters.'],
    ['Which sentence best explains the effect of an idea?', 'As a result, students feel less stressed and perform better.', 'Students are in classrooms.', 'Performance is a noun.', 'Stress is not good, also.']] });
  ACT.push({ n: 124, icon: '🏗️', title: 'Essay Plan and Paragraphs (Task 2 – Agree/Disagree)', blurb: 'Plan the essay, write strong topic sentences and finish with a clear conclusion.', qs: [
    ['Which is the best order for a 4-paragraph agree/disagree essay?', 'Introduction, reason 1, reason 2, conclusion', 'Conclusion, reason 1, introduction, reason 2', 'Reason 1, conclusion, reason 2, introduction', 'Example, introduction, example, conclusion'],
    ['What goes in the introduction?', 'A paraphrase of the question and your opinion', 'All of your examples', 'A new topic', 'A list of vocabulary'],
    ['Which is the best topic sentence for a paragraph about health?', 'The first reason why I agree is that exercise improves health.', 'Health.', 'Many things are in the world.', 'I like exercise and food.'],
    ['What should each body paragraph include?', 'One main idea, an explanation and an example', 'Five unrelated ideas', 'Only a list of words', 'A copy of the introduction'],
    ['Which sentence is a good conclusion?', 'In conclusion, I strongly agree, because the benefits are greater than the risks.', 'Finally, some other people have another view about energy.', 'That is all I know.', 'Thanks for your time.'],
    ['Which should you NOT do in the conclusion?', 'Add a completely new argument', 'Restate your opinion', 'Summarise the main reasons', 'Use a linking phrase'],
    ['How long should you plan before writing?', 'About 5 minutes', 'No time at all', 'Forty minutes', 'Until you have finished'],
    ['Which plan is best for a "partly agree" essay?', 'Paragraph 1: points I agree with. Paragraph 2: points I disagree with.', 'Paragraph 1: my family. Paragraph 2: my country.', 'Paragraph 1: introduction. Paragraph 2: introduction.', 'Paragraph 1: a graph. Paragraph 2: a story.'],
    ['Which linking phrase starts a new paragraph for a second reason?', 'Another important reason is that…', 'Despite this, in conclusion…', 'Whereas the chart…', 'To start again,'],
    ['Why is paragraphing important?', 'It makes the essay easy to follow', 'It increases the word count', 'It hides mistakes', 'It replaces a conclusion'],
    ['Which sentence is a "concession" (admits the other side)?', 'It is true that some people find it expensive; however, the long-term benefits are greater.', 'Everyone must pay a lot of money for it.', 'It is cheap and I like it.', 'Expensive things are always best.'],
    ['What should you do in the last minutes?', 'Check grammar, spelling and word count', 'Start a new paragraph', 'Rewrite the introduction completely', 'Stop writing']] });
  ACT.push({ n: 125, icon: '🗣️', title: 'Opinion Language (Task 2 – Agree/Disagree)', blurb: 'Use the right phrases for opinions, degrees of agreement, reasons, concessions and examples.', qs: [
    ['Which phrase shows a strong opinion?', 'I strongly believe that', 'It is possible that', 'Some people say that', 'There is a chance that'],
    ['Which phrase means "to some degree"?', 'to a certain extent', 'in no way', 'without doubt', 'at no time'],
    ['Which phrase is a concession?', 'Although some people disagree,', 'In conclusion,', 'For example,', 'Firstly,'],
    ['Complete: "______ cars are convenient, they cause serious pollution."', 'Although', 'Because', 'So', 'Unless'],
    ['Which phrase gives an example?', 'For instance,', 'However,', 'Therefore,', 'Moreover,'],
    ['Which phrase shows a result?', 'As a result,', 'In contrast,', 'On the one hand,', 'Whereas'],
    ['Which sentence is more formal?', 'It is widely believed that exercise improves concentration.', 'Everybody knows exercise is great stuff.', 'Exercise is cool, you know.', 'Loads of people say exercise helps.'],
    ['Which sentence is cautious (hedging)?', 'Technology may help students to learn faster.', 'Technology will always make students learn faster.', 'Technology is the only answer.', 'Technology has no effect at all.'],
    ['Complete: "I agree with this view ______ because it protects the environment."', 'to a large extent', 'in no extent', 'at a large extent', 'of large extent'],
    ['Which phrase starts the conclusion?', 'To sum up,', 'Meanwhile,', 'For example,', 'In contrast,'],
    ['Which is correct?', 'In my opinion, governments should do more.', 'In my opinion, governments should to do more.', 'In my opinion, the governments should doing more.', 'In my opinion, governments are should do more.'],
    ['Which phrase shows contrast with the previous idea?', 'On the other hand,', 'Similarly,', 'In addition,', 'Likewise,']] });
  /* ---- 126 Fix the Mistake and 127 Upgrade the Sentence (hand written, every number checked against the charts) ---- */
  var fixQs = build([
    mk(B.uni, "This sentence has ONE mistake: \"Reputation was chosen by 30% of men and 15% of women.\" Which is the corrected version?", "Reputation was chosen by 30% of women and 15% of men.", "Reputation was chosen by 30% of men and 30% of women.", "Reputation chosen by 30% of women and 15% of men.", "Reputation was choosed by 30% of women and 15% of men."),
    mk(B.uni, "This sentence has ONE mistake: \"The figure for fees were higher for men than women.\" Which is the corrected version?", "The figure for fees was higher for men than for women.", "The figure for fees were higher for men than for women.", "The figures for fees was higher for men than women.", "The figure for fees are higher for men then for women."),
    mk(B.uni, "This sentence has ONE mistake: \"Friends were the most popular reason for both groups.\" Which is the corrected version?", "Friends were the least popular reason for both groups.", "Friends was the least popular reason for both groups.", "Friends were the less popular reason for both group.", "Friends were the most popular reason for men only."),
    mk(B.uni, "This sentence has ONE mistake: \"Men are more sensible than women because fees mattered more to them.\" Which is the corrected version?", "Fees were more important for men (25%) than for women (20%).", "Men are more sensible, so fees were 25% for them and 20% for women.", "I think fees were more important for men than for women.", "Fees were more important for men (25%) than for women (20%), which is sensible."),
    mk(B.mus, "This sentence has ONE mistake: \"Visits to the science museum rose from 150 thousand to 300 thousand, a decrease of 150 thousand.\" Which is the corrected version?", "Visits to the science museum rose from 150 thousand to 300 thousand, an increase of 150 thousand.", "Visits to the science museum fell from 150 thousand to 300 thousand, an increase of 150 thousand.", "Visits to the science museum rose from 150 thousand to 300 thousand, an increase of 300 thousand.", "Visits to the science museum rise from 150 thousand to 300 thousand, an increase of 150 thousand."),
    mk(B.mus, "This sentence has ONE mistake: \"The maritime museum was the only museum to lose visitors.\" Which is the corrected version?", "The history and maritime museums were the only ones to lose visitors.", "The art and science museums were the only ones to lose visitors.", "All five museums lost visitors.", "Only the natural history museum lost visitors."),
    mk(B.mus, "This sentence has ONE mistake: \"In 2010, the history museum is the most popular, with 200 thousand visitors.\" Which is the corrected version?", "In 2010, the history museum was the most popular, with 200 thousand visitors.", "In 2010, the history museum will be the most popular, with 200 thousand visitors.", "In 2010, the history museum were the most popular, with 200 thousand visitors.", "In 2010, the history museum has been the most popular, with 200 thousand visitors."),
    mk(B.mus, "This sentence has ONE mistake: \"Visits to the art museum rose by 120 thousand, from 120 thousand to 180 thousand.\" Which is the corrected version?", "Visits to the art museum rose by 60 thousand, from 120 thousand to 180 thousand.", "Visits to the art museum rose by 300 thousand, from 120 thousand to 180 thousand.", "Visits to the art museum fell by 60 thousand, from 120 thousand to 180 thousand.", "Visits to the art museum rose by 180 thousand, from 120 thousand to 180 thousand."),
    mk(B.dev, "This sentence has ONE mistake: \"Teenagers spent more time on laptops than adults.\" Which is the corrected version?", "Adults spent more time on laptops than teenagers (four hours compared with three).", "Teenagers spent as much time on laptops as adults (three hours each).", "Teenagers spent more time on laptops than adults (four hours compared with three).", "Adults spent less time on laptops than teenagers (three hours compared with four)."),
    mk(B.dev, "This sentence has ONE mistake: \"Both groups spent the same time on television.\" Which is the corrected version?", "Both groups spent the same time on tablets (one hour each).", "Both groups spent the same time on phones (three hours each).", "Both groups spent the same time on laptops (four hours each).", "Both groups spent the same time on tablets (two hours each)."),
    mk(B.net, "This sentence has ONE mistake: \"The East had the highest figure in 2010 (35%).\" Which is the corrected version?", "The East had the lowest figure in 2010 (35%).", "The East had the lowest figure in 2010 (45%).", "The East had the lowest figure in 2010 and the highest in 2022.", "The North had the lowest figure in 2010 (60%)."),
    mk(B.fru, "This sentence has ONE mistake: \"The figure for Japan rose slightly between 2000 and 2020.\" Which is the corrected version?", "The figure for Japan remained stable at three portions.", "The figure for Japan dropped to two portions.", "The figure for Japan doubled to six portions.", "The figure for Japan remained stable at five portions.")
  ]);
  var upQs = build([
    mk(B.uni, "Which is the best way to write about Location?", "Location was chosen by 20% of male students, which was double the figure for female students (10%).", "Location was chosen by 20% of male students and location was chosen by 10% of female students.", "A lot of boys said location and not so many girls did.", "Location got 20% for men and 10% for women, which is loads more."),
    mk(B.uni, "Which sentence is the most accurate and specific?", "Courses were the most popular reason for both groups, at 30% for men and 35% for women.", "Courses were quite popular for some students.", "Courses were popular, and people liked them.", "Courses were the most popular reason for both groups, at 35% for men and 30% for women."),
    mk(B.uni, "Which sentence joins the two ideas best?", "Fees were chosen by 25% of men, whereas 20% of women chose them.", "Fees were chosen by 25% of men, because 20% of women chose them.", "Fees 25% of men and 20% of women.", "Fees was chosen by 25% of men but 20% of women was."),
    mk(B.mus, "Which sentence avoids repeating the same verb?", "Visits to the science museum rose from 150 thousand to 300 thousand, while the art museum grew from 120 thousand to 180 thousand.", "Visits to the science museum went up from 150 thousand to 300 thousand, and the art museum went up from 120 thousand to 180 thousand.", "Visits to the science museum went up from 150 thousand to 300 thousand, while the art museum went up too.", "Visits to the science museum went up and up, and the art museum also went up."),
    mk(B.net, "Which is the best way to describe the South in 2022 (78%)?", "Just under 80% of southern households had internet access in 2022.", "Just over 80% of southern households had internet access in 2022.", "Exactly 80% of southern households had internet access in 2022.", "More than 90% of southern households had internet access in 2022."),
    mk(B.fru, "Which sentence is the best way to describe the one decrease?", "India was the only country where consumption fell, from five portions to four.", "India was the only country where consumption rose, from five portions to four.", "India was one of the countries where consumption fell, from four portions to five.", "India fell and the other countries fell too, from five to four."),
    mk(B.dev, "Which is the best overview sentence?", "Overall, teenagers spent more time on phones, whereas adults spent more time on laptops and television.", "Overall, teenagers spent more time on every device.", "Overall, adults spent the most time on phones.", "Overall, tablets were the most popular device."),
    mk(B.net, "Which sentence uses the most formal language?", "The proportion of households with internet access increased considerably in every region.", "The proportion of households with internet access went up a lot in every region.", "Loads more households got the internet everywhere.", "Internet access got really big in all the regions."),
    mk(B.mus, "Which sentence describes the lowest figures correctly?", "The maritime museum attracted the fewest visitors in both years, with 60 thousand in 2010 and 45 thousand in 2020.", "The maritime museum attracted the fewest visitors in both years, with 45 thousand in 2010 and 60 thousand in 2020.", "The natural history museum attracted the fewest visitors in both years.", "The maritime museum attracted the most visitors in both years, with 60 thousand in 2010."),
    mk(B.net, "Which sentence describes the change in the East correctly?", "The proportion in the East doubled, from 35% to 70%.", "The proportion in the East tripled, from 35% to 70%.", "The proportion in the East rose slightly, from 35% to 70%.", "The proportion in the East has doubled, from 70% to 35%."),
    mk(B.uni, "Which sentence describes the least popular reason correctly?", "Friends were the least popular reason, chosen by only 10% of men and 5% of women.", "Friends was the least popular reason, chosen by only 5% of men and 10% of women.", "Friends were the least popular reason, chosen by only 15% of men and 5% of women.", "Friends were the less popular reason, choosen by only 10% of men and 5% of women."),
    mk(B.dev, "Which is the best introduction for this chart?", "The bar chart compares the average number of hours that teenagers and adults spent on four different devices each day.", "Average daily time spent on devices.", "This chart is about teenagers and adults and phones.", "I am going to describe the chart about devices now.")
  ]);
  ACT.push({ n: 126, icon: '🔧', title: 'Fix the Mistake (Task 1 – Bar Chart)', blurb: 'Each sentence about a chart has one mistake (wrong number, wrong comparison, tense, grammar or opinion). Choose the corrected sentence.', qs: fixQs });
  ACT.push({ n: 127, icon: '⭐', title: 'Upgrade the Sentence (Task 1 – Bar Chart)', blurb: 'Choose the most accurate, specific and formal way to report the data: better introductions, overviews, comparisons and approximations.', qs: upQs });
  ACT.forEach(function (a) { if (a.n >= 119) { a.T = 25; } a.group = 'rw'; a.cat = (a.n <= 120 || a.n === 126 || a.n === 127) ? 'Task 1 – Bar Chart games' : 'Task 2 – Agree/Disagree games'; A.push(a); });
})(window);
