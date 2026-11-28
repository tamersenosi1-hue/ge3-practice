(window.EXAMS = window.EXAMS || []).push({
n: 6, title: 'Work and Careers',
reading: {
  title: 'Choosing a Career in the Age of Automation',
  paras: [
    'Machines now do many tasks that people once did. Robots assemble cars, software answers customer questions, and self-service machines scan items in shops. Some workers fear that automation will take their jobs, and it is true that routine tasks, which follow clear rules, are the easiest to automate. Jobs such as bank clerk and factory operator have already been reduced in many countries.',
    'However, history shows that technology also creates jobs. When computers became common, new careers appeared, such as web designer and data analyst. Experts expect that new roles linked to artificial intelligence, renewable energy and healthcare will grow in the coming years. The challenge is that the new jobs often need different skills from the old ones, so workers must be ready to learn again.',
    'Employers say that certain skills will stay valuable. These include communication, teamwork, creativity and problem solving, which machines still find difficult. Technical skills, such as using spreadsheets or basic coding, are also in demand. Many companies now ask for evidence of these skills, such as a project, a presentation or an internship, as well as a degree.',
    'For students, the best strategy is to stay flexible. They should choose a field they enjoy, gain practical experience through part-time work or volunteering, and keep learning throughout their lives. Career advisers suggest building a professional network and speaking to people in different jobs before making a decision. In a fast-changing world, the ability to adapt is as important as any single qualification.'
  ],
  headings: ['Skills that employers continue to value', 'Advice for young people choosing careers', 'Jobs lost to machines', 'New opportunities, new skills', 'The salaries of football players', 'Why offices are changing colour'],
  sections: [
    { type: 'mh', instr: 'Choose the correct heading for each paragraph from the list of headings. Write the number 1–6.', items: [
      { label: 'Paragraph A', a: 3 }, { label: 'Paragraph B', a: 4 }, { label: 'Paragraph C', a: 1 }, { label: 'Paragraph D', a: 2 }] },
    { type: 'tfng', instr: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.', items: [
      { t: 'Routine tasks are the easiest to automate.', a: 'T' },
      { t: 'The number of bank clerk jobs has increased in many countries.', a: 'F' },
      { t: 'New careers appeared when computers became common.', a: 'T' },
      { t: 'Everyone who learns basic coding will find a job.', a: 'NG' },
      { t: 'Machines still find communication and creativity difficult.', a: 'T' },
      { t: 'Employers no longer ask for a degree.', a: 'F' }] },
    { type: 'fill', instr: 'Complete the sentences. Write ONE WORD ONLY from the passage.', items: [
      { t: 'Robots assemble ____ in factories.', a: ['cars'] },
      { t: 'Self-service machines scan items in ____.', a: ['shops'] },
      { t: 'New careers include web designer and data ____.', a: ['analyst'] },
      { t: 'Many companies ask for ____ of skills, such as a project or an internship.', a: ['evidence'] },
      { t: 'Students should keep learning throughout their ____.', a: ['lives'] }] },
    { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
      { t: 'What makes a task easy to automate?', o: ['It is creative', 'It follows clear rules', 'It needs teamwork'], a: 'B' },
      { t: 'What is the challenge with the new jobs?', o: ['They pay less', 'There are fewer of them', 'They need different skills'], a: 'C' },
      { t: 'Which of these is mentioned as a technical skill?', o: ['Using spreadsheets', 'Teamwork', 'Creativity'], a: 'A' },
      { t: 'What do career advisers suggest before making a decision?', o: ['Avoid asking others', 'Speak to people in different jobs', 'Choose the highest salary'], a: 'B' },
      { t: 'In a fast-changing world, what is as important as any qualification?', o: ['Speed', 'Luck', 'The ability to adapt'], a: 'C' }] },
    { type: 'sa', instr: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', items: [
      { t: 'Besides bank clerk, which job has already been reduced in many countries?', a: ['factory operator'] },
      { t: 'What type of tasks follow clear rules?', a: ['routine tasks'] },
      { t: 'Besides a project and a presentation, what might employers ask for as evidence?', a: ['an internship', 'internship'] },
      { t: 'Besides volunteering, how can students gain practical experience?', a: ['part-time work'] },
      { t: 'What do career advisers suggest students should build?', a: ['a professional network', 'professional network'] }] }
  ]
},
writing: {
  task1: {
    prompt: 'The chart compares the percentage of the workforce employed in five sectors in 2000 and in 2020.',
    chart: { kind: 'bar', title: 'Share of workforce by sector', unit: '% of workforce', labels: ['Agriculture', 'Manufacturing', 'Retail', 'Technology', 'Healthcare'],
      series: [{ name: '2000', data: [12, 28, 25, 5, 10] }, { name: '2020', data: [6, 18, 22, 15, 18] }] },
    model: 'The bar chart compares the percentage of the workforce employed in five sectors in 2000 and 2020.\nOverall, technology and healthcare grew significantly, while agriculture and manufacturing declined.\nIn 2000, manufacturing employed the largest share at 28%, followed by retail at 25%. Agriculture accounted for 12%, healthcare for 10% and technology for only 5%.\nBy 2020, the picture had changed. Manufacturing fell to 18% and agriculture halved to 6%. Retail also dropped, but only slightly, to 22%, making it the largest sector. By contrast, technology tripled to 15%, and healthcare rose from 10% to 18%, equal to manufacturing. In summary, jobs moved from traditional industries towards technology and healthcare.'
  },
  task2: {
    prompt: 'Some people think that automation and artificial intelligence will destroy more jobs than they create. To what extent do you agree or disagree?',
    ideas: ['Agree: factories, shops and offices use machines; routine jobs disappear quickly; workers need retraining', 'Disagree: new jobs appear (data analyst, AI trainer); people are needed for creative and caring work', 'Possible position: partly agree — short-term job losses but long-term growth if people can retrain'],
    model: 'Many people are worried that machines will take their jobs. I partly agree with this view in the short term, but I believe new technology will create opportunities in the long term.\nIt is true that automation removes many routine jobs. Robots already build cars, and self-service machines have replaced some shop assistants and bank clerks. Workers who lose these jobs may find it difficult to find new work quickly.\nHowever, history shows that technology also creates new careers. When computers appeared, jobs such as web designer and data analyst did not exist before. In the same way, artificial intelligence will need people to design, manage and check it. Moreover, machines cannot easily replace creative work or jobs that need empathy, such as teaching and nursing.\nIn conclusion, some jobs will disappear, but if governments and companies help people to retrain, automation can bring more benefits than damage.'
  }
},
listening: { sections: [
  { intro: 'You will hear a student, Ahmed, making an appointment with a university careers service.',
    script: [
      { w: 'Receptionist', t: 'Careers Service, good afternoon.' },
      { w: 'Ahmed', t: 'Hello. I would like to make an appointment with a career adviser, please.' },
      { w: 'Receptionist', t: 'Certainly. What would you like help with?' },
      { w: 'Ahmed', t: 'I am in my final year. I want to improve my CV and prepare for interviews.' },
      { w: 'Receptionist', t: 'Ms Zainab can see you on Monday at eleven o\'clock.' },
      { w: 'Ahmed', t: 'Eleven is fine. Do I need to bring anything?' },
      { w: 'Receptionist', t: 'Yes, please bring a copy of your CV and a list of three jobs you are interested in.' },
      { w: 'Ahmed', t: 'Where is the office?' },
      { w: 'Receptionist', t: 'It is in Building C, next to the library. The session lasts forty-five minutes, and it is free for all students.' },
      { w: 'Ahmed', t: 'Thank you very much.' }],
    qs: [
      { type: 'fill', instr: 'Complete the notes. Write ONE WORD AND/OR A NUMBER.', items: [
        { t: 'Adviser: Ms ____', a: ['Zainab'] },
        { t: 'Day: ____', a: ['Monday'] },
        { t: 'Time: ____ o\'clock', a: ['11', 'eleven'] },
        { t: 'Bring a copy of your ____', a: ['CV'] }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What does Ahmed want help with?', o: ['Finding housing', 'His CV and interviews', 'A visa'], a: 'B' },
        { t: 'How long is the session?', o: ['45 minutes', '30 minutes', '60 minutes'], a: 'A' },
        { t: 'Where is the office?', o: ['Building A', 'Building B', 'Building C'], a: 'C' }] }] },
  { intro: 'You will hear a careers adviser giving tips about job interviews.',
    script: [
      { w: '', t: 'Here are four tips for a job interview. First, research the company. Employers like candidates who know what the company does and can explain why they want to work there.' },
      { w: '', t: 'Second, arrive about ten minutes early. Arriving much earlier than that can look strange, and arriving late looks even worse.' },
      { w: '', t: 'Third, prepare examples. If you are asked about teamwork, describe a real situation rather than just saying that you like working with others.' },
      { w: '', t: 'Finally, ask at least one question at the end, for example about training or about the team you will join.' }],
    qs: [
      { type: 'tfng', instr: 'Choose TRUE, FALSE or NOT GIVEN.', items: [
        { t: 'Candidates should research the company before the interview.', a: 'T' },
        { t: 'The best time to arrive is thirty minutes early.', a: 'F' },
        { t: 'Most interviews last about two hours.', a: 'NG' }] },
      { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
        { t: 'What should you do if you are asked about teamwork?', o: ['Describe a real situation', 'Say you prefer to work alone', 'Change the subject'], a: 'A' },
        { t: 'What should you do at the end of the interview?', o: ['Leave quickly', 'Ask at least one question', 'Offer a gift'], a: 'B' }] }] }
]},
speaking: {
  part1: ['Do you work or study at the moment?', 'What do you like most about your job or your studies?', 'What job would you like to have in the future?', 'Did you have a part-time job when you were younger?'],
  part2: { topic: 'Describe a job that you would like to do in the future.', bullets: ['what the job is', 'what you would need to study or learn', 'what you would do every day', 'why it interests you'], end: 'And explain how you think this job might change in the future.' },
  part3: ['What makes a job satisfying?', 'Is salary more important than job satisfaction? Why?', 'Will robots and AI take over most jobs? Why or why not?', 'What skills will young people need in the future?']
}
});
