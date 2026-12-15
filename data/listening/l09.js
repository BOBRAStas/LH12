COURSE.listenings.push({
  id: "l09",
  week: 9,
  title: "WRITING WITH THOUGHTS: BRAIN IMPLANTS GIVE PATIENTS A VOICE",
  station: "Brightwave Radio",
  programme: "Tech Today",
  date: "4 March 2027",
  speakers: [
    { name: "Daniel Ross", role: "presenter", gender: "male" },
    { name: "Sarah Collins", role: "patient", gender: "female" },
    { name: "James Okafor", role: "neuroscientist", gender: "male" }
  ],
  script: [
    { s: 0, t: "Good evening and welcome to Tech Today on Brightwave Radio. I'm Daniel Ross. Tonight, we're looking at brain implants, tiny devices that allow paralysed people to control a computer with their thoughts." },
    { s: 0, t: "With me are Sarah Collins, one of the first patients in a new British trial, and Dr James Okafor, a neuroscientist at Westbridge University Hospital. Sarah, let's start with you. What happened to you?" },
    { s: 1, t: "Well, in 2021, I had a horse-riding accident. I fell badly and broke my neck. Since then, I've been paralysed from the shoulders down. I can speak, but I can't use my hands at all." },
    { s: 0, t: "And then you joined the trial." },
    { s: 1, t: "Yes. The implant was put in my brain last March. To be honest, I was terrified before the operation, but now I can write emails, send messages to my children and even play chess online. I can write about twenty words per minute. It's slow, but it's freedom." },
    { s: 0, t: "Dr Okafor, how does it actually work?" },
    { s: 2, t: "So, the device is what we call a BCI, a brain-computer interface. A chip about the size of a coin was implanted in the part of Sarah's brain that controls movement. It has more than one thousand tiny electrodes. When Sarah imagines moving her hand, the signals are recorded by the chip and sent wirelessly to a computer." },
    { s: 2, t: "Then the signals are translated into actions, like moving a cursor, by artificial intelligence software. The operation lasted about four hours, and Sarah went home after three days." },
    { s: 0, t: "How many patients are involved?" },
    { s: 2, t: "In our trial, twelve patients have received an implant so far. Similar devices are being tested in at least five countries, including the United States and China. If the results stay positive, I think these implants could be available in hospitals within ten years." },
    { s: 0, t: "It all sounds very promising, but not everyone is so enthusiastic. Earlier today, we spoke to Professor Ruth Adler, an ethicist at Northgate University. She told us she has three main worries." },
    { s: 0, t: "First, brain data are extremely private: who owns them, and could they be sold? Second, what happens if the company that makes the implant goes bankrupt? The patients could be left with a device that nobody can repair." },
    { s: 0, t: "And third, the cost: around two hundred thousand pounds per patient, so only rich countries could afford it." },
    { s: 2, t: "Those are fair questions, and we take them seriously. In our trial, all the data are stored on hospital computers, not by the company. But I agree that we need clear laws before these devices are sold commercially." },
    { s: 0, t: "Sarah, do these worries concern you?" },
    { s: 1, t: "Of course, I think about privacy. But, you know, despite the risks, I'd do it again tomorrow. Before the implant, I depended on other people for everything. Now I can say what I want, when I want." },
    { s: 0, t: "Sarah Collins and Dr James Okafor, thank you very much. That's all for Tech Today. Next week: robots in the operating theatre." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "1- Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Tech Today on Brightwave Radio, presented by Daniel Ross. It is about brain implants (brain-computer interfaces) that allow paralysed patients to control a computer with their thoughts, with a patient, a neuroscientist and the worries of an ethicist.",
      keys: [["brightwave radio", "brightwave"], ["brain implant", "implant", "brain-computer", "brain computer", "bci", "chip"], ["paralysed", "paralyzed", "paralysis", "disabled", "patient"]],
      keyLabels: ["la station (Brightwave Radio)", "les implants cérébraux / interfaces cerveau-machine", "les patients paralysés"],
      evidence: ["Good evening and welcome to Tech Today on Brightwave Radio. I'm Daniel Ross.", "we're looking at brain implants, tiny devices that allow paralysed people to control a computer with their thoughts"],
      explain: "Daniel Ross présente l'émission Tech Today sur Brightwave Radio et annonce le sujet : des implants cérébraux qui permettent à des personnes paralysées de contrôler un ordinateur par la pensée. Pour une introduction complète, précisez aussi qui intervient (une patiente, un neuroscientifique) et que des inquiétudes éthiques sont évoquées."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "2- When did Sarah have her accident? Circle the correct answer. (2 points)",
      options: ["In 2012", "In 2021", "Last March", "Ten years ago"],
      answer: 1,
      evidence: ["Well, in 2021, I had a horse-riding accident."],
      explain: "Sarah dit « in 2021, I had a horse-riding accident ». Le piège : « last March » est la date à laquelle l'implant a été posé, pas celle de l'accident, et « ten years » est le délai annoncé pour une disponibilité dans les hôpitaux."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "3- How fast can Sarah write with the implant? Circle the correct answer. (2 points)",
      options: ["About five words per minute", "About twelve words per minute", "About twenty words per minute", "About two hundred words per minute"],
      answer: 2,
      evidence: ["I can write about twenty words per minute."],
      explain: "Sarah précise « I can write about twenty words per minute » et ajoute que c'est lent mais que c'est la liberté. Les autres nombres sont entendus ailleurs : twelve patients, five countries, two hundred thousand pounds."
    },
    {
      type: "short",
      points: 2,
      prompt: "4- What does BCI mean? (2 points)",
      answers: [["brain-computer interface", "brain computer interface", "brain-computer interfaces", "brain computer interfaces"]],
      model: "Brain-Computer Interface",
      evidence: ["the device is what we call a BCI, a brain-computer interface"],
      explain: "Le Dr Okafor donne le sigle puis sa signification : « a BCI, a brain-computer interface », une interface cerveau-machine. L'ordre des mots est important : brain (cerveau) puis computer (ordinateur) puis interface."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "5- Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "A chip about the size of a {0} was {1} in the part of Sarah's brain that controls {2}. It has more than {3} tiny electrodes. When Sarah imagines moving her hand, the signals are recorded by the chip and sent {4} to a computer.",
      blanks: [["coin"], ["implanted"], ["movement", "movements"], ["one thousand", "a thousand", "1000", "1,000", "1 000"], ["wirelessly"]],
      evidence: ["A chip about the size of a coin was implanted in the part of Sarah's brain that controls movement. It has more than one thousand tiny electrodes. When Sarah imagines moving her hand, the signals are recorded by the chip and sent wirelessly to a computer."],
      explain: "Le passage, dit par le Dr Okafor, utilise la voix passive : « was implanted », « are recorded », « (are) sent ». La puce a la taille d'une pièce (coin) et compte plus de mille électrodes. « Wirelessly » signifie « sans fil » : ne pas écrire « wireless », qui est l'adjectif."
    },
    {
      type: "tf",
      points: 4,
      prompt: "6- True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "The operation lasted about four hours.", answer: true, correction: "" },
        { text: "Sarah stayed in hospital for three weeks after the operation.", answer: false, correction: "False: Sarah went home after three days." },
        { text: "Similar devices are only being tested in Britain.", answer: false, correction: "False: similar devices are being tested in at least five countries, including the United States and China." },
        { text: "Twelve patients have received an implant in Dr Okafor's trial so far.", answer: true, correction: "" }
      ],
      evidence: ["The operation lasted about four hours, and Sarah went home after three days.", "Similar devices are being tested in at least five countries, including the United States and China.", "In our trial, twelve patients have received an implant so far."],
      explain: "L'opération a duré environ quatre heures et Sarah est rentrée chez elle au bout de trois jours, pas trois semaines. Le passif progressif « are being tested » indique des essais en cours dans au moins cinq pays, dont les États-Unis et la Chine. Douze patients ont déjà reçu un implant dans l'essai britannique."
    },
    {
      type: "open",
      points: 3,
      prompt: "7- What are the three worries expressed by Professor Ruth Adler? (3 points)",
      model: "First, brain data are very private: who owns them and could they be sold? Second, if the company goes bankrupt, patients could be left with a device nobody can repair. Third, the cost (about two hundred thousand pounds per patient), so only rich countries could afford it.",
      keys: [["data", "privacy", "private"], ["bankrupt", "bankruptcy", "company", "repair"], ["cost", "expensive", "price", "two hundred thousand", "200,000", "200 000", "rich countries", "afford"]],
      keyLabels: ["la confidentialité des données cérébrales", "la faillite de l'entreprise (implant non réparable)", "le coût (environ 200 000 livres par patient)"],
      evidence: ["First, brain data are extremely private: who owns them, and could they be sold?", "Second, what happens if the company that makes the implant goes bankrupt? The patients could be left with a device that nobody can repair.", "And third, the cost: around two hundred thousand pounds per patient, so only rich countries could afford it."],
      explain: "Le présentateur rapporte les propos de l'éthicienne Ruth Adler, qui annonce « three main worries » : la confidentialité des données cérébrales, le risque de faillite de l'entreprise qui fabrique l'implant, et le coût. La réponse du Dr Okafor (données stockées à l'hôpital, besoin de lois) n'est pas une inquiétude mais une réponse à ces critiques."
    }
  ]
});
