COURSE.listenings.push({
  id: "l12",
  week: 0,
  title: "TURNING THE SEA INTO DRINKING WATER: SPAIN BETS ON DESALINATION",
  station: "Blue Horizon Radio",
  programme: "Planet Report",
  date: "23 April 2027",
  speakers: [
    { name: "Oliver Reed", role: "presenter", gender: "male" },
    { name: "Elena Ruiz", role: "engineer", gender: "female" },
    { name: "Antonio Vidal", role: "farmer", gender: "male" }
  ],
  script: [
    { s: 0, t: "Good morning and welcome to Planet Report on Blue Horizon Radio. I'm Oliver Reed. Southern Europe is facing its worst water shortage in decades, and more and more countries are turning to the sea for drinking water. Today we're in the region of Murcia, in south-east Spain, where a new desalination plant has just opened." },
    { s: 0, t: "With me are Elena Ruiz, an engineer who works at the plant, and Antonio Vidal, a local farmer. Elena, first of all, how does desalination work?" },
    { s: 1, t: "Well, basically, we take seawater and remove the salt. Here we use a technique called RO, which stands for reverse osmosis. We push the water at very high pressure through special membranes. The salt stays on one side and fresh water comes out on the other." },
    { s: 0, t: "And how much water does the plant produce?" },
    { s: 1, t: "About two hundred thousand cubic metres a day. That's enough for roughly one million people, or for thousands of hectares of crops. The plant cost three hundred million euros, and the European Union paid forty percent of that." },
    { s: 0, t: "Antonio, why do farmers here need this water?" },
    { s: 2, t: "Because the rain has simply disappeared. In the last ten years, rainfall in this area has fallen by about thirty percent, and the rivers are almost dry. Two summers ago, I lost half of my lemon trees. Without desalinated water, a lot of farms here would close, you know." },
    { s: 0, t: "So you're in favour of the plant?" },
    { s: 2, t: "Yes and no. The big advantage is that the water is reliable. It doesn't depend on the weather. But it's expensive. We used to pay twenty cents per cubic metre; now it's around sixty cents. For a small farmer like me, that's a lot of money." },
    { s: 0, t: "Elena, desalination is often criticised for its energy use. Is that fair?" },
    { s: 1, t: "Partly, yes. Producing one cubic metre needs about three and a half kilowatt hours of electricity. That's why a third of our energy now comes from a solar farm next to the plant. Our goal is to reach one hundred percent renewable energy by 2032." },
    { s: 0, t: "And what about the environment? I've heard environmental groups are worried." },
    { s: 1, t: "They are, and we take it seriously. The main problem is brine, the very salty water that's left after desalination. For every litre of fresh water, we produce about one and a half litres of brine. If you release it in one place, it can kill seagrass and fish." },
    { s: 1, t: "So we mix it with seawater and release it slowly, two kilometres from the coast, and we monitor the sea floor every month." },
    { s: 0, t: "Antonio, a final thought?" },
    { s: 2, t: "Desalination is useful, but it's not a miracle. We also need to stop wasting water, repair old pipes and grow crops that need less water." },
    { s: 0, t: "Thank you both. This was Planet Report on Blue Horizon Radio. I'm Oliver Reed. Goodbye." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "This is an extract from Planet Report, a programme on Blue Horizon Radio presented by Oliver Reed. It is about the water shortage in southern Europe and a new desalination plant in Murcia, Spain, with an engineer and a farmer.",
      keys: [
        ["blue horizon radio", "blue horizon"],
        ["desalination", "desalinate", "desalinated", "desalinating", "seawater", "sea water", "remove the salt"],
        ["water shortage", "water scarcity", "shortage", "scarcity", "drought", "lack of water", "not enough water"]
      ],
      keyLabels: ["la station (Blue Horizon Radio)", "le dessalement / l'usine de dessalement", "la pénurie d'eau / la sécheresse"],
      evidence: [
        "Good morning and welcome to Planet Report on Blue Horizon Radio. I'm Oliver Reed.",
        "Southern Europe is facing its worst water shortage in decades",
        "Today we're in the region of Murcia, in south-east Spain, where a new desalination plant has just opened."
      ],
      explain: "Oliver Reed présente l'émission Planet Report sur Blue Horizon Radio, puis le sujet : la pire pénurie d'eau depuis des décennies en Europe du Sud et une nouvelle usine de dessalement dans la région de Murcie. Une bonne réponse cite la station, le thème (pénurie d'eau + dessalement) et éventuellement les invités (une ingénieure et un agriculteur)."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does RO stand for? (2 points)",
      answers: [["reverse osmosis"]],
      model: "Reverse osmosis",
      evidence: ["a technique called RO, which stands for reverse osmosis"],
      explain: "Elena Ruiz explique la technique utilisée : « RO, which stands for reverse osmosis » (osmose inverse). L'eau est poussée à haute pression à travers des membranes ; ne confondez pas avec le mot « membranes », qui décrit le procédé mais n'est pas la signification du sigle."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How much did the desalination plant cost? Circle the correct answer. (2 points)",
      options: ["Two hundred thousand euros", "Three hundred million euros", "One million euros"],
      answer: 1,
      evidence: ["The plant cost three hundred million euros, and the European Union paid forty percent of that."],
      explain: "L'ingénieure indique que l'usine a coûté trois cents millions d'euros, dont 40 % payés par l'Union européenne. « Two hundred thousand » correspond aux mètres cubes produits par jour et « one million » au nombre de personnes approvisionnées."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Because the rain has simply disappeared. In the last {0} years, rainfall in this area has fallen by about {1} percent, and the rivers are almost {2}. Two summers ago, I lost {3} of my {4}. Without desalinated water, a lot of farms here would close, you know.",
      blanks: [
        ["ten", "10"],
        ["thirty", "30"],
        ["dry"],
        ["half"],
        ["lemon trees", "lemon tree"]
      ],
      evidence: ["Because the rain has simply disappeared. In the last ten years, rainfall in this area has fallen by about thirty percent, and the rivers are almost dry. Two summers ago, I lost half of my lemon trees. Without desalinated water, a lot of farms here would close, you know."],
      explain: "C'est la réponse d'Antonio sur les besoins des agriculteurs : en dix ans, les précipitations ont baissé d'environ trente pour cent, les rivières sont presque à sec et il a perdu la moitié de ses citronniers. Écrivez les nombres en lettres (« ten », « thirty ») et attention à « lemon trees » au pluriel."
    },
    {
      type: "open",
      points: 2,
      prompt: "According to Antonio, what is the big advantage of desalinated water, and what is the problem? (2 points)",
      model: "The advantage is that the water is reliable: it does not depend on the weather. The problem is that it is expensive: farmers now pay around sixty cents per cubic metre instead of twenty.",
      keys: [
        ["reliable", "depend on the weather", "does not depend", "doesn't depend", "always available", "regular", "secure"],
        ["expensive", "costly", "cost", "price", "sixty cents", "60 cents", "money", "more to pay", "pay more"]
      ],
      keyLabels: ["l'avantage : l'eau est fiable, indépendante de la météo", "le problème : elle est chère (60 centimes au lieu de 20 par m³)"],
      evidence: [
        "The big advantage is that the water is reliable. It doesn't depend on the weather. But it's expensive.",
        "We used to pay twenty cents per cubic metre; now it's around sixty cents."
      ],
      explain: "Antonio répond « Yes and no » : l'avantage est que l'eau est fiable car elle ne dépend pas de la météo, mais elle coûte cher (de vingt à environ soixante centimes le mètre cube). Ne citez pas ici la consommation d'énergie ou la saumure : ce sont des critiques abordées plus tard avec l'ingénieure."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How much electricity is needed to produce one cubic metre of fresh water? Circle the correct answer. (2 points)",
      options: ["About one and a half kilowatt hours", "About three and a half kilowatt hours", "About thirty kilowatt hours"],
      answer: 1,
      evidence: ["Producing one cubic metre needs about three and a half kilowatt hours of electricity."],
      explain: "Elena reconnaît que la critique sur l'énergie est en partie justifiée : un mètre cube demande environ trois kilowattheures et demi. « One and a half » est un piège : c'est la quantité de saumure (en litres) produite pour chaque litre d'eau douce."
    },
    {
      type: "short",
      points: 2,
      prompt: "What is brine? (2 points)",
      answers: [["salty water", "salt water", "saltwater", "very salty", "water with salt", "salty"]],
      model: "Brine is the very salty water that is left after desalination.",
      evidence: ["The main problem is brine, the very salty water that's left after desalination."],
      explain: "L'ingénieure définit elle-même le mot : « brine, the very salty water that's left after desalination » (la saumure). Elle précise que c'est le principal problème environnemental, car rejetée en un seul endroit elle peut tuer les herbiers marins et les poissons."
    },
    {
      type: "tf",
      points: 3,
      prompt: "True or False? Correct the false statements. (3 points)",
      statements: [
        { text: "For every litre of fresh water, the plant produces about one and a half litres of brine.", answer: true, correction: "" },
        { text: "The brine is released close to the beach.", answer: false, correction: "It is mixed with seawater and released slowly, two kilometres from the coast." },
        { text: "The sea floor is monitored every year.", answer: false, correction: "The sea floor is monitored every month." },
        { text: "Antonio thinks desalination is a miracle solution.", answer: false, correction: "He says it is useful but not a miracle: we also need to stop wasting water, repair old pipes and grow crops that need less water." }
      ],
      evidence: [
        "For every litre of fresh water, we produce about one and a half litres of brine.",
        "So we mix it with seawater and release it slowly, two kilometres from the coast, and we monitor the sea floor every month.",
        "Desalination is useful, but it's not a miracle. We also need to stop wasting water, repair old pipes and grow crops that need less water."
      ],
      explain: "Le chiffre d'un litre et demi de saumure par litre d'eau douce est exact. En revanche, la saumure est rejetée à deux kilomètres de la côte, le fond marin est surveillé chaque mois, et Antonio conclut que le dessalement « is not a miracle » : il faut aussi économiser l'eau, réparer les canalisations et choisir des cultures moins gourmandes."
    }
  ]
});
