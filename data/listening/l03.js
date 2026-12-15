COURSE.listenings.push({
  id: "l03",
  week: 3,
  title: "AI AND FIRST JOBS: IS THE BOTTOM OF THE CAREER LADDER DISAPPEARING?",
  station: "Riverside Radio",
  programme: "Work in Progress",
  date: "2 December 2026",
  speakers: [
    { name: "Ryan Doyle", role: "presenter", gender: "male" },
    { name: "Nadia Okafor", role: "careers adviser", gender: "female" },
    { name: "Leo Martin", role: "young graduate", gender: "male" }
  ],
  script: [
    { s: 0, t: "Good morning and welcome to Work in Progress, the careers programme on Riverside Radio. I'm Ryan Doyle. Today's topic: artificial intelligence and entry-level jobs. Will AI take the first jobs of young graduates?" },
    { s: 0, t: "To discuss this, I'm joined by Nadia Okafor, a careers adviser at Westbury University, and by Leo Martin, who graduated in computer science last June. Welcome to you both." },
    { s: 1, t: "Thanks for having me, Ryan." },
    { s: 2, t: "Hi, nice to be here." },
    { s: 0, t: "Nadia, let's start with the facts. Is it harder for graduates to find a first job today?" },
    { s: 1, t: "Yes, it is. According to our latest survey, the number of entry-level job offers in tech and finance has fallen by 25 percent in two years. Companies are using AI tools to do simple tasks, for example writing basic code, summarising documents or answering customers." },
    { s: 1, t: "Those tasks used to be done by juniors." },
    { s: 0, t: "Leo, what has your experience been?" },
    { s: 2, t: "Well, it took me five months to find a job. I sent eighty applications and I got only four interviews. In one interview, the manager told me, you know, 'our AI assistant already writes our tests, so we need fewer juniors'. That was quite depressing." },
    { s: 0, t: "But you did find a job in the end." },
    { s: 2, t: "Yes, I'm going to start as a junior data engineer in January, at a small energy company. Actually, they chose me because I know how to work with AI, not against it." },
    { s: 0, t: "Nadia, what will the job market look like in ten years?" },
    { s: 1, t: "Nobody knows for sure, but I think AI will not replace engineers; however, it will change what they do. By 2035, I predict that about 40 percent of the skills employers ask for will be different. On the one hand, routine tasks will disappear. On the other hand, new jobs will appear, like AI auditor or prompt designer." },
    { s: 0, t: "What worries young people the most?" },
    { s: 1, t: "I hear three worries again and again. First, they're afraid that without a first job they will never get experience. Second, they think their degree will be out of date very quickly. And third, many worry about salaries, because if AI does the work, companies may pay less." },
    { s: 2, t: "I'd add a fourth one: stress. My friends feel they have to learn a new tool every month." },
    { s: 0, t: "So, what's your advice for our listeners?" },
    { s: 1, t: "Three things. Firstly, learn the basics of AI, but also develop human skills such as communication and teamwork, because machines are still bad at them. Secondly, do an internship; even a short one is better than nothing." },
    { s: 1, t: "Finally, keep learning. Next spring I'm going to launch a free online course called LEAP, which stands for Learn, Explore, Adapt, Practise." },
    { s: 2, t: "And don't give up! Eighty applications is a lot, but one yes is enough." },
    { s: 0, t: "Great advice. Thank you, Nadia and Leo. That's all for Work in Progress on Riverside Radio. Next week: remote work, will it last?" }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Work in Progress, a careers programme on Riverside Radio presented by Ryan Doyle. A careers adviser and a young graduate discuss artificial intelligence and its impact on entry-level jobs for young graduates.",
      keys: [
        ["riverside radio"],
        ["artificial intelligence", "ai ", "ai.", "ai,", "(ai)"],
        ["entry-level", "entry level", "first job", "young graduate", "graduates", "junior", "employment", "job market"]
      ],
      keyLabels: ["la station (Riverside Radio)", "l'intelligence artificielle", "les premiers emplois des jeunes diplômés"],
      evidence: [
        "Good morning and welcome to Work in Progress, the careers programme on Riverside Radio. I'm Ryan Doyle. Today's topic: artificial intelligence and entry-level jobs.",
        "I'm joined by Nadia Okafor, a careers adviser at Westbury University, and by Leo Martin, who graduated in computer science last June."
      ],
      explain: "Ryan Doyle présente l'émission Work in Progress sur Riverside Radio et annonce le thème : l'intelligence artificielle et les emplois de débutants (entry-level jobs). Il faut aussi mentionner les invités : une conseillère d'orientation et un jeune diplômé. Piège : Westbury University est l'employeur de Nadia, pas la station."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "By how much has the number of entry-level job offers in tech and finance fallen? Circle the correct answer. (2 points)",
      options: ["15 percent", "25 percent", "40 percent", "80 percent"],
      answer: 1,
      evidence: ["the number of entry-level job offers in tech and finance has fallen by 25 percent in two years"],
      explain: "Selon l'enquête citée par Nadia, les offres d'emploi pour débutants ont baissé de 25 % en deux ans. Piège : 40 % est sa prédiction sur les compétences d'ici 2035, et 80 (eighty) est le nombre de candidatures envoyées par Leo."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "It took Leo five months to find a job.", answer: true, correction: "" },
        { text: "Leo sent eighty applications and got eight interviews.", answer: false, correction: "He sent eighty applications but got only four interviews." },
        { text: "Leo is going to work for a big bank.", answer: false, correction: "He is going to start as a junior data engineer at a small energy company in January." },
        { text: "The company chose Leo because he knows how to work with AI.", answer: true, correction: "" }
      ],
      evidence: [
        "it took me five months to find a job",
        "I sent eighty applications and I got only four interviews.",
        "I'm going to start as a junior data engineer in January, at a small energy company.",
        "they chose me because I know how to work with AI, not against it."
      ],
      explain: "Leo a mis cinq mois à trouver un emploi : vrai. Il a envoyé quatre-vingts candidatures mais n'a obtenu que quatre entretiens (only four), et il va travailler pour une petite entreprise d'énergie, pas une banque (le mot « finance » apparaît plus tôt, c'est le piège). L'entreprise l'a choisi parce qu'il sait travailler avec l'IA : vrai."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Nobody knows for sure, but I think AI will not {0} engineers; {1}, it will change what they do. By {2}, I predict that about {3} percent of the skills employers ask for will be different. On the one hand, routine tasks will {4}. On the other hand, new jobs will appear, like AI auditor or prompt designer.",
      blanks: [
        ["replace"],
        ["however"],
        ["twenty thirty-five", "twenty thirty five", "two thousand and thirty-five", "two thousand thirty-five", "2035"],
        ["forty", "40"],
        ["disappear"]
      ],
      evidence: ["Nobody knows for sure, but I think AI will not replace engineers; however, it will change what they do. By 2035, I predict that about 40 percent of the skills employers ask for will be different. On the one hand, routine tasks will disappear. On the other hand, new jobs will appear, like AI auditor or prompt designer."],
      explain: "Nadia fait des prédictions avec « will » et structure son idée avec des mots de liaison (however, on the one hand / on the other hand). L'année se dit « twenty thirty-five » et le pourcentage « forty » (sans u). Le contraste disappear / appear aide à trouver le dernier blanc."
    },
    {
      type: "open",
      points: 3,
      prompt: "What are the three worries of young people mentioned by Nadia? (3 points)",
      model: "First, they are afraid that without a first job they will never get experience. Second, they think their degree will be out of date very quickly. Third, they worry about salaries, because companies may pay less.",
      keys: [
        ["experience"],
        ["out of date", "outdated", "degree", "diploma", "old-fashioned", "obsolete"],
        ["salar", "pay", "money", "wage"]
      ],
      keyLabels: ["ne jamais acquérir d'expérience", "un diplôme vite dépassé", "des salaires plus bas"],
      evidence: ["First, they're afraid that without a first job they will never get experience. Second, they think their degree will be out of date very quickly. And third, many worry about salaries, because if AI does the work, companies may pay less."],
      explain: "Nadia annonce « three worries » et les énumère avec First, Second, And third : le manque d'expérience, un diplôme rapidement dépassé (out of date) et la baisse des salaires. Piège : le stress est le quatrième souci, ajouté par Leo, pas par Nadia."
    },
    {
      type: "short",
      points: 2,
      prompt: "What fourth worry does Leo add? (2 points)",
      answers: [["stress", "stressed", "stressful"]],
      model: "Stress: his friends feel they have to learn a new tool every month.",
      evidence: ["I'd add a fourth one: stress. My friends feel they have to learn a new tool every month."],
      explain: "Leo complète la liste de Nadia : « I'd add a fourth one: stress », car ses amis ont l'impression de devoir apprendre un nouvel outil chaque mois. Piège : ne pas reprendre un des trois soucis de Nadia."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does LEAP stand for? (2 points)",
      answers: [["learn"], ["explore"], ["adapt"], ["practise", "practice"]],
      model: "Learn, Explore, Adapt, Practise",
      evidence: ["a free online course called LEAP, which stands for Learn, Explore, Adapt, Practise."],
      explain: "Nadia explique le sigle de son futur cours en ligne gratuit : « LEAP, which stands for Learn, Explore, Adapt, Practise ». Il faut les quatre mots ; « going to launch » montre un projet déjà décidé pour le printemps prochain."
    }
  ]
});
