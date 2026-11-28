(window.EXAMS = window.EXAMS || []).push({
n: 1, title: 'Travel and Slow Tourism',
reading: {
  title: 'The Rise of Slow Travel',
  paras: [
    'Slow travel is an approach to tourism that encourages visitors to spend more time in fewer places. Instead of visiting five cities in five days, a slow traveller might stay in one town for a week or longer. The idea was inspired by the slow food movement, which began in Italy as a protest against fast food. Supporters believe that rushing from one famous sight to the next makes a trip tiring and shallow. They prefer to walk, cycle or take trains, so that the journey itself becomes part of the experience.',
    'One reason for the growth of slow travel is the rise of remote work. Many employees can now do their jobs from anywhere with a good internet connection, so they combine work with long stays abroad. Some rent an apartment for a month instead of booking a hotel for a few nights, which is often cheaper per day. Local landlords and small businesses benefit because the money stays in the community.',
    'Slow travel is also seen as better for the environment. Flying produces far more carbon dioxide per passenger than travelling by train or bus, so travellers who choose slower transport reduce their impact. However, critics argue that slow travel is not available to everyone. People with only two weeks of holiday a year, or with limited budgets, may not be able to afford long stays. Some also point out that remote workers renting homes can push up prices for local residents.',
    'Tourism officials in several countries now promote slow travel. They create walking routes, village festivals and cooking classes to encourage visitors to stay longer. Their aim is to spread tourists across a region rather than letting them crowd into a few famous places. Early results are encouraging: surveys show that slow travellers are more satisfied with their trips and more likely to return. Experts predict that the trend will continue as more people look for meaningful experiences rather than a long list of photographs.'
  ],
  headings: ['Why the way we work has changed holidays', 'Government efforts to attract longer stays', 'Benefits for nature and criticisms of the idea', 'A different idea about how to see places', 'The decline of the travel agent industry', 'The dangers of travelling alone'],
  sections: [
    { type: 'mh', instr: 'The passage has four paragraphs, A–D. Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 4 }, { label: 'Paragraph B', a: 1 }, { label: 'Paragraph C', a: 3 }, { label: 'Paragraph D', a: 2 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Slow travellers usually visit more cities than other tourists.', a: 'F' },
      { t: 'The slow food movement started in Italy.', a: 'T' },
      { t: 'Renting an apartment for a month is always cheaper than staying in a hotel.', a: 'F' },
      { t: 'Most remote workers prefer to travel with their families.', a: 'NG' },
      { t: 'Trains produce less carbon dioxide per passenger than planes.', a: 'T' },
      { t: 'Tourism officials in every country promote slow travel.', a: 'F' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Slow travellers often choose to walk, cycle or take ____.', a: ['trains', 'train'] },
      { t: 'Renting local apartments helps the ____ because the money stays there.', a: ['community'] },
      { t: 'People with only two weeks of ____ a year may not afford long stays.', a: ['holiday'] },
      { t: 'Remote workers renting homes can push up ____ for local residents.', a: ['prices'] },
      { t: 'Officials create walking routes, village festivals and cooking ____.', a: ['classes'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Supporters of slow travel believe that rushing between famous sights…', o: ['helps people meet locals', 'is cheaper than staying long', 'makes a trip tiring and shallow'], a: 'C' },
      { t: 'Why have more people started to take long stays abroad?', o: ['They can work from anywhere with internet', 'Hotels have become free', 'Airlines now sell longer tickets'], a: 'A' },
      { t: 'What is one criticism of slow travel?', o: ['It uses too many flights', 'Not everyone has the time or money for it', 'It is dangerous for small towns'], a: 'B' },
      { t: 'Why do officials create festivals and walking routes?', o: ['To reduce the number of visitors', 'To teach people to cook', 'To spread tourists across a region'], a: 'C' },
      { t: 'What do experts predict about slow travel?', o: ['It will keep growing', 'It will end soon', 'Fewer people will want it'], a: 'A' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN TWO WORDS from the passage.', items: [
      { t: 'What did the slow food movement protest against?', a: ['fast food'] },
      { t: 'What type of work has become more common, allowing people to stay abroad?', a: ['remote work'] },
      { t: 'Besides walking and taking trains, what do slow travellers like to do?', a: ['cycle', 'cycling'] },
      { t: 'What are slow travellers more likely to do after a trip?', a: ['return', 'return again'] },
      { t: 'What do people want instead of a long list of photographs?', a: ['meaningful experiences'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The graph shows the percentage of tourists who chose three types of holiday between 2015 and 2023.',
    chart: { kind: 'line', title: 'Holiday choices (2015–2023)', unit: '% of tourists', labels: ['2015', '2017', '2019', '2021', '2023'],
      series: [{ name: 'City break', data: [45, 43, 40, 30, 28] }, { name: 'Beach holiday', data: [35, 36, 34, 32, 30] }, { name: 'Slow travel', data: [10, 12, 18, 32, 40] }] },
    model: 'The line graph shows the percentage of tourists who chose three types of holiday between 2015 and 2023.\nOverall, slow travel grew strongly, while city breaks declined. Beach holidays stayed fairly stable.\nIn 2015, city breaks were the most popular choice at 45%, followed by beach holidays at 35%. Slow travel was the least popular, at just 10%. Over the next eight years, city breaks fell steadily and reached 28% in 2023. Beach holidays stayed between 30% and 36% throughout the period.\nBy contrast, the share of slow travel rose in every period, from 10% to 40%. The biggest increase happened between 2019 and 2021, when it jumped from 18% to 32%. As a result, slow travel became the most popular option by 2023, ahead of both beach holidays and city breaks.'
  },
  task2: {
    prompt: 'Some people believe that tourism brings more benefits than problems to a country. To what extent do you agree or disagree?',
    ideas: ['Benefits: jobs, money for local businesses, cultural exchange, better roads and airports', 'Problems: crowding, rising prices, damage to nature and old buildings, noise and litter', 'Possible position: agree partly — benefits are bigger if tourism is well managed'],
    model: 'Tourism is one of the largest industries in the world, and opinions differ about its effects. I partly agree that it brings more benefits than problems, provided it is managed carefully.\nFirst, tourism creates jobs and income. Hotels, restaurants, guides and drivers all depend on visitors, and the money they earn is spent in the local community. In addition, tourists often encourage countries to protect their traditions, historic sites and national parks, because these are the attractions that people pay to see.\nHowever, there are real problems. Too many visitors can crowd famous places, damage nature and push up prices for local people. For example, a quiet village may become noisy and expensive during the high season.\nIn conclusion, I agree that the benefits are greater overall, but only when governments limit visitor numbers and encourage tourists to spread out and behave responsibly.'
  }
},
listening: { sections: [
  { intro: 'You will hear a visitor, Hana, talking to a tourist information officer about renting a cottage for a week.',
    script: [
      { w: 'Officer', t: 'Good morning. How can I help you?' },
      { w: 'Hana', t: 'Hi. I am looking for a quiet place to stay for a week next month. I am studying online, so I need good internet.' },
      { w: 'Officer', t: 'Of course. We have a cottage in the village of Brookdale. That is B, R, O, O, K, D, A, L, E. It costs thirty-five pounds a night, and the internet is free.' },
      { w: 'Hana', t: 'That sounds fine. How far is it from the train station?' },
      { w: 'Officer', t: 'About two kilometres. You can walk, or there is a bus every hour. The bus ticket costs two pounds.' },
      { w: 'Hana', t: 'Great. Is there a shop nearby?' },
      { w: 'Officer', t: 'There is a small bakery next to the cottage. But the supermarket is further away, in the town of Ashby.' },
      { w: 'Hana', t: 'And what can I do in the evenings?' },
      { w: 'Officer', t: 'On Thursdays there is a folk music night at the village hall. And on Sunday morning you can join a free guided walk. It starts at ten o\'clock.' },
      { w: 'Hana', t: 'Perfect. I would like to book it, please.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Name of the village: ____', a: ['Brookdale'] },
        { t: 'Cost of the cottage per night: £ ____', a: ['35', 'thirty-five', 'thirty five'] },
        { t: 'Bus ticket price: £ ____', a: ['2', 'two'] },
        { t: 'Guided walk starts at ____ on Sunday morning', a: ['10', 'ten', '10 o\'clock', 'ten o\'clock', '10am', '10 am'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'Why does Hana need good internet?', o: ['To study online', 'To watch films', 'To phone her family'], a: 'A' },
        { t: 'How far is the cottage from the station?', o: ['One kilometre', 'Two kilometres', 'Twelve kilometres'], a: 'B' },
        { t: 'Where is the supermarket?', o: ['In Brookdale', 'Next to the cottage', 'In Ashby'], a: 'C' }] }] },
  { intro: 'You will hear a radio presenter giving advice about packing for a long trip.',
    script: [
      { w: '', t: 'Welcome to Travel Talk. Today I want to talk about how to pack for a long trip. Many people take too much. A good rule is to take only what you can carry comfortably for ten minutes.' },
      { w: '', t: 'Experienced travellers say a bag of seven kilograms is enough for a month. Start by choosing clothes in the same colours, so you can mix them. Take three shirts, two pairs of trousers and one warm jacket. You can wash clothes in the sink, and they will dry overnight.' },
      { w: '', t: 'Shoes are heavy, so wear your heaviest pair on the plane. Next, think about documents. Keep a paper copy of your passport in a separate bag, and save a photo of it on your phone.' },
      { w: '', t: 'Finally, leave some space in your bag. You will almost certainly buy something on the way, and nobody wants to carry extra things in their arms at the airport.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'Experienced travellers say seven kilograms is enough for a month.', a: 'T' },
        { t: 'A traveller should pack six shirts.', a: 'F' },
        { t: 'It is cheaper to buy clothes abroad than to pack them.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'Where should travellers keep a paper copy of their passport?', o: ['In their pocket', 'In a separate bag', 'At home'], a: 'B' },
        { t: 'Why should travellers leave space in their bag?', o: ['Airlines require it', 'To carry food', 'To bring back things they buy'], a: 'C' }] }] }
]},
speaking: {
  part1: ['Where do you live, and what do you like about it?', 'Do you enjoy travelling? Why or why not?', 'Tell me about the last trip you took.', 'Do you prefer to travel with family or with friends?'],
  part2: { topic: 'Describe a place you visited that you would like to visit again.', bullets: ['where the place is', 'when you went there', 'what you did there', 'why you would like to go again'], end: 'And explain why this place was special for you.' },
  part3: ['Why do so many people like to travel?', 'Is it better to travel slowly or to see many places quickly? Why?', 'How can tourism harm a place?', 'Do you think young people travel more than older people? Why?']
}
});
