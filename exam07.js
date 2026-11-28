(window.EXAMS = window.EXAMS || []).push({
n: 7, title: 'Sport and Society',
reading: {
  title: 'Sport and Society: More Than a Game',
  paras: [
    'Sport is played and watched by millions of people around the world. From football in the streets to the Olympic Games, it brings people together across languages and borders. Governments invest in sport because it is seen as a way to build national pride and improve the health of the population.',
    'The health benefits are clear. Regular exercise strengthens the heart, helps control weight and reduces stress. Doctors recommend at least thirty minutes of moderate activity on most days. Yet many people, especially teenagers, are less active than they were a generation ago because they spend long hours looking at screens. Schools therefore play an important role in encouraging children to take part in sport.',
    'Team sports also teach valuable life skills. Players learn to cooperate, accept decisions and deal with both winning and losing. Employers often look for these qualities, and many successful business leaders played team sports when they were young. Individual sports such as swimming, running or tennis, on the other hand, develop self-discipline and the ability to set personal goals.',
    'Professional sport has a darker side too. Top athletes train for many hours a day and can suffer serious injuries, which sometimes end their careers early. There is also pressure to win at any cost, which has led to cheating, such as the use of banned drugs. In addition, hosting major events is expensive, and critics argue that the money could be spent on schools and hospitals instead. Supporters reply that big events bring tourists, jobs and improved facilities.'
  ],
  headings: ['The price paid by professional players and hosts', 'Why exercise keeps us well', 'Lessons learned through playing', 'A global activity with national goals', 'The history of the football', 'How to become a coach'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 4 }, { label: 'Paragraph B', a: 2 }, { label: 'Paragraph C', a: 3 }, { label: 'Paragraph D', a: 1 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Governments invest in sport to build national pride.', a: 'T' },
      { t: 'Doctors recommend moderate activity on most days.', a: 'T' },
      { t: 'Teenagers today are more active than they were a generation ago.', a: 'F' },
      { t: 'All successful business leaders played team sports when they were young.', a: 'F' },
      { t: 'Swimming is the most popular individual sport.', a: 'NG' },
      { t: 'Critics think the money spent on big events could be used for schools and hospitals.', a: 'T' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Sport brings people together across languages and ____.', a: ['borders'] },
      { t: 'Regular exercise strengthens the ____ and helps control weight.', a: ['heart'] },
      { t: 'Team players learn to deal with both winning and ____.', a: ['losing'] },
      { t: 'Individual sports develop ____ and the ability to set personal goals.', a: ['self-discipline', 'self discipline', 'selfdiscipline'] },
      { t: 'Top athletes can suffer serious ____ that end their careers early.', a: ['injuries'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Why do governments invest in sport?', o: ['For national pride and public health', 'To make a profit', 'To avoid politics'], a: 'A' },
      { t: 'Why are many teenagers less active?', o: ['Schools have stopped sport', 'They spend long hours looking at screens', 'There are no places to play'], a: 'B' },
      { t: 'What do employers often look for?', o: ['Fast runners', 'Tall workers', 'Qualities learned in team sports'], a: 'C' },
      { t: 'What has the pressure to win led to?', o: ['Cheating', 'Longer matches', 'Cheaper tickets'], a: 'A' },
      { t: 'What do supporters of big events say?', o: ['They are cheap', 'They bring tourists, jobs and better facilities', 'They end injuries'], a: 'B' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'How much moderate activity do doctors recommend on most days?', a: ['thirty minutes', 'at least thirty minutes', '30 minutes', 'at least 30 minutes'] },
      { t: 'What helps control weight and reduces stress?', a: ['regular exercise', 'exercise'] },
      { t: 'What kind of sports include swimming, running and tennis?', a: ['individual sports'] },
      { t: 'What sometimes ends athletes\' careers early?', a: ['serious injuries', 'injuries'] },
      { t: 'What kind of drugs have been used by cheating athletes?', a: ['banned drugs', 'banned'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The graph shows the percentage of adults who regularly took part in three activities between 2000 and 2020.',
    chart: { kind: 'line', title: 'Adults regularly taking part in sport, 2000–2020', unit: '% of adults', labels: ['2000', '2005', '2010', '2015', '2020'],
      series: [{ name: 'Football', data: [22, 24, 25, 23, 21] }, { name: 'Swimming', data: [15, 16, 18, 20, 22] }, { name: 'Running', data: [8, 12, 18, 26, 32] }] },
    model: 'The line graph shows the percentage of adults who regularly took part in football, swimming and running between 2000 and 2020.\nOverall, running grew dramatically, swimming rose gradually, and football stayed fairly stable before falling slightly.\nIn 2000, football was the most popular activity at 22%, followed by swimming at 15% and running at 8%. Football participation peaked at 25% in 2010 and then dropped to 21% by 2020. Swimming increased steadily throughout the period and ended at 22%.\nRunning showed the most striking change. It rose from 8% to 32%, quadrupling in twenty years, and overtook both football and swimming by 2015, when it reached 26%. In summary, running became the most popular of the three activities by the end of the period.'
  },
  task2: {
    prompt: 'Some people think that all children should be required to play sports at school. Others believe that sport should be optional. Discuss both views and give your opinion.',
    ideas: ['Compulsory: health, teamwork, discipline, fighting screen time, equal chances for every child', 'Optional: some children dislike competition, injuries, pressure, time for other subjects', 'Possible opinion: compulsory physical activity but a wide choice of activities'],
    model: 'Opinions differ about whether sport should be compulsory in schools. I believe that every child should take part in physical activity, but they should be able to choose which activity.\nSupporters of compulsory sport argue that children spend too much time looking at screens. Regular exercise keeps them healthy and helps them concentrate in class. In addition, team games teach cooperation and how to deal with winning and losing, which are useful skills in adult life.\nOn the other hand, some people say that forcing children to play sport can make them dislike it. A shy child or a child who is not athletic may feel embarrassed in competition, and injuries are also possible.\nIn my opinion, schools should require physical education but offer a wide range of options, such as swimming, dance, running or football. In this way, every child can find an activity they enjoy, and the health benefits are shared by everyone.'
  }
},
listening: { sections: [
  { intro: 'You will hear a student asking about joining a sports club.',
    script: [
      { w: 'Manager', t: 'Good morning, Sunrise Sports Club.' },
      { w: 'Student', t: 'Hello. I would like to join your swimming group for beginners.' },
      { w: 'Manager', t: 'Of course. Our beginners group trains every Tuesday and Thursday at six in the evening.' },
      { w: 'Student', t: 'How much is the membership?' },
      { w: 'Manager', t: 'It is twelve riyals a month for students. That includes the pool and the changing rooms.' },
      { w: 'Student', t: 'Do I need to bring anything?' },
      { w: 'Manager', t: 'Yes, please bring a towel and a swimming cap. We do not provide caps.' },
      { w: 'Student', t: 'And where is the club?' },
      { w: 'Manager', t: 'It is behind the main stadium, opposite the bus station. The first lesson is free, so you can try before you pay.' },
      { w: 'Student', t: 'That is very helpful. Thank you.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Sport: ____ for beginners', a: ['swimming'] },
        { t: 'Training days: Tuesday and ____', a: ['Thursday'] },
        { t: 'Membership for students: ____ riyals a month', a: ['12', 'twelve'] },
        { t: 'Bring a towel and a swimming ____', a: ['cap'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What time do the lessons start?', o: ['5 p.m.', '6 p.m.', '7 p.m.'], a: 'B' },
        { t: 'Where is the club?', o: ['Behind the main stadium', 'Next to the hospital', 'Beside the library'], a: 'A' },
        { t: 'What is free?', o: ['The membership', 'The towel', 'The first lesson'], a: 'C' }] }] },
  { intro: 'You will hear a coach giving advice to people who want to start running.',
    script: [
      { w: '', t: 'Many people want to start running but give up after a week, so let me give you three tips. First, begin slowly. Run for one minute and walk for two, and repeat this ten times. Add a little more running each week.' },
      { w: '', t: 'Second, buy good shoes. They do not have to be expensive, but they must fit well, because the wrong shoes cause injuries.' },
      { w: '', t: 'Third, find a partner. People who run with a friend are more likely to keep going, and it is also safer in the early morning or the evening. Most beginners can run thirty minutes without stopping after about two months.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'The coach suggests beginners should start by running for long periods.', a: 'F' },
        { t: 'Running shoes need to be expensive.', a: 'F' },
        { t: 'Running in a group is more fun than running alone.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'Why should you find a running partner?', o: ['It makes people more likely to continue', 'It makes you faster', 'It is cheaper'], a: 'A' },
        { t: 'How long do most beginners need before they can run thirty minutes?', o: ['Two weeks', 'About two months', 'Two years'], a: 'B' }] }] }
]},
speaking: {
  part1: ['Do you play any sports? Which ones?', 'Did you play sport at school?', 'Do you prefer watching sport or playing it?', 'What is the most popular sport in your country?'],
  part2: { topic: 'Describe a sports event you have watched or taken part in.', bullets: ['what the event was', 'where and when it took place', 'who was there with you', 'what happened'], end: 'And explain how you felt about the event.' },
  part3: ['Why do some people become very emotional about sport?', 'Should governments spend money on hosting big sporting events?', 'Why are some young people less active today?', 'Is it better to play team sports or individual sports?']
}
});
