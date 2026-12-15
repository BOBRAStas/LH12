COURSE.listenings.push({
  id: "l08",
  week: 8,
  title: "LAB FIRE: NEW SAFETY RULES FOR STUDENTS",
  station: "Northfield Radio",
  programme: "Campus Matters",
  date: "12 February 2027",
  speakers: [
    { name: "Laura Bennett", role: "presenter", gender: "female" },
    { name: "Steven Hall", role: "university safety officer", gender: "male" },
    { name: "Priya Shah", role: "engineering student and witness", gender: "female" }
  ],
  script: [
    { s: 0, t: "Hello and welcome to Campus Matters on Northfield Radio, the student station of Northfield University. I'm Laura Bennett. This week, we're looking at last Tuesday's accident in a chemistry laboratory, and at the new safety rules that every student will have to follow from Monday." },
    { s: 0, t: "With me are Steven Hall, the university's safety officer, and Priya Shah, a second-year engineering student who saw everything. Priya, can you tell us what happened?" },
    { s: 2, t: "Yes, of course. It was about half past four on Tuesday afternoon. I was working at the next bench. A student in my group, Ethan, was heating a solvent on a hot plate. Suddenly, there was a loud bang and the flask caught fire." },
    { s: 2, t: "Ethan wasn't wearing his goggles because, well, they were steamed up, so he took them off for a minute. Some liquid splashed onto his face and hands. I pulled the fire alarm and a technician used the fire extinguisher. It was really frightening." },
    { s: 0, t: "How is Ethan now?" },
    { s: 2, t: "He's fine, luckily. He had minor burns and he spent one night in hospital. You know, if the liquid had reached his eyes, it could have been much worse." },
    { s: 0, t: "Steven, what went wrong?" },
    { s: 1, t: "Well, several things. The solvent was flammable, and it should never have been heated on an open hot plate. And of course, goggles are there for a reason. About three hundred people were evacuated from the building, and the fire brigade arrived in eight minutes." },
    { s: 1, t: "The laboratory will stay closed for three weeks while we check all the equipment." },
    { s: 0, t: "So, what's changing?" },
    { s: 1, t: "First, PPE. That stands for personal protective equipment. From Monday, everybody in a lab must wear a lab coat, safety goggles, gloves and closed shoes. Sandals are not allowed, and long hair has to be tied back." },
    { s: 1, t: "Second, students have to complete a two-hour online safety course before they can enter a lab. Third, you mustn't work alone, and you mustn't eat or drink in a laboratory. And labs will close at seven p.m. unless a supervisor is present." },
    { s: 0, t: "And what if students don't follow the rules?" },
    { s: 1, t: "Then they will be banned from the labs for two weeks. We don't want to punish people, but we have to protect them." },
    { s: 0, t: "Priya, what do students think about these rules?" },
    { s: 2, t: "Most of us agree with them. Although some people find the goggles uncomfortable, nobody wants another accident. My only worry is the online course. It's a bit long, and some students will just click through it without reading." },
    { s: 0, t: "Thank you, Priya and Steven. If you have questions about the new rules, you can email the safety office. That's all for Campus Matters this week." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "1- Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Campus Matters on Northfield Radio, a student radio station, presented by Laura Bennett. It is about an accident (a fire) in a chemistry lab at Northfield University and the new safety rules for students.",
      keys: [["northfield radio", "northfield"], ["accident", "fire", "explosion", "bang"], ["rules", "safety"]],
      keyLabels: ["la station (Northfield Radio)", "l'accident / l'incendie dans le laboratoire", "les nouvelles règles de sécurité"],
      evidence: ["Hello and welcome to Campus Matters on Northfield Radio, the student station of Northfield University. I'm Laura Bennett.", "we're looking at last Tuesday's accident in a chemistry laboratory, and at the new safety rules that every student will have to follow from Monday"],
      explain: "Laura Bennett présente l'émission Campus Matters sur Northfield Radio, la radio étudiante de l'université. Le reportage a deux parties : l'accident du mardi dans un laboratoire de chimie et les nouvelles règles de sécurité. Il faut mentionner les deux pour avoir tous les points."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "2- Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Yes, of course. It was about {0} on {1} afternoon. I was working at the next bench. A student in my group, Ethan, was heating a {2} on a {3}. Suddenly, there was a loud {4} and the flask caught fire.",
      blanks: [["half past four", "4:30", "4.30", "four thirty", "16:30"], ["tuesday"], ["solvent"], ["hot plate", "hotplate"], ["bang"]],
      evidence: ["Yes, of course. It was about half past four on Tuesday afternoon. I was working at the next bench. A student in my group, Ethan, was heating a solvent on a hot plate. Suddenly, there was a loud bang and the flask caught fire."],
      explain: "C'est le témoignage de Priya, au prétérit et au past continuous (I was working, Ethan was heating). L'heure est « half past four », soit 16 h 30 : attention à ne pas écrire « half four ». Le mot « bang » désigne le bruit de l'explosion juste avant que le ballon (flask) prenne feu."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "3- How many people were evacuated from the building? Circle the correct answer. (2 points)",
      options: ["Eight", "Thirty", "Three hundred", "Three thousand"],
      answer: 2,
      evidence: ["About three hundred people were evacuated from the building"],
      explain: "Steven Hall, le responsable sécurité, dit « About three hundred people were evacuated from the building ». Le piège : « eight » correspond aux huit minutes qu'ont mises les pompiers pour arriver."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "4- How long will the laboratory stay closed? Circle the correct answer. (2 points)",
      options: ["One night", "Two weeks", "Three weeks", "One month"],
      answer: 2,
      evidence: ["The laboratory will stay closed for three weeks while we check all the equipment."],
      explain: "Le laboratoire restera fermé trois semaines (« for three weeks ») pendant la vérification du matériel. Les distracteurs viennent aussi du document : Ethan a passé « one night » à l'hôpital, et les étudiants qui ne respectent pas les règles seront exclus « for two weeks »."
    },
    {
      type: "short",
      points: 2,
      prompt: "5- What does PPE mean? (2 points)",
      answers: [["personal protective equipment", "personal protection equipment"]],
      model: "Personal Protective Equipment",
      evidence: ["First, PPE. That stands for personal protective equipment."],
      explain: "Steven Hall explique le sigle : « That stands for personal protective equipment », c'est-à-dire les équipements de protection individuelle (EPI). Attention à l'orthographe de « equipment », qui ne prend jamais de « s » en anglais."
    },
    {
      type: "open",
      points: 4,
      prompt: "6- Give 4 elements of PPE that everybody must wear in a lab from Monday. (4 points)",
      model: "A lab coat, safety goggles, gloves and closed shoes.",
      keys: [["lab coat", "laboratory coat", "coat", "white coat"], ["goggles", "safety glasses", "glasses"], ["gloves"], ["closed shoes", "shoes"]],
      keyLabels: ["une blouse (lab coat)", "des lunettes de protection (goggles)", "des gants (gloves)", "des chaussures fermées (closed shoes)"],
      evidence: ["everybody in a lab must wear a lab coat, safety goggles, gloves and closed shoes"],
      explain: "La liste est donnée après « must wear » : une blouse, des lunettes de sécurité, des gants et des chaussures fermées. Les sandales sont interdites et les cheveux longs doivent être attachés, mais ce ne sont pas des équipements à porter : ne les comptez pas parmi les quatre éléments."
    },
    {
      type: "tf",
      points: 3,
      prompt: "7- True or False? Correct the false statements. (3 points)",
      statements: [
        { text: "Students have to complete a two-hour online safety course before they can enter a lab.", answer: true, correction: "" },
        { text: "Students can eat in a laboratory if they are careful.", answer: false, correction: "False: you mustn't eat or drink in a laboratory." },
        { text: "Students who don't follow the rules will be banned from the labs for a month.", answer: false, correction: "False: they will be banned from the labs for two weeks." },
        { text: "Priya thinks some students will click through the online course without reading.", answer: true, correction: "" }
      ],
      evidence: ["students have to complete a two-hour online safety course before they can enter a lab", "you mustn't eat or drink in a laboratory", "Then they will be banned from the labs for two weeks.", "some students will just click through it without reading"],
      explain: "Les règles sont formulées avec have to (obligation) et mustn't (interdiction) : manger et boire est interdit, sans exception. La sanction est une exclusion de deux semaines, pas d'un mois. Enfin, la seule inquiétude de Priya concerne le cours en ligne, qu'elle trouve trop long."
    }
  ]
});
