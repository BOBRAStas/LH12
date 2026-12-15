COURSE.listenings.push({
  id: "l10",
  week: 10,
  title: "EVERY BOTTLE CAP COUNTS: VOLUNTEERS HELP SCIENTISTS MAP BEACH PLASTIC",
  station: "Green Wave Radio",
  programme: "Earth Matters",
  date: "9 February 2027",
  speakers: [
    { name: "Jack Turner", role: "presenter", gender: "male" },
    { name: "Emma Collins", role: "volunteer", gender: "female" },
    { name: "Dr Daniel Okafor", role: "marine biologist", gender: "male" }
  ],
  script: [
    { s: 0, t: "Hello and welcome to Earth Matters on Green Wave Radio. I'm Jack Turner. Today we're looking at citizen science, that is, ordinary people helping scientists to collect data. I'm on a beach in Cornwall, in the south-west of England, with a group of volunteers who count plastic waste. Emma Collins is one of them. Emma, what are you doing exactly?" },
    { s: 1, t: "Well, once a month, we choose a stretch of beach exactly one hundred metres long and we pick up every piece of litter. But we don't just throw it away. We sort it, you know, bottles, bottle caps, fishing nets, food wrappers, and we count each item." },
    { s: 1, t: "Then we enter the numbers and a few photos into an app called ShoreCount. It takes about ten minutes, and the data goes straight to the scientists." },
    { s: 0, t: "How long have you been doing this?" },
    { s: 1, t: "Since 2019. There are about forty of us in the group, from students to retired people. Today we found three hundred and twelve pieces of plastic, and the most common item was, believe it or not, bottle caps." },
    { s: 0, t: "Let's bring in Dr Daniel Okafor, a marine biologist at the South Coast Marine Institute. Dr Okafor, why do you need volunteers?" },
    { s: 2, t: "Well, quite simply, we could never collect this amount of information on our own. Our small team has only six researchers, but thanks to the app, we receive data from more than two thousand volunteers on two hundred and fifty beaches across the UK." },
    { s: 2, t: "For example, the data showed that fishing equipment on beaches increased by twenty-three percent between 2021 and 2025. That kind of result helps us talk to politicians." },
    { s: 0, t: "Some people say that data collected by amateurs isn't reliable. What do you think?" },
    { s: 2, t: "That's a fair question. Volunteers can make mistakes, of course. That's why every volunteer follows a two-hour training session, and the photos allow us to check the numbers. We also follow the rules of the CPMN, that stands for Coastal Plastic Monitoring Network, so every group counts in exactly the same way." },
    { s: 0, t: "Emma, what do volunteers get out of it?" },
    { s: 1, t: "Oh, lots of things! First, you learn about science and the environment. Second, you meet people, and being outside by the sea is good for your mental health. And third, you feel useful. You're doing something, not just complaining about pollution." },
    { s: 0, t: "Dr Okafor, do you have any worries about the project?" },
    { s: 2, t: "Two, mainly. The first one is money: the app costs about fifteen thousand pounds a year to run, and our grant ends in 2028. The second is that most volunteers live in tourist areas, so we have very little data from isolated beaches, where pollution may be worse." },
    { s: 0, t: "Emma, a last word?" },
    { s: 1, t: "Just download the app, grab a bag and some gloves, and come along. Every bottle cap counts!" },
    { s: 0, t: "Thank you both. That was Earth Matters on Green Wave Radio. I'm Jack Turner. Goodbye." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "This is an extract from Earth Matters, a programme on Green Wave Radio presented by Jack Turner. It is about citizen science: volunteers in Cornwall count plastic waste on beaches and send the data to scientists through an app.",
      keys: [
        ["green wave radio", "green wave"],
        ["volunteers", "volunteer", "citizen science", "citizens", "ordinary people", "amateurs"],
        ["plastic", "litter", "waste", "pollution"]
      ],
      keyLabels: ["la station (Green Wave Radio)", "les bénévoles / la science citoyenne", "la pollution plastique sur les plages"],
      evidence: [
        "Hello and welcome to Earth Matters on Green Wave Radio. I'm Jack Turner.",
        "Today we're looking at citizen science, that is, ordinary people helping scientists to collect data.",
        "with a group of volunteers who count plastic waste"
      ],
      explain: "Dès l'introduction, Jack Turner annonce l'émission (Earth Matters), la station (Green Wave Radio) et le thème : la science citoyenne, avec des bénévoles qui comptent les déchets plastiques sur une plage de Cornouailles. Pensez à citer la station, le présentateur et le sujet ; ne vous contentez pas de « it is about plastic »."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How long is the stretch of beach the volunteers clean every month? Circle the correct answer. (2 points)",
      options: ["Ten metres", "One hundred metres", "Two hundred and fifty metres"],
      answer: 1,
      evidence: ["we choose a stretch of beach exactly one hundred metres long"],
      explain: "Emma explique que le groupe choisit chaque mois une portion de plage de « exactly one hundred metres long ». Le piège : « ten » correspond aux dix minutes de saisie dans l'application, et « two hundred and fifty » au nombre de plages du réseau national."
    },
    {
      type: "short",
      points: 2,
      prompt: "What was the most common item found by the volunteers today? (2 points)",
      answers: [["bottle caps", "bottle cap", "bottle tops", "bottle top", "caps", "lids"]],
      model: "Bottle caps.",
      evidence: ["the most common item was, believe it or not, bottle caps"],
      explain: "Emma dit que, parmi les 312 déchets ramassés ce jour-là, l'objet le plus fréquent était « bottle caps » (les bouchons de bouteilles). Attention à ne pas répondre « bottles » ou « fishing nets », qui sont seulement cités dans la liste des catégories."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Well, quite simply, we could never collect this amount of information on our own. Our small team has only {0} researchers, but thanks to the {1}, we receive data from more than {2} volunteers on {3} beaches across the {4}.",
      blanks: [
        ["six", "6"],
        ["app", "application"],
        ["two thousand", "2000", "2,000", "2 000"],
        ["two hundred and fifty", "two hundred fifty", "250"],
        ["uk", "u.k.", "united kingdom"]
      ],
      evidence: ["Well, quite simply, we could never collect this amount of information on our own. Our small team has only six researchers, but thanks to the app, we receive data from more than two thousand volunteers on two hundred and fifty beaches across the UK."],
      explain: "Le passage est la première réponse du Dr Okafor : six chercheurs seulement, mais grâce à l'application, des données de plus de deux mille bénévoles sur deux cent cinquante plages au Royaume-Uni. Ne confondez pas « two thousand » (les bénévoles) et « two hundred and fifty » (les plages), et écrivez les nombres en lettres."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "By how much did the quantity of fishing equipment on beaches increase between 2021 and 2025? Circle the correct answer. (2 points)",
      options: ["Six percent", "Twenty-three percent", "Forty percent"],
      answer: 1,
      evidence: ["fishing equipment on beaches increased by twenty-three percent between 2021 and 2025"],
      explain: "Le Dr Okafor donne cet exemple : le matériel de pêche sur les plages a augmenté de 23 % entre 2021 et 2025. « Six » est le nombre de chercheurs et « forty » le nombre approximatif de bénévoles dans le groupe d'Emma."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does CPMN stand for? (2 points)",
      answers: [["coastal plastic monitoring network", "coastal plastic monitoring networks"]],
      model: "Coastal Plastic Monitoring Network",
      evidence: ["the CPMN, that stands for Coastal Plastic Monitoring Network"],
      explain: "Le sigle est expliqué par le Dr Okafor quand il répond à la question sur la fiabilité des données : « CPMN, that stands for Coastal Plastic Monitoring Network ». Ce réseau impose des règles communes pour que tous les groupes comptent de la même manière."
    },
    {
      type: "tf",
      points: 3,
      prompt: "True or False? Correct the false statements. (3 points)",
      statements: [
        { text: "Every volunteer follows a training session of two days.", answer: false, correction: "Every volunteer follows a two-hour training session." },
        { text: "The photos allow the scientists to check the numbers.", answer: true, correction: "" },
        { text: "According to Emma, being outside by the sea is good for your mental health.", answer: true, correction: "" },
        { text: "Emma says that volunteers mainly take part to find a job.", answer: false, correction: "Emma says volunteers learn about science and the environment, meet people and feel useful." }
      ],
      evidence: [
        "every volunteer follows a two-hour training session, and the photos allow us to check the numbers",
        "being outside by the sea is good for your mental health",
        "First, you learn about science and the environment. Second, you meet people",
        "And third, you feel useful."
      ],
      explain: "La formation dure deux heures (« a two-hour training session »), pas deux jours, et les photos servent à vérifier les chiffres. Emma cite trois avantages : apprendre sur la science et l'environnement, rencontrer des gens (bon pour la santé mentale) et se sentir utile ; elle ne parle jamais de trouver un emploi."
    },
    {
      type: "open",
      points: 2,
      prompt: "What are the two worries expressed by Dr Okafor? (2 points)",
      model: "First, money: the app costs about fifteen thousand pounds a year and the grant ends in 2028. Second, most volunteers live in tourist areas, so there is very little data from isolated beaches.",
      keys: [
        ["money", "funding", "funds", "finance", "financial", "grant", "cost", "costs", "fifteen thousand", "15,000", "15000", "15 000"],
        ["tourist", "isolated", "remote", "little data", "few data", "not enough data"]
      ],
      keyLabels: ["le financement (l'appli coûte 15 000 £/an, la subvention s'arrête en 2028)", "le manque de données sur les plages isolées (bénévoles surtout en zones touristiques)"],
      evidence: [
        "The first one is money: the app costs about fifteen thousand pounds a year to run, and our grant ends in 2028.",
        "The second is that most volunteers live in tourist areas, so we have very little data from isolated beaches, where pollution may be worse."
      ],
      explain: "À la fin, le Dr Okafor annonce « Two, mainly » : l'argent (15 000 livres par an pour l'application, subvention terminée en 2028) et la répartition des bénévoles, concentrés dans les zones touristiques, d'où peu de données sur les plages isolées. La fiabilité des amateurs n'est pas une de ses inquiétudes : c'est une critique qu'il réfute plus tôt."
    }
  ]
});
