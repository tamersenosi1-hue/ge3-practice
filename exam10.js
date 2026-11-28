(window.EXAMS = window.EXAMS || []).push({
n: 10, title: 'Energy and the Future',
reading: {
  title: 'Renewable Energy: Powering the Future',
  paras: [
    'For more than a century, most of the world\'s electricity has come from burning coal, oil and gas. These fuels are cheap and easy to transport, but they release carbon dioxide, which traps heat in the atmosphere and contributes to climate change. Because oil and gas are also limited, many countries are searching for cleaner sources of power.',
    'Renewable energy comes from sources that do not run out, such as the sun, wind and water. Solar panels turn sunlight directly into electricity, and wind turbines use moving air to turn generators. Countries with strong sunshine or steady winds, including many in the Middle East, have particular advantages. In Oman, large solar and wind projects are being developed in desert regions.',
    'The costs have fallen dramatically. Solar panels are now far cheaper than they were ten years ago, and in many places new solar farms produce electricity at a lower price than new coal plants. Renewable projects also create jobs in construction, maintenance and engineering.',
    'However, renewables face challenges. The sun does not shine at night and the wind does not always blow, so electricity must be stored in large batteries or supplied by other sources. Power grids also need to be upgraded to carry electricity from remote areas to cities. Experts believe that these problems can be solved, and that a mixture of energy sources will power the world in the future.'
  ],
  headings: ['Obstacles that must be overcome', 'The problem with burning fuels', 'Falling prices and new jobs', 'Natural power sources and where they work best', 'The invention of the electric lamp', 'Cooking with solar ovens'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 2 }, { label: 'Paragraph B', a: 4 }, { label: 'Paragraph C', a: 3 }, { label: 'Paragraph D', a: 1 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Fossil fuels are cheap and easy to transport.', a: 'T' },
      { t: 'Oil and gas supplies are unlimited.', a: 'F' },
      { t: 'Wind turbines use moving air to turn generators.', a: 'T' },
      { t: 'Oman has the largest solar farm in the world.', a: 'NG' },
      { t: 'Solar panels cost more now than they did ten years ago.', a: 'F' },
      { t: 'Power grids need to be upgraded to carry electricity from remote areas.', a: 'T' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Most electricity has come from burning coal, oil and ____.', a: ['gas'] },
      { t: 'Burning fuels releases ____ dioxide, which traps heat.', a: ['carbon'] },
      { t: 'Solar panels turn sunlight directly into ____.', a: ['electricity'] },
      { t: 'Renewable projects create jobs in construction, maintenance and ____.', a: ['engineering'] },
      { t: 'Electricity must be stored in large ____ when the sun is not shining.', a: ['batteries'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Why are fossil fuels a problem?', o: ['They release carbon dioxide', 'They are too expensive', 'They are too light'], a: 'A' },
      { t: 'Which countries have particular advantages for renewable energy?', o: ['Cold countries', 'Small countries', 'Countries with strong sunshine or steady winds'], a: 'C' },
      { t: 'What has happened to the cost of solar panels?', o: ['It has risen', 'It has fallen dramatically', 'It has stayed the same'], a: 'B' },
      { t: 'Why is storage necessary?', o: ['The sun does not shine at night and the wind does not always blow', 'There is too much electricity', 'Batteries are cheap'], a: 'A' },
      { t: 'What do experts believe about the future?', o: ['Only solar power will be used', 'Only coal will be used', 'A mixture of energy sources will be used'], a: 'C' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'Where in Oman are large solar and wind projects being developed?', a: ['desert regions', 'in desert regions'] },
      { t: 'In many places, new solar farms produce cheaper electricity than what?', a: ['new coal plants', 'coal plants'] },
      { t: 'What needs to be upgraded to carry electricity to cities?', a: ['power grids', 'grids'] },
      { t: 'How have the costs of solar panels fallen?', a: ['dramatically'] },
      { t: 'Burning fuels contributes to what kind of change?', a: ['climate change'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The graph shows the percentage of electricity generated from three sources in one country between 2000 and 2020.',
    chart: { kind: 'line', title: 'Electricity generation by source, 2000–2020', unit: '% of electricity', labels: ['2000', '2005', '2010', '2015', '2020'],
      series: [{ name: 'Coal', data: [50, 45, 38, 28, 20] }, { name: 'Gas', data: [30, 32, 33, 35, 33] }, { name: 'Renewables', data: [5, 8, 14, 25, 38] }] },
    model: 'The line graph shows the proportion of electricity generated from coal, gas and renewable sources in one country between 2000 and 2020.\nOverall, coal declined sharply while renewables grew rapidly, and gas remained fairly stable.\nIn 2000, coal produced half of the country\'s electricity, compared with 30% for gas and just 5% for renewables. The share of coal then fell steadily, reaching 20% in 2020. Gas varied only slightly, rising to a peak of 35% in 2015 and ending the period at 33%.\nThe most remarkable change was in renewables, which grew from 5% to 38% and overtook both coal and gas by 2020. In summary, the country moved from depending mainly on coal to relying most on renewable energy.'
  },
  task2: {
    prompt: 'Some people believe that governments should invest more in renewable energy than in fossil fuels. To what extent do you agree or disagree?',
    ideas: ['Agree: climate change, falling costs, jobs, energy independence, clean air', 'Disagree: fossil fuels are reliable and cheap now, storage problems, big investment needed', 'Possible position: agree strongly, with a gradual change and support for workers'],
    model: 'Energy is essential for modern life, and governments must decide where to spend their money. I strongly agree that renewable energy should receive more investment than fossil fuels.\nThe first reason is the environment. Burning coal, oil and gas releases carbon dioxide, which contributes to climate change and pollutes the air in cities. Renewable sources such as solar and wind power produce electricity without these emissions.\nThe second reason is economic. The cost of solar panels has fallen dramatically, and new projects create jobs in construction and engineering. Moreover, countries with strong sunshine, such as Oman, can reduce their dependence on limited oil and gas supplies.\nSome people argue that renewable energy is unreliable because the sun does not shine at night. However, this problem can be solved with batteries and modern power grids.\nIn conclusion, investing in renewable energy protects the environment and builds a stronger economy, so I believe governments should make it their priority.'
  }
},
listening: { sections: [
  { intro: 'You will hear a teacher booking a school visit to a solar energy centre.',
    script: [
      { w: 'Teacher', t: 'Hello. I would like to book a visit to the Solar Energy Centre for my class.' },
      { w: 'Staff', t: 'Certainly. Which day would you like to come?' },
      { w: 'Teacher', t: 'Next Wednesday, if possible. I have thirty students, aged fifteen.' },
      { w: 'Staff', t: 'That is fine. We can start the tour at nine thirty. It lasts ninety minutes.' },
      { w: 'Teacher', t: 'How much is it per student?' },
      { w: 'Staff', t: 'It is free for school groups, but you must book in advance.' },
      { w: 'Teacher', t: 'Is there somewhere to have lunch?' },
      { w: 'Staff', t: 'Yes, there is a picnic area outside. Your guide will be Mr Khalid, that is K, H, A, L, I, D. He will show the students a model solar house.' },
      { w: 'Teacher', t: 'Wonderful. Thank you very much.' }],
    qs: [
      { type: 'fill', instr: 'Complete the booking form. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Day of visit: ____', a: ['Wednesday'] },
        { t: 'Number of students: ____', a: ['30', 'thirty'] },
        { t: 'Start time: ____ a.m.', a: ['9.30', '9:30', '930', 'nine thirty', 'nine-thirty', 'half past nine'] },
        { t: 'Guide\'s name: Mr ____', a: ['Khalid'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How long does the tour last?', o: ['60 minutes', '90 minutes', '120 minutes'], a: 'B' },
        { t: 'How much does it cost?', o: ['Nothing', 'Two riyals per student', 'Twenty riyals per group'], a: 'A' },
        { t: 'What will the guide show the students?', o: ['A coal power station', 'A wind turbine', 'A model solar house'], a: 'C' }] }] },
  { intro: 'You will hear a talk about saving energy at home.',
    script: [
      { w: '', t: 'You can save energy at home in some simple ways. First, switch off lights when you leave a room, and unplug chargers when you are not using them.' },
      { w: '', t: 'Second, set your air conditioner to twenty-four degrees. Every degree lower uses more electricity. Close the curtains during the hottest part of the day to keep the house cool.' },
      { w: '', t: 'Finally, replace old light bulbs with LED bulbs. They use much less energy and last far longer.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'Every degree lower on an air conditioner uses more electricity.', a: 'T' },
        { t: 'Curtains should be open during the hottest part of the day.', a: 'F' },
        { t: 'Solar panels for homes are cheaper than LED bulbs.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What temperature does the speaker recommend for the air conditioner?', o: ['20 degrees', '24 degrees', '28 degrees'], a: 'B' },
        { t: 'Which light bulbs does the speaker recommend?', o: ['LED bulbs', 'Old bulbs', 'Candles'], a: 'A' }] }] }
]},
speaking: {
  part1: ['Do you try to save electricity at home? How?', 'Is it very hot where you live?', 'Do you use a lot of electrical devices every day?', 'Do you think about the environment when you buy things?'],
  part2: { topic: 'Describe a time when you saw or used a form of new technology that is good for the environment.', bullets: ['what it was', 'where you saw or used it', 'how it worked', 'what you thought about it'], end: 'And explain whether you think this technology will be popular in the future.' },
  part3: ['Why should countries use more renewable energy?', 'Who should pay for the change to clean energy: governments or consumers?', 'How can ordinary people help to save energy?', 'What will energy sources be like in fifty years?']
}
});
