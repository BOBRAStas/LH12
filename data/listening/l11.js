COURSE.listenings.push({
  id: "l11",
  week: 0,
  title: "AI IN EXAMS: CHEATING TOOL OR SKILL FOR THE FUTURE?",
  station: "Northfield Campus Radio",
  programme: "The Big Question",
  date: "16 March 2027",
  speakers: [
    { name: "Lucy Grant", role: "presenter", gender: "female" },
    { name: "Professor Alan Brooks", role: "professor of mechanical engineering", gender: "male" },
    { name: "Nadia Rahman", role: "Students' Union representative", gender: "female" }
  ],
  script: [
    { s: 0, t: "Good evening and welcome to The Big Question on Northfield Campus Radio. I'm Lucy Grant. Tonight's question is one that every student is talking about: should universities allow AI tools in exams? With me in the studio are Professor Alan Brooks, who teaches mechanical engineering, and Nadia Rahman, from the Students' Union. Welcome to you both." },
    { s: 0, t: "Nadia, let's start with you. Your union has just published a survey. What did it show?" },
    { s: 2, t: "Well, we asked one thousand two hundred students, and sixty-eight percent of them said they use AI tools at least once a week for their studies. So, you know, AI is already part of student life. Pretending it doesn't exist during exams makes no sense." },
    { s: 0, t: "Professor Brooks, are you surprised?" },
    { s: 1, t: "Not at all. But using a tool to study is one thing; using it during an exam is something completely different. An exam is supposed to show what you can do on your own." },
    { s: 1, t: "My main worry is that students won't learn the basics anymore. If a chatbot can solve a heat transfer problem in ten seconds, why would anyone spend hours understanding it?" },
    { s: 0, t: "For listeners who don't know, these chatbots are based on what we call LLMs, that's large language models, trained on huge amounts of text. Nadia, what's your answer to the professor?" },
    { s: 2, t: "I understand the worry, but in a few years, our graduates will use AI every day at work. Engineers already use calculators and simulation software. Exams should test whether we can use AI intelligently, check its mistakes and explain our choices." },
    { s: 2, t: "And remember, many exams here are already open-book. AI is just another resource." },
    { s: 1, t: "That's a fair point. Still, I have two other worries. First, cheating: it's very hard to know who really wrote an answer. And second, equality. The best AI tools are not free. A premium subscription costs around twenty pounds a month, and not every student can afford that." },
    { s: 2, t: "Actually, we agree on that one. That's why we're asking the university to give every student free access to the same tool, so nobody has an advantage." },
    { s: 0, t: "So, is there a compromise?" },
    { s: 1, t: "Perhaps. The university is planning a pilot project from September 2027 in three departments. Students will be allowed to use AI in written exams, but they'll also have a fifteen-minute oral exam to explain their work." },
    { s: 2, t: "We support that. If you can explain your answer out loud, then you've really understood it, whether you used AI or not." },
    { s: 0, t: "Thank you both. That's all for tonight's Big Question on Northfield Campus Radio. I'm Lucy Grant, good night." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "This is a debate from The Big Question, a programme on Northfield Campus Radio, a university radio, presented by Lucy Grant. A professor and a Students' Union representative discuss whether universities should allow AI tools in exams.",
      keys: [
        ["northfield campus radio", "northfield", "campus radio", "university radio", "student radio"],
        ["ai", "artificial intelligence", "chatbot", "chatbots"],
        ["exam", "exams", "examination", "examinations", "tests"]
      ],
      keyLabels: ["la station (Northfield Campus Radio)", "les outils d'IA", "les examens"],
      evidence: [
        "Good evening and welcome to The Big Question on Northfield Campus Radio. I'm Lucy Grant.",
        "should universities allow AI tools in exams?",
        "With me in the studio are Professor Alan Brooks, who teaches mechanical engineering, and Nadia Rahman, from the Students' Union."
      ],
      explain: "L'introduction donne l'émission (The Big Question), la station universitaire (Northfield Campus Radio), la présentatrice (Lucy Grant) et la question du débat : faut-il autoriser l'IA aux examens ? Mentionnez aussi les deux invités (un professeur, une représentante du syndicat étudiant) pour une réponse complète."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "According to the Students' Union survey, what percentage of students use AI tools at least once a week? Circle the correct answer. (2 points)",
      options: ["Twenty percent", "Sixty-eight percent", "Eighty-six percent"],
      answer: 1,
      evidence: ["sixty-eight percent of them said they use AI tools at least once a week for their studies"],
      explain: "Nadia indique que 68 % des 1 200 étudiants interrogés utilisent l'IA au moins une fois par semaine. « Eighty-six » est l'inversion classique de « sixty-eight » et « twenty » renvoie au prix de l'abonnement (vingt livres par mois)."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does LLM mean? (2 points)",
      answers: [["large language model", "large language models", "large-language model", "large-language models"]],
      model: "Large Language Model",
      evidence: ["what we call LLMs, that's large language models, trained on huge amounts of text"],
      explain: "C'est la présentatrice qui explique le sigle pour les auditeurs : les chatbots reposent sur des « LLMs, that's large language models ». Le sigle est au pluriel à l'oral (LLMs), mais la réponse au singulier est acceptée."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "I understand the worry, but in a few years, our {0} will use AI every day at work. Engineers already use {1} and simulation {2}. Exams should test whether we can use AI intelligently, check its {3} and explain our {4}.",
      blanks: [
        ["graduates"],
        ["calculators", "calculator"],
        ["software", "softwares"],
        ["mistakes", "errors"],
        ["choices", "choice"]
      ],
      evidence: ["I understand the worry, but in a few years, our graduates will use AI every day at work. Engineers already use calculators and simulation software. Exams should test whether we can use AI intelligently, check its mistakes and explain our choices."],
      explain: "C'est la réponse de Nadia à l'inquiétude du professeur : les diplômés (« graduates ») utiliseront l'IA au travail, comme les ingénieurs utilisent déjà calculatrices et logiciels de simulation. Attention à l'orthographe de « graduates » et « calculators », et au pluriel de « mistakes » et « choices »."
    },
    {
      type: "open",
      points: 2,
      prompt: "What are the two other worries expressed by Professor Brooks? (2 points)",
      model: "First, cheating, because it is very hard to know who really wrote an answer. Second, equality: the best AI tools are not free and not every student can afford a premium subscription.",
      keys: [
        ["cheating", "cheat", "cheats", "fraud", "plagiarism", "who really wrote"],
        ["equality", "inequality", "inequalities", "unequal", "unfair", "not free", "afford", "expensive", "subscription", "money"]
      ],
      keyLabels: ["la triche (on ne sait pas qui a vraiment écrit la réponse)", "l'égalité (les meilleurs outils sont payants)"],
      evidence: [
        "Still, I have two other worries. First, cheating: it's very hard to know who really wrote an answer. And second, equality. The best AI tools are not free."
      ],
      explain: "Après avoir concédé un point à Nadia, le professeur annonce « two other worries » : la triche, puis l'égalité, car les meilleurs outils sont payants. Le piège est de citer sa première inquiétude (les étudiants n'apprendraient plus les bases), qui n'est pas « other »."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How much does a premium AI subscription cost, according to Professor Brooks? Circle the correct answer. (2 points)",
      options: ["Around ten pounds a month", "Around twenty pounds a month", "Around fifteen pounds a week"],
      answer: 1,
      evidence: ["A premium subscription costs around twenty pounds a month"],
      explain: "Le professeur précise qu'un abonnement premium coûte environ vingt livres par mois, ce que tous les étudiants ne peuvent pas payer. « Ten » vient des dix secondes du chatbot et « fifteen » de l'oral de quinze minutes."
    },
    {
      type: "tf",
      points: 3,
      prompt: "True or False? Correct the false statements. (3 points)",
      statements: [
        { text: "The Students' Union wants every student to have free access to the same AI tool.", answer: true, correction: "" },
        { text: "The pilot project will start in September 2027.", answer: true, correction: "" },
        { text: "The pilot project will take place in all the departments of the university.", answer: false, correction: "It will take place in three departments." },
        { text: "Students will also have to take a thirty-minute oral exam.", answer: false, correction: "They will have a fifteen-minute oral exam to explain their work." }
      ],
      evidence: [
        "we're asking the university to give every student free access to the same tool, so nobody has an advantage",
        "The university is planning a pilot project from September 2027 in three departments.",
        "they'll also have a fifteen-minute oral exam to explain their work"
      ],
      explain: "Nadia demande un accès gratuit au même outil pour tous, et le projet pilote démarre en septembre 2027. En revanche, il ne concerne que trois départements, et l'oral dure quinze minutes, pas trente."
    },
    {
      type: "short",
      points: 2,
      prompt: "According to Nadia, how can you show that you have really understood your answer? (2 points)",
      answers: [["explain", "explaining", "out loud", "orally", "oral"]],
      model: "By explaining your answer out loud (in the oral exam).",
      evidence: ["If you can explain your answer out loud, then you've really understood it, whether you used AI or not."],
      explain: "Dans sa dernière intervention, Nadia soutient le compromis : si l'on peut expliquer sa réponse à voix haute, on l'a vraiment comprise, qu'on ait utilisé l'IA ou non. Il ne suffit donc pas de dire « by not using AI », c'est justement l'inverse de son argument."
    }
  ]
});
