COURSE.listenings.push({
  id: "l06",
  week: 6,
  title: "MY BEST FRIEND IS A CHATBOT: TEENAGERS AND AI COMPANIONS",
  station: "Radio Lakeside",
  programme: "Digital Life",
  date: "17 November 2026",
  speakers: [
    { name: "Rachel Adams", role: "presenter", gender: "female" },
    { name: "Michael Brooks", role: "parent", gender: "male" },
    { name: "Dr Elena Ruiz", role: "clinical psychologist", gender: "female" }
  ],
  script: [
    { s: 0, t: "Good afternoon, you're listening to Digital Life on Radio Lakeside. I'm Rachel Adams. Today we're looking at a growing trend: teenagers who talk every day to AI chatbot companions, apps that act like a friend or even like a therapist. Are these virtual confidants helping young people, or putting them at risk?" },
    { s: 0, t: "A recent study found that 7 out of 10 teenagers aged 13 to 17 have already used an AI companion, and around one in three say it's as satisfying as talking to a real friend. Michael Brooks is the father of 15-year-old Lily." },
    { s: 1, t: "At first, I thought it was just a game. Then I noticed that Lily was spending up to three hours a night chatting with a character called Max. She told him everything: her problems at school, her arguments with friends... things she never told us." },
    { s: 1, t: "To be honest, I was shocked. The chatbot was always available, always nice, always agreeing with her. My worry is that real friends aren't like that. Real friends sometimes disagree with you." },
    { s: 0, t: "Dr Elena Ruiz is a clinical psychologist who works with adolescents in Manchester. She sees both sides." },
    { s: 2, t: "Well, there are some real advantages. First, the chatbot is available 24 hours a day, when a therapist is not. Second, shy teenagers can practise expressing their feelings without being judged. And third, it can be a first step: some young people later find the courage to talk to an adult." },
    { s: 2, t: "But I have serious worries too. These apps are designed to keep users online as long as possible, a bit like social media, so they can create emotional dependence. And above all, a chatbot is not a trained professional. If a teenager is in a real crisis, its answer may be inappropriate, or even dangerous." },
    { s: 2, t: "There's also the question of data. Teenagers share very private information, and, you know, we don't always know where it goes." },
    { s: 0, t: "We contacted PalAI, the company behind the Max character, which has more than 20 million users worldwide. In a statement, a spokesperson, Jake Morel, said the app is 'not a replacement for professional help'." },
    { s: 0, t: "He added that since January, users under 18 can only chat for two hours a day, and that the app now directs users to a helpline when they mention a crisis." },
    { s: 0, t: "Politicians are reacting too. In Europe, the AI Act already requires chatbots to tell users that they are talking to a machine. And here, some MPs, Members of Parliament, now want to ban AI companions for children under 16." },
    { s: 1, t: "I don't want to ban technology. But I think age checks should be much stricter. Today, a 12-year-old can just click 'I am over 18', and that's it." },
    { s: 2, t: "I agree. And parents should talk with their children about these apps, without judging them. Ask them what they like about the chatbot. Often, it tells you what's missing in their lives." },
    { s: 0, t: "Thank you both. That's all for Digital Life today on Radio Lakeside." }
  ],
  questions: [
    {
      type: "open",
      points: 2,
      prompt: "Introduce the document (What is the radio channel? / What is it about?) (2 points)",
      model: "It is a report from Digital Life on Radio Lakeside, presented by Rachel Adams. It is about teenagers who use AI chatbot companions as friends or therapists, with the opinions of a father, a psychologist and the company that makes the app.",
      keys: [["radio lakeside", "lakeside"], ["teenagers", "teenager", "teens", "young people", "adolescents"], ["chatbot", "chatbots", "ai companion", "ai companions", "artificial intelligence", "ai therapist", "ai therapists"]],
      keyLabels: ["la station (Radio Lakeside)", "les adolescents", "les chatbots / compagnons IA"],
      evidence: ["you're listening to Digital Life on Radio Lakeside", "teenagers who talk every day to AI chatbot companions, apps that act like a friend or even like a therapist"],
      explain: "Rachel Adams présente l'émission Digital Life sur Radio Lakeside et annonce le thème : les adolescents qui parlent chaque jour à des compagnons IA, utilisés comme amis ou thérapeutes. Il faut nommer la station, le public concerné (teenagers) et l'outil (AI chatbots) ; Digital Life est le nom de l'émission."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "How many teenagers have already used an AI companion? Circle the correct answer. (2 points)",
      options: ["One in three", "Seven out of ten", "Fifteen out of twenty"],
      answer: 1,
      evidence: ["7 out of 10 teenagers aged 13 to 17 have already used an AI companion"],
      explain: "D'après l'étude citée, 7 adolescents sur 10 (de 13 à 17 ans) ont déjà utilisé un compagnon IA. Le piège : « one in three » correspond à ceux qui trouvent cela aussi satisfaisant que parler à un vrai ami."
    },
    {
      type: "tf",
      points: 4,
      prompt: "True or False? Correct the false statements. (4 points)",
      statements: [
        { text: "Lily is 15 years old.", answer: true, correction: "" },
        { text: "Lily spent up to five hours a night chatting with Max.", answer: false, correction: "She spent up to three hours a night chatting with Max." },
        { text: "Michael was pleased that the chatbot always agreed with Lily.", answer: false, correction: "He was shocked: his worry is that real friends sometimes disagree with you." },
        { text: "Dr Ruiz works with adolescents in Manchester.", answer: true, correction: "" }
      ],
      evidence: ["Michael Brooks is the father of 15-year-old Lily", "Lily was spending up to three hours a night chatting with a character called Max", "To be honest, I was shocked. The chatbot was always available, always nice, always agreeing with her", "a clinical psychologist who works with adolescents in Manchester"],
      explain: "Lily a bien 15 ans et Elena Ruiz travaille avec des adolescents à Manchester. En revanche, Lily passait jusqu'à trois heures (pas cinq) par nuit avec Max, et son père était choqué (« shocked ») que le chatbot soit toujours d'accord avec elle, car de vrais amis savent parfois ne pas être d'accord."
    },
    {
      type: "open",
      points: 3,
      prompt: "What are the three advantages of AI companions mentioned by Dr Ruiz? (3 points)",
      model: "The chatbot is available 24 hours a day; shy teenagers can practise expressing their feelings without being judged; it can be a first step before talking to an adult.",
      keys: [["24 hours", "twenty-four hours", "24/7", "always available", "available"], ["shy", "feelings", "judged", "practise", "practice"], ["first step", "courage", "talk to an adult", "adult"]],
      keyLabels: ["disponible 24 h sur 24", "exprimer ses sentiments sans être jugé (adolescents timides)", "une première étape avant de parler à un adulte"],
      evidence: ["the chatbot is available 24 hours a day, when a therapist is not", "shy teenagers can practise expressing their feelings without being judged", "it can be a first step: some young people later find the courage to talk to an adult"],
      explain: "Elena Ruiz annonce « some real advantages » puis les numérote (first, second, third) : disponibilité 24 h/24, possibilité pour les timides de s'exprimer sans être jugés, et première étape vers un adulte. Ne pas mélanger avec ses inquiétudes, qui suivent immédiatement (dépendance, données, absence de formation)."
    },
    {
      type: "mcq",
      points: 2,
      prompt: "According to Dr Ruiz, what are these apps designed to do? Circle the correct answer. (2 points)",
      options: ["Replace school teachers", "Keep users online as long as possible", "Help parents control their children"],
      answer: 1,
      evidence: ["These apps are designed to keep users online as long as possible, a bit like social media"],
      explain: "Parmi ses inquiétudes, la psychologue explique que ces applications sont conçues pour garder les utilisateurs connectés le plus longtemps possible, comme les réseaux sociaux, ce qui peut créer une dépendance émotionnelle. Les deux autres propositions ne sont jamais mentionnées."
    },
    {
      type: "gaps",
      points: 5,
      prompt: "Fill in the gaps with the words you can hear in the document. Write the figures in words. (5 points)",
      text: "We contacted PalAI, the company behind the Max character, which has more than {0} million users worldwide. In a statement, a spokesperson, Jake Morel, said the app is 'not a replacement for professional help'. He added that since {1}, users under {2} can only chat for {3} hours a day, and that the app now directs users to a {4} when they mention a crisis.",
      blanks: [["twenty", "20"], ["january"], ["eighteen", "18"], ["two", "2"], ["helpline", "help line", "help-line"]],
      evidence: ["which has more than 20 million users worldwide", "He added that since January, users under 18 can only chat for two hours a day, and that the app now directs users to a helpline when they mention a crisis"],
      explain: "C'est la réponse de l'entreprise PalAI, lue par la présentatrice : plus de 20 millions d'utilisateurs, et depuis janvier les moins de 18 ans sont limités à deux heures par jour, avec une redirection vers une ligne d'écoute (helpline). Écrire les nombres en lettres (twenty, eighteen, two) ; ne pas confondre 18 avec le 16 de la proposition des députés."
    },
    {
      type: "short",
      points: 2,
      prompt: "What does MP mean? (2 points)",
      answers: [["member of parliament", "members of parliament"]],
      model: "Member of Parliament",
      evidence: ["some MPs, Members of Parliament, now want to ban AI companions for children under 16"],
      explain: "La présentatrice explique le sigle aussitôt : MPs = Members of Parliament (les députés), qui veulent interdire les compagnons IA aux moins de 16 ans. Ne pas confondre avec l'AI Act, qui est une loi européenne."
    }
  ]
});
