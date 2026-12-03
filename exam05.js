(window.EXAMS = window.EXAMS || []).push({
n: 5, title: 'Food and Culture',
reading: {
  title: 'Eating Around the World',
  paras: [
    'Food is more than fuel; it is a central part of every culture. In Oman, a family meal may include rice, fish and dates, while in Japan, rice and fish are served with soup and pickles. Traditional dishes pass knowledge, history and values from one generation to the next, and sharing a meal is often the most important way to welcome a guest.',
    'Over the last fifty years, however, diets have changed quickly. As incomes rise and cities grow, people buy more processed food and eat out more often. Fast-food restaurants now appear in almost every major city. Nutrition experts warn that these meals often contain too much sugar, salt and fat, and that they are linked to rising rates of obesity in many countries.',
    'In response, some people are returning to traditional and local food. Farmers\' markets, school gardens and cooking clubs have become popular in several cities. Eating local vegetables and fruit usually means less transport, so food is fresher and produces fewer emissions. Supporters also say that buying directly from farmers helps the local economy.',
    'Another trend is the growth of plant-based eating. Some people avoid meat for health reasons, others for ethical reasons, and others because meat production uses a great deal of water and land. Many restaurants now offer vegetarian dishes, and food companies are developing products that taste like meat but are made from plants. Experts advise that a balanced diet, with a wide variety of foods, is better than following strict rules.'
  ],
  headings: ['Food as a part of identity', 'Moves towards eating without meat', 'A fast change in what people eat', 'The attraction of local produce', 'How to cook rice perfectly', 'Why restaurants close'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 1 }, { label: 'Paragraph B', a: 3 }, { label: 'Paragraph C', a: 4 }, { label: 'Paragraph D', a: 2 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Sharing a meal is often an important way to welcome a guest.', a: 'T' },
      { t: 'Diets have changed slowly over the last fifty years.', a: 'F' },
      { t: 'Fast-food restaurants appear in almost every major city.', a: 'T' },
      { t: 'Nutrition experts warn that fast food often contains too much sugar, salt and fat.', a: 'T' },
      { t: 'Local food is always cheaper than imported food.', a: 'NG' },
      { t: 'Experts recommend following strict diet rules.', a: 'F' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'A family meal in Oman may include rice, fish and ____.', a: ['dates'] },
      { t: 'Traditional dishes pass knowledge, history and ____ from one generation to the next.', a: ['values'] },
      { t: 'As incomes rise, people buy more ____ food.', a: ['processed'] },
      { t: 'Farmers\' markets, school gardens and cooking ____ have become popular.', a: ['clubs'] },
      { t: 'Meat production uses a great deal of water and ____.', a: ['land'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'What is often the most important way to welcome a guest?', o: ['Giving a gift', 'Cooking at home', 'Sharing a meal'], a: 'C' },
      { t: 'Why have diets changed so quickly?', o: ['Incomes have risen and cities have grown', 'Food has become cheaper', 'New laws were introduced'], a: 'A' },
      { t: 'Why is local food usually fresher?', o: ['It is cheaper', 'It travels less', 'It is grown indoors'], a: 'B' },
      { t: 'Why do some people avoid meat?', o: ['Only for health reasons', 'Only for religious reasons', 'For health, ethical or environmental reasons'], a: 'C' },
      { t: 'What do experts advise?', o: ['A balanced diet with many different foods', 'Strict food rules', 'Avoiding all vegetables'], a: 'A' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'What do nutrition experts say fast-food meals contain too much of?', a: ['sugar, salt and fat', 'sugar salt and fat', 'sugar salt fat'] },
      { t: 'What new trend is described in paragraph D?', a: ['plant-based eating', 'plant-based'] },
      { t: 'Eating local food produces fewer what?', a: ['emissions'] },
      { t: 'What kind of dishes do many restaurants now offer?', a: ['vegetarian dishes', 'vegetarian'] },
      { t: 'Fast food is linked to rising rates of what?', a: ['obesity'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The graph shows the percentage of household food budgets spent on three types of food between 2000 and 2020.',
    chart: { kind: 'line', title: 'Household food spending, 2000–2020', unit: '% of food budget', labels: ['2000', '2005', '2010', '2015', '2020'],
      series: [{ name: 'Fresh food', data: [55, 50, 45, 40, 38] }, { name: 'Fast food', data: [15, 18, 22, 25, 24] }, { name: 'Ready meals', data: [10, 12, 15, 18, 22] }] },
    model: 'The line graph shows the percentage of household food budgets spent on fresh food, fast food and ready meals between 2000 and 2020.\nOverall, spending on fresh food fell steadily, whereas spending on the other two categories rose.\nIn 2000, fresh food took the largest share at 55%, far above fast food (15%) and ready meals (10%). Over the next twenty years, the fresh food share dropped to 38%. In contrast, fast food spending climbed to a peak of 25% in 2015 before slipping slightly to 24% in 2020.\nReady meals increased more consistently, rising from 10% to 22%, which meant that they almost reached the level of fast food by the end of the period. In summary, households now spend a smaller proportion of their budget on fresh food and more on convenient options.'
  },
  task2: {
    prompt: 'Fast food is becoming more popular all over the world. What problems does this cause, and what can be done to solve them?',
    ideas: ['Problems: obesity, heart disease, loss of traditional cooking, packaging waste, children\'s habits', 'Solutions: health labels, tax on sugary food, cooking lessons at school, healthy school meals, promoting local food'],
    model: 'Fast food has spread to almost every country, and this trend causes several problems. Fortunately, there are ways to reduce them.\nThe most serious problem is health. Fast meals usually contain a lot of sugar, salt and fat, and people who eat them often are more likely to become overweight or develop heart problems. In addition, young people may stop learning traditional recipes, so cultural knowledge is lost. Packaging from takeaway food also creates a lot of waste.\nThere are several possible solutions. Governments could put clear health labels on menus and place higher taxes on sugary drinks. Schools could teach cooking and offer healthy meals, so that children learn to enjoy fresh food. Finally, families can cook together at home and keep traditional dishes alive.\nIn conclusion, fast food is convenient, but through education and sensible rules, societies can protect both health and culture.'
  }
},
listening: { sections: [
 {
  "intro": "You will hear a radio interview with a chef, Marco Ellis, about street food markets.",
  "audio": "audio/e05s1.mp3",
  "dur": 118,
  "script": [
   {
    "w": "Host",
    "t": "This morning I am talking to Marco Ellis, who runs a very popular street food stall. Marco, how did you start?"
   },
   {
    "w": "Marco",
    "t": "Well, my grandmother was a wonderful cook, but she is not the reason. And I did not learn from television. It was a backpacking trip through Thailand. I ate on the street every day, and I fell in love with that way of eating."
   },
   {
    "w": "Host",
    "t": "How big is your local market?"
   },
   {
    "w": "Marco",
    "t": "It started with about twenty stalls, but now there are forty-five. Seventy is the limit allowed by the council, so we could still grow."
   },
   {
    "w": "Host",
    "t": "And when is it busiest?"
   },
   {
    "w": "Marco",
    "t": "Sunday is busy, and Friday is good, but Saturday is by far the busiest day. We sometimes sell out by two o'clock."
   },
   {
    "w": "Host",
    "t": "Where do you find your ingredients?"
   },
   {
    "w": "Marco",
    "t": "I buy my vegetables from local farms, because they are fresher and cheaper. The one thing I import is saffron. You simply cannot grow it here."
   },
   {
    "w": "Host",
    "t": "You also care about waste, I believe."
   },
   {
    "w": "Marco",
    "t": "Yes. We stopped using plastic years ago. Now everything is served on bamboo plates, which can go into the compost afterwards."
   },
   {
    "w": "Host",
    "t": "Can customers choose how spicy their food is?"
   },
   {
    "w": "Marco",
    "t": "Absolutely. Mild, medium or hot. People are often surprised how much they enjoy the medium one."
   },
   {
    "w": "Host",
    "t": "Are you planning to open a restaurant?"
   },
   {
    "w": "Marco",
    "t": "Not yet. Next year I would like a second stall in the city centre, but a restaurant is too big a step for now."
   },
   {
    "w": "Host",
    "t": "I also heard you teach."
   },
   {
    "w": "Marco",
    "t": "Yes, I run cooking classes every Monday evening for beginners."
   }
  ],
  "qs": [
   {
    "type": "mcq",
    "instr": "Choose the correct letter, A, B or C.",
    "items": [
     {
      "t": "What inspired Marco to start his stall?",
      "o": [
       "His grandmother",
       "A trip to Thailand",
       "A television programme"
      ],
      "a": "B"
     },
     {
      "t": "How many stalls does the market have now?",
      "o": [
       "Twenty",
       "Forty-five",
       "Seventy"
      ],
      "a": "B"
     },
     {
      "t": "Which is the busiest day?",
      "o": [
       "Friday",
       "Saturday",
       "Sunday"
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
      "t": "Which ingredient does Marco import?",
      "a": [
       "saffron"
      ]
     },
     {
      "t": "What does Marco serve his food on?",
      "a": [
       "bamboo plates",
       "bamboo",
       "plates",
       "bamboo plate"
      ]
     },
     {
      "t": "Where does Marco buy his vegetables?",
      "a": [
       "local farms",
       "from local farms",
       "local farm"
      ]
     }
    ]
   },
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Customers can choose how spicy their food is.",
      "a": "T"
     },
     {
      "t": "Marco plans to open a restaurant next year.",
      "a": "F"
     },
     {
      "t": "Marco teaches cooking classes on Mondays.",
      "a": "T"
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a woman, Zoe, booking a place on a cooking class.",
  "audio": "audio/e05s2.mp3",
  "dur": 75,
  "script": [
   {
    "w": "Staff",
    "t": "Good morning, Spice Route Cookery School."
   },
   {
    "w": "Zoe",
    "t": "Hello. I would like to book a place on your Indian cooking class."
   },
   {
    "w": "Staff",
    "t": "Certainly. That class runs on Wednesday evenings. Last term it was on Thursdays, but we have changed it."
   },
   {
    "w": "Zoe",
    "t": "What time does it start?"
   },
   {
    "w": "Staff",
    "t": "At half past six, and it lasts about three hours."
   },
   {
    "w": "Zoe",
    "t": "How much is it?"
   },
   {
    "w": "Staff",
    "t": "It used to be forty-five pounds, but this term it is thirty-eight pounds, and that includes all the ingredients."
   },
   {
    "w": "Zoe",
    "t": "Who is the teacher?"
   },
   {
    "w": "Staff",
    "t": "Chef Okafor. That is O, K, A, F, O, R. He is very friendly and good with beginners."
   },
   {
    "w": "Zoe",
    "t": "Do I need to bring anything?"
   },
   {
    "w": "Staff",
    "t": "Just an apron. We have all the knives and pans. Please do not bring your own knives."
   },
   {
    "w": "Zoe",
    "t": "And where are you?"
   },
   {
    "w": "Staff",
    "t": "On Bridge Street, next to the post office. There is a car park behind the building."
   },
   {
    "w": "Zoe",
    "t": "Wonderful. Please book me in."
   }
  ],
  "qs": [
   {
    "type": "fill",
    "instr": "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
    "items": [
     {
      "t": "Day of the class: ____",
      "a": [
       "Wednesday"
      ]
     },
     {
      "t": "Class starts at: ____ pm",
      "a": [
       "6.30",
       "6:30",
       "half past six",
       "six thirty",
       "6.30pm",
       "6.30 pm",
       "6:30pm",
       "6:30 pm"
      ]
     },
     {
      "t": "Cost: £ ____",
      "a": [
       "38",
       "thirty-eight",
       "thirty eight"
      ]
     },
     {
      "t": "Teacher: Chef ____",
      "a": [
       "Okafor"
      ]
     },
     {
      "t": "Students should bring an ____",
      "a": [
       "apron"
      ]
     },
     {
      "t": "Address: ____ Street",
      "a": [
       "Bridge"
      ]
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a lecturer talking about food, culture and globalisation.",
  "audio": "audio/e05s3.mp3",
  "dur": 108,
  "script": [
   {
    "w": "",
    "t": "Good morning, everyone. Today I want to discuss food and cultural identity. Food is one of the strongest symbols of who we are. The dishes we grew up with carry memories, family traditions and a sense of belonging."
   },
   {
    "w": "",
    "t": "Globalisation has changed what we eat. International fast-food chains now operate in almost every country. But it is a mistake to think they sell the same menu everywhere. In fact, they adapt carefully to local tastes. In India, for example, one famous burger chain does not sell beef at all."
   },
   {
    "w": "",
    "t": "What about traditional cooking? One survey of families in three countries found that older people cooked traditional dishes more often than younger people. Many young adults said they simply did not have time. Yet most families still prepare traditional dishes for festivals, when everyone gathers together."
   },
   {
    "w": "",
    "t": "Experts are now worried that some recipes may disappear. So how can we protect our food heritage? First, record family recipes in a book. Second, teach children to cook at an early age. Third, hold food festivals in the community. Fourth, support small farmers who grow traditional crops. And finally, use labels that show the place of origin of a product."
   },
   {
    "w": "",
    "t": "Next time we will look at the history of spices. Thank you."
   }
  ],
  "qs": [
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Food is one of the strongest symbols of cultural identity.",
      "a": "T"
     },
     {
      "t": "Fast-food chains sell exactly the same menu in every country.",
      "a": "F"
     },
     {
      "t": "Younger people cooked traditional dishes more often than older people.",
      "a": "F"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN ONE WORD for each answer.",
    "items": [
     {
      "t": "Which meat does a famous burger chain not sell in India?",
      "a": [
       "beef"
      ]
     },
     {
      "t": "On which occasions do families still prepare traditional dishes?",
      "a": [
       "festivals",
       "festival",
       "celebrations",
       "holidays"
      ]
     }
    ]
   },
   {
    "type": "fill",
    "instr": "Complete the list. Write ONE WORD ONLY for each answer.",
    "items": [
     {
      "t": "Record family recipes in a ____.",
      "a": [
       "book"
      ]
     },
     {
      "t": "Teach ____ to cook at an early age.",
      "a": [
       "children",
       "kids"
      ]
     },
     {
      "t": "Hold food ____ in the community.",
      "a": [
       "festivals",
       "festival"
      ]
     },
     {
      "t": "Support small ____ who grow traditional crops.",
      "a": [
       "farmers"
      ]
     },
     {
      "t": "Use labels that show the place of ____.",
      "a": [
       "origin"
      ]
     }
    ]
   }
  ]
 }
] },
speaking: {
  part1: ['What is your favourite food, and why?', 'Do you prefer to eat at home or in restaurants?', 'Who cooks in your family?', 'Is there a food you disliked as a child but like now?'],
  part2: { topic: 'Describe a traditional meal from your country.', bullets: ['what the meal is', 'what ingredients are used', 'when people usually eat it', 'how it is prepared'], end: 'And explain why this meal is important in your culture.' },
  part3: ['Why do people eat more fast food nowadays?', 'How can parents encourage children to eat healthily?', 'Do you think traditional food will disappear in the future? Why?', 'Should governments control what is sold in schools?']
}
});
