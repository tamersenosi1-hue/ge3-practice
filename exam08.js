(window.EXAMS = window.EXAMS || []).push({
n: 8, title: 'Cities and Transport',
reading: {
  title: 'Making Cities Liveable',
  paras: [
    'More than half of the world\'s population now lives in cities, and the number is still growing. This growth brings opportunities such as jobs and education, but it also brings problems, including heavy traffic, air pollution and high housing costs. City leaders around the world are searching for ways to make urban life more comfortable.',
    'Traffic is one of the most visible problems. In many cities, drivers spend hours each week sitting in traffic jams, wasting fuel and time. Building more roads often fails because new roads attract more cars. Some cities have introduced charges for driving in the centre, while others have created lanes only for buses.',
    'Public transport offers a better solution. A single metro train can carry as many passengers as hundreds of cars. Cities with reliable and affordable metros, trams and buses see lower pollution and fewer accidents. However, building a metro system is very expensive and takes many years, so smaller cities often start with bus networks, which are cheaper and faster to build.',
    'Planners are also rethinking the shape of the city. In the 15-minute city idea, people can reach shops, schools, parks and clinics within a short walk or bike ride from home. Green spaces, wide pavements and cycle paths make streets safer and more pleasant. Residents in such neighbourhoods usually report better health and stronger community links.'
  ],
  headings: ['A problem that more roads cannot fix', 'Rapid growth with benefits and difficulties', 'Redesigning neighbourhoods for people', 'Why public transport works better', 'The history of the bicycle', 'How to buy a house'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 2 }, { label: 'Paragraph B', a: 1 }, { label: 'Paragraph C', a: 4 }, { label: 'Paragraph D', a: 3 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'More than half of the world\'s population lives in cities.', a: 'T' },
      { t: 'Building new roads always reduces traffic.', a: 'F' },
      { t: 'Some cities charge drivers for entering the centre.', a: 'T' },
      { t: 'Metro systems are cheap to build.', a: 'F' },
      { t: 'Cycle paths are used mainly by tourists.', a: 'NG' },
      { t: 'Residents of such neighbourhoods usually report better health.', a: 'T' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'City growth brings opportunities such as ____ and education.', a: ['jobs'] },
      { t: 'In traffic jams, drivers waste fuel and ____.', a: ['time'] },
      { t: 'Some cities have created lanes only for ____.', a: ['buses'] },
      { t: 'A single metro train can carry as many passengers as hundreds of ____.', a: ['cars'] },
      { t: 'Green spaces, wide pavements and cycle ____ make streets safer.', a: ['paths'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Why does building more roads often fail?', o: ['It costs too much', 'New roads attract more cars', 'Roads are too narrow'], a: 'B' },
      { t: 'What is one problem with metro systems?', o: ['They are expensive and slow to build', 'They are unreliable', 'They are too small'], a: 'A' },
      { t: 'What do smaller cities often start with?', o: ['Trams', 'Bicycles', 'Bus networks'], a: 'C' },
      { t: 'In the 15-minute city, people can reach services…', o: ['by car only', 'within a short walk or bike ride', 'by metro only'], a: 'B' },
      { t: 'What do residents in such neighbourhoods report?', o: ['Better health and stronger community links', 'Higher rents', 'More noise'], a: 'A' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'What do drivers in many cities sit in for hours each week?', a: ['traffic jams'] },
      { t: 'What is fewer in cities with reliable public transport?', a: ['accidents', 'fewer accidents'] },
      { t: 'What name is given to the idea of having services within a short walk?', a: ['15-minute city', 'the 15-minute city', 'fifteen-minute city'] },
      { t: 'Besides wide pavements and cycle paths, what makes streets safer and more pleasant?', a: ['green spaces'] },
      { t: 'What kind of links become stronger in such neighbourhoods?', a: ['community links', 'community'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The graph shows how the percentage of journeys to the city centre made by three types of transport changed between 2005 and 2023.',
    chart: { kind: 'line', title: 'Journeys to the city centre by transport type', unit: '% of journeys', labels: ['2005', '2010', '2015', '2020', '2023'],
      series: [{ name: 'Car', data: [60, 58, 52, 45, 40] }, { name: 'Public transport', data: [25, 27, 31, 35, 37] }, { name: 'Bicycle', data: [5, 6, 9, 13, 17] }] },
    model: 'The line graph illustrates how the percentage of journeys to the city centre made by car, public transport and bicycle changed between 2005 and 2023.\nOverall, car use fell significantly, while public transport and cycling both became more popular.\nIn 2005, the car was by far the most common choice, accounting for 60% of journeys, compared with 25% for public transport and only 5% for bicycles. Over the following years, car use declined steadily to 40% in 2023. By contrast, public transport rose gradually and reached 37%, which was close to the car figure by the end of the period.\nCycling showed the fastest growth in relative terms: it more than tripled, from 5% to 17%. In summary, residents increasingly chose alternatives to private cars.'
  },
  task2: {
    prompt: 'Some people think that the best way to reduce traffic in cities is to improve public transport. Others think that governments should charge drivers to enter the city centre. Discuss both views and give your opinion.',
    ideas: ['Public transport: cheap, reliable, reduces pollution, helps people without cars', 'Charges: fast effect, raises money, discourages unnecessary trips; but unfair to poorer drivers', 'Possible opinion: combine both — use charge money to improve buses and metros'],
    model: 'Traffic jams are a daily problem in many cities, and people disagree about the best solution. I believe that both ideas are useful, but better public transport should come first.\nImproving public transport has clear advantages. If buses, trams and metros are frequent, clean and cheap, many drivers will leave their cars at home voluntarily. This reduces pollution and also helps people who cannot afford a car. A single metro train can carry the same number of people as hundreds of cars.\nOn the other hand, charging drivers to enter the centre can reduce traffic quickly, and the money can be used for city projects. However, such charges may be unfair to people on low incomes who have no alternative.\nIn my opinion, the best approach is to combine the two. Cities should first provide good public transport, and then introduce a charge, using the income to improve the system further. In this way, traffic can be reduced fairly and effectively.'
  }
},
listening: { sections: [
  { intro: 'You will hear a tourist asking an information clerk how to get to the Old Fort.',
    script: [
      { w: 'Tourist', t: 'Excuse me. How do I get to the Old Fort from here?' },
      { w: 'Clerk', t: 'You can take bus number twenty-four from outside the station. Get off at the Central Market stop. It is the fourth stop.' },
      { w: 'Tourist', t: 'And then?' },
      { w: 'Clerk', t: 'Then walk for five minutes along the river. You cannot miss it.' },
      { w: 'Tourist', t: 'How much is a ticket?' },
      { w: 'Clerk', t: 'A single ticket is half a riyal, but a day pass is two riyals, which is cheaper if you plan several trips.' },
      { w: 'Tourist', t: 'When does the last bus leave?' },
      { w: 'Clerk', t: 'The buses run from six in the morning until eleven at night.' },
      { w: 'Tourist', t: 'Is the fort open on Fridays?' },
      { w: 'Clerk', t: 'Yes, from nine to five. But it is closed on Mondays.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Take bus number ____', a: ['24', 'twenty-four', 'twenty four'] },
        { t: 'Get off at the Central ____ stop', a: ['Market'] },
        { t: 'Day pass costs ____ riyals', a: ['2', 'two'] },
        { t: 'The fort is closed on ____', a: ['Monday', 'Mondays'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How long is the walk from the bus stop to the fort?', o: ['Five minutes', 'Fifteen minutes', 'Fifty minutes'], a: 'A' },
        { t: 'When does the last bus leave?', o: ['10 p.m.', '11 p.m.', 'Midnight'], a: 'B' },
        { t: 'What are the fort\'s opening hours on Fridays?', o: ['9 a.m. to 5 p.m.', '10 a.m. to 4 p.m.', 'It is closed'], a: 'A' }] }] },
  { intro: 'You will hear a radio announcement about a new tram line.',
    script: [
      { w: '', t: 'Good news for commuters. The new tram line will open in March. It will connect the airport with the city centre in just twenty-five minutes.' },
      { w: '', t: 'There will be twelve stations along the route, and trams will run every ten minutes from early morning until midnight.' },
      { w: '', t: 'A ticket will cost much less than a taxi. The city hopes the tram will reduce traffic on the main airport road.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'The tram will connect the airport with the city centre.', a: 'T' },
        { t: 'Trams will run every thirty minutes.', a: 'F' },
        { t: 'The tram will be free for students.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How many stations will there be?', o: ['Eight', 'Ten', 'Twelve'], a: 'C' },
        { t: 'How long will the journey from the airport take?', o: ['25 minutes', '35 minutes', '45 minutes'], a: 'A' }] }] }
]},
speaking: {
  part1: ['Do you live in a city, a town or a village?', 'How do you usually travel to work or university?', 'What do you like about the place where you live?', 'Is it easy to find a parking space near your home?'],
  part2: { topic: 'Describe a city or town you have visited and liked.', bullets: ['where it is', 'how you travelled there', 'what you saw and did there', 'what the transport was like'], end: 'And explain why you liked it.' },
  part3: ['What are the main problems of living in a big city?', 'How can governments reduce traffic?', 'Would you prefer to live in a city or in the countryside? Why?', 'How might cities change in the next fifty years?']
}
});
