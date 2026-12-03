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
 {
  "intro": "You will hear two students, Aisha and Ben, planning a beach clean-up.",
  "audio": "audio/e04s1.mp3",
  "dur": 121,
  "script": [
   {
    "w": "Aisha",
    "t": "Ben, have you decided where the beach clean-up will be? I thought Sandy Cove."
   },
   {
    "w": "Ben",
    "t": "Sandy Cove is already cleaned by the council. I think Rocky Point needs it more. It is full of rubbish, and almost nobody goes there."
   },
   {
    "w": "Aisha",
    "t": "Good point. And what about the day? Saturday morning?"
   },
   {
    "w": "Ben",
    "t": "Saturday morning is busy for many people, because of sports. Sunday morning is better. Let us start at nine."
   },
   {
    "w": "Aisha",
    "t": "Fine. How many volunteers can we expect? Sixty?"
   },
   {
    "w": "Ben",
    "t": "That would be wonderful, but I think around forty is realistic. Fifteen have already said yes, and I will send the invitation to the rest of the university today."
   },
   {
    "w": "Aisha",
    "t": "Have you spoken to the council about the equipment?"
   },
   {
    "w": "Ben",
    "t": "Yes, I phoned them yesterday. They will provide gloves and bags, but we need to organise the food. The cafe near the beach has promised free sandwiches for all the volunteers."
   },
   {
    "w": "Aisha",
    "t": "That is generous. Where should everyone meet?"
   },
   {
    "w": "Ben",
    "t": "In the car park next to the cafe. It is easy to find, and there is room for the buses."
   },
   {
    "w": "Aisha",
    "t": "And what should people wear?"
   },
   {
    "w": "Ben",
    "t": "Strong shoes, because the rocks are sharp. Sandals are not allowed."
   },
   {
    "w": "Aisha",
    "t": "Good. Do you remember what we found most often last year? I think it was plastic bottles."
   },
   {
    "w": "Ben",
    "t": "Actually no. Fishing nets and ropes were the most common. Bottles were second."
   },
   {
    "w": "Aisha",
    "t": "Oh, I see. And at the end, shall we weigh everything?"
   },
   {
    "w": "Ben",
    "t": "Yes, we will weigh it all and publish the total on social media. It always encourages more people to join."
   }
  ],
  "qs": [
   {
    "type": "mcq",
    "instr": "Choose the correct letter, A, B or C.",
    "items": [
     {
      "t": "Where will the clean-up take place?",
      "o": [
       "Sandy Cove",
       "Rocky Point",
       "Long Bay"
      ],
      "a": "B"
     },
     {
      "t": "When will it take place?",
      "o": [
       "Saturday morning",
       "Sunday morning",
       "Saturday afternoon"
      ],
      "a": "B"
     },
     {
      "t": "How many volunteers do they expect?",
      "o": [
       "Fifteen",
       "Forty",
       "Sixty"
      ],
      "a": "B"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN THREE WORDS for each answer.",
    "items": [
     {
      "t": "What will the cafe provide for the volunteers?",
      "a": [
       "free sandwiches",
       "sandwiches"
      ]
     },
     {
      "t": "Where will everyone meet?",
      "a": [
       "car park",
       "the car park",
       "in the car park",
       "cafe car park",
       "the cafe car park"
      ]
     },
     {
      "t": "What must volunteers wear?",
      "a": [
       "strong shoes",
       "shoes",
       "strong boots",
       "boots"
      ]
     }
    ]
   },
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Ben has already contacted the council.",
      "a": "T"
     },
     {
      "t": "Plastic bottles were the most common item found last year.",
      "a": "F"
     },
     {
      "t": "They will weigh the rubbish at the end.",
      "a": "T"
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a woman, Eva, booking a visit to a recycling centre.",
  "audio": "audio/e04s2.mp3",
  "dur": 86,
  "script": [
   {
    "w": "Clerk",
    "t": "Hello, Riverside Recycling Centre."
   },
   {
    "w": "Eva",
    "t": "Hello. I teach a class of teenagers, and I would like to bring them on a tour of your centre."
   },
   {
    "w": "Clerk",
    "t": "Of course. The tour lasts forty-five minutes. Some schools ask for an hour, but we find forty-five is best."
   },
   {
    "w": "Eva",
    "t": "Which days are possible?"
   },
   {
    "w": "Clerk",
    "t": "We run tours on Tuesdays and Fridays. Fridays are quieter, so I suggest Friday."
   },
   {
    "w": "Eva",
    "t": "How many students can come at once?"
   },
   {
    "w": "Clerk",
    "t": "A maximum of thirty. If you have more, we can arrange two tours."
   },
   {
    "w": "Eva",
    "t": "I have twenty-six, so that is fine. Where exactly are you?"
   },
   {
    "w": "Clerk",
    "t": "The entrance is on Harlow Road. That is H, A, R, L, O, W. Please do not use the main road entrance, it is for lorries only."
   },
   {
    "w": "Eva",
    "t": "Is there anything the students should wear?"
   },
   {
    "w": "Clerk",
    "t": "Closed shoes, please, because there is broken glass in some areas. We provide helmets and jackets."
   },
   {
    "w": "Eva",
    "t": "Lovely. Is there a charge?"
   },
   {
    "w": "Clerk",
    "t": "No, the tour is free, and every visitor receives a reusable bottle as a gift."
   },
   {
    "w": "Eva",
    "t": "Thank you so much."
   }
  ],
  "qs": [
   {
    "type": "fill",
    "instr": "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
    "items": [
     {
      "t": "Length of the tour: ____ minutes",
      "a": [
       "45",
       "forty-five",
       "forty five"
      ]
     },
     {
      "t": "Best day for the tour: ____",
      "a": [
       "Friday"
      ]
     },
     {
      "t": "Maximum group size: ____",
      "a": [
       "30",
       "thirty"
      ]
     },
     {
      "t": "Entrance on ____ Road",
      "a": [
       "Harlow"
      ]
     },
     {
      "t": "Visitors must wear ____ shoes",
      "a": [
       "closed"
      ]
     },
     {
      "t": "Every visitor receives a free ____",
      "a": [
       "bottle",
       "reusable bottle"
      ]
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a lecturer talking about microplastics.",
  "audio": "audio/e04s3.mp3",
  "dur": 97,
  "script": [
   {
    "w": "",
    "t": "Good morning. Today's lecture is about microplastics, which are tiny pieces of plastic smaller than five millimetres."
   },
   {
    "w": "",
    "t": "Many people think microplastics only come from large items that break down in the sea. In fact, a large amount comes from clothes. Every time we wash synthetic clothes, thousands of tiny fibres are released into the water. Washing machines are therefore a bigger source than most people expect."
   },
   {
    "w": "",
    "t": "These particles are now found everywhere, from the deepest oceans to the top of high mountains. Scientists have even found them in drinking water and in table salt. Fish and shellfish swallow them, and so they enter the food chain."
   },
   {
    "w": "",
    "t": "What do we know about the effects on human health? Honestly, not enough. Researchers are still studying this, and it is too early to say that microplastics are definitely dangerous. But many scientists believe it is wise to reduce our exposure."
   },
   {
    "w": "",
    "t": "So what can individuals do? First, wash clothes less often and at lower temperatures. Second, choose natural fabrics such as cotton when you can. Third, fit a filter to your washing machine. Fourth, avoid cosmetics that contain plastic beads. And finally, support companies that use less packaging."
   },
   {
    "w": "",
    "t": "In our next lecture we will look at solutions at national level. Thank you."
   }
  ],
  "qs": [
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Microplastics are plastic pieces smaller than five millimetres.",
      "a": "T"
     },
     {
      "t": "Most microplastics come from large items broken down in the sea.",
      "a": "F"
     },
     {
      "t": "Scientists have proved that microplastics are dangerous to humans.",
      "a": "F"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN TWO WORDS for each answer.",
    "items": [
     {
      "t": "Which household machine is a big source of microplastics?",
      "a": [
       "washing machine",
       "washing machines",
       "the washing machine"
      ]
     },
     {
      "t": "Apart from drinking water, which kitchen product contains microplastics?",
      "a": [
       "table salt",
       "salt"
      ]
     }
    ]
   },
   {
    "type": "fill",
    "instr": "Complete the advice. Write ONE WORD ONLY for each answer.",
    "items": [
     {
      "t": "Wash clothes less often and at lower ____.",
      "a": [
       "temperatures",
       "temperature"
      ]
     },
     {
      "t": "Choose natural fabrics such as ____.",
      "a": [
       "cotton"
      ]
     },
     {
      "t": "Fit a ____ to your washing machine.",
      "a": [
       "filter"
      ]
     },
     {
      "t": "Avoid cosmetics that contain plastic ____.",
      "a": [
       "beads"
      ]
     },
     {
      "t": "Support companies that use less ____.",
      "a": [
       "packaging"
      ]
     }
    ]
   }
  ]
 }
] },
speaking: {
  part1: ['Is there much rubbish in the place where you live?', 'Do you recycle at home? Why or why not?', 'What do you usually do with old things you do not need?', 'Do you like spending time outdoors?'],
  part2: { topic: 'Describe a natural place that you enjoy visiting.', bullets: ['where it is', 'how you get there', 'what you can see or do there', 'how it makes you feel'], end: 'And explain why it is important to protect places like this.' },
  part3: ['What are the biggest environmental problems in your country?', 'Who should do more to protect the environment: governments or individuals?', 'Why is it difficult for people to change their habits?', 'How can schools teach young people to care about nature?']
}
});
