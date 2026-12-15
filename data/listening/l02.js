COURSE.listenings.push({
  id: "l02",
  week: 2,
  title: "NIGHT TRAINS ARE BACK: CAN THEY BEAT THE PLANE?",
  station: "Radio Meridian",
  programme: "Europe in Motion",
  date: "9 November 2026",
  speakers: [
    { name: "Helen Clarke", role: "presenter", gender: "female" },
    { name: "James Porter", role: "reporter", gender: "male" },
    { name: "Sofia Lindqvist", role: "transport economist", gender: "female" }
  ],
  script: [
    { s: 0, t: "Good evening and welcome to Europe in Motion on Radio Meridian. I'm Helen Clarke. Tonight we're looking at a surprising comeback: the return of night trains in Europe. Are sleeper trains really a better choice than flying?" },
    { s: 0, t: "Our reporter James Porter took the night train from Brussels to Vienna. James, where are you now?" },
    { s: 1, t: "Hi Helen. Well, I've just arrived at Vienna central station after a journey of fourteen hours. We left Brussels at seven o'clock last night and we arrived here at nine this morning." },
    { s: 0, t: "Fourteen hours! That's much longer than a flight, isn't it?" },
    { s: 1, t: "It is. The flight only takes one hour and forty minutes. But if you add the trip to the airport, the security checks and the waiting, the plane takes about five hours door to door. And on the train you sleep, so you don't lose a working day." },
    { s: 1, t: "The train is also slower than you might think. It travels at an average speed of about eighty kilometres per hour, because it stops in several cities during the night." },
    { s: 0, t: "And what about prices?" },
    { s: 1, t: "Well, that's the problem. My ticket cost 129 euros for a bed in a six-person couchette. A private cabin can cost more than 300 euros. A low-cost flight on the same route was only 60 euros, so the plane is still cheaper, at least when you book early." },
    { s: 0, t: "With us in the studio is Sofia Lindqvist, a transport economist at the European Rail Institute. Sofia, why are night trains coming back?" },
    { s: 2, t: "Well, mainly because of climate change. On this route, one passenger produces about 40 kilograms of CO2 by train, compared with around 200 kilograms by plane. So the train is five times less polluting. Also, many travellers, especially young people, feel guilty about flying." },
    { s: 2, t: "In Sweden they even have a word for it, flygskam, which means flight shame." },
    { s: 0, t: "And are governments helping?" },
    { s: 2, t: "Yes. The EU, that's the European Union, now gives money to rail companies, and several governments do the same. Since 2020, more than twenty new night routes have opened across the continent." },
    { s: 0, t: "But there are still some disadvantages, aren't there?" },
    { s: 2, t: "Of course. First, tickets are often more expensive than flights, because trains pay high fees to use the tracks, while airlines pay no tax on kerosene. Second, there aren't enough carriages: most sleeping cars are older than thirty years." },
    { s: 2, t: "And finally, delays are common, because the trains cross several countries with different rules." },
    { s: 0, t: "James, would you do it again?" },
    { s: 1, t: "Definitely. I slept better than I expected, I had breakfast in bed, and I arrived right in the city centre, not thirty kilometres away like at the airport. Honestly, it's the most relaxing way to travel I've ever tried." },
    { s: 0, t: "Thank you, James, and thank you, Sofia. That's all for Europe in Motion tonight on Radio Meridian. Good night!" }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Europe in Motion, a programme on Radio Meridian presented by Helen Clarke. It is about the return of night trains in Europe and asks whether they are a better choice than flying.",
      keys: [
        ["radio meridian"],
        ["night train", "sleeper train", "night-train", "sleeper", "train de nuit"],
        ["plane", "flying", "flight", "fly", "airplane", "aeroplane", "air travel"]
      ],
      keyLabels: ["la station (Radio Meridian)", "le retour des trains de nuit", "la comparaison avec l'avion"],
      evidence: [
        "Good evening and welcome to Europe in Motion on Radio Meridian. I'm Helen Clarke.",
        "the return of night trains in Europe. Are sleeper trains really a better choice than flying?"
      ],
      explain: "Helen Clarke présente l'émission Europe in Motion sur Radio Meridian et annonce le thème : le retour des trains de nuit en Europe face à l'avion. Il faut citer la station, le sujet (night trains) et la comparaison avec l'avion. Piège : « Europe in Motion » est le nom de l'émission, pas de la station."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How long did James's journey from Brussels to Vienna last? Circle the correct answer. (2 points)",
      options: ["One hour and forty minutes", "Five hours", "Nine hours", "Fourteen hours"],
      answer: 3,
      evidence: ["I've just arrived at Vienna central station after a journey of fourteen hours."],
      explain: "James dit être arrivé « after a journey of fourteen hours » et Helen répète « Fourteen hours! ». Piège : 1 h 40 est la durée du vol, cinq heures la durée en avion porte à porte, et neuf heures l'heure d'arrivée (nine this morning)."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "The night train left Brussels at seven o'clock in the evening.", answer: true, correction: "" },
        { text: "Door to door, the plane takes about five hours.", answer: true, correction: "" },
        { text: "The night train travels at an average speed of about 180 kilometres per hour.", answer: false, correction: "It travels at an average speed of about eighty kilometres per hour, because it stops in several cities." },
        { text: "James paid 129 euros for a private cabin.", answer: false, correction: "He paid 129 euros for a bed in a six-person couchette; a private cabin can cost more than 300 euros." }
      ],
      evidence: [
        "We left Brussels at seven o'clock last night",
        "the plane takes about five hours door to door",
        "It travels at an average speed of about eighty kilometres per hour",
        "My ticket cost 129 euros for a bed in a six-person couchette. A private cabin can cost more than 300 euros."
      ],
      explain: "Le train est parti à sept heures du soir (last night) et l'avion prend environ cinq heures porte à porte : vrai. La vitesse moyenne est de « eighty » (80 km/h) et non 180 : attention à eighty/eighteen. Les 129 euros correspondent à une couchette partagée à six, la cabine privée coûte plus de 300 euros."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How much did a low-cost flight on the same route cost? Circle the correct answer. (2 points)",
      options: ["60 euros", "129 euros", "200 euros", "300 euros"],
      answer: 0,
      evidence: ["A low-cost flight on the same route was only 60 euros, so the plane is still cheaper"],
      explain: "James indique « A low-cost flight on the same route was only 60 euros », d'où la conclusion que l'avion reste moins cher (the plane is still cheaper). Piège : 129 et 300 euros sont les prix du train, 200 est la quantité de CO2 en kilos pour l'avion."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Well, mainly because of {0}. On this route, one passenger produces about {1} kilograms of CO2 by train, compared with around {2} kilograms by plane. So the train is {3} times less polluting. Also, many travellers, especially young people, feel {4} about flying.",
      blanks: [
        ["climate change"],
        ["forty", "40"],
        ["two hundred", "200"],
        ["five", "5"],
        ["guilty"]
      ],
      evidence: ["Well, mainly because of climate change. On this route, one passenger produces about 40 kilograms of CO2 by train, compared with around 200 kilograms by plane. So the train is five times less polluting. Also, many travellers, especially young people, feel guilty about flying."],
      explain: "Sofia Lindqvist explique le retour des trains de nuit par le changement climatique et compare les émissions : 40 kg de CO2 en train contre 200 kg en avion, soit cinq fois moins. Attention à écrire « forty » sans u et « two hundred » sans s. Le dernier mot, « guilty » (coupable), annonce la notion de « flight shame »."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does EU mean? (2 points)",
      answers: [["european union"]],
      model: "European Union",
      evidence: ["The EU, that's the European Union, now gives money to rail companies"],
      explain: "Sofia développe le sigle elle-même : « The EU, that's the European Union ». Piège : ne pas confondre avec le « European Rail Institute », l'organisme où elle travaille."
    },
    {
      type: "open",
      points: 3,
      prompt: "What are the three disadvantages of night trains mentioned by Sofia? (3 points)",
      model: "First, tickets are often more expensive than flights because trains pay high fees to use the tracks. Second, there are not enough carriages and most sleeping cars are very old. Finally, delays are common because the trains cross several countries.",
      keys: [
        ["expensive", "price", "cost", "fees", "kerosene", "dear"],
        ["carriage", "old", "sleeping car", "not enough", "lack"],
        ["delay", "late"]
      ],
      keyLabels: ["les billets sont chers (redevances, kérosène non taxé)", "le manque de voitures, souvent vieilles", "les retards fréquents"],
      evidence: [
        "First, tickets are often more expensive than flights, because trains pay high fees to use the tracks, while airlines pay no tax on kerosene. Second, there aren't enough carriages: most sleeping cars are older than thirty years.",
        "And finally, delays are common, because the trains cross several countries with different rules."
      ],
      explain: "Sofia structure sa réponse avec « First », « Second » et « And finally » : prix élevés, manque de voitures-lits anciennes (plus de trente ans), retards fréquents. Piège : les avantages cités ensuite par James (sommeil, petit-déjeuner, arrivée en centre-ville) ne sont pas des inconvénients."
    }
  ]
});
