(window.EXAMS = window.EXAMS || []).push({
n: 2, title: 'Artificial Intelligence in Education',
reading: {
  title: 'Artificial Intelligence in the Classroom',
  paras: [
    'AI tools are changing how students learn. Chatbots can explain difficult ideas, translate texts and suggest improvements to essays within seconds. Many universities have noticed that students use these tools regularly. Teachers react in different ways: some welcome AI as a personal tutor available 24 hours a day, while others fear that students will stop thinking for themselves.',
    'One clear advantage is personalised learning. An AI program can find out which grammar points a student finds difficult and then create extra exercises. Weaker students receive more support, and stronger students receive harder tasks. Some small studies suggest that learners who practise with feedback improve faster than those who practise alone.',
    'However, there are serious risks. The first is academic honesty. If a student asks a program to write an essay and hands it in as their own work, they learn nothing and break university rules. The second risk is accuracy: AI tools sometimes produce information that sounds convincing but is wrong, so users must check facts with reliable sources. A third concern is privacy, because personal data may be stored by the companies that own the tools.',
    'To deal with these problems, many institutions are writing clear policies. Students are asked to say when they have used AI and how. Teachers are also changing assignments to include class discussions, drafts and oral presentations, which are harder to copy. Experts agree that the most important skill for the future is not avoiding AI but using it critically and responsibly.'
  ],
  headings: ['Rules and new teaching methods', 'How AI tools are used and viewed', 'Dangers that students must understand', 'Learning that fits each student', 'The cost of buying computers for schools', 'The history of the calculator'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 2 }, { label: 'Paragraph B', a: 4 }, { label: 'Paragraph C', a: 3 }, { label: 'Paragraph D', a: 1 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Many universities have noticed that students use AI tools regularly.', a: 'T' },
      { t: 'All teachers welcome AI tools in the classroom.', a: 'F' },
      { t: 'AI programs can create extra exercises for a student\'s weak points.', a: 'T' },
      { t: 'Students who use AI always get higher exam marks.', a: 'NG' },
      { t: 'AI tools never give wrong information.', a: 'F' },
      { t: 'Personal data may be stored by the companies that own AI tools.', a: 'T' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Chatbots can explain difficult ideas, ____ texts and suggest improvements to essays.', a: ['translate'] },
      { t: 'Some teachers see AI as a personal ____ available all day and night.', a: ['tutor'] },
      { t: 'An AI program can find out which grammar points a student finds ____.', a: ['difficult'] },
      { t: 'Users must check facts with ____ sources.', a: ['reliable'] },
      { t: 'Teachers are adding class discussions, drafts and oral ____ to assignments.', a: ['presentations'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'Some teachers fear that students will…', o: ['use too much paper', 'stop thinking for themselves', 'ask too many questions'], a: 'B' },
      { t: 'What do stronger students receive from AI programs?', o: ['No feedback', 'Easier tasks', 'Harder tasks'], a: 'C' },
      { t: 'What is the first risk mentioned in paragraph C?', o: ['Academic honesty', 'High cost', 'Slow speed'], a: 'A' },
      { t: 'Why are drafts and oral presentations used?', o: ['They are cheaper to mark', 'They are harder to copy', 'They are shorter'], a: 'B' },
      { t: 'According to experts, the most important future skill is…', o: ['avoiding AI completely', 'typing quickly', 'using AI critically and responsibly'], a: 'C' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN TWO WORDS from the passage.', items: [
      { t: 'How quickly can chatbots suggest improvements to essays?', a: ['within seconds', 'seconds'] },
      { t: 'What type of learning is described in paragraph B?', a: ['personalised learning', 'personalized learning'] },
      { t: 'Which rules does a student break by submitting an AI-written essay as their own work?', a: ['university rules'] },
      { t: 'What are many institutions writing to deal with the problems?', a: ['clear policies', 'policies'] },
      { t: 'Who is asked to say when they have used AI?', a: ['students'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The chart shows the percentage of undergraduate and postgraduate students who used AI tools for five different purposes in 2025.',
    chart: { kind: 'bar', title: 'Student use of AI tools, 2025', unit: '% of students', labels: ['Grammar', 'Explaining', 'Translation', 'Essays', 'Revision'],
      series: [{ name: 'Undergraduate', data: [62, 55, 40, 18, 48] }, { name: 'Postgraduate', data: [58, 60, 35, 12, 52] }] },
    model: 'The bar chart compares the percentage of undergraduate and postgraduate students who used AI tools for five purposes in 2025.\nOverall, grammar checking and explaining ideas were the most common uses for both groups, while writing essays was by far the least popular.\nGrammar checking was the top use for undergraduates, at 62%, compared with 58% for postgraduates. By contrast, postgraduates used AI most for explaining ideas (60%), slightly more than undergraduates (55%). Translation showed a similar pattern, with 40% of undergraduates and 35% of postgraduates. Exam revision was more popular among postgraduates (52%) than undergraduates (48%).\nOnly a small minority used AI to write essays: 18% of undergraduates and 12% of postgraduates. In summary, students mainly use AI as a support tool rather than a way to produce complete assignments.'
  },
  task2: {
    prompt: 'Some people think that students should be allowed to use AI tools in class and for homework. Others think these tools should be banned. Discuss both views and give your own opinion.',
    ideas: ['For: instant feedback, personal tutor, saves time, prepares students for the workplace', 'Against: cheating, less thinking, wrong information, weaker writing skills', 'Possible opinion: allow with clear rules and teach students to check and declare their use'],
    model: 'Artificial intelligence has entered classrooms quickly, and people disagree about whether students should use it. In my opinion, AI should be allowed, but only with clear rules.\nThose who support AI say it works like a patient tutor. Students can ask questions at any time, receive instant feedback on their writing and practise difficult points. Since most jobs will involve AI in the future, learning to use it early is also useful.\nOn the other hand, opponents worry about cheating and laziness. A student who copies an essay from a chatbot learns nothing, and AI answers can contain mistakes.\nI believe a ban would be impossible to enforce and would remove real benefits. A better solution is for teachers to set tasks such as drafts and presentations, ask students to declare how they used AI, and teach them to check facts. In this way, AI becomes a tool for learning rather than a shortcut.'
  }
},
listening: { sections: [
  { intro: 'You will hear a student, Omar, phoning the Digital Learning Centre to ask about a workshop.',
    script: [
      { w: 'Staff', t: 'Digital Learning Centre, good morning. How can I help?' },
      { w: 'Omar', t: 'Hello. I would like to join a workshop about using AI tools safely.' },
      { w: 'Staff', t: 'That is our Digital Skills workshop. It runs every Wednesday for four weeks.' },
      { w: 'Omar', t: 'What time does it start?' },
      { w: 'Staff', t: 'It starts at half past two and finishes at four. It is in Room fourteen, on the second floor.' },
      { w: 'Omar', t: 'Is there a fee?' },
      { w: 'Staff', t: 'No, it is free for all students, but places are limited to twenty.' },
      { w: 'Omar', t: 'What should I bring?' },
      { w: 'Staff', t: 'Please bring your own laptop. We provide the headphones.' },
      { w: 'Omar', t: 'And will we learn how to check whether information is correct?' },
      { w: 'Staff', t: 'Yes. In the second week the teacher shows you how to compare AI answers with reliable websites. In the last week there is a short test.' },
      { w: 'Omar', t: 'Great. Please add my name to the list.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'The workshop is held every ____', a: ['Wednesday'] },
        { t: 'Room number: ____', a: ['14', 'fourteen'] },
        { t: 'Maximum number of students: ____', a: ['20', 'twenty'] },
        { t: 'Students must bring their own ____', a: ['laptop'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What time does the workshop finish?', o: ['3.30', '4.00', '4.30'], a: 'B' },
        { t: 'How much does the workshop cost?', o: ['Nothing', 'Five riyals', 'Ten riyals'], a: 'A' },
        { t: 'What happens in the second week?', o: ['A test', 'Students compare AI answers with websites', 'Group presentations'], a: 'B' }] }] },
  { intro: 'You will hear a lecturer talking about using AI to practise English.',
    script: [
      { w: '', t: 'Today we are looking at three ways to use AI to practise English.' },
      { w: '', t: 'Number one: conversation practice. Many apps let learners talk to a virtual partner at any time, and learners who feel shy often find this less stressful than speaking in class.' },
      { w: '', t: 'Number two: pronunciation feedback. Some programs show a score for each word, but they sometimes mark regional accents as mistakes, so be careful.' },
      { w: '', t: 'Number three: vocabulary. A program can create a short story using the words you studied this week.' },
      { w: '', t: 'However, nothing replaces talking with real people. So use AI as a supplement, not as a replacement for classes and friends.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'Shy learners may find a virtual partner less stressful than class.', a: 'T' },
        { t: 'Pronunciation programs always mark accents correctly.', a: 'F' },
        { t: 'Most students prefer to study vocabulary at night.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'How many ways does the lecturer describe?', o: ['Two', 'Three', 'Four'], a: 'B' },
        { t: 'The lecturer says AI should be used as…', o: ['a supplement', 'a replacement', 'a test'], a: 'A' }] }] }
]},
speaking: {
  part1: ['What do you study, and why did you choose it?', 'How often do you use your phone or computer for study?', 'Do you prefer to study alone or with other people?', 'What was your favourite subject at school?'],
  part2: { topic: 'Describe a piece of technology that you use often.', bullets: ['what it is', 'how often you use it', 'what you use it for', 'how it helps you'], end: 'And explain how your life would be different without it.' },
  part3: ['Do you think AI will replace teachers one day? Why or why not?', 'What are the dangers of depending too much on technology?', 'Should schools teach students how to use AI? Why?', 'How has technology changed the way people learn languages?']
}
});
