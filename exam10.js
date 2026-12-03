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
 {
  "intro": "You will hear a radio interview with an engineer, Dr Collins, about solar energy.",
  "audio": "audio/e10s1.mp3",
  "dur": 116,
  "script": [
   {
    "w": "Host",
    "t": "Today I am talking to Dr Alan Collins, an engineer who works on solar energy. Dr Collins, how popular is solar power now?"
   },
   {
    "w": "Dr",
    "t": "Very popular. Ten years ago it supplied about two per cent of the world's electricity. Today it is around eight per cent, and it is growing fast."
   },
   {
    "w": "Host",
    "t": "Why has it grown so quickly?"
   },
   {
    "w": "Dr",
    "t": "Mainly because of cost. Solar panels are about eighty per cent cheaper than they were ten years ago. Government support helped too, but price is the key reason."
   },
   {
    "w": "Host",
    "t": "Is solar power suitable for every country?"
   },
   {
    "w": "Dr",
    "t": "Sunny countries benefit most, of course. But even in cloudy countries panels produce electricity. Germany is a good example."
   },
   {
    "w": "Host",
    "t": "What is the biggest challenge?"
   },
   {
    "w": "Dr",
    "t": "Storage. The sun does not shine at night, so we need batteries. Batteries are improving, but they are still expensive, and that is the main limit at the moment."
   },
   {
    "w": "Host",
    "t": "What happens to old panels?"
   },
   {
    "w": "Dr",
    "t": "Most are made of glass and aluminium, so they can be recycled. At the moment only a small proportion are recycled, but new factories are opening."
   },
   {
    "w": "Host",
    "t": "Can ordinary families use solar power?"
   },
   {
    "w": "Dr",
    "t": "Yes. A typical family can cover more than half of its electricity needs with panels on the roof. The panels usually last about twenty-five years."
   },
   {
    "w": "Host",
    "t": "And your own research?"
   },
   {
    "w": "Dr",
    "t": "I am working on panels that are thin and flexible, so they can be put on windows and even on clothes."
   }
  ],
  "qs": [
   {
    "type": "mcq",
    "instr": "Choose the correct letter, A, B or C.",
    "items": [
     {
      "t": "What percentage of the world's electricity does solar power supply today?",
      "o": [
       "Two per cent",
       "Eight per cent",
       "Eighty per cent"
      ],
      "a": "B"
     },
     {
      "t": "What is the main reason for the growth of solar power?",
      "o": [
       "Government support",
       "Lower cost",
       "Better weather"
      ],
      "a": "B"
     },
     {
      "t": "What is the biggest challenge?",
      "o": [
       "Storage",
       "Recycling",
       "Space"
      ],
      "a": "A"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN TWO WORDS for each answer.",
    "items": [
     {
      "t": "Which country does Dr Collins give as an example of a cloudy country using solar?",
      "a": [
       "Germany"
      ]
     },
     {
      "t": "Besides glass, which metal are old panels mostly made of?",
      "a": [
       "aluminium",
       "aluminum"
      ]
     },
     {
      "t": "How long do panels usually last? (number of years)",
      "a": [
       "25",
       "twenty-five",
       "twenty five",
       "25 years",
       "twenty-five years"
      ]
     }
    ]
   },
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Solar panels do not produce electricity in cloudy countries.",
      "a": "F"
     },
     {
      "t": "Most old solar panels are already recycled.",
      "a": "F"
     },
     {
      "t": "A typical family can cover more than half of its electricity needs with panels.",
      "a": "T"
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a man, Adam, asking about a home energy check.",
  "audio": "audio/e10s2.mp3",
  "dur": 79,
  "script": [
   {
    "w": "Clerk",
    "t": "Green Homes Advice Line, good morning."
   },
   {
    "w": "Adam",
    "t": "Hello. I would like a home energy check, please."
   },
   {
    "w": "Clerk",
    "t": "Certainly. An adviser will visit your house and look at how you use energy. Can I take your name?"
   },
   {
    "w": "Adam",
    "t": "Adam Whitfield. That is W, H, I, T, F, I, E, L, D."
   },
   {
    "w": "Clerk",
    "t": "Thank you. The visit takes about ninety minutes. The adviser will check windows, heating and insulation."
   },
   {
    "w": "Adam",
    "t": "How much does it cost?"
   },
   {
    "w": "Clerk",
    "t": "It is free for households with children, otherwise it is twenty-five pounds."
   },
   {
    "w": "Adam",
    "t": "We have two children, so that is free. When is the next appointment?"
   },
   {
    "w": "Clerk",
    "t": "The first available is Thursday the ninth, in the morning."
   },
   {
    "w": "Adam",
    "t": "Good. Will I get a report?"
   },
   {
    "w": "Clerk",
    "t": "Yes, within one week. It will include a list of recommended improvements, and an estimate of how much money you could save."
   },
   {
    "w": "Adam",
    "t": "Do you also offer grants?"
   },
   {
    "w": "Clerk",
    "t": "Yes, for insulation. Grants can cover up to half of the cost."
   },
   {
    "w": "Adam",
    "t": "Excellent. Thank you."
   }
  ],
  "qs": [
   {
    "type": "fill",
    "instr": "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
    "items": [
     {
      "t": "Customer's surname: ____",
      "a": [
       "Whitfield"
      ]
     },
     {
      "t": "Visit takes about ____ minutes",
      "a": [
       "90",
       "ninety"
      ]
     },
     {
      "t": "Cost for households with children: ____",
      "a": [
       "free",
       "nothing",
       "£0",
       "0"
      ]
     },
     {
      "t": "Appointment: Thursday the ____",
      "a": [
       "9",
       "9th",
       "ninth",
       "the ninth",
       "the 9th"
      ]
     },
     {
      "t": "Report arrives within one ____",
      "a": [
       "week"
      ]
     },
     {
      "t": "Grants available for ____",
      "a": [
       "insulation"
      ]
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a lecturer talking about the future of energy.",
  "audio": "audio/e10s3.mp3",
  "dur": 104,
  "script": [
   {
    "w": "",
    "t": "Good morning. Today we look at the future of energy. For over a century, the world has relied mainly on coal, oil and gas. These fuels are called fossil fuels, and they are the main cause of climate change."
   },
   {
    "w": "",
    "t": "Renewable sources, such as wind, solar and hydropower, are growing quickly. Wind power is already the cheapest source of new electricity in many countries. However, renewable energy is not constant, because the wind does not always blow."
   },
   {
    "w": "",
    "t": "Nuclear energy is another option. It produces large amounts of electricity without carbon dioxide, but it is expensive to build, and the storage of waste remains a problem."
   },
   {
    "w": "",
    "t": "A newer idea is hydrogen. When hydrogen is burned, the only waste product is water. It could be useful for heavy industry and for ships. Nevertheless, producing hydrogen in a clean way still needs a lot of electricity."
   },
   {
    "w": "",
    "t": "How can we prepare for the future? First, use energy more efficiently. Second, build more renewable power. Third, improve the electricity grid. Fourth, invest in battery research. And finally, train more engineers, because there is a shortage of skilled workers."
   },
   {
    "w": "",
    "t": "Thank you for listening. Your essays on this topic are due on Monday."
   }
  ],
  "qs": [
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Fossil fuels are the main cause of climate change.",
      "a": "T"
     },
     {
      "t": "Nuclear energy produces large amounts of carbon dioxide.",
      "a": "F"
     },
     {
      "t": "Producing clean hydrogen needs a lot of electricity.",
      "a": "T"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN ONE WORD for each answer.",
    "items": [
     {
      "t": "What is the only waste product when hydrogen is burned?",
      "a": [
       "water"
      ]
     },
     {
      "t": "What does the world have a shortage of? Skilled ____.",
      "a": [
       "workers",
       "engineers"
      ]
     }
    ]
   },
   {
    "type": "fill",
    "instr": "Complete the advice. Write ONE WORD ONLY for each answer.",
    "items": [
     {
      "t": "Use energy more ____.",
      "a": [
       "efficiently"
      ]
     },
     {
      "t": "Build more ____ power.",
      "a": [
       "renewable"
      ]
     },
     {
      "t": "Improve the electricity ____.",
      "a": [
       "grid"
      ]
     },
     {
      "t": "Invest in ____ research.",
      "a": [
       "battery"
      ]
     },
     {
      "t": "Train more ____.",
      "a": [
       "engineers"
      ]
     }
    ]
   }
  ]
 }
] },
speaking: {
  part1: ['Do you try to save electricity at home? How?', 'Is it very hot where you live?', 'Do you use a lot of electrical devices every day?', 'Do you think about the environment when you buy things?'],
  part2: { topic: 'Describe a time when you saw or used a form of new technology that is good for the environment.', bullets: ['what it was', 'where you saw or used it', 'how it worked', 'what you thought about it'], end: 'And explain whether you think this technology will be popular in the future.' },
  part3: ['Why should countries use more renewable energy?', 'Who should pay for the change to clean energy: governments or consumers?', 'How can ordinary people help to save energy?', 'What will energy sources be like in fifty years?']
}
});
