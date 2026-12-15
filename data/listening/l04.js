COURSE.listenings.push({
  id: "l04",
  week: 4,
  title: "STORM NORA: HOW DO METEOROLOGISTS PREDICT THE WEATHER?",
  station: "Radio Horizon",
  programme: "Science Today",
  date: "3 November 2026",
  speakers: [
    { name: "Tom Hughes", role: "presenter", gender: "male" },
    { name: "Dr Sarah Lin", role: "meteorologist", gender: "female" },
    { name: "Karen", role: "listener", gender: "female" }
  ],
  script: [
    { s: 0, t: "Good evening and welcome to Science Today on Radio Horizon. I'm Tom Hughes. Tonight, a storm warning has been issued for the whole west coast, so we're going to talk about this storm and about how weather forecasts are actually made. With me in the studio is Dr Sarah Lin, a meteorologist at the National Weather Centre. Good evening, Sarah." },
    { s: 1, t: "Good evening, Tom. Thanks for having me." },
    { s: 0, t: "So, first of all, how serious is this storm?" },
    { s: 1, t: "Well, it's quite serious. We've issued an amber warning, which means people should be prepared. We expect winds of up to 130 kilometres per hour on the coast and around 80 millimetres of rain in some places. The storm, which we've called Storm Nora, should arrive on Thursday night and last about 36 hours." },
    { s: 1, t: "So my advice is simple: avoid unnecessary journeys, tie down your garden furniture and, please, stay away from the seafront." },
    { s: 0, t: "Now, a lot of listeners want to know how you can predict a storm days in advance. How does it work?" },
    { s: 1, t: "Well, you know, it all starts with observations. Every day, we collect millions of measurements: temperature, pressure, humidity and wind speed. They come from weather stations, from balloons, from ships and planes, and of course from satellites orbiting the Earth." },
    { s: 1, t: "Then we use radars on the ground to see the rain in real time, so we know exactly where it's raining and how heavily." },
    { s: 0, t: "And then the computers take over?" },
    { s: 1, t: "Exactly. All that data goes into a supercomputer which cost about 85 million pounds. It divides the atmosphere into a three-dimensional grid, with squares of 10 kilometres, and calculates how the air will move in the next hours and days. We run the model four times a day, and each run takes about one hour." },
    { s: 0, t: "Fascinating. Let's take a call. Karen is on the line from Bristol. Go ahead, Karen." },
    { s: 2, t: "Hi, Sarah. My question is: why are forecasts sometimes wrong? Last summer, they announced sunshine for my daughter's wedding and it rained all afternoon!" },
    { s: 1, t: "Oh dear, I'm sorry to hear that! Well, the atmosphere is chaotic. A tiny error in the measurements at the start can become a big error a few days later. That's why a forecast for tomorrow is right about 90 percent of the time, but a forecast for seven days ahead is only right about half the time." },
    { s: 2, t: "And what about climate change? Does it make your job harder?" },
    { s: 1, t: "In a way, yes. A warmer atmosphere holds more water, so we see more intense rainfall and more extreme events. But our tools are improving too. Today, a four-day forecast is as accurate as a one-day forecast was forty years ago." },
    { s: 0, t: "Thank you, Karen. One last question, Sarah: do you work with other countries?" },
    { s: 1, t: "Oh, we work with everybody! We share our data with other countries through the WMO, the World Meteorological Organization, which is based in Geneva. The weather doesn't stop at borders, you know." },
    { s: 0, t: "Dr Sarah Lin, thank you very much. And if you live on the coast, stay safe on Thursday night." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Science Today on Radio Horizon, presented by Tom Hughes. He interviews a meteorologist, Dr Sarah Lin, about a storm warning (Storm Nora) and about how weather forecasts are made.",
      keys: [["radio horizon"], ["storm"], ["forecast", "forecasts", "forecasting", "predict", "prediction", "predictions", "meteorology"]],
      keyLabels: ["la station (Radio Horizon)", "la tempête annoncée (alerte)", "la fabrication des prévisions météo"],
      evidence: ["welcome to Science Today on Radio Horizon", "a storm warning has been issued for the whole west coast", "how weather forecasts are actually made"],
      explain: "Dès l'introduction, Tom Hughes annonce l'émission (Science Today), la station (Radio Horizon) et les deux sujets : l'alerte tempête sur la côte ouest et la façon dont on fabrique les prévisions. Il faut citer la station ET le sujet ; ne pas confondre le nom de l'émission avec celui de la station."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "What is the maximum wind speed expected on the coast? Circle the correct answer. (2 points)",
      options: ["80 kilometres per hour", "130 kilometres per hour", "90 kilometres per hour"],
      answer: 1,
      evidence: ["We expect winds of up to 130 kilometres per hour on the coast"],
      explain: "Sarah Lin annonce des vents « up to 130 kilometres per hour » sur la côte. Le piège : 80 correspond aux millimètres de pluie et 90 au pourcentage de prévisions justes pour le lendemain."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How long should Storm Nora last? Circle the correct answer. (2 points)",
      options: ["One hour", "36 hours", "Seven days"],
      answer: 1,
      evidence: ["should arrive on Thursday night and last about 36 hours"],
      explain: "La tempête doit arriver jeudi soir et durer « about 36 hours ». « One hour » est la durée d'un calcul du supercalculateur et « seven days » renvoie aux prévisions à sept jours."
    },
    {
      type: "open",
      points: 3,
      prompt: "Where do the weather measurements come from? Give 5 elements. (3 points)",
      model: "They come from weather stations, balloons, ships, planes and satellites.",
      keys: [["weather station", "weather stations", "station", "stations"], ["balloon", "balloons"], ["ship", "ships", "boat", "boats"], ["plane", "planes", "aircraft", "airplane", "aeroplane"], ["satellite", "satellites"]],
      keyLabels: ["les stations météo", "les ballons", "les navires", "les avions", "les satellites"],
      evidence: ["They come from weather stations, from balloons, from ships and planes, and of course from satellites orbiting the Earth"],
      explain: "Sarah Lin énumère cinq sources : stations météo, ballons, navires, avions et satellites. Attention : température, pression, humidité et vent sont les types de mesures, pas leurs sources ; les radars servent ensuite à voir la pluie en temps réel."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "All that data goes into a {0} which cost about {1} million pounds. It divides the atmosphere into a three-dimensional {2}, with squares of {3} kilometres, and calculates how the air will move in the next hours and days. We run the model {4} times a day, and each run takes about one hour.",
      blanks: [["supercomputer", "super computer", "super-computer"], ["eighty-five", "eighty five", "85"], ["grid"], ["ten", "10"], ["four", "4"]],
      evidence: ["All that data goes into a supercomputer which cost about 85 million pounds", "into a three-dimensional grid, with squares of 10 kilometres", "We run the model four times a day"],
      explain: "Le passage décrit le supercalculateur : il a coûté 85 millions de livres, découpe l'atmosphère en une grille à mailles de 10 km et le modèle tourne quatre fois par jour. Les nombres doivent être écrits en toutes lettres (eighty-five, ten, four) ; ne pas confondre « four times a day » avec « one hour »."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "Karen is calling from Bristol.", answer: true, correction: "" },
        { text: "The weather was sunny for the wedding of Karen's daughter.", answer: false, correction: "Sunshine was announced, but it rained all afternoon." },
        { text: "A forecast for seven days ahead is right about 90 percent of the time.", answer: false, correction: "A forecast for tomorrow is right about 90 percent of the time; a seven-day forecast is only right about half the time." },
        { text: "According to Sarah, climate change brings more intense rainfall.", answer: true, correction: "" }
      ],
      evidence: ["Karen is on the line from Bristol", "they announced sunshine for my daughter's wedding and it rained all afternoon", "a forecast for tomorrow is right about 90 percent of the time, but a forecast for seven days ahead is only right about half the time", "so we see more intense rainfall and more extreme events"],
      explain: "Karen appelle bien de Bristol, et Sarah explique qu'une atmosphère plus chaude provoque des pluies plus intenses. En revanche, le soleil avait seulement été annoncé (il a plu tout l'après-midi), et les 90 % concernent la prévision du lendemain : à sept jours, elle n'est juste qu'une fois sur deux."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does WMO mean? (2 points)",
      answers: [["world meteorological organization", "world meteorological organisation"]],
      model: "World Meteorological Organization",
      evidence: ["the WMO, the World Meteorological Organization"],
      explain: "Sarah Lin explique elle-même le sigle : WMO = World Meteorological Organization (Organisation météorologique mondiale), basée à Genève. Il faut donner les trois mots ; « Geneva » est le lieu, pas la signification."
    }
  ]
});
