(window.EXAMS = window.EXAMS || []).push({
n: 4, title: 'The Environment and Plastic',
reading: {
  title: 'The Plastic Problem',
  paras: [
    'Plastic is cheap, light and strong, which is why it is used in everything from bottles to car parts. Production has grown enormously since the 1950s. The problem is that most plastic does not break down naturally; a single bottle can remain in the environment for hundreds of years. Much of it ends up in rivers and finally in the sea.',
    'Marine animals suffer greatly. Turtles often mistake plastic bags for jellyfish and eat them, and seabirds feed pieces of plastic to their chicks. Over time, large items break into tiny pieces called microplastics, which are found in drinking water, in fish and even in the air. Scientists are still studying what effect these particles have on human health.',
    'Governments and companies are responding. Many countries have banned or taxed single-use plastic bags, and several supermarkets now sell loose fruit rather than wrapped packs. Some companies are developing packaging made from seaweed or plants that decomposes within months. However, these alternatives are still more expensive than plastic, which limits their use.',
    'Individuals can also make a difference. Carrying a reusable water bottle and shopping bag avoids dozens of items a year. Recycling helps, but only if materials are cleaned and sorted correctly; dirty plastic is often rejected. Community beach clean-ups show young people how much waste there is and encourage them to change their habits.'
  ],
  headings: ['What people can do themselves', 'Plastic\'s rise and its lasting nature', 'Harm done to wildlife and possibly to us', 'Official and business solutions', 'Why metal is better than plastic', 'The future of space travel'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 2 }, { label: 'Paragraph B', a: 3 }, { label: 'Paragraph C', a: 4 }, { label: 'Paragraph D', a: 1 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Plastic production has grown a great deal since the 1950s.', a: 'T' },
      { t: 'A plastic bottle disappears from the environment within a year.', a: 'F' },
      { t: 'Turtles sometimes eat plastic bags.', a: 'T' },
      { t: 'Microplastics have been proved to cause serious illness in humans.', a: 'NG' },
      { t: 'Several supermarkets now sell loose fruit.', a: 'T' },
      { t: 'Packaging made from plants is cheaper than plastic.', a: 'F' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Plastic is cheap, light and ____.', a: ['strong'] },
      { t: 'Much plastic ends up in rivers and finally in the ____.', a: ['sea'] },
      { t: 'Seabirds feed pieces of plastic to their ____.', a: ['chicks'] },
      { t: 'Microplastics are found in drinking water, in fish and even in the ____.', a: ['air'] },
      { t: 'Packaging made from seaweed can decompose within ____.', a: ['months'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Why is plastic used so widely?', o: ['It is rare', 'It is cheap, light and strong', 'It is very old'], a: 'B' },
      { t: 'Why do turtles eat plastic bags?', o: ['They mistake them for jellyfish', 'They are very hungry', 'Fishermen feed them'], a: 'A' },
      { t: 'Why is the use of plant-based packaging limited?', o: ['It is banned', 'Nobody wants it', 'It costs more than plastic'], a: 'C' },
      { t: 'When does recycling help?', o: ['Always', 'When materials are cleaned and sorted', 'Only in large cities'], a: 'B' },
      { t: 'What do beach clean-ups show young people?', o: ['How much waste there is', 'How to earn money', 'Which beaches to close'], a: 'A' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'What have many countries banned or taxed?', a: ['single-use plastic bags', 'single-use plastic bags.', 'plastic bags'] },
      { t: 'How long can a single bottle remain in the environment?', a: ['hundreds of years'] },
      { t: 'What are tiny pieces of plastic called?', a: ['microplastics'] },
      { t: 'What kind of plastic is often rejected for recycling?', a: ['dirty plastic'] },
      { t: 'What does carrying a reusable bottle and bag avoid?', a: ['dozens of items'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The chart shows the percentage of plastic waste that was recycled in four countries in 2010 and 2020.',
    chart: { kind: 'bar', title: 'Plastic waste recycled, 2010 and 2020', unit: '% recycled', labels: ['Country A', 'Country B', 'Country C', 'Country D'],
      series: [{ name: '2010', data: [15, 25, 30, 10] }, { name: '2020', data: [28, 35, 42, 22] }] },
    model: 'The bar chart shows the percentage of plastic waste that was recycled in four countries in 2010 and 2020.\nOverall, the recycling rate rose in every country, and Country C had the highest figures in both years.\nIn 2010, Country C recycled 30% of its plastic, followed by Country B at 25% and Country A at 15%. Country D recycled only 10%. By 2020, all four countries had improved. Country C reached 42%, an increase of 12 percentage points, while Country B rose to 35%.\nThe largest proportional growth was in Country D, whose rate more than doubled to 22%. Country A almost doubled as well, reaching 28%. To sum up, recycling became more common everywhere, although Country C remained the leader.'
  },
  task2: {
    prompt: 'Some people think governments should ban all single-use plastic. Others believe that individuals should decide for themselves. Discuss both views and give your opinion.',
    ideas: ['Ban: fast, fair for everyone, protects sea animals, pushes companies to find alternatives', 'Choice: people dislike being forced, alternatives cost more, education may work better', 'Possible opinion: ban the worst items and educate people about the rest'],
    model: 'Plastic pollution is a serious problem, and there is disagreement about how to solve it. In my view, governments should ban the most harmful single-use items while also educating the public.\nSupporters of a ban argue that it is the fastest and fairest solution. If shops cannot give out plastic bags, everyone must change at the same time, and companies are pushed to invent better packaging. A ban also protects animals such as turtles and seabirds.\nOn the other hand, some people believe that individuals should choose for themselves. They point out that alternatives can be more expensive, and that people may resist rules they feel are forced on them. Education campaigns could change habits without anger.\nI believe a mixed approach works best. Governments should ban products with easy substitutes, such as plastic bags and straws, and schools and media should teach people to reuse and recycle. Together, laws and education can reduce plastic waste much more than either one alone.'
  }
},
listening: { sections: [
  { intro: 'You will hear a student, Yousef, signing up for a beach clean-up with a volunteer organiser.',
    script: [
      { w: 'Organiser', t: 'Hello, Green Coast Volunteers. How can I help?' },
      { w: 'Yousef', t: 'Hi. I saw your poster about the beach clean-up and I would like to take part.' },
      { w: 'Organiser', t: 'Wonderful. It is this Saturday. We meet at the harbour car park at seven thirty in the morning, before it gets hot.' },
      { w: 'Yousef', t: 'How long will it take?' },
      { w: 'Organiser', t: 'About three hours. We finish at ten thirty and then there is a free breakfast for all the volunteers.' },
      { w: 'Yousef', t: 'Should I bring gloves?' },
      { w: 'Organiser', t: 'No, we provide gloves and bags. But please bring a bottle of water and wear a hat. Also, wear shoes, not sandals.' },
      { w: 'Yousef', t: 'Can I bring a friend?' },
      { w: 'Organiser', t: 'Of course. Last time we had forty volunteers and collected over two hundred kilograms of rubbish.' },
      { w: 'Yousef', t: 'That is amazing. I will see you on Saturday.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'The clean-up is on ____', a: ['Saturday'] },
        { t: 'Meeting place: the ____ car park', a: ['harbour', 'harbor'] },
        { t: 'Start time: ____ a.m.', a: ['7.30', '7:30', '730', 'seven thirty', 'seven-thirty', 'half past seven'] },
        { t: 'Volunteers should bring a bottle of ____', a: ['water'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How long does the clean-up take?', o: ['One hour', 'Two hours', 'Three hours'], a: 'C' },
        { t: 'What is provided for volunteers?', o: ['Hats', 'Gloves and bags', 'Sandals'], a: 'B' },
        { t: 'How much rubbish was collected last time?', o: ['Over 200 kilograms', 'Over 40 kilograms', 'Over 2,000 kilograms'], a: 'A' }] }] },
  { intro: 'You will hear a teacher giving a short talk about reducing waste at home.',
    script: [
      { w: '', t: 'Reducing waste at home is easier than most people think. The first step is to say no to things you do not need, such as free plastic bags and straws.' },
      { w: '', t: 'The second step is to reuse. Glass jars can hold food, and old t-shirts make good cleaning cloths. Third, recycle correctly. Rinse bottles and cans, and separate paper from plastic.' },
      { w: '', t: 'Finally, think about food waste. Plan your meals for the week, and keep leftovers in the fridge. Families who do this can save a lot of money as well as helping the environment.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'The first step is to refuse things you do not need.', a: 'T' },
        { t: 'Old t-shirts should be thrown away.', a: 'F' },
        { t: 'Most families in the country recycle every week.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What should you do before recycling bottles and cans?', o: ['Crush them', 'Rinse them', 'Paint them'], a: 'B' },
        { t: 'What is one benefit of planning meals?', o: ['It saves money', 'It takes less time', 'It makes food taste better'], a: 'A' }] }] }
]},
speaking: {
  part1: ['Is there much rubbish in the place where you live?', 'Do you recycle at home? Why or why not?', 'What do you usually do with old things you do not need?', 'Do you like spending time outdoors?'],
  part2: { topic: 'Describe a natural place that you enjoy visiting.', bullets: ['where it is', 'how you get there', 'what you can see or do there', 'how it makes you feel'], end: 'And explain why it is important to protect places like this.' },
  part3: ['What are the biggest environmental problems in your country?', 'Who should do more to protect the environment: governments or individuals?', 'Why is it difficult for people to change their habits?', 'How can schools teach young people to care about nature?']
}
});
