COURSE.listenings.push({
  id: "l01",
  week: 1,
  title: "STUDYING ABROAD: SIX WEEKS IN THE LIFE OF A NEW ENGINEERING STUDENT",
  station: "Campus FM",
  programme: "Student Life",
  date: "14 October 2026",
  speakers: [
    { name: "Daniel Brooks", role: "presenter", gender: "male" },
    { name: "Ama Mensah", role: "engineering student", gender: "female" }
  ],
  script: [
    { s: 0, t: "Hello and welcome to Student Life on Campus FM, the student radio of Northbridge University. I'm Daniel Brooks, and today we're talking about studying abroad. My guest is Ama Mensah, an international student from Ghana who has just started an engineering degree here. Welcome, Ama!" },
    { s: 1, t: "Thank you, Daniel. I'm really happy to be here." },
    { s: 0, t: "So, first of all, can you introduce yourself for our listeners?" },
    { s: 1, t: "Sure. Well, my name is Ama, I'm twenty years old and I come from Kumasi, the second biggest city in Ghana. I'm studying mechanical engineering, and I'm in my first year. At the moment I'm living in a student residence on campus with two hundred other students." },
    { s: 0, t: "And how long have you been here?" },
    { s: 1, t: "I've been here for six weeks. I arrived on the second of September, so I've lived here since the beginning of the semester. It feels much longer, you know, because so many things have happened!" },
    { s: 0, t: "Why did you choose to study abroad?" },
    { s: 1, t: "Well, there are two main reasons. First, the university has an excellent reputation in renewable energy, and I want to design solar systems for villages in Ghana one day. Second, I wanted to improve my English and become more independent." },
    { s: 0, t: "What have you done since you arrived?" },
    { s: 1, t: "Oh, a lot! I've joined the robotics club, I've opened a bank account, which took three weeks by the way, and I've visited the capital twice. Last weekend I went to a concert with my flatmates. I've also found a part-time job in the university library. I work there ten hours a week." },
    { s: 0, t: "Ten hours a week, on top of your studies! Isn't that difficult?" },
    { s: 1, t: "Sometimes, yes. This week, for example, I'm preparing a project in thermodynamics, so I'm working very late every evening. But usually I start classes at eight and finish at five, and then I study in the library after my shift." },
    { s: 0, t: "Have you studied abroad before?" },
    { s: 1, t: "Yes, actually. In 2023 I spent a month in Germany on an exchange programme organised by the DAAD, that's the German Academic Exchange Service. I stayed with a host family in Stuttgart and I visited a car factory." },
    { s: 1, t: "That trip was the moment I decided to become an engineer." },
    { s: 0, t: "What's the most difficult thing about life here?" },
    { s: 1, t: "Hmm, I'd say three things worry me. The weather, of course: it's cold and it rains all the time! Then the cost of living. My rent is 450 pounds a month, which is a lot for me. And finally, I sometimes feel homesick. I haven't seen my family since September, and I really miss my mother's cooking." },
    { s: 0, t: "Last question: what advice would you give to students who want to study abroad?" },
    { s: 1, t: "Don't be shy! Talk to people, join clubs, and say yes to every invitation in the first weeks. That's how I've made friends from twelve different countries." },
    { s: 0, t: "Thank you so much, Ama, and good luck with your studies. That's all for today on Student Life. See you next week on Campus FM!" }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is an extract from Student Life, a programme on Campus FM, the student radio of Northbridge University. The presenter, Daniel Brooks, interviews Ama Mensah, an international student from Ghana who has just started an engineering degree abroad.",
      keys: [
        ["campus fm"],
        ["international student", "foreign student", "student from ghana", "ghanaian student", "exchange student", "studying abroad", "study abroad", "studies abroad"],
        ["engineering", "engineer"]
      ],
      keyLabels: ["la station (Campus FM)", "l'invitée : une étudiante étrangère (Ghana)", "ses études d'ingénieur"],
      evidence: [
        "Hello and welcome to Student Life on Campus FM, the student radio of Northbridge University.",
        "My guest is Ama Mensah, an international student from Ghana who has just started an engineering degree here."
      ],
      explain: "Dès l'introduction, Daniel Brooks annonce l'émission Student Life sur Campus FM et présente son invitée, Ama Mensah, étudiante ghanéenne qui commence un diplôme d'ingénieur. Il faut citer la station, l'invitée et le thème (étudier à l'étranger). Piège : ne pas confondre le nom de l'émission (Student Life) et celui de la station (Campus FM)."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How long has Ama been in the country? Circle the correct answer. (2 points)",
      options: ["Two weeks", "Three weeks", "Six weeks", "One month"],
      answer: 2,
      evidence: ["I've been here for six weeks."],
      explain: "Ama dit « I've been here for six weeks » (present perfect + for + durée). Piège : « three weeks » correspond au temps nécessaire pour ouvrir son compte bancaire, et « a month » à son séjour en Allemagne en 2023."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "Oh, a lot! I've joined the {0}, I've opened a bank account, which took {1} weeks by the way, and I've visited the capital {2}. Last weekend I went to a {3} with my flatmates. I've also found a part-time job in the university {4}. I work there {5} hours a week.",
      blanks: [
        ["robotics club", "robotic club"],
        ["three", "3"],
        ["twice", "two times"],
        ["concert"],
        ["library"],
        ["ten", "10"]
      ],
      evidence: ["Oh, a lot! I've joined the robotics club, I've opened a bank account, which took three weeks by the way, and I've visited the capital twice. Last weekend I went to a concert with my flatmates. I've also found a part-time job in the university library. I work there ten hours a week."],
      explain: "Passage où Ama raconte ce qu'elle a fait depuis son arrivée (present perfect) puis le week-end dernier (prétérit). Attention à écrire les nombres en toutes lettres (three, ten) et à « twice » (deux fois), souvent mal entendu. Le présentateur répète ensuite « Ten hours a week », ce qui aide pour le dernier blanc."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "This week, Ama is preparing a project in thermodynamics.", answer: true, correction: "" },
        { text: "Ama usually starts her classes at nine.", answer: false, correction: "She usually starts classes at eight and finishes at five." },
        { text: "In 2023, Ama spent a year in Germany.", answer: false, correction: "In 2023 she spent a month in Germany, on an exchange programme." },
        { text: "Ama decided to become an engineer after her trip to Germany.", answer: true, correction: "" }
      ],
      evidence: [
        "This week, for example, I'm preparing a project in thermodynamics",
        "But usually I start classes at eight and finish at five",
        "In 2023 I spent a month in Germany",
        "That trip was the moment I decided to become an engineer."
      ],
      explain: "Le projet de thermodynamique est au présent continu (action temporaire « this week ») : vrai. Ses cours commencent à huit heures (eight), pas neuf, et son séjour en Allemagne a duré un mois (a month), pas un an. C'est bien ce voyage qui lui a donné envie de devenir ingénieure : vrai."
    },
    {
      type: "short",
      points: 2,
      prompt: "What is the DAAD, according to Ama? (2 points)",
      answers: [["german academic exchange service", "academic exchange service", "exchange service"]],
      model: "The German Academic Exchange Service",
      evidence: ["organised by the DAAD, that's the German Academic Exchange Service"],
      explain: "Ama explique elle-même le sigle : « the DAAD, that's the German Academic Exchange Service », l'organisme qui a organisé son échange en 2023. Piège : ne pas répondre « a host family » ni « a car factory », qui sont des éléments du même séjour."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How much is Ama's rent? Circle the correct answer. (2 points)",
      options: ["200 pounds a month", "450 pounds a month", "540 pounds a month", "450 pounds a week"],
      answer: 1,
      evidence: ["My rent is 450 pounds a month, which is a lot for me."],
      explain: "Ama précise « My rent is 450 pounds a month » en parlant du coût de la vie. Piège : 200 correspond au nombre d'étudiants dans sa résidence, et 540 inverse les chiffres ; il s'agit bien d'un loyer mensuel, pas hebdomadaire."
    },
    {
      type: "open",
      points: 3,
      prompt: "What are the three things that worry Ama about life here? (3 points)",
      model: "The weather (it is cold and it rains all the time), the cost of living (her rent is expensive) and homesickness (she misses her family).",
      keys: [
        ["weather", "cold", "rain"],
        ["cost of living", "rent", "money", "expensive", "cost"],
        ["homesick", "family", "miss"]
      ],
      keyLabels: ["la météo (froid, pluie)", "le coût de la vie (loyer)", "le mal du pays (sa famille lui manque)"],
      evidence: [
        "Hmm, I'd say three things worry me. The weather, of course: it's cold and it rains all the time! Then the cost of living.",
        "And finally, I sometimes feel homesick. I haven't seen my family since September, and I really miss my mother's cooking."
      ],
      explain: "Ama annonce « three things worry me » puis les énumère avec des mots de liaison : the weather, then the cost of living, and finally homesickness. Il faut repérer les trois éléments ; « my mother's cooking » n'est qu'un exemple du mal du pays, pas un quatrième souci."
    }
  ]
});
