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
 {
  "intro": "You will hear two university students, Sara and Tom, discussing a project about artificial intelligence.",
  "audio": "audio/e02s1.mp3",
  "dur": 121,
  "script": [
   {
    "w": "Sara",
    "t": "Hi Tom. Have you got a few minutes to plan our project on AI tutors?"
   },
   {
    "w": "Tom",
    "t": "Sure. Remind me, why did you choose that topic? I thought your teacher suggested it."
   },
   {
    "w": "Sara",
    "t": "No, she suggested robots in hospitals, but I wanted something different. I used an AI tutor last year to practise my English, and it really helped me, so I wanted to find out what other students think."
   },
   {
    "w": "Tom",
    "t": "That makes sense. So we need a questionnaire. How many students should we ask? Thirty?"
   },
   {
    "w": "Sara",
    "t": "Thirty is too few. But eighty would take us weeks. I think fifty is a good number."
   },
   {
    "w": "Tom",
    "t": "Fine, fifty. My biggest worry is not cheating, which everyone talks about. It is privacy. These tools collect a lot of personal data, and students may not know that."
   },
   {
    "w": "Sara",
    "t": "Good point. We can include a question about it. Where should we give out the questionnaire? In the cafeteria?"
   },
   {
    "w": "Tom",
    "t": "It is too noisy there. How about the library? People are quiet and have time."
   },
   {
    "w": "Sara",
    "t": "Good idea. And we can also send it online, using Google Forms. It is free and easy."
   },
   {
    "w": "Tom",
    "t": "Perfect. I have already written the first ten questions. Should we show them to someone before we start?"
   },
   {
    "w": "Sara",
    "t": "Yes, our supervisor said she would check them. Also, I do not think AI tutors will ever replace real teachers, but they can be a useful extra help."
   },
   {
    "w": "Tom",
    "t": "I agree. When is the presentation?"
   },
   {
    "w": "Sara",
    "t": "In week eleven. So we have plenty of time, but let us not wait."
   },
   {
    "w": "Tom",
    "t": "Agreed. I will send you my questions tonight."
   }
  ],
  "qs": [
   {
    "type": "mcq",
    "instr": "Choose the correct letter, A, B or C.",
    "items": [
     {
      "t": "Why did Sara choose the topic of AI tutors?",
      "o": [
       "Her teacher suggested it",
       "She had found one helpful",
       "It was the cheapest topic"
      ],
      "a": "B"
     },
     {
      "t": "How many students will they ask?",
      "o": [
       "Thirty",
       "Fifty",
       "Eighty"
      ],
      "a": "B"
     },
     {
      "t": "What worries Tom most about AI tools?",
      "o": [
       "Cheating",
       "Privacy of data",
       "Cost"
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
      "t": "Where will they give out the questionnaire?",
      "a": [
       "library",
       "the library",
       "in the library"
      ]
     },
     {
      "t": "Which online tool will they use?",
      "a": [
       "google forms",
       "google form"
      ]
     },
     {
      "t": "Who will check their questions?",
      "a": [
       "supervisor",
       "their supervisor",
       "the supervisor",
       "our supervisor"
      ]
     }
    ]
   },
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Sara thinks AI tutors will replace teachers.",
      "a": "F"
     },
     {
      "t": "Tom has written the first ten questions.",
      "a": "T"
     },
     {
      "t": "The presentation takes place in week ten.",
      "a": "F"
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a student, Omar, phoning a university help desk about a workshop.",
  "audio": "audio/e02s2.mp3",
  "dur": 84,
  "script": [
   {
    "w": "Officer",
    "t": "Student Help Desk, good afternoon."
   },
   {
    "w": "Omar",
    "t": "Hello. I saw a poster about a workshop on AI tools for students. I would like to book a place."
   },
   {
    "w": "Officer",
    "t": "Certainly. The workshop is on Tuesday. It was going to be on Wednesday, but it was changed."
   },
   {
    "w": "Omar",
    "t": "What time does it start?"
   },
   {
    "w": "Officer",
    "t": "At two o'clock in the afternoon, and it finishes at four."
   },
   {
    "w": "Omar",
    "t": "And where is it?"
   },
   {
    "w": "Officer",
    "t": "In room two hundred and four, in the Science Building. Not room two hundred and forty, that is a different building."
   },
   {
    "w": "Omar",
    "t": "Understood. Is there a limit on numbers?"
   },
   {
    "w": "Officer",
    "t": "Yes, twenty-five places. We first planned twenty, but we moved to a bigger room. At the moment there are still some places left."
   },
   {
    "w": "Omar",
    "t": "Do I need to bring anything?"
   },
   {
    "w": "Officer",
    "t": "Please bring your laptop. We have the software, but you will need to log in with your own account. You do not have to bring paper."
   },
   {
    "w": "Omar",
    "t": "Great. How do I confirm my booking?"
   },
   {
    "w": "Officer",
    "t": "Send an email to Ms Kowalski. That is K, O, W, A, L, S, K, I. She will send you a confirmation."
   },
   {
    "w": "Omar",
    "t": "Thank you very much."
   }
  ],
  "qs": [
   {
    "type": "fill",
    "instr": "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
    "items": [
     {
      "t": "Day of the workshop: ____",
      "a": [
       "Tuesday"
      ]
     },
     {
      "t": "Finishes at ____ pm",
      "a": [
       "4",
       "four",
       "4pm",
       "4 pm",
       "4:00",
       "4 o'clock",
       "four o'clock"
      ]
     },
     {
      "t": "Room number: ____",
      "a": [
       "204",
       "two hundred and four",
       "two hundred four"
      ]
     },
     {
      "t": "Number of places: ____",
      "a": [
       "25",
       "twenty-five",
       "twenty five"
      ]
     },
     {
      "t": "Students must bring their ____",
      "a": [
       "laptop"
      ]
     },
     {
      "t": "Send an email to Ms ____",
      "a": [
       "Kowalski"
      ]
     }
    ]
   }
  ]
 },
 {
  "intro": "You will hear a lecturer talking about automated feedback on student writing.",
  "audio": "audio/e02s3.mp3",
  "dur": 102,
  "script": [
   {
    "w": "",
    "t": "Good morning. Today I would like to talk about how computers give feedback on student writing."
   },
   {
    "w": "",
    "t": "This idea is older than many people think. Programs that scored essays appeared as early as the nineteen sixties. However, those early programs were very simple. They could count words and check spelling, but they could not judge the quality of ideas."
   },
   {
    "w": "",
    "t": "Modern tools are much more powerful. They can suggest better words, correct grammar, and even comment on the structure of a paragraph. One recent study found that students who received instant feedback revised their drafts more often than students who waited a week for a teacher's comments."
   },
   {
    "w": "",
    "t": "Nevertheless, these tools have limits. They are still weak at judging creativity. A surprising or original idea may even be marked as an error. For this reason, the final decision about a grade should always be made by teachers, not by software."
   },
   {
    "w": "",
    "t": "So how should students use these tools? I have five suggestions. First, treat the tool as a guide, not as a replacement for your own thinking. Second, check every suggestion before you accept it. Third, keep a record of the changes you make, so that you can learn from them. Fourth, discuss difficult points with your classmates. And finally, never submit generated text without editing it yourself."
   },
   {
    "w": "",
    "t": "Next week we will look at how to give peer feedback. Thank you."
   }
  ],
  "qs": [
   {
    "type": "tf",
    "instr": "Write TRUE if the statement agrees with the information, or FALSE if it does not agree.",
    "items": [
     {
      "t": "Essay scoring programs were already used in the nineteen sixties.",
      "a": "T"
     },
     {
      "t": "Early programs could judge the quality of ideas.",
      "a": "F"
     },
     {
      "t": "Students with instant feedback revised their drafts more often.",
      "a": "T"
     }
    ]
   },
   {
    "type": "sa",
    "instr": "Answer the questions. Write NO MORE THAN ONE WORD for each answer.",
    "items": [
     {
      "t": "Which quality do modern tools find hard to judge?",
      "a": [
       "creativity"
      ]
     },
     {
      "t": "Who should decide the final grade?",
      "a": [
       "teachers",
       "teacher",
       "the teacher",
       "the teachers"
      ]
     }
    ]
   },
   {
    "type": "fill",
    "instr": "Complete the summary. Write ONE WORD ONLY for each answer.",
    "items": [
     {
      "t": "Treat the tool as a ____ and not a replacement for your thinking.",
      "a": [
       "guide"
      ]
     },
     {
      "t": "____ every suggestion before you accept it.",
      "a": [
       "check",
       "Check"
      ]
     },
     {
      "t": "Keep a ____ of the changes you make.",
      "a": [
       "record"
      ]
     },
     {
      "t": "Discuss difficult points with your ____.",
      "a": [
       "classmates"
      ]
     },
     {
      "t": "Never submit ____ text without editing it.",
      "a": [
       "generated"
      ]
     }
    ]
   }
  ]
 }
] },
speaking: {
  part1: ['What do you study, and why did you choose it?', 'How often do you use your phone or computer for study?', 'Do you prefer to study alone or with other people?', 'What was your favourite subject at school?'],
  part2: { topic: 'Describe a piece of technology that you use often.', bullets: ['what it is', 'how often you use it', 'what you use it for', 'how it helps you'], end: 'And explain how your life would be different without it.' },
  part3: ['Do you think AI will replace teachers one day? Why or why not?', 'What are the dangers of depending too much on technology?', 'Should schools teach students how to use AI? Why?', 'How has technology changed the way people learn languages?']
}
});
