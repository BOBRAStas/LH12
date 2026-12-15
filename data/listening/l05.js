COURSE.listenings.push({
  id: "l05",
  week: 5,
  title: "PLANT-BASED AND LAB-GROWN: IS THIS THE END OF MEAT?",
  station: "Radio Meridian",
  programme: "The Green Hour",
  date: "10 November 2026",
  speakers: [
    { name: "Oliver Grant", role: "presenter", gender: "male" },
    { name: "Dr Priya Shah", role: "nutrition researcher", gender: "female" },
    { name: "Gareth Evans", role: "farmer", gender: "male" }
  ],
  script: [
    { s: 0, t: "Hello and welcome to The Green Hour on Radio Meridian. I'm Oliver Grant. Today's report is about the food on our plates: more and more people are turning to plant-based burgers and even to meat grown in a laboratory. But is it really better for the planet and for our health? And what do farmers think?" },
    { s: 0, t: "According to a recent survey, 12 percent of adults in the country now describe themselves as vegan or vegetarian, compared with just 4 percent in 2015. To understand why, I spoke to Dr Priya Shah, a nutrition researcher at Kingsbridge University." },
    { s: 1, t: "Well, the main reason is the environment. According to the FAO, the Food and Agriculture Organization of the United Nations, livestock farming produces about 14.5 percent of global greenhouse gas emissions." },
    { s: 1, t: "And producing one kilo of beef needs around 15,000 litres of water. So, you know, if you replace beef with beans or lentils, you reduce your carbon footprint enormously." },
    { s: 0, t: "And what about health? Is a vegan diet automatically healthy?" },
    { s: 1, t: "Not automatically, no. A diet rich in vegetables, fruit and whole grains can lower the risk of heart disease and type 2 diabetes. But some plant-based products are ultra-processed: they contain a lot of salt, fat and additives. And vegans need to take vitamin B12, because you can't get it from plants." },
    { s: 0, t: "Then there's lab-grown meat, also called cultivated meat. It's made from animal cells that grow in big steel tanks called bioreactors, so no animal is killed." },
    { s: 1, t: "It's a fascinating technology, but for now it's very expensive. Five years ago, a lab-grown burger cost around 300 pounds to produce. Today it's about 10 pounds, which is still much more than a normal burger. Prices should fall, but probably not before 2030." },
    { s: 0, t: "Not everyone is enthusiastic. Gareth Evans has raised sheep and cattle on his farm in Wales for 30 years." },
    { s: 2, t: "Well, I'm worried. First, about my income: if people eat less meat, how will farmers like me survive? My family has worked this land for four generations. Second, I'm worried about the countryside. Our animals keep the hills and fields open. Without them, the landscape would change completely." },
    { s: 2, t: "And third, I don't trust these factory foods. Nobody really knows what's in them. I'd rather eat a steak from a cow that has lived outside, in the grass." },
    { s: 0, t: "Dr Shah understands these worries, but she doesn't think meat will disappear." },
    { s: 1, t: "Most people are becoming flexitarians: they eat meat less often, but of better quality. And farmers could also grow more peas, beans and oats for plant-based products. So there's a future for them too." },
    { s: 0, t: "So, will we all be eating lab-grown steaks in ten years? Not quite yet, it seems. That's all for today's Green Hour. Thanks for listening to Radio Meridian." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is a report from The Green Hour on Radio Meridian, presented by Oliver Grant. It is about plant-based food and lab-grown meat: their impact on the environment and on health, their price, and the worries of farmers.",
      keys: [["radio meridian"], ["plant-based", "plant based", "vegan", "veganism", "vegetarian", "meat alternatives"], ["lab-grown", "lab grown", "laboratory", "cultivated meat", "artificial meat"]],
      keyLabels: ["la station (Radio Meridian)", "l'alimentation végétale / le véganisme", "la viande de laboratoire"],
      evidence: ["welcome to The Green Hour on Radio Meridian", "more and more people are turning to plant-based burgers and even to meat grown in a laboratory"],
      explain: "Oliver Grant présente l'émission The Green Hour sur Radio Meridian et annonce le sujet : les burgers végétaux et la viande cultivée en laboratoire, leurs effets sur la planète et la santé, et l'avis des agriculteurs. Il faut citer la station et les deux types de produits ; « The Green Hour » est le nom de l'émission, pas de la radio."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "What percentage of adults now describe themselves as vegan or vegetarian? Circle the correct answer. (2 points)",
      options: ["4 percent", "12 percent", "14.5 percent"],
      answer: 1,
      evidence: ["12 percent of adults in the country now describe themselves as vegan or vegetarian, compared with just 4 percent in 2015"],
      explain: "Selon le sondage cité par le présentateur, 12 % des adultes se disent aujourd'hui végans ou végétariens. Le piège : 4 % était le chiffre de 2015 et 14,5 % est la part de l'élevage dans les émissions de gaz à effet de serre."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does FAO mean? (2 points)",
      answers: [["food and agriculture organization", "food and agriculture organisation"]],
      model: "Food and Agriculture Organization (of the United Nations)",
      evidence: ["the FAO, the Food and Agriculture Organization of the United Nations"],
      explain: "Priya Shah développe le sigle juste après l'avoir prononcé : FAO = Food and Agriculture Organization of the United Nations (l'organisation de l'ONU pour l'alimentation et l'agriculture). « United Nations » est un complément accepté mais les quatre mots principaux sont attendus."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "A diet rich in vegetables, fruit and whole grains can lower the risk of {0} disease and type {1} diabetes. But some plant-based products are {2}: they contain a lot of {3}, fat and additives. And vegans need to take vitamin {4}, because you can't get it from plants.",
      blanks: [["heart"], ["two", "2"], ["ultra-processed", "ultra processed", "ultraprocessed"], ["salt"], ["b12", "b 12", "b-12", "b twelve"]],
      evidence: ["can lower the risk of heart disease and type 2 diabetes", "some plant-based products are ultra-processed: they contain a lot of salt, fat and additives", "vegans need to take vitamin B12"],
      explain: "Dans sa réponse sur la santé, Priya Shah cite les maladies cardiaques et le diabète de type 2, les produits ultra-transformés riches en sel, et la vitamine B12 indispensable aux végans. Le chiffre « 2 » doit être écrit en lettres (two) ; attention à bien entendre « ultra-processed » et non simplement « processed »."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "Producing one kilo of beef needs around 15,000 litres of water.", answer: true, correction: "" },
        { text: "Lab-grown meat is also called cultivated meat.", answer: true, correction: "" },
        { text: "Lab-grown meat is made from plant proteins.", answer: false, correction: "It is made from animal cells that grow in big steel tanks called bioreactors." },
        { text: "Today, a lab-grown burger costs about 300 pounds to produce.", answer: false, correction: "It cost around 300 pounds five years ago; today it costs about 10 pounds." }
      ],
      evidence: ["producing one kilo of beef needs around 15,000 litres of water", "lab-grown meat, also called cultivated meat", "It's made from animal cells that grow in big steel tanks called bioreactors", "Five years ago, a lab-grown burger cost around 300 pounds to produce. Today it's about 10 pounds"],
      explain: "Les 15 000 litres d'eau par kilo de bœuf et le synonyme « cultivated meat » sont bien entendus. En revanche, la viande de laboratoire est produite à partir de cellules animales (pas de protéines végétales), et 300 livres était le coût il y a cinq ans : aujourd'hui c'est environ 10 livres."
    },
    {
      type: "open",
      points: 3,
      prompt: "What are the three worries expressed by Gareth Evans? (3 points)",
      model: "He is worried about his income (how farmers will survive if people eat less meat), about the countryside (without animals the landscape would change) and he does not trust factory foods.",
      keys: [["income", "money", "survive", "earn", "living", "job"], ["countryside", "landscape", "hills", "fields"], ["trust", "factory food", "factory foods", "what's in them", "what is in them", "processed"]],
      keyLabels: ["ses revenus / la survie des éleveurs", "la campagne / le paysage", "la méfiance envers les aliments industriels"],
      evidence: ["First, about my income: if people eat less meat, how will farmers like me survive?", "Second, I'm worried about the countryside", "And third, I don't trust these factory foods"],
      explain: "Gareth Evans structure lui-même sa réponse (first, second, third) : ses revenus, l'avenir de la campagne et des paysages, et sa méfiance envers les « factory foods ». Les « four generations » et les « 30 years » sont des détails sur sa ferme, pas des inquiétudes."
    },
    {
      type: "short",
      points: 2,
      prompt: "According to Dr Shah, what do flexitarians do? (2 points)",
      answers: [["less often", "less meat", "less frequently", "eat meat less", "reduce"], ["better quality", "good quality", "higher quality", "quality"]],
      model: "They eat meat less often, but of better quality.",
      evidence: ["they eat meat less often, but of better quality"],
      explain: "À la fin du reportage, Priya Shah définit les « flexitarians » : ils mangent de la viande moins souvent mais de meilleure qualité. Deux éléments sont attendus ; un flexitarien n'est pas végétarien, il ne supprime pas totalement la viande."
    }
  ]
});
