COURSE.listenings.push({
  id: "l07",
  week: 7,
  title: "WIND OR NUCLEAR? A COASTAL TOWN MUST CHOOSE",
  station: "Coastline Radio",
  programme: "The Big Debate",
  date: "21 January 2027",
  speakers: [
    { name: "Helen Ward", role: "presenter", gender: "female" },
    { name: "Mark Ellis", role: "energy engineer", gender: "male" },
    { name: "Jack Trelawney", role: "fisherman and local resident", gender: "male" }
  ],
  script: [
    { s: 0, t: "Good morning and welcome to The Big Debate on Coastline Radio. I'm Helen Ward. Today, we're talking about energy on our own coast. The regional council has to choose between two projects: a new offshore wind farm in Kerrow Bay, or two small nuclear reactors near the old port of Saltmouth." },
    { s: 0, t: "With me in the studio are Mark Ellis, an energy engineer, and Jack Trelawney, a fisherman who has lived in Saltmouth all his life. Good morning to you both." },
    { s: 1, t: "Good morning, Helen." },
    { s: 2, t: "Morning." },
    { s: 0, t: "Mark, let's start with the facts. What exactly is on the table?" },
    { s: 1, t: "Well, the wind farm would have sixty turbines, about twenty-two kilometres offshore. Together, they would produce up to nine hundred megawatts, which is enough for around six hundred thousand homes. It would cost two point four billion pounds and it could be ready by 2030." },
    { s: 0, t: "And the nuclear option?" },
    { s: 1, t: "That's two SMRs. SMR stands for small modular reactor. The parts are built in a factory and then assembled on site, so in theory they're cheaper and faster to build than a traditional power station. They would produce less, about six hundred megawatts, but all the time, day and night, whatever the weather." },
    { s: 0, t: "So, which would you choose?" },
    { s: 1, t: "Honestly, although I like wind power, I think we need both in the long term. If we only build turbines, we'll still need gas on days without wind. But the reactors wouldn't be running before 2036, and the cost is much higher: about five billion pounds." },
    { s: 0, t: "Jack, you've fished in Kerrow Bay for thirty years. What's your view?" },
    { s: 2, t: "Well, people think fishermen are against everything, you know, but that's not true. I've got three worries. First, our boats won't be allowed near the site during construction, and that's at least two years. Second, nobody really knows what the noise does to the fish." },
    { s: 2, t: "And third, the cables on the seabed could damage our nets. If the council chooses the wind farm, we want real compensation and a say in where the turbines go." },
    { s: 0, t: "So you'd prefer the reactors?" },
    { s: 2, t: "Not really, no. Despite all the promises, I don't trust nuclear waste. Where are they going to put it? Not in my back garden, thank you." },
    { s: 0, t: "Mark, what about jobs? That's a big question here since the shipyard closed." },
    { s: 1, t: "Both projects would create jobs. The wind farm would bring about one thousand two hundred jobs during construction, but only around one hundred and fifty permanent jobs in maintenance. The reactors would need about four hundred permanent, highly skilled workers." },
    { s: 2, t: "Yes, but will those jobs go to local people? Last time, the workers came from everywhere except Saltmouth." },
    { s: 1, t: "That's a fair point. Training is the key. If the funding is approved, the local college will offer courses in turbine maintenance from next September." },
    { s: 0, t: "Thank you both. The public consultation is open until the twenty-eighth of February, and the council will vote in March. Send us your opinions by text or on our website. Stay with us: after the news, we'll talk about your electricity bills." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "1- Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is a debate on Coastline Radio, in The Big Debate programme presented by Helen Ward. A coastal region must choose between a new offshore wind farm in Kerrow Bay and two small nuclear reactors (SMRs) near Saltmouth; an engineer and a fisherman give their opinions.",
      keys: [["coastline radio", "coastline"], ["wind farm", "wind turbines", "turbines", "offshore wind", "wind power", "wind energy"], ["nuclear", "reactor", "smr"]],
      keyLabels: ["la station (Coastline Radio)", "le parc éolien en mer", "les petits réacteurs nucléaires (SMR)"],
      evidence: ["Good morning and welcome to The Big Debate on Coastline Radio. I'm Helen Ward.", "a new offshore wind farm in Kerrow Bay, or two small nuclear reactors near the old port of Saltmouth"],
      explain: "La présentatrice Helen Ward annonce dès la première phrase l'émission (The Big Debate) et la station (Coastline Radio). Le sujet est un choix entre deux projets : un parc éolien en mer et deux petits réacteurs nucléaires. Ne parlez pas seulement de l'éolien : il faut citer les deux options du débat."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "2- How many turbines would the wind farm have? Circle the correct answer. (2 points)",
      options: ["Twenty-two", "Sixty", "Six hundred", "Nine hundred"],
      answer: 1,
      evidence: ["the wind farm would have sixty turbines, about twenty-two kilometres offshore"],
      explain: "Mark Ellis dit « the wind farm would have sixty turbines ». Le piège : « twenty-two » est la distance en kilomètres par rapport à la côte, et « nine hundred » / « six hundred » correspondent aux mégawatts et aux milliers de foyers."
    },
    {
      type: "short",
      points: 2,
      prompt: "3- What does SMR stand for? (2 points)",
      answers: [["small modular reactor", "small modular reactors"]],
      model: "Small Modular Reactor",
      evidence: ["SMR stands for small modular reactor."],
      explain: "L'ingénieur explique l'acronyme : « SMR stands for small modular reactor », c'est-à-dire un petit réacteur modulaire fabriqué en usine puis assemblé sur place. Attention à ne pas écrire « small nuclear reactor » : le mot entendu est « modular »."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "4- Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Honestly, {0} I like wind power, I think we need both in the long term. If we only build turbines, we'll still need {1} on days without {2}. But the reactors wouldn't be running before {3}, and the cost is much higher: about {4} pounds.",
      blanks: [["although", "though"], ["gas"], ["wind"], ["2036", "twenty thirty-six", "twenty thirty six", "two thousand and thirty-six", "two thousand thirty-six", "two thousand and thirty six", "two thousand thirty six"], ["five billion", "5 billion", "5,000,000,000", "5 000 000 000"]],
      evidence: ["Honestly, although I like wind power, I think we need both in the long term. If we only build turbines, we'll still need gas on days without wind. But the reactors wouldn't be running before 2036, and the cost is much higher: about five billion pounds."],
      explain: "Le passage est la réponse de Mark Ellis à « which would you choose? ». Il utilise « although » (bien que) et une proposition en « if » : sans vent, il faudrait encore du gaz. Ne confondez pas 2036 (mise en service des réacteurs) avec 2030 (date du parc éolien), ni five billion (réacteurs) avec two point four billion (éolien)."
    },
    {
      type: "short",
      points: 2,
      prompt: "5- How long has Jack fished in Kerrow Bay? (2 points)",
      answers: [["thirty years", "30 years", "thirty", "30"]],
      model: "For thirty years.",
      evidence: ["Jack, you've fished in Kerrow Bay for thirty years."],
      explain: "C'est la présentatrice qui donne l'information en posant sa question à Jack : « you've fished in Kerrow Bay for thirty years ». Le piège est « at least two years », qui est la durée des travaux pendant lesquels les bateaux seront interdits."
    },
    {
      type: "open",
      points: 3,
      prompt: "6- What are Jack's three worries about the wind farm? (3 points)",
      model: "First, the boats won't be allowed near the site during construction (at least two years). Second, nobody knows what the noise does to the fish. Third, the cables on the seabed could damage the fishermen's nets.",
      keys: [["not be allowed", "not allowed", "won't be allowed", "will not be allowed", "boats", "construction", "two years", "2 years", "access"], ["noise", "noisy"], ["cable", "nets", "seabed"]],
      keyLabels: ["les bateaux interdits près du site pendant les travaux (au moins deux ans)", "l'effet du bruit sur les poissons", "les câbles sous-marins qui peuvent abîmer les filets"],
      evidence: ["First, our boats won't be allowed near the site during construction, and that's at least two years.", "Second, nobody really knows what the noise does to the fish.", "And third, the cables on the seabed could damage our nets."],
      explain: "Jack annonce lui-même « I've got three worries » puis les énumère avec First, Second, And third : l'interdiction d'accès pendant la construction, le bruit, et les câbles qui abîment les filets. Sa méfiance envers les déchets nucléaires n'est pas une inquiétude sur le parc éolien : elle concerne l'autre projet."
    },
    {
      type: "tf",
      points: 4,
      prompt: "7- True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "Jack would prefer the nuclear reactors.", answer: false, correction: "False: 'Not really, no.' He doesn't trust nuclear waste." },
        { text: "The wind farm would create about one hundred and fifty permanent jobs.", answer: true, correction: "" },
        { text: "The reactors would need about four hundred permanent, highly skilled workers.", answer: true, correction: "" },
        { text: "The council will vote at the end of February.", answer: false, correction: "False: the public consultation is open until the twenty-eighth of February, and the council will vote in March." }
      ],
      evidence: ["Not really, no. Despite all the promises, I don't trust nuclear waste.", "only around one hundred and fifty permanent jobs in maintenance", "The reactors would need about four hundred permanent, highly skilled workers.", "The public consultation is open until the twenty-eighth of February, and the council will vote in March."],
      explain: "Jack refuse les réacteurs (« Not really, no ») car il ne fait pas confiance aux déchets nucléaires (« despite all the promises »). Les chiffres d'emplois permanents (150 pour l'éolien, 400 pour les réacteurs) sont donnés par Mark ; attention aux 1 200 emplois, qui ne concernent que la construction. Enfin, le 28 février est la fin de la consultation publique, le vote a lieu en mars."
    }
  ]
});
