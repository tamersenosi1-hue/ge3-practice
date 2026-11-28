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
  { intro: 'You will hear a customer booking a table at a restaurant.',
    script: [
      { w: 'Waiter', t: 'Palm Garden Restaurant, hello.' },
      { w: 'Customer', t: 'Hello. I would like to book a table for Friday evening, please.' },
      { w: 'Waiter', t: 'Certainly. For how many people?' },
      { w: 'Customer', t: 'Six people. And we would like to come at seven thirty.' },
      { w: 'Waiter', t: 'That is fine. Could I have your name, please?' },
      { w: 'Customer', t: 'Mansour. That is M, A, N, S, O, U, R.' },
      { w: 'Waiter', t: 'Thank you. Would you prefer to sit inside, or on the terrace?' },
      { w: 'Customer', t: 'The terrace, please, if the weather is cool. Also, one of my guests is vegetarian.' },
      { w: 'Waiter', t: 'No problem. We have a vegetarian menu with lentil soup and grilled vegetables. And on Fridays the chef\'s special is fresh fish.' },
      { w: 'Customer', t: 'That sounds lovely. Thank you.' }],
    qs: [
      { type: 'fill', instr: 'Complete the booking form. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Day of booking: ____', a: ['Friday'] },
        { t: 'Number of people: ____', a: ['6', 'six'] },
        { t: 'Surname: ____', a: ['Mansour'] },
        { t: 'One guest needs ____ food', a: ['vegetarian'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What time is the booking?', o: ['7.00', '7.30', '8.00'], a: 'B' },
        { t: 'Where would the customer like to sit?', o: ['Inside', 'In the garden', 'On the terrace'], a: 'C' },
        { t: 'What is the chef\'s special on Fridays?', o: ['Fresh fish', 'Chicken', 'Lentil soup'], a: 'A' }] }] },
  { intro: 'You will hear a radio announcement about a food festival.',
    script: [
      { w: '', t: 'The International Food Festival opens next month in the city park. More than thirty countries will each have a stall, so you can taste dishes from all over the world.' },
      { w: '', t: 'Tickets cost three riyals at the gate, and each ticket includes free entry to the cooking demonstrations. Children under six enter free of charge.' },
      { w: '', t: 'The festival lasts for three days. Last year the most popular event was the dessert competition, so arrive early if you want a seat.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'More than thirty countries will have a stall at the festival.', a: 'T' },
        { t: 'Tickets cost ten riyals.', a: 'F' },
        { t: 'There will be a live band every night.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How long does the festival last?', o: ['One day', 'Three days', 'One week'], a: 'B' },
        { t: 'What was the most popular event last year?', o: ['The dessert competition', 'The dance show', 'The cooking lesson'], a: 'A' }] }] }
]},
speaking: {
  part1: ['What is your favourite food, and why?', 'Do you prefer to eat at home or in restaurants?', 'Who cooks in your family?', 'Is there a food you disliked as a child but like now?'],
  part2: { topic: 'Describe a traditional meal from your country.', bullets: ['what the meal is', 'what ingredients are used', 'when people usually eat it', 'how it is prepared'], end: 'And explain why this meal is important in your culture.' },
  part3: ['Why do people eat more fast food nowadays?', 'How can parents encourage children to eat healthily?', 'Do you think traditional food will disappear in the future? Why?', 'Should governments control what is sold in schools?']
}
});
