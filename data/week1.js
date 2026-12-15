COURSE.weeks.push({
  id: 1,
  title: "Introducing oneself",
  pages: "4-12",
  objectives: ["Simple present", "Present continuous", "Simple past", "Present perfect"],
  sections: [
    {
      title: "Simple present",
      html: `
        <table>
          <tr><th>Affirmative</th><td>I swim / he swim<strong>s</strong> every day</td></tr>
          <tr><th>Negative</th><td>I <strong>don't</strong> swim / she <strong>doesn't</strong> swim every day</td></tr>
          <tr><th>Interrogative</th><td><strong>Do</strong> you swim? / <strong>Does</strong> she swim every day?</td></tr>
        </table>
        <p>On l'emploie quand l'action :</p>
        <ul>
          <li>est <strong>générale</strong> : <span class="ex">The River Nile flows in the Mediterranean.</span></li>
          <li>se produit <strong>tout le temps / par habitude</strong> (passé, présent, futur) : <span class="ex">I usually get hungry in the afternoon.</span></li>
          <li>ne se passe <strong>pas seulement maintenant</strong>.</li>
        </ul>
        <div class="tip">Si l'action se passe <strong>seulement maintenant</strong> → <strong>present continuous (BE + -ING)</strong> :
          <span class="ex">I am getting hungry. Let's go and eat. / The river is flowing very fast today.</span></div>
        <p><strong>TO BE</strong> n'utilise jamais d'auxiliaire : <span class="ex">How are you? / I am not happy.</span><br>
        <strong>DO</strong> n'est pas utilisé à l'affirmatif ; aux questions et négations il est suivi de l'<strong>infinitif sans TO</strong> (<span class="ex">She doesn't swim</span>, pas <s>doesn't swims</s>).</p>`
    },
    {
      title: "Simple past",
      html: `
        <table>
          <tr><th>Affirmative</th><td>I enjoy<strong>ed</strong> running.</td></tr>
          <tr><th>Negative</th><td>I <strong>did not / didn't</strong> enjoy running.</td></tr>
          <tr><th>Interrogative</th><td><strong>Did</strong> you swim? / What <strong>did he not</strong> enjoy?</td></tr>
        </table>
        <p>On ajoute <strong>-ED</strong> au verbe, sauf pour les <strong>verbes irréguliers</strong> (voir le tableau plus bas).</p>
        <ul>
          <li>Action dans une <strong>période terminée</strong> : <span class="ex">yesterday, last week, 3 months ago, when I was a child, in 2020…</span></li>
          <li><strong>Suite d'actions</strong> terminées : <span class="ex">He came in the room, took off his coat and sat down.</span></li>
          <li>Action <strong>complètement terminée</strong> dans le passé.</li>
        </ul>
        <div class="tip">Après <strong>did / didn't</strong>, le verbe reste à la base : <span class="ex">I didn't sleep well</span> (pas <s>didn't slept</s>), <span class="ex">It didn't cost a lot.</span></div>`
    },
    {
      title: "Present perfect",
      html: `
        <table>
          <tr><th>Affirmative</th><td>I <strong>have enjoyed</strong> running. / She <strong>has enjoyed</strong> it.</td></tr>
          <tr><th>Negative</th><td>I <strong>have not / haven't enjoyed</strong> running.</td></tr>
          <tr><th>Interrogative</th><td><strong>Have</strong> you enjoyed? / What <strong>has he not enjoyed</strong>?</td></tr>
        </table>
        <p>Forme : <strong>have / has + participe passé</strong>.</p>
        <ul>
          <li>Action passée <strong>liée au présent</strong> : <span class="ex">Tom has lost his key</span> (il ne l'a pas maintenant).</li>
          <li>Avec <strong>just</strong> (il y a peu), <strong>already</strong> (plus tôt que prévu), <strong>yet</strong> (jusqu'à maintenant) : <span class="ex">Have you just arrived?</span></li>
          <li><strong>has gone to</strong> Italy = il y est (ou en route) ≠ <strong>has been to</strong> Italy = il y est allé et il est revenu.</li>
        </ul>
        <h3>FOR v. SINCE</h3>
        <table>
          <tr><th>FOR</th><td>une <strong>durée</strong></td><td class="ex">I have been a vegetarian for 2 years.</td></tr>
          <tr><th>SINCE</th><td>un <strong>point de départ</strong></td><td class="ex">I have been a vegetarian since 2015.</td></tr>
        </table>
        <p><span class="ex">It's been 2 years since I (last) saw him</span> = <span class="ex">I haven't seen Joe for 2 years.</span></p>
        <div class="tip"><strong>Present perfect ou simple past ?</strong> Date ou moment <strong>terminé</strong> (ago, in 2022, last year) → simple past.
          Action qui <strong>dure jusqu'à maintenant</strong> (for, since, now, never… jusqu'ici) → present perfect.</div>`
    },
    {
      title: "Irregular verbs (les plus utiles)",
      html: `
        <table>
          <tr><th>Base</th><th>Past</th><th>Past participle</th><th>Base</th><th>Past</th><th>Past participle</th></tr>
          <tr><td>be</td><td>was/were</td><td>been</td><td>leave</td><td>left</td><td>left</td></tr>
          <tr><td>begin</td><td>began</td><td>begun</td><td>lie</td><td>lay</td><td>lain</td></tr>
          <tr><td>bring</td><td>brought</td><td>brought</td><td>lose</td><td>lost</td><td>lost</td></tr>
          <tr><td>buy</td><td>bought</td><td>bought</td><td>mean</td><td>meant</td><td>meant</td></tr>
          <tr><td>catch</td><td>caught</td><td>caught</td><td>ride</td><td>rode</td><td>ridden</td></tr>
          <tr><td>choose</td><td>chose</td><td>chosen</td><td>ring</td><td>rang</td><td>rung</td></tr>
          <tr><td>deal</td><td>dealt</td><td>dealt</td><td>rise</td><td>rose</td><td>risen</td></tr>
          <tr><td>drink</td><td>drank</td><td>drunk</td><td>seek</td><td>sought</td><td>sought</td></tr>
          <tr><td>drive</td><td>drove</td><td>driven</td><td>shake</td><td>shook</td><td>shaken</td></tr>
          <tr><td>fall</td><td>fell</td><td>fallen</td><td>spend</td><td>spent</td><td>spent</td></tr>
          <tr><td>fly</td><td>flew</td><td>flown</td><td>steal</td><td>stole</td><td>stolen</td></tr>
          <tr><td>forbid</td><td>forbade</td><td>forbidden</td><td>swim</td><td>swam</td><td>swum</td></tr>
          <tr><td>freeze</td><td>froze</td><td>frozen</td><td>tear</td><td>tore</td><td>torn</td></tr>
          <tr><td>get</td><td>got</td><td>got (US gotten)</td><td>think</td><td>thought</td><td>thought</td></tr>
          <tr><td>hide</td><td>hid</td><td>hidden</td><td>throw</td><td>threw</td><td>thrown</td></tr>
          <tr><td>lay</td><td>laid</td><td>laid</td><td>wear</td><td>wore</td><td>worn</td></tr>
          <tr><td>lead</td><td>led</td><td>led</td><td>write</td><td>wrote</td><td>written</td></tr>
        </table>
        <p class="muted">La liste complète du cours (p. 9) est aussi dans les flashcards de la semaine 1.</p>`
    },
    {
      title: "Vocabulary: faire + une activité",
      html: `
        <table>
          <tr><th>PLAY + sport</th><td>play football, basketball, rugby, tennis</td></tr>
          <tr><th>PLAY + THE + instrument</th><td>play <strong>the</strong> piano, <strong>the</strong> guitar, <strong>the</strong> violin, <strong>the</strong> drums</td></tr>
          <tr><th>DO + activity</th><td>do sport, exercise, yoga, gymnastics, fitness, drama, art, drawing, painting</td></tr>
          <tr><th>GO + verb-ING</th><td>go swimming, running, cycling, dancing, climbing (le <b>b</b> ne se prononce pas)</td></tr>
        </table>`
    },
    {
      title: "Image structure (décrire une image)",
      html: `
        <table>
          <tr><td>next to / near</td><td>à côté de / près de</td></tr>
          <tr><td>in front of ≠ behind</td><td>devant ≠ derrière</td></tr>
          <tr><td>in the foreground ≠ in the background</td><td>au premier plan ≠ à l'arrière-plan</td></tr>
          <tr><td>in the upper part / at the top</td><td>en haut</td></tr>
          <tr><td>in the lower part / at the bottom</td><td>en bas</td></tr>
          <tr><td>on the left-hand side / on the left</td><td>à gauche</td></tr>
          <tr><td>on the right-hand side / on the right</td><td>à droite</td></tr>
          <tr><td>in the central part / in the middle</td><td>au centre / au milieu</td></tr>
        </table>`
    }
  ],
  vocab: [
    { en: "in the foreground", fr: "au premier plan" },
    { en: "in the background", fr: "à l'arrière-plan" },
    { en: "at the top / in the upper part", fr: "en haut (de l'image)" },
    { en: "at the bottom / in the lower part", fr: "en bas (de l'image)" },
    { en: "on the left-hand side", fr: "sur la gauche" },
    { en: "on the right-hand side", fr: "sur la droite" },
    { en: "in the middle / in the central part", fr: "au milieu / au centre" },
    { en: "in front of ≠ behind", fr: "devant ≠ derrière" },
    { en: "next to / near", fr: "à côté de / près de" },
    { en: "play the guitar", fr: "jouer de la guitare (play + THE + instrument)" },
    { en: "do yoga", fr: "faire du yoga (do + activité)" },
    { en: "go climbing", fr: "faire de l'escalade (go + -ING)" },
    { en: "begin – began – begun", fr: "commencer" },
    { en: "bring – brought – brought", fr: "apporter" },
    { en: "buy – bought – bought", fr: "acheter" },
    { en: "catch – caught – caught", fr: "attraper" },
    { en: "choose – chose – chosen", fr: "choisir" },
    { en: "deal – dealt – dealt", fr: "traiter / gérer" },
    { en: "draw – drew – drawn", fr: "dessiner" },
    { en: "drink – drank – drunk", fr: "boire" },
    { en: "drive – drove – driven", fr: "conduire" },
    { en: "fall – fell – fallen", fr: "tomber" },
    { en: "feed – fed – fed", fr: "nourrir" },
    { en: "fight – fought – fought", fr: "se battre" },
    { en: "fly – flew – flown", fr: "voler (avion, oiseau)" },
    { en: "forbid – forbade – forbidden", fr: "interdire" },
    { en: "freeze – froze – frozen", fr: "geler" },
    { en: "grow – grew – grown", fr: "grandir / cultiver" },
    { en: "hide – hid – hidden", fr: "cacher" },
    { en: "hold – held – held", fr: "tenir" },
    { en: "lay – laid – laid", fr: "poser / étendre" },
    { en: "lead – led – led", fr: "mener / diriger" },
    { en: "lend – lent – lent", fr: "prêter" },
    { en: "lie – lay – lain", fr: "être allongé" },
    { en: "mean – meant – meant", fr: "signifier / vouloir dire" },
    { en: "ride – rode – ridden", fr: "monter (à vélo, à cheval)" },
    { en: "ring – rang – rung", fr: "sonner" },
    { en: "rise – rose – risen", fr: "se lever / augmenter" },
    { en: "seek – sought – sought", fr: "chercher" },
    { en: "shake – shook – shaken", fr: "secouer" },
    { en: "shoot – shot – shot", fr: "tirer / filmer" },
    { en: "spread – spread – spread", fr: "(se) répandre" },
    { en: "steal – stole – stolen", fr: "voler (dérober)" },
    { en: "stick – stuck – stuck", fr: "coller" },
    { en: "swim – swam – swum", fr: "nager" },
    { en: "tear – tore – torn", fr: "déchirer" },
    { en: "throw – threw – thrown", fr: "lancer / jeter" },
    { en: "wear – wore – worn", fr: "porter (un vêtement)" },
    { en: "win – won – won", fr: "gagner" }
  ],
  questions: [
    // --- Exercice du cours p. 5 : present simple ou continuous
    { type: "fill", source: "Exercice p. 5", prompt: "___ (I / get / usually) hungry in the afternoon.", answers: ["I usually get"], explain: "Habitude + <em>usually</em> → present simple ; l'adverbe se place avant le verbe.",
      rule: "Le <strong>present simple</strong> (base verbale, + <strong>-s</strong> à la 3e personne du singulier) exprime une habitude, souvent avec un adverbe de fréquence (<em>usually, always, often, never</em>). Cet adverbe se place <strong>avant le verbe lexical</strong> (mais après <em>be</em> : <em>I am usually…</em>). Le present continuous (be + -ing) est réservé à ce qui se passe seulement maintenant.",
      examples: ["I <strong>usually get</strong> up at seven. <em>(Je me lève généralement à sept heures.)</em>", "She <strong>often drinks</strong> tea in the afternoon. <em>(Elle boit souvent du thé l'après-midi.)</em>", "He <strong>is usually</strong> late. <em>(Il est généralement en retard.)</em>"],
      trap: "<em>I get usually hungry</em> est un calque du français (« j'ai généralement faim ») : en anglais, l'adverbe de fréquence précède le verbe lexical. <em>I am usually getting</em> est faux : <em>usually</em> marque une habitude, donc present simple. <em>I usually gets</em> : pas de -s avec <em>I</em>.",
      tip: "Adverbe de fréquence : avant le verbe, après <em>be</em> → <em>I usually get</em> / <em>I am usually</em>."
    },
    { type: "fill", source: "Exercice p. 5", prompt: "___ (I / get) hungry. Let's go and eat something.", answers: ["I am getting", "I'm getting"], explain: "Ça se passe maintenant → present continuous.",
      rule: "Le <strong>present continuous</strong> se forme avec <strong>am / is / are + verbe-ING</strong>. Il décrit une action ou un changement en cours <strong>au moment où l'on parle</strong> : ici la faim arrive maintenant, d'où la proposition <em>Let's go and eat something</em>. Le present simple (<em>I get hungry</em>) décrirait une habitude, ce qui ne colle pas avec la suite.",
      examples: ["I<strong>'m getting</strong> tired. Let's stop. <em>(Je commence à être fatigué. Arrêtons-nous.)</em>", "It<strong>'s getting</strong> dark. <em>(Il commence à faire nuit.)</em>", "Look, she<strong>'s laughing</strong>! <em>(Regarde, elle rit !)</em>"],
      trap: "<em>I get hungry</em> calque le présent français « j'ai faim », mais en anglais il exprimerait une habitude (« j'ai faim d'habitude »). <em>I getting</em> oublie l'auxiliaire <em>am</em> : le present continuous a toujours besoin de BE. <em>I am get</em> oublie la terminaison -ING.",
      tip: "<em>get</em> + adjectif au present continuous = « commencer à devenir » : <em>getting hungry, getting cold, getting late</em>."
    },
    { type: "fill", source: "Exercice p. 5", prompt: "'___ (you / listen) to the radio?' 'No, you can turn it off.'", answers: ["Are you listening"], explain: "Question au present continuous : <strong>Are you listening</strong> (auxiliaire BE avant le sujet).",
      rule: "Question au <strong>present continuous</strong> : <strong>Am / Is / Are + sujet + verbe-ING</strong>. On l'emploie parce qu'on parle de ce moment précis : la radio est allumée maintenant (la réponse <em>you can turn it off</em> le confirme). Le present simple <em>Do you listen…?</em> interrogerait sur une habitude.",
      examples: ["<strong>Are you listening</strong> to me? <em>(Tu m'écoutes ?)</em>", "<strong>Is</strong> she <strong>watching</strong> TV right now? <em>(Est-ce qu'elle regarde la télé en ce moment ?)</em>", "What <strong>are</strong> they <strong>doing</strong>? <em>(Qu'est-ce qu'ils font ?)</em>"],
      trap: "<em>Do you listen</em> : present simple = habitude, alors que la question porte sur l'instant présent. <em>You are listening?</em> : à l'écrit, l'auxiliaire doit passer devant le sujet. <em>Are you listen</em> : il manque le -ING."
    },
    { type: "fill", source: "Exercice p. 5", prompt: "'___ (you / listen) to the radio a lot?' 'No, not very often.'", answers: ["Do you listen"], explain: "Habitude (a lot, not very often) → present simple : <strong>Do you listen</strong>.",
      rule: "Question au <strong>present simple</strong> : <strong>Do / Does + sujet + base verbale</strong>. On l'utilise pour une habitude ou une fréquence : <em>a lot</em> et la réponse <em>not very often</em> montrent qu'on parle des habitudes, pas de cet instant. Avec <em>you</em>, l'auxiliaire est <strong>do</strong> (<em>does</em> seulement avec he / she / it).",
      examples: ["<strong>Do you listen</strong> to podcasts? <em>(Tu écoutes des podcasts ?)</em>", "<strong>Does</strong> he <strong>play</strong> football on Sundays? <em>(Il joue au foot le dimanche ?)</em>", "How often <strong>do you go</strong> to the cinema? <em>(Tu vas au cinéma tous les combien ?)</em>"],
      trap: "<em>Are you listening</em> : present continuous = en ce moment, incompatible avec <em>a lot / not very often</em>. <em>Listen you…?</em> : en anglais on n'inverse jamais le verbe lexical, il faut l'auxiliaire DO. <em>Does you listen</em> : <em>does</em> s'emploie uniquement avec he / she / it."
    },
    { type: "fill", source: "Exercice p. 5", prompt: "The River Nile ___ (flow) in the Mediterranean.", answers: ["flows"], explain: "Vérité générale → present simple, <strong>-s</strong> à la 3e personne.",
      rule: "Vérité générale, fait permanent → <strong>present simple</strong>. À la 3e personne du singulier (he, she, it, ou un nom singulier comme <em>The River Nile</em>), on ajoute <strong>-s</strong> au verbe : <em>it flows</em>. Le present continuous (<em>is flowing</em>) ne s'emploie que pour une situation temporaire ou en cours, comme dans la phrase suivante avec <em>today</em>.",
      examples: ["The sun <strong>rises</strong> in the east. <em>(Le soleil se lève à l'est.)</em>", "Water <strong>boils</strong> at 100°C. <em>(L'eau bout à 100 °C.)</em>", "The Seine <strong>flows</strong> through Paris. <em>(La Seine traverse Paris.)</em>"],
      trap: "<em>flow</em> sans -s : oubli classique de la marque de 3e personne. <em>is flowing</em> : le Nil se jette toujours dans la Méditerranée, ce n'est pas une situation passagère. <em>flowes</em> : orthographe fausse, -es ne s'ajoute qu'après -s, -sh, -ch, -x, -o (<em>goes, watches</em>).",
      tip: "He, she, it : le -s, il ne faut pas l'oublier !"
    },
    { type: "fill", source: "Exercice p. 5", prompt: "The river ___ (flow) very fast today – much faster than usual.", answers: ["is flowing"], explain: "<em>today</em>, situation temporaire → present continuous.",
      rule: "<strong>Present continuous</strong> (<strong>is / are + verbe-ING</strong>) pour une situation <strong>temporaire</strong>, limitée au moment présent : <em>today</em> et <em>much faster than usual</em> indiquent que c'est exceptionnel. Le present simple (<em>flows</em>) décrirait le comportement habituel ou permanent de la rivière.",
      examples: ["The river <strong>is flowing</strong> fast today. <em>(La rivière coule vite aujourd'hui.)</em>", "I<strong>'m working</strong> from home this week. <em>(Je travaille de chez moi cette semaine.)</em>", "It<strong>'s raining</strong> a lot today. <em>(Il pleut beaucoup aujourd'hui.)</em>"],
      trap: "<em>flows</em> : present simple = habitude ou vérité générale, alors que <em>today… than usual</em> souligne une situation inhabituelle et passagère. <em>is flow</em> ou <em>flowing</em> seul : il faut à la fois l'auxiliaire <em>is</em> et la terminaison -ING."
    },
    // --- Exercice du cours p. 6 : simple past
    { type: "fill", source: "Exercice p. 6", prompt: "It was so warm, so I ___ off my coat. (take)", answers: ["took"], explain: "take – <strong>took</strong> – taken.",
      rule: "Simple past pour une action terminée dans le passé (le récit est au passé : <em>it was so warm</em>). <strong>take</strong> est irrégulier : take – <strong>took</strong> – taken. À l'affirmatif du simple past, on emploie directement le prétérit, sans auxiliaire. <em>take off</em> = enlever (un vêtement).",
      examples: ["She <strong>took</strong> off her shoes. <em>(Elle a enlevé ses chaussures.)</em>", "We <strong>took</strong> the train to London. <em>(Nous avons pris le train pour Londres.)</em>", "I <strong>have taken</strong> my coat off. <em>(J'ai enlevé mon manteau — participe passé après have.)</em>"],
      trap: "<em>taked</em> : take est irrégulier, on n'ajoute pas -ED. <em>taken</em> : c'est le participe passé, il ne s'emploie qu'après have / has (<em>I have taken</em>). <em>have taken</em> : le récit est au passé terminé (<em>it was</em>), donc simple past."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "The film was not very good. I ___ it much. (enjoy)", answers: ["didn't enjoy", "did not enjoy"], explain: "Négatif : didn't + base verbale.",
      rule: "Simple past négatif : <strong>did not / didn't + base verbale</strong>. Le film n'était pas bon (<em>was not very good</em>), donc logiquement je ne l'ai pas beaucoup apprécié. C'est <em>did</em> qui porte la marque du passé : le verbe qui suit reste à la base, sans -ED.",
      examples: ["I <strong>didn't enjoy</strong> the concert. <em>(Je n'ai pas aimé le concert.)</em>", "She <strong>didn't like</strong> the food. <em>(Elle n'a pas aimé la nourriture.)</em>", "We <strong>didn't watch</strong> the end. <em>(Nous n'avons pas regardé la fin.)</em>"],
      trap: "<em>didn't enjoyed</em> : double marque du passé, faute très fréquente — après <em>didn't</em> le verbe reste à la base. <em>enjoyed</em> (affirmatif) contredit le sens : le film était mauvais. <em>don't enjoy</em> : la phrase est au passé (<em>was</em>)."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "I knew Sarah was busy, so I ___ her. (disturb)", answers: ["didn't disturb", "did not disturb"], explain: "Logique négative : elle était occupée, donc je ne l'ai pas dérangée.",
      rule: "Simple past négatif : <strong>didn't + base verbale</strong>. Le contexte (<em>Sarah was busy, so…</em>) impose un sens négatif : comme elle était occupée, je ne l'ai pas dérangée. <em>disturb</em> = déranger ; la marque du passé est portée par <em>did</em>, jamais par le verbe qui suit.",
      examples: ["I <strong>didn't disturb</strong> him. <em>(Je ne l'ai pas dérangé.)</em>", "He <strong>didn't call</strong> me last night. <em>(Il ne m'a pas appelé hier soir.)</em>", "They <strong>didn't wait</strong> for us. <em>(Ils ne nous ont pas attendus.)</em>"],
      trap: "<em>disturbed</em> : grammaticalement correct mais illogique (on ne dérange pas quelqu'un <em>parce qu'</em>il est occupé). <em>didn't disturbed</em> : double marque du passé. <em>haven't disturbed</em> : le récit est au passé terminé (<em>knew, was</em>), donc simple past."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "We were very tired, so we ___ the party early. (leave)", answers: ["left"], explain: "leave – <strong>left</strong> – left.",
      rule: "Simple past pour une action terminée. <strong>leave</strong> est irrégulier : leave – <strong>left</strong> – left (partir, quitter). Quand on quitte un lieu, <em>leave</em> est suivi directement de son complément, sans préposition : <em>leave the party</em>.",
      examples: ["We <strong>left</strong> early. <em>(Nous sommes partis tôt.)</em>", "She <strong>left</strong> school at 18. <em>(Elle a quitté l'école à 18 ans.)</em>", "The train <strong>has</strong> just <strong>left</strong>. <em>(Le train vient de partir.)</em>"],
      trap: "<em>leaved</em> : leave est irrégulier. <em>lived</em> : confusion avec <em>live</em> (vivre). <em>left from the party</em> : calque de « partir de », alors que <em>leave</em> se construit sans préposition."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "It was hard carrying the bags. They ___ very heavy. (be)", answers: ["were"], explain: "they → <strong>were</strong>.",
      rule: "Simple past de <strong>be</strong> : <strong>was</strong> avec I / he / she / it, <strong>were</strong> avec you / we / they. Ici le sujet <em>They</em> (= les sacs) est pluriel, donc <em>were</em>. <em>Be</em> n'utilise jamais l'auxiliaire <em>did</em>.",
      examples: ["They <strong>were</strong> very heavy. <em>(Ils étaient très lourds.)</em>", "The bag <strong>was</strong> heavy. <em>(Le sac était lourd.)</em>", "<strong>Were</strong> you tired? <em>(Tu étais fatigué ?)</em>"],
      trap: "<em>was</em> : forme du singulier, alors que <em>they</em> est pluriel. <em>are</em> : présent, alors que le récit est au passé (<em>It was hard</em>). <em>did be</em> / <em>been</em> : be n'a pas d'auxiliaire DO, et <em>been</em> est le participe passé."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "The bed was very uncomfortable. I ___ well. (sleep)", answers: ["didn't sleep", "did not sleep"], explain: "Lit inconfortable → négatif. Après <em>didn't</em>, base verbale : <strong>didn't sleep</strong> (pas <s>didn't slept</s>).",
      rule: "Simple past négatif : <strong>didn't + base verbale</strong>. Un lit inconfortable implique un sens négatif : <em>I didn't sleep well</em>. <strong>sleep</strong> est irrégulier (sleep – <strong>slept</strong> – slept), mais après <em>didn't</em> on n'emploie jamais <em>slept</em> : seul l'auxiliaire porte le passé.",
      examples: ["I <strong>didn't sleep</strong> well last night. <em>(J'ai mal dormi la nuit dernière.)</em>", "He <strong>slept</strong> for ten hours. <em>(Il a dormi dix heures.)</em>", "<strong>Did</strong> you <strong>sleep</strong> well? <em>(Tu as bien dormi ?)</em>"],
      trap: "<em>didn't slept</em> : double marque du passé. <em>slept</em> à l'affirmatif contredit le contexte (lit inconfortable). <em>sleeped</em> : sleep est irrégulier."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "This watch was expensive. It ___ a lot. (cost)", answers: ["cost"], explain: "cost – <strong>cost</strong> – cost (verbe irrégulier invariable). Phrase affirmative : on n'ajoute pas <em>didn't</em>.",
      rule: "Simple past affirmatif d'un verbe irrégulier <strong>invariable</strong> : cost – <strong>cost</strong> – cost (comme <em>put, cut, hit, let, shut</em>). La montre était chère, donc le sens est affirmatif : <em>It cost a lot</em>. Au présent, ce serait <em>it costs</em> (avec -s) : ici l'absence de -s montre le passé.",
      examples: ["It <strong>cost</strong> a lot of money. <em>(Ça a coûté beaucoup d'argent.)</em>", "How much <strong>did</strong> it <strong>cost</strong>? <em>(Combien ça a coûté ?)</em>", "It <strong>costs</strong> ten pounds now. <em>(Ça coûte dix livres maintenant — présent.)</em>"],
      trap: "<em>costed</em> : cost est irrégulier et invariable. <em>costs</em> : c'est le présent, alors que la phrase est au passé (<em>was expensive</em>). <em>didn't cost</em> : illogique, la montre était chère.",
      tip: "cost, put, cut, hit, let, shut : même forme aux trois colonnes."
    },
    { type: "fill", source: "Exercice p. 6", prompt: "The window was open and a bird ___ into the room. (fly)", answers: ["flew"], explain: "fly – <strong>flew</strong> – flown.",
      rule: "Simple past (suite du récit : <em>the window was open</em>). <strong>fly</strong> est irrégulier : fly – <strong>flew</strong> – flown. Le prétérit <em>flew</em> s'emploie seul à l'affirmatif ; <em>flown</em> est le participe passé, réservé à have / has.",
      examples: ["A bird <strong>flew</strong> into the kitchen. <em>(Un oiseau est entré dans la cuisine.)</em>", "We <strong>flew</strong> to Dublin last year. <em>(Nous sommes allés à Dublin en avion l'an dernier.)</em>", "I <strong>have never flown</strong>. <em>(Je n'ai jamais pris l'avion.)</em>"],
      trap: "<em>flied / flyed</em> : fly est irrégulier. <em>flown</em> : participe passé, impossible sans <em>have</em>. <em>flowed</em> : passé de <em>flow</em> (couler), un autre verbe."
    },
    // --- Exercice du cours p. 10 : present perfect ou simple past
    { type: "fill", source: "Exercice p. 10", prompt: "They ___ (LIVE) in the city since they were children.", answers: ["have lived", "have been living", "'ve lived"], explain: "<strong>since</strong> + action qui dure encore → present perfect.",
      rule: "<strong>Present perfect</strong> : <strong>have / has + participe passé</strong> (ou <strong>have been + -ING</strong> pour insister sur la durée). On l'emploie pour une action commencée dans le passé qui <strong>dure encore maintenant</strong>, avec <strong>since</strong> + point de départ (<em>since they were children</em>). Le français dit « ils vivent en ville depuis… » au présent, mais l'anglais exige le present perfect.",
      examples: ["They <strong>have lived</strong> here since 2010. <em>(Ils habitent ici depuis 2010.)</em>", "I<strong>'ve been living</strong> in Compiègne since September. <em>(J'habite à Compiègne depuis septembre.)</em>", "She <strong>has lived</strong> in Lyon for five years. <em>(Elle habite à Lyon depuis cinq ans.)</em>"],
      trap: "<em>live / are living</em> : calque du présent français « ils vivent depuis » ; avec <em>since</em> et une action qui continue, l'anglais impose le present perfect. <em>lived</em> (simple past) signifierait qu'ils n'y vivent plus. <em>has lived</em> : <em>they</em> prend <em>have</em>. Après <em>since</em>, la subordonnée reste au simple past (<em>since they were children</em>).",
      tip: "« depuis » + présent français → present perfect anglais."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "She ___ (GO) to Spain three years ago.", answers: ["went"], explain: "<strong>ago</strong> = moment terminé → simple past.",
      rule: "<strong>Simple past</strong> pour une action située à un moment <strong>terminé</strong> du passé. <strong>ago</strong> (il y a) date l'action, ce qui interdit le present perfect. <strong>go</strong> est irrégulier : go – <strong>went</strong> – gone.",
      examples: ["She <strong>went</strong> to Spain three years ago. <em>(Elle est allée en Espagne il y a trois ans.)</em>", "I <strong>met</strong> him two days ago. <em>(Je l'ai rencontré il y a deux jours.)</em>", "We <strong>moved</strong> here a year ago. <em>(Nous avons emménagé ici il y a un an.)</em>"],
      trap: "<em>has gone / has been</em> : le passé composé « elle est allée » pousse à utiliser le present perfect, mais <em>ago</em> l'interdit. <em>goed</em> : go est irrégulier. <em>gone</em> seul : participe passé, toujours précédé de have / has.",
      tip: "ago, yesterday, last…, in + date → toujours simple past."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "He ___ (KNOW) his best friend for more than 10 years.", answers: ["has known", "'s known"], explain: "<strong>for</strong> + durée jusqu'à maintenant → present perfect. <em>know</em> ne se met pas à la forme -ING.",
      rule: "<strong>Present perfect</strong> (<strong>has + participe passé</strong>) avec <strong>for</strong> + durée (<em>for more than 10 years</em>) : l'action a commencé dans le passé et continue aujourd'hui. <strong>know</strong> (know – knew – <strong>known</strong>) est un verbe d'état : il ne se met pas à la forme -ING, donc pas de <em>has been knowing</em>.",
      examples: ["I <strong>have known</strong> her for ages. <em>(Je la connais depuis des lustres.)</em>", "We<strong>'ve known</strong> each other since 2018. <em>(Nous nous connaissons depuis 2018.)</em>", "He <strong>has had</strong> this car for two years. <em>(Il a cette voiture depuis deux ans.)</em>"],
      trap: "<em>knows</em> : calque du présent français « il connaît… depuis ». <em>has been knowing</em> : verbe d'état, pas de -ING. <em>has knew / has knowed</em> : le participe passé est <em>known</em>. <em>knew</em> signifierait qu'il ne le connaît plus."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "He ___ (NEVER / TRY) sushi before last year.", answers: ["had never tried", "never tried"], explain: "<em>before last year</em> renvoie à un moment passé et terminé : le present perfect est impossible. On dit <strong>had never tried</strong> (past perfect) ou <strong>never tried</strong>.",
      rule: "<em>before last year</em> renvoie à une période <strong>terminée</strong> (elle s'arrête l'an dernier) : le present perfect, qui va jusqu'à maintenant, est impossible. On emploie le <strong>past perfect</strong> (<strong>had + participe passé</strong> : <em>had never tried</em>, antériorité par rapport à un moment passé) ou simplement le <strong>simple past</strong> (<em>never tried</em>). <em>never</em> se place avant le verbe, ou entre l'auxiliaire et le participe.",
      examples: ["He <strong>had never tried</strong> sushi before last year. <em>(Il n'avait jamais goûté de sushis avant l'an dernier.)</em>", "I <strong>had never seen</strong> snow before 2020. <em>(Je n'avais jamais vu la neige avant 2020.)</em>", "I <strong>have never tried</strong> sushi. <em>(Je n'ai jamais goûté de sushis — jusqu'à maintenant.)</em>"],
      trap: "<em>has never tried</em> : le present perfect va jusqu'au présent, incompatible avec un repère terminé comme <em>last year</em>. <em>didn't never try</em> : double négation interdite en anglais. <em>had tried never</em> : <em>never</em> se place entre <em>had</em> et le participe."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "He ___ (FINISH) his studies in 2022.", answers: ["finished"], explain: "Date précise et passée (in 2022) → simple past.",
      rule: "<strong>Simple past</strong> (base + <strong>-ED</strong> pour un verbe régulier) avec une date précise et terminée : <em>in 2022</em>. Dès que l'on donne le moment de l'action (in + année, last…, ago, yesterday), le present perfect est exclu.",
      examples: ["He <strong>finished</strong> his studies in 2022. <em>(Il a terminé ses études en 2022.)</em>", "I <strong>started</strong> at UTC in September. <em>(J'ai commencé à l'UTC en septembre.)</em>", "They <strong>got</strong> married in 2019. <em>(Ils se sont mariés en 2019.)</em>"],
      trap: "<em>has finished</em> : calque du passé composé « il a fini », impossible avec <em>in 2022</em>. <em>finish</em> : présent, alors que l'action est passée. <em>finised / finnished</em> : on ajoute simplement -ed à <em>finish</em>."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "They ___ (BREAK) their phone last year.", answers: ["broke"], explain: "<em>last year</em> → simple past ; break – <strong>broke</strong> – broken.",
      rule: "<strong>Simple past</strong> avec <em>last year</em> (période terminée). <strong>break</strong> est irrégulier : break – <strong>broke</strong> – broken. Le prétérit <em>broke</em> s'emploie seul ; <em>broken</em> est le participe passé (après have / has, ou comme adjectif : <em>a broken phone</em>).",
      examples: ["They <strong>broke</strong> their phone last year. <em>(Ils ont cassé leur téléphone l'an dernier.)</em>", "I <strong>broke</strong> my arm when I was ten. <em>(Je me suis cassé le bras à dix ans.)</em>", "My phone is <strong>broken</strong>. <em>(Mon téléphone est cassé — adjectif.)</em>"],
      trap: "<em>have broken</em> : present perfect impossible avec <em>last year</em>. <em>breaked</em> : break est irrégulier. <em>broken</em> seul : participe passé, il ne peut pas être le verbe principal sans <em>have</em>."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "She ___ (WORK) in this company for 6 months now.", answers: ["has worked", "has been working", "'s worked", "'s been working"], explain: "<em>for … now</em> : l'action dure encore → present perfect.",
      rule: "<strong>Present perfect</strong> (<strong>has + participe passé</strong>) ou <strong>present perfect continuous</strong> (<strong>has been + -ING</strong>) avec <strong>for</strong> + durée et <em>now</em> : elle a commencé il y a six mois et elle travaille toujours dans cette entreprise. La forme en -ING insiste sur la continuité de l'activité.",
      examples: ["She <strong>has worked</strong> here for six months. <em>(Elle travaille ici depuis six mois.)</em>", "I<strong>'ve been waiting</strong> for an hour. <em>(J'attends depuis une heure.)</em>", "We <strong>have been</strong> friends for years. <em>(Nous sommes amis depuis des années.)</em>"],
      trap: "<em>works / is working</em> : calque de « elle travaille depuis six mois » ; avec <em>for … now</em>, l'anglais exige le present perfect. <em>worked</em> : simple past = elle n'y travaille plus, ce qui contredit <em>now</em>. <em>have worked</em> : <em>she</em> prend <em>has</em>."
    },
    { type: "fill", source: "Exercice p. 10", prompt: "You ___ (LEARN) English since you started secondary school.", answers: ["have learned", "have learnt", "have been learning", "'ve learned", "'ve learnt"], explain: "<strong>since</strong> → present perfect.",
      rule: "<strong>Present perfect</strong> (<strong>have + participe passé</strong>, ou <strong>have been + -ING</strong>) avec <strong>since</strong> + point de départ : tu as commencé l'anglais au collège et tu l'apprends encore. Le participe de <em>learn</em> est <strong>learnt</strong> (britannique) ou <strong>learned</strong>. Le verbe après <em>since</em> reste au simple past (<em>since you started</em>).",
      examples: ["I<strong>'ve learnt</strong> a lot since I arrived. <em>(J'ai beaucoup appris depuis mon arrivée.)</em>", "She <strong>has been learning</strong> Spanish since 2021. <em>(Elle apprend l'espagnol depuis 2021.)</em>", "We <strong>have lived</strong> here since I was born. <em>(Nous habitons ici depuis ma naissance.)</em>"],
      trap: "<em>learn / are learning</em> : calque du présent français « tu apprends depuis ». <em>learned</em> seul (simple past) laisserait entendre que tu as arrêté. <em>has learned</em> : <em>you</em> prend <em>have</em>."
    },
    // --- For / since, gone / been, just/already/yet
    { type: "mcq", prompt: "I have been a vegetarian ___ 2015.", options: ["for", "since", "ago"], answer: 1, explain: "Point de départ (une date) → <strong>since</strong>.",
      rule: "<strong>since</strong> + <strong>point de départ</strong> (une date, un jour, un événement : <em>since 2015, since Monday, since I was a child</em>) ; <strong>for</strong> + <strong>durée</strong> (<em>for two years, for a week</em>). Avec le present perfect, les deux traduisent « depuis » quand l'action continue. <strong>ago</strong> (« il y a ») se place après une durée et va avec le simple past.",
      examples: ["I have been a vegetarian <strong>since</strong> 2015. <em>(Je suis végétarien depuis 2015.)</em>", "I have been a vegetarian <strong>for</strong> ten years. <em>(Je suis végétarien depuis dix ans.)</em>", "I became a vegetarian ten years <strong>ago</strong>. <em>(Je suis devenu végétarien il y a dix ans.)</em>"],
      whyWrong: ["<em>for</em> s'emploie avec une durée (<em>for ten years</em>) ; or <em>2015</em> est une date, donc un point de départ.", "", "<em>ago</em> (« il y a ») se place après une durée et s'emploie avec le simple past (<em>ten years ago</em>) ; <em>ago 2015</em> n'a pas de sens, et le present perfect l'exclut."],
      tip: "SINCE + Start (point de départ) ; FOR + durée."
    },
    { type: "mcq", prompt: "I haven't seen Joe ___ two years.", options: ["since", "for", "during"], answer: 1, explain: "Durée → <strong>for</strong>.",
      rule: "« depuis » + <strong>durée</strong> avec une action qui continue (ici : ne pas avoir vu Joe) → <strong>present perfect + for</strong> (<em>for two years, for a month</em>). <strong>since</strong> introduit un point de départ (<em>since 2023</em>), <strong>during</strong> signifie « pendant, au cours de » un événement ou une période nommée.",
      examples: ["I haven't seen him <strong>for</strong> two years. <em>(Je ne l'ai pas vu depuis deux ans.)</em>", "I haven't seen him <strong>since</strong> 2023. <em>(Je ne l'ai pas vu depuis 2023.)</em>", "I saw him <strong>during</strong> the holidays. <em>(Je l'ai vu pendant les vacances.)</em>"],
      whyWrong: ["<em>since</em> exige un point de départ (<em>since Christmas, since 2023</em>) ; <em>two years</em> est une durée. <em>since two years</em> est la faute typique des francophones (calque de « depuis deux ans »).", "", "<em>during</em> = « pendant, au cours de » (<em>during the holidays</em>) ; il ne traduit pas « depuis » et ne s'emploie pas avec un nombre d'années pour une situation qui dure jusqu'à maintenant."]
    },
    { type: "mcq", prompt: "Which sentence means the same as « I haven't seen Joe for 2 years »?", options: ["It's been 2 years since I last saw Joe.", "It's 2 years ago I saw Joe.", "I don't see Joe since 2 years."], answer: 0, explain: "Structure du cours : <strong>it's been + durée + since + simple past</strong>.",
      rule: "Deux tournures équivalentes : <strong>sujet + haven't + participe passé + for + durée</strong> (<em>I haven't seen Joe for 2 years</em>) = <strong>It's been + durée + since + sujet + (last) + simple past</strong> (<em>It's been 2 years since I last saw Joe</em>). Après <em>since</em>, on emploie le simple past car on renvoie au dernier moment, terminé, où on l'a vu.",
      examples: ["It<strong>'s been</strong> three months <strong>since</strong> I last <strong>called</strong> her. <em>(Ça fait trois mois que je ne l'ai pas appelée.)</em>", "I <strong>haven't called</strong> her <strong>for</strong> three months. <em>(Je ne l'ai pas appelée depuis trois mois.)</em>", "It<strong>'s been</strong> ages <strong>since</strong> we <strong>met</strong>. <em>(Ça fait une éternité qu'on ne s'est pas vus.)</em>"],
      whyWrong: ["", "<em>It's 2 years ago I saw Joe</em> est un calque de « ça fait deux ans que… » : <em>ago</em> ne se combine pas avec <em>it's</em>. On dit <em>It's been 2 years since I saw Joe</em> ou <em>I saw Joe 2 years ago</em>.", "Double faute : présent (<em>don't see</em>) au lieu du present perfect pour une situation qui dure jusqu'à maintenant, et <em>since</em> + durée au lieu de <em>for</em> (calque de « depuis deux ans »)."]
    },
    { type: "mcq", prompt: "Paul isn't here. He ___ to Italy for the summer.", options: ["has been", "has gone", "went"], answer: 1, explain: "<strong>has gone to</strong> = il y est encore (ou en route).",
      rule: "<strong>has gone to</strong> + lieu = il est parti là-bas et il y est encore (ou en route) : c'est pour cela qu'il n'est pas ici. <strong>has been to</strong> + lieu = il y est allé <em>et il est revenu</em> (expérience). Le simple past <em>went</em> raconte un fait passé daté, sans faire le lien avec la situation présente.",
      examples: ["She<strong>'s gone</strong> to the library; she'll be back at six. <em>(Elle est partie à la bibliothèque ; elle revient à 18 h.)</em>", "Where's Tom? He<strong>'s gone</strong> home. <em>(Où est Tom ? Il est rentré chez lui.)</em>", "I<strong>'ve been</strong> to London three times. <em>(Je suis allé trois fois à Londres.)</em>"],
      whyWrong: ["<em>has been to Italy</em> signifie qu'il y est allé et qu'il en est revenu : cela contredit <em>Paul isn't here</em>.", "", "<em>went</em> (simple past) raconte une action terminée, coupée du présent, et appellerait un repère passé (<em>last week</em>) ; pour expliquer son absence actuelle, on emploie le present perfect <em>has gone</em>."],
      tip: "gone = parti (pas encore revenu) ; been = allé et revenu."
    },
    { type: "mcq", prompt: "Paul knows Rome very well: he ___ to Italy many times.", options: ["has gone", "has been", "is going"], answer: 1, explain: "<strong>has been to</strong> = il y est allé et il est revenu.",
      rule: "<strong>has been to</strong> + lieu (present perfect d'expérience) = il y est allé et il est revenu, ici plusieurs fois (<em>many times</em>) au cours de sa vie : cela explique qu'il connaisse bien Rome. <strong>has gone to</strong> signifierait qu'il est là-bas en ce moment.",
      examples: ["He<strong>'s been</strong> to Italy many times. <em>(Il est allé en Italie de nombreuses fois.)</em>", "Have you ever <strong>been</strong> to Scotland? <em>(Es-tu déjà allé en Écosse ?)</em>", "She<strong>'s gone</strong> to Italy. <em>(Elle est partie en Italie — elle y est encore.)</em>"],
      whyWrong: ["<em>has gone to</em> signifie qu'il est parti et qu'il est encore là-bas ; on ne peut pas « être parti sans revenir » plusieurs fois (<em>many times</em>).", "", "<em>is going</em> (present continuous) décrit un départ en cours ou prévu, pas une expérience accumulée ; cela n'explique pas qu'il connaisse bien Rome."]
    },
    { type: "mcq", prompt: "Have you finished your homework ___?", options: ["already", "yet", "just"], answer: 1, explain: "<strong>yet</strong> (jusqu'à maintenant) se place en fin de phrase, dans les questions et les négations.",
      rule: "Avec le present perfect : <strong>yet</strong> = « déjà ? » (questions) ou « pas encore » (négations), placé <strong>en fin de phrase</strong> ; <strong>already</strong> = « déjà » (plus tôt que prévu), surtout à l'affirmatif, entre <em>have</em> et le participe ; <strong>just</strong> = « venir de », lui aussi entre <em>have</em> et le participe.",
      examples: ["<strong>Have</strong> you <strong>eaten yet</strong>? <em>(Tu as déjà mangé ?)</em>", "I <strong>haven't</strong> finished <strong>yet</strong>. <em>(Je n'ai pas encore fini.)</em>", "She<strong>'s already left</strong>. <em>(Elle est déjà partie.)</em>"],
      whyWrong: ["<em>already</em> s'emploie surtout à l'affirmatif (<em>I've already finished</em>) ; en fin de question, <em>Have you finished already?</em> exprime la surprise (« Quoi, déjà ? »), ce n'est pas la question neutre attendue.", "", "<em>just</em> (« venir de ») se place entre l'auxiliaire et le participe (<em>Have you just finished?</em>), jamais en fin de phrase."]
    },
    { type: "mcq", prompt: "Tom has lost his key. This means…", options: ["Tom had his key yesterday and found it.", "Tom doesn't have his key now.", "Tom lost his key a long time ago and it doesn't matter."], answer: 1, explain: "Le present perfect fait le <strong>lien avec maintenant</strong> : il ne l'a toujours pas.",
      rule: "Le <strong>present perfect</strong> (<strong>has + participe passé</strong> : lose – lost – <strong>lost</strong>) exprime une action passée dont le <strong>résultat est visible maintenant</strong> : il a perdu sa clé et, en ce moment, il ne l'a toujours pas. Le simple past (<em>Tom lost his key</em>) raconterait seulement l'événement passé, sans dire s'il l'a retrouvée.",
      examples: ["I<strong>'ve lost</strong> my phone. Can you call it? <em>(J'ai perdu mon téléphone. Tu peux l'appeler ?)</em>", "She<strong>'s broken</strong> her leg, so she can't walk. <em>(Elle s'est cassé la jambe, donc elle ne peut pas marcher.)</em>", "I <strong>lost</strong> my phone last week, but I found it. <em>(J'ai perdu mon téléphone la semaine dernière, mais je l'ai retrouvé.)</em>"],
      whyWrong: ["S'il avait retrouvé sa clé, la perte n'aurait plus de conséquence au présent : on dirait au simple past <em>Tom lost his key yesterday but found it</em>.", "", "Le present perfect insiste au contraire sur la conséquence actuelle ; une perte ancienne et sans importance se raconterait au simple past (<em>He lost his key years ago</em>)."]
    },
    { type: "mcq", prompt: "Choose the correct sentence.", options: ["She doesn't swims every day.", "She don't swim every day.", "She doesn't swim every day."], answer: 2, explain: "DOES porte le -s, le verbe reste à l'infinitif sans TO.",
      rule: "Present simple négatif : <strong>don't</strong> (I, you, we, they) / <strong>doesn't</strong> (he, she, it) <strong>+ base verbale</strong>. La marque de 3e personne (-s) passe sur l'auxiliaire <em>does</em> : le verbe lexical reste à l'infinitif sans <em>to</em>.",
      examples: ["He <strong>doesn't eat</strong> meat. <em>(Il ne mange pas de viande.)</em>", "They <strong>don't live</strong> here. <em>(Ils n'habitent pas ici.)</em>", "<strong>Does</strong> she <strong>swim</strong> every day? <em>(Elle nage tous les jours ?)</em>"],
      whyWrong: ["Double marque de 3e personne : le -s est déjà porté par <em>does</em>, donc <em>swim</em> doit rester à la base (pas <em>swims</em>).", "<em>don't</em> s'emploie avec I / you / we / they ; avec <em>she</em>, il faut <em>doesn't</em> (on entend parfois <em>she don't</em> à l'oral familier, mais c'est fautif en anglais standard).", ""],
      tip: "Un seul -s par phrase : soit sur le verbe (<em>she swims</em>), soit sur l'auxiliaire (<em>she doesn't swim</em>)."
    },
    { type: "mcq", prompt: "Choose the correct question.", options: ["Do you are happy?", "Are you happy?", "Does you be happy?"], answer: 1, explain: "Avec TO BE, pas d'auxiliaire DO.",
      rule: "<strong>TO BE</strong> n'utilise jamais l'auxiliaire DO : pour poser une question, on inverse simplement le sujet et <em>be</em> (<strong>Are you…? / Is she…?</strong>) ; à la négation, on ajoute <em>not</em> (<em>I am not happy</em>). DO sert aux autres verbes : <em>Do you like…?</em>",
      examples: ["<strong>Are</strong> you tired? <em>(Tu es fatigué ?)</em>", "<strong>Is</strong> he a student? <em>(Il est étudiant ?)</em>", "She <strong>isn't</strong> ready. <em>(Elle n'est pas prête.)</em>"],
      whyWrong: ["On ne combine pas <em>do</em> et <em>be</em> : avec <em>be</em>, l'inversion suffit (<em>Are you…?</em>). Le français « est-ce que tu es » pousse à ajouter un auxiliaire inutile.", "", "Double erreur : <em>do</em> est impossible avec <em>be</em>, et <em>does</em> ne s'emploie de toute façon qu'avec he / she / it, pas avec <em>you</em>."]
    },
    { type: "mcq", prompt: "What ___ he not enjoy at the party yesterday?", options: ["does", "did", "has"], answer: 1, explain: "<em>yesterday</em> → simple past : What <strong>did</strong> he not enjoy?",
      rule: "Question au <strong>simple past</strong> : <strong>(mot interrogatif) + did + sujet + (not) + base verbale</strong>. <em>yesterday</em> situe l'action dans un passé terminé. Le verbe <em>enjoy</em> reste à la base car <em>did</em> porte déjà la marque du passé.",
      examples: ["What <strong>did</strong> you <strong>do</strong> yesterday? <em>(Qu'as-tu fait hier ?)</em>", "Why <strong>didn't</strong> he <strong>come</strong>? <em>(Pourquoi n'est-il pas venu ?)</em>", "<strong>Did</strong> she <strong>enjoy</strong> the film? <em>(Le film lui a plu ?)</em>"],
      whyWrong: ["<em>does</em> est l'auxiliaire du present simple ; il est incompatible avec <em>yesterday</em>.", "", "<em>has</em> forme le present perfect (et exigerait le participe <em>enjoyed</em>) ; or le present perfect est exclu avec un repère terminé comme <em>yesterday</em>."]
    },
    // --- Irregular verbs
    { type: "fill", prompt: "Past participle of <strong>choose</strong>?", answers: ["chosen"], explain: "choose – chose – <strong>chosen</strong>",
      rule: "<strong>choose</strong> (choisir) est irrégulier : choose – <strong>chose</strong> – <strong>chosen</strong>. Le <strong>participe passé</strong> (3e colonne) s'emploie après <em>have / has</em> (present perfect) et au passif (<em>be</em> + participe) ; le prétérit (2e colonne) s'emploie seul au simple past.",
      examples: ["I <strong>have chosen</strong> my courses. <em>(J'ai choisi mes cours.)</em>", "She <strong>was chosen</strong> as captain. <em>(Elle a été choisie comme capitaine.)</em>", "We <strong>chose</strong> the red one. <em>(Nous avons choisi le rouge.)</em>"],
      trap: "<em>choosed</em> : régularisation fautive en -ED. <em>chose</em> : c'est le prétérit (2e colonne), pas le participe. <em>choosen</em> : un seul <em>o</em> dans <em>chosen</em>.",
      tip: "Le participe se construit sur le prétérit : chose → chos<strong>en</strong> (comme froze → frozen, stole → stolen)."
    },
    { type: "fill", prompt: "Simple past of <strong>bring</strong>?", answers: ["brought"], explain: "bring – <strong>brought</strong> – brought",
      rule: "<strong>bring</strong> (apporter, amener) est irrégulier : bring – <strong>brought</strong> – brought ; prétérit et participe sont identiques. Ne pas confondre avec <strong>buy</strong> – bought – bought (acheter).",
      examples: ["She <strong>brought</strong> a cake to the party. <em>(Elle a apporté un gâteau à la fête.)</em>", "Have you <strong>brought</strong> your passport? <em>(Tu as apporté ton passeport ?)</em>", "I <strong>bought</strong> a new bike. <em>(J'ai acheté un nouveau vélo — verbe buy.)</em>"],
      trap: "<em>bringed</em> : bring est irrégulier. <em>brang / brung</em> : fausse analogie avec ring – rang – rung ou sing – sang – sung. <em>bought</em> : prétérit de <em>buy</em> (acheter), confusion très fréquente.",
      tip: "b<strong>r</strong>ing → b<strong>r</strong>ought ; buy → bought (pas de r)."
    },
    { type: "fill", prompt: "Simple past of <strong>catch</strong>?", answers: ["caught"], explain: "catch – <strong>caught</strong> – caught",
      rule: "<strong>catch</strong> (attraper ; prendre un bus, un train) est irrégulier : catch – <strong>caught</strong> – caught. Il appartient à la famille prononcée /ɔːt/ : bring – brought, buy – bought, think – thought, teach – taught.",
      examples: ["He <strong>caught</strong> the ball. <em>(Il a attrapé la balle.)</em>", "I <strong>caught</strong> the 8 o'clock train. <em>(J'ai pris le train de 8 h.)</em>", "She <strong>has caught</strong> a cold. <em>(Elle a attrapé un rhume.)</em>"],
      trap: "<em>catched</em> : catch est irrégulier. <em>cought / caugth</em> : orthographe, c'est <em>c-a-u-g-h-t</em>, avec <em>au</em> comme dans <em>taught</em>."
    },
    { type: "fill", prompt: "Past participle of <strong>fly</strong>?", answers: ["flown"], explain: "fly – flew – <strong>flown</strong>",
      rule: "<strong>fly</strong> (voler, prendre l'avion) : fly – <strong>flew</strong> – <strong>flown</strong>. Le participe passé <em>flown</em> s'emploie après <em>have / has</em> : <em>I have flown</em>. Le prétérit <em>flew</em> s'emploie seul au simple past.",
      examples: ["I <strong>have</strong> never <strong>flown</strong> business class. <em>(Je n'ai jamais voyagé en classe affaires.)</em>", "The birds <strong>have flown</strong> south. <em>(Les oiseaux sont partis vers le sud.)</em>", "We <strong>flew</strong> to Rome. <em>(Nous sommes allés à Rome en avion.)</em>"],
      trap: "<em>flew</em> : c'est le prétérit (2e colonne), pas le participe. <em>flied / flyed</em> : fly est irrégulier. <em>flowed</em> : passé de <em>flow</em> (couler), un autre verbe.",
      tip: "Même modèle que grow – grew – grown, throw – threw – thrown, know – knew – known."
    },
    { type: "fill", prompt: "Past participle of <strong>forget</strong>?", answers: ["forgotten"], explain: "forget – forgot – <strong>forgotten</strong>",
      rule: "<strong>forget</strong> (oublier) : forget – <strong>forgot</strong> – <strong>forgotten</strong> (forme britannique du participe). On l'emploie après have / has : <em>I have forgotten</em>. Attention au doublement du <strong>t</strong> devant <em>-en</em>.",
      examples: ["I<strong>'ve forgotten</strong> his name. <em>(J'ai oublié son nom.)</em>", "Don't worry, it's <strong>forgotten</strong>. <em>(Ne t'inquiète pas, c'est oublié.)</em>", "She <strong>forgot</strong> her keys yesterday. <em>(Elle a oublié ses clés hier.)</em>"],
      trap: "<em>forgot</em> : c'est le prétérit (2e colonne). <em>forgeted</em> : forget est irrégulier. <em>forgoten</em> : il faut deux <em>t</em> (forgo<strong>tt</strong>en, comme <em>written</em>)."
    },
    { type: "fill", prompt: "Simple past of <strong>seek</strong>?", answers: ["sought"], explain: "seek – <strong>sought</strong> – sought",
      rule: "<strong>seek</strong> (chercher, rechercher — registre soutenu : <em>seek advice, job seekers</em>) : seek – <strong>sought</strong> – sought. Prétérit et participe sont identiques et se prononcent /sɔːt/, comme <em>thought, bought</em>.",
      examples: ["She <strong>sought</strong> help from her tutor. <em>(Elle a demandé de l'aide à son tuteur.)</em>", "They <strong>have sought</strong> a solution for years. <em>(Ils cherchent une solution depuis des années.)</em>"],
      trap: "<em>seeked</em> : seek est irrégulier. <em>saught</em> : confusion avec <em>caught / taught</em> ; ici c'est <em>-ought</em>, comme <em>bought, thought</em>. Ne pas confondre avec <em>see – saw – seen</em> (voir)."
    },
    { type: "fill", prompt: "Past participle of <strong>drink</strong>?", answers: ["drunk"], explain: "drink – drank – <strong>drunk</strong>",
      rule: "<strong>drink</strong> (boire) suit l'alternance <strong>i – a – u</strong> : drink – drank – <strong>drunk</strong>. Le participe <em>drunk</em> s'emploie après have / has ; il sert aussi d'adjectif (« ivre »).",
      examples: ["I <strong>have</strong> already <strong>drunk</strong> two coffees. <em>(J'ai déjà bu deux cafés.)</em>", "He <strong>drank</strong> a glass of water. <em>(Il a bu un verre d'eau.)</em>"],
      trap: "<em>drank</em> : c'est le prétérit (2e colonne). <em>drinked</em> : drink est irrégulier. <em>drunken</em> : adjectif placé devant un nom (<em>a drunken man</em>), pas le participe.",
      tip: "i – a – u : drink / drank / drunk, swim / swam / swum, begin / began / begun, ring / rang / rung."
    },
    { type: "fill", prompt: "Simple past of <strong>lie</strong> (être allongé)?", answers: ["lay"], explain: "lie – <strong>lay</strong> – lain (à ne pas confondre avec lay – laid – laid).",
      rule: "<strong>lie</strong> (être allongé, se trouver) est irrégulier et intransitif : lie – <strong>lay</strong> – lain. Ne pas le confondre avec <strong>lay</strong> (poser, étendre <em>quelque chose</em>, transitif) : lay – laid – laid, ni avec <strong>lie</strong> (mentir), régulier : lie – lied – lied.",
      examples: ["She <strong>lay</strong> on the beach all day. <em>(Elle est restée allongée sur la plage toute la journée.)</em>", "He <strong>laid</strong> the book on the table. <em>(Il a posé le livre sur la table.)</em>", "He <strong>lied</strong> to me. <em>(Il m'a menti.)</em>"],
      trap: "<em>lied</em> : passé de <em>lie</em> au sens de « mentir », un autre verbe. <em>laid</em> : passé de <em>lay</em> (poser quelque chose). <em>lain</em> : participe passé, pas prétérit.",
      tip: "Le prétérit de <em>lie</em> (être allongé) a la même forme que le verbe <em>lay</em> (poser) : c'est tout le piège."
    },
    { type: "fill", prompt: "Past participle of <strong>tear</strong>?", answers: ["torn"], explain: "tear – tore – <strong>torn</strong>",
      rule: "<strong>tear</strong> (déchirer, prononcé /teə/) : tear – tore – <strong>torn</strong>, sur le même modèle que <strong>wear – wore – worn</strong>. Le participe <em>torn</em> s'emploie après have / has et comme adjectif (<em>torn jeans</em>). Le nom <em>tear</em> /tɪə/ (larme) est un autre mot.",
      examples: ["I<strong>'ve torn</strong> my jacket. <em>(J'ai déchiré ma veste.)</em>", "The page <strong>was torn</strong>. <em>(La page était déchirée.)</em>", "She <strong>tore</strong> up the letter. <em>(Elle a déchiré la lettre.)</em>"],
      trap: "<em>tore</em> : c'est le prétérit (2e colonne). <em>teared</em> : tear est irrégulier. <em>torned</em> : le participe ne prend pas de -ED.",
      tip: "tear – tore – torn rime avec wear – wore – worn."
    },
    { type: "fill", prompt: "Simple past of <strong>think</strong>?", answers: ["thought"], explain: "think – <strong>thought</strong> – thought",
      rule: "<strong>think</strong> (penser, croire) : think – <strong>thought</strong> – thought, prononcé /θɔːt/. Prétérit et participe sont identiques. Famille en <em>-ought</em> : bring – brought, buy – bought, seek – sought, fight – fought.",
      examples: ["I <strong>thought</strong> you were in London. <em>(Je pensais que tu étais à Londres.)</em>", "Have you <strong>thought</strong> about it? <em>(Tu y as réfléchi ?)</em>"],
      trap: "<em>thinked</em> : think est irrégulier. <em>thougt / tought</em> : orthographe, c'est <em>th-ought</em>. Ne pas confondre avec <em>though</em> (pourtant) ou <em>through</em> (à travers)."
    },
    { type: "fill", prompt: "Past participle of <strong>ride</strong>?", answers: ["ridden"], explain: "ride – rode – <strong>ridden</strong>",
      rule: "<strong>ride</strong> (monter à vélo, à cheval, à moto) : ride – rode – <strong>ridden</strong>. Le participe a un <strong>i</strong> bref et deux <strong>d</strong>, comme <em>write – wrote – written</em> ou <em>hide – hid – hidden</em>. Il s'emploie après have / has.",
      examples: ["Have you ever <strong>ridden</strong> a horse? <em>(Es-tu déjà monté à cheval ?)</em>", "She <strong>rode</strong> her bike to campus. <em>(Elle est allée au campus à vélo.)</em>"],
      trap: "<em>rode</em> : c'est le prétérit (2e colonne). <em>rided</em> : ride est irrégulier. <em>riden</em> : il faut deux <em>d</em> (ri<strong>dd</strong>en).",
      tip: "ride / rode / ridden = write / wrote / written."
    },
    { type: "fill", prompt: "Simple past of <strong>lead</strong>?", answers: ["led"], explain: "lead – <strong>led</strong> – led",
      rule: "<strong>lead</strong> /liːd/ (mener, diriger, conduire à) : lead – <strong>led</strong> – led /led/. Prétérit et participe sont identiques et s'écrivent avec un seul <em>e</em>. Le nom <em>lead</em> /led/ (le plomb) s'écrit comme le verbe mais n'a rien à voir.",
      examples: ["She <strong>led</strong> the team to victory. <em>(Elle a mené l'équipe à la victoire.)</em>", "This road <strong>led</strong> us to the village. <em>(Cette route nous a menés au village.)</em>"],
      trap: "<em>leaded</em> : lead est irrégulier. <em>lead</em> au passé : on écrit <em>led</em>, même si le nom <em>lead</em> (plomb) se prononce aussi /led/. Ne pas confondre avec <em>let</em> (laisser) ni <em>lend – lent</em> (prêter)."
    },
    { type: "fill", prompt: "Past participle of <strong>rise</strong>?", answers: ["risen"], explain: "rise – rose – <strong>risen</strong>",
      rule: "<strong>rise</strong> (se lever, monter, augmenter : intransitif) : rise – rose – <strong>risen</strong> /ˈrɪzn/. Ne pas le confondre avec <strong>raise</strong> (lever, augmenter <em>quelque chose</em> : transitif et régulier, raise – raised – raised).",
      examples: ["Prices <strong>have risen</strong> by 5%. <em>(Les prix ont augmenté de 5 %.)</em>", "The sun <strong>rose</strong> at six. <em>(Le soleil s'est levé à 6 h.)</em>", "They <strong>raised</strong> the price. <em>(Ils ont augmenté le prix — raise, avec complément.)</em>"],
      trap: "<em>rose</em> : c'est le prétérit (2e colonne). <em>rised</em> : rise est irrégulier. <em>raised</em> : participe de <em>raise</em>, qui exige un complément (on augmente <em>quelque chose</em>)."
    },
    { type: "fill", prompt: "Simple past of <strong>deal</strong>?", answers: ["dealt"], explain: "deal – <strong>dealt</strong> – dealt",
      rule: "<strong>deal</strong> (traiter, gérer, distribuer ; <em>deal with</em> = s'occuper de, gérer) : deal – <strong>dealt</strong> – dealt, prononcé /delt/ avec une voyelle brève. Même modèle que mean – meant, feel – felt, dream – dreamt.",
      examples: ["She <strong>dealt with</strong> the problem quickly. <em>(Elle a réglé le problème rapidement.)</em>", "I <strong>have</strong> already <strong>dealt with</strong> it. <em>(Je m'en suis déjà occupé.)</em>"],
      trap: "<em>dealed</em> : deal est irrégulier. <em>delt</em> : orthographe, on garde le <em>ea</em> de la base : <em>d-ea-l-t</em>."
    },
    { type: "fill", prompt: "Past participle of <strong>begin</strong>?", answers: ["begun"], explain: "begin – began – <strong>begun</strong>",
      rule: "<strong>begin</strong> (commencer) suit l'alternance <strong>i – a – u</strong> : begin – began – <strong>begun</strong>. Le participe <em>begun</em> s'emploie après have / has (<em>The lesson has begun</em>) ; le prétérit <em>began</em> s'emploie seul.",
      examples: ["The film <strong>has</strong> already <strong>begun</strong>. <em>(Le film a déjà commencé.)</em>", "It <strong>began</strong> to rain. <em>(Il a commencé à pleuvoir.)</em>"],
      trap: "<em>began</em> : c'est le prétérit (2e colonne). <em>beginned / begined</em> : begin est irrégulier. <em>begunn</em> : un seul <em>n</em> au participe.",
      tip: "i – a – u : begin / began / begun, swim / swam / swum, drink / drank / drunk."
    },
    // --- Play / do / go
    { type: "mcq", prompt: "I ___ the piano every evening.", options: ["play", "do", "go"], answer: 0, explain: "<strong>play + THE + instrument</strong>.",
      rule: "Pour un <strong>instrument de musique</strong> : <strong>play + the + instrument</strong> (<em>play the piano, the guitar, the violin</em>). Pour une activité comme le yoga : <strong>do</strong> + activité ; pour une activité exprimée par un verbe : <strong>go</strong> + verbe-ING (<em>go swimming</em>). « Jouer <em>du</em> piano » se traduit donc par <em>play the piano</em>.",
      examples: ["She <strong>plays the</strong> violin. <em>(Elle joue du violon.)</em>", "He <strong>plays the</strong> drums in a band. <em>(Il joue de la batterie dans un groupe.)</em>", "I <strong>play the</strong> guitar every day. <em>(Je joue de la guitare tous les jours.)</em>"],
      whyWrong: ["", "<em>do</em> s'emploie avec des activités comme <em>yoga, sport, drama, art</em>, jamais avec un instrument : <em>do the piano</em> n'existe pas.", "<em>go</em> s'emploie avec un verbe en -ING (<em>go swimming</em>) ou un lieu (<em>go to the gym</em>) ; <em>go the piano</em> n'a pas de sens."]
    },
    { type: "mcq", prompt: "She ___ yoga twice a week.", options: ["plays", "does", "goes"], answer: 1, explain: "<strong>do + activité</strong> (yoga, gymnastics, fitness, drama…).",
      rule: "<strong>do + activité</strong> pour les activités physiques ou artistiques qui ne sont ni des sports de compétition, ni exprimées par un verbe en -ING : <em>do yoga, do sport, do exercise, do gymnastics, do fitness, do drama, do art</em>. Au present simple, 3e personne : <strong>does</strong>.",
      examples: ["I <strong>do</strong> yoga on Sundays. <em>(Je fais du yoga le dimanche.)</em>", "He <strong>does</strong> gymnastics. <em>(Il fait de la gymnastique.)</em>", "We <strong>do</strong> drama at school. <em>(Nous faisons du théâtre à l'école.)</em>"],
      whyWrong: ["<em>play</em> s'emploie pour les sports de compétition et les jeux (<em>play tennis</em>) et pour les instruments (<em>play the piano</em>), pas pour le yoga.", "", "<em>go</em> se construit avec un verbe en -ING (<em>go swimming, go running</em>) ; <em>yoga</em> est un nom, donc <em>goes yoga</em> est impossible (<em>goes to yoga</em> voudrait dire « va au cours de yoga »)."],
      tip: "Activité sans ballon ni -ING → DO (do yoga, do sport)."
    },
    { type: "mcq", prompt: "We ___ climbing in the Alps last summer.", options: ["did", "played", "went"], answer: 2, explain: "<strong>go + verbe-ING</strong> : go climbing, swimming, cycling…",
      rule: "<strong>go + verbe-ING</strong> pour les activités de loisir exprimées par un verbe : <em>go climbing, go swimming, go running, go cycling, go skiing</em>. Ici <em>last summer</em> impose le simple past : go – <strong>went</strong> – gone. Dans <em>climbing</em>, le <strong>b</strong> ne se prononce pas.",
      examples: ["We <strong>went skiing</strong> in February. <em>(Nous sommes allés skier en février.)</em>", "Let's <strong>go swimming</strong>! <em>(Allons nager !)</em>", "She <strong>goes running</strong> every morning. <em>(Elle court tous les matins.)</em>"],
      whyWrong: ["<em>do</em> s'emploie avec des noms d'activités (<em>do yoga</em>) ; avec un verbe en -ING de loisir, l'anglais utilise <em>go</em> : <em>did climbing</em> est un calque de « faire de l'escalade ».", "<em>play</em> est réservé aux sports de compétition, aux jeux (<em>play football</em>) et aux instruments ; on ne « joue » pas à l'escalade.", ""]
    },
    { type: "mcq", prompt: "Which one is correct?", options: ["play guitar", "play the guitar", "do the guitar"], answer: 1, explain: "Instrument → <strong>play the</strong> guitar.",
      rule: "Avec un <strong>instrument</strong>, on emploie <strong>play + the</strong> + instrument : <em>play the guitar, play the piano, play the drums</em>. Sans article, <em>play</em> + nom désigne un sport (<em>play tennis</em>). <em>do</em> ne s'emploie jamais avec un instrument.",
      examples: ["He <strong>plays the</strong> guitar very well. <em>(Il joue très bien de la guitare.)</em>", "Can you <strong>play the</strong> piano? <em>(Tu sais jouer du piano ?)</em>"],
      whyWrong: ["Il manque l'article : avec un instrument, l'anglais britannique exige <strong>the</strong> (<em>play the guitar</em>). Sans article, <em>play</em> + nom s'emploie pour les sports.", "", "<em>do</em> ne s'emploie jamais avec un instrument : on <em>joue</em> d'un instrument → <em>play the guitar</em>."],
      tip: "Instrument → THE ; sport → pas de THE."
    },
    { type: "mcq", prompt: "Which one is correct?", options: ["play the tennis", "play tennis", "do tennis"], answer: 1, explain: "Sport → <strong>play</strong> + sport, sans THE.",
      rule: "Pour un <strong>sport</strong> de compétition (ballon, balle, raquette) : <strong>play + sport, sans article</strong> (<em>play tennis, play football, play rugby</em>). L'article <em>the</em> est réservé aux instruments (<em>play the piano</em>), et <em>do</em> à des activités comme le yoga ou la gymnastique.",
      examples: ["They <strong>play football</strong> on Saturdays. <em>(Ils jouent au foot le samedi.)</em>", "Do you <strong>play basketball</strong>? <em>(Tu joues au basket ?)</em>"],
      whyWrong: ["<em>the</em> s'emploie avec les instruments, pas avec les sports : <em>play the tennis</em> est un calque de « jouer <em>au</em> tennis ».", "", "<em>do</em> s'emploie avec des activités comme <em>yoga, gymnastics, exercise</em> ; pour un sport de raquette ou de ballon, on dit <em>play</em>."]
    },
    // --- Image structure
    { type: "mcq", prompt: "« À l'arrière-plan » se dit…", options: ["in the foreground", "in the background", "behind the front"], answer: 1, explain: "foreground = premier plan ≠ <strong>background</strong> = arrière-plan.",
      rule: "Pour situer les éléments d'une image en profondeur : <strong>in the foreground</strong> = au premier plan (le plus près de celui qui regarde), <strong>in the background</strong> = à l'arrière-plan (le plus loin). On emploie toujours la préposition <strong>in</strong> et l'article <strong>the</strong>.",
      examples: ["<strong>In the background</strong>, there are mountains. <em>(À l'arrière-plan, il y a des montagnes.)</em>", "<strong>In the foreground</strong>, a child is playing. <em>(Au premier plan, un enfant joue.)</em>"],
      whyWrong: ["<em>in the foreground</em> signifie l'inverse : au premier plan, tout près du spectateur.", "", "<em>behind the front</em> n'est pas une expression anglaise ; <em>behind</em> (derrière) situe un objet par rapport à un autre (<em>behind the car</em>), il ne désigne pas un plan de l'image."],
      tip: "<em>fore-</em> = avant (comme <em>forehead</em>, le front) ; <em>back</em> = arrière."
    },
    { type: "mcq", prompt: "« En haut de l'image » se dit…", options: ["at the top", "on the top side", "in the upper side"], answer: 0, explain: "<strong>at the top</strong> / in the upper part.",
      rule: "« En haut de l'image » : <strong>at the top</strong> (of the picture) ou <strong>in the upper part</strong>. À l'inverse, « en bas » : <strong>at the bottom</strong> ou <strong>in the lower part</strong>. Les prépositions sont figées : <em>at</em> the top, <em>in</em> the upper part.",
      examples: ["<strong>At the top</strong> of the picture, you can see a bridge. <em>(En haut de l'image, on voit un pont.)</em>", "<strong>At the bottom</strong>, there is a signature. <em>(En bas, il y a une signature.)</em>"],
      whyWrong: ["", "<em>on the top side</em> n'est pas l'expression consacrée ; <em>on top of</em> signifie « sur, posé sur » (<em>on top of the table</em>), pas « en haut de l'image ».", "<em>side</em> désigne un côté (gauche ou droite) ; avec <em>upper</em>, on dit <em>in the upper <strong>part</strong></em>."]
    },
    { type: "mcq", prompt: "« Sur la gauche » se dit…", options: ["on the left-hand side", "at the left hand", "in the left part side"], answer: 0, explain: "<strong>on the left-hand side</strong> / on the left.",
      rule: "« Sur la gauche, à gauche » : <strong>on the left-hand side</strong> ou <strong>on the left</strong> (de même <em>on the right-hand side / on the right</em>). La préposition est <strong>on</strong>, et <em>left-hand</em> prend un trait d'union devant <em>side</em>.",
      examples: ["<strong>On the left-hand side</strong>, a woman is reading. <em>(Sur la gauche, une femme lit.)</em>", "The bus is <strong>on the right</strong>. <em>(Le bus est à droite.)</em>"],
      whyWrong: ["", "<em>at the left hand</em> signifie littéralement « à la main gauche » ; il faut la préposition <em>on</em> et le nom <em>side</em>.", "<em>in the left part side</em> mélange deux expressions (<em>part</em> et <em>side</em>) avec la mauvaise préposition : on dit <em>on the left-hand side</em>."]
    },
    // --- Rhymes (prononciation p. 7)
    { type: "mcq", source: "Prononciation p. 7", prompt: "Rhyme: « The people queued … »", options: ["to buy the food.", "was never found.", "until she coughed."], answer: 0, explain: "queued /kjuːd/ – food /fuːd/.",
      rule: "Deux mots riment quand leur <strong>dernière voyelle accentuée et les sons qui suivent</strong> sont identiques, quelle que soit l'orthographe. <em>queued</em> se prononce /kjuːd/ : après une voyelle, le -ED se prononce /d/, donc la fin est /uːd/, exactement comme <em>food</em> /fuːd/.",
      examples: ["She <strong>queued</strong> /kjuːd/ for an hour. <em>(Elle a fait la queue pendant une heure.)</em>", "The <strong>food</strong> /fuːd/ was good. <em>(La nourriture était bonne.)</em>", "I'm in a good <strong>mood</strong> /muːd/. <em>(Je suis de bonne humeur.)</em>"],
      whyWrong: ["", "<em>found</em> /faʊnd/ contient la diphtongue /aʊ/ et un /n/ : il rime avec <em>drowned</em>, pas avec <em>queued</em> /uːd/.", "<em>coughed</em> /kɒft/ se termine par /ɒft/ (le -ED se prononce /t/ après /f/) : aucun rapport avec /uːd/."],
      tip: "En anglais, la rime se vérifie à l'oreille, pas à l'orthographe : <em>queued</em> / <em>food</em>."
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "Rhyme: « The thing you missed … »", options: ["was nearly lost.", "was on the list.", "are on the board."], answer: 1, explain: "missed /mɪst/ – list /lɪst/.",
      rule: "<em>missed</em> se prononce /mɪst/ : après le son sourd /s/, le -ED se prononce /t/ et n'ajoute pas de syllabe. La fin /ɪst/ rime donc avec <em>list</em> /lɪst/.",
      examples: ["I <strong>missed</strong> /mɪst/ the bus. <em>(J'ai raté le bus.)</em>", "He <strong>kissed</strong> /kɪst/ her. <em>(Il l'a embrassée.)</em>", "It's on the <strong>list</strong> /lɪst/. <em>(C'est sur la liste.)</em>"],
      whyWrong: ["<em>lost</em> /lɒst/ a la voyelle /ɒ/ (comme <em>hot</em>), pas /ɪ/ : /lɒst/ ne rime pas avec /mɪst/.", "", "<em>board</em> /bɔːd/ se termine par /ɔːd/ : ni la voyelle ni la consonne finale ne correspondent à /ɪst/."]
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "Rhyme: « The man controlled … »", options: ["the nation's gold.", "and then she smiled.", "to build on sand."], answer: 0, explain: "controlled – gold : les deux finissent en /əʊld/.",
      rule: "<em>controlled</em> /kənˈtrəʊld/ : après le son sonore /l/, le -ED se prononce /d/, sans syllabe supplémentaire. La syllabe accentuée finale /əʊld/ est identique à celle de <em>gold</em> /ɡəʊld/.",
      examples: ["They <strong>controlled</strong> the city. <em>(Ils contrôlaient la ville.)</em>", "It was made of <strong>gold</strong>. <em>(C'était en or.)</em>", "The weather turned <strong>cold</strong>. <em>(Le temps s'est refroidi.)</em>"],
      whyWrong: ["", "<em>smiled</em> /smaɪld/ a la diphtongue /aɪ/, pas /əʊ/ : seule la terminaison /ld/ est commune, ce qui ne suffit pas pour une rime.", "<em>sand</em> /sænd/ se termine par /ænd/ : voyelle et consonnes différentes de /əʊld/."]
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "Rhyme: « The man who drowned … »", options: ["was hard and cold.", "was never found.", "are on the board."], answer: 1, explain: "drowned /draʊnd/ – found /faʊnd/.",
      rule: "<em>drowned</em> se prononce /draʊnd/ en <strong>une seule syllabe</strong> : après le son sonore /n/, le -ED se prononce /d/ (et non /ɪd/ : on ne dit pas « drown-ded »). La fin /aʊnd/ rime avec <em>found</em> /faʊnd/.",
      examples: ["He nearly <strong>drowned</strong> /draʊnd/. <em>(Il a failli se noyer.)</em>", "I <strong>found</strong> /faʊnd/ my keys. <em>(J'ai trouvé mes clés.)</em>", "Turn <strong>around</strong> /əˈraʊnd/. <em>(Retourne-toi.)</em>"],
      whyWrong: ["<em>cold</em> /kəʊld/ rime avec <em>gold</em> ou <em>controlled</em>, pas avec /draʊnd/ (voyelle /əʊ/ au lieu de /aʊ/, et /ld/ au lieu de /nd/).", "", "<em>board</em> /bɔːd/ : voyelle /ɔː/ et pas de /n/, donc aucune rime avec /aʊnd/."],
      tip: "<em>drowned</em> = une seule syllabe, jamais « drown-ded »."
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "Rhyme: « Her voice was soft … »", options: ["until she coughed.", "was nearly lost.", "to buy the food."], answer: 0, explain: "soft – coughed /kɒft/.",
      rule: "<em>coughed</em> se prononce /kɒft/ : le <em>gh</em> se prononce /f/, et après ce son sourd le -ED se prononce /t/. La fin /ɒft/ rime avec <em>soft</em> /sɒft/, malgré des orthographes très différentes.",
      examples: ["He <strong>coughed</strong> /kɒft/ all night. <em>(Il a toussé toute la nuit.)</em>", "The bread is <strong>soft</strong> /sɒft/. <em>(Le pain est moelleux.)</em>", "She <strong>laughed</strong> /lɑːft/ loudly. <em>(Elle a ri fort.)</em>"],
      whyWrong: ["", "<em>lost</em> /lɒst/ a bien la voyelle /ɒ/, mais se termine par /st/ et non /ft/ : c'est une simple assonance, pas une rime.", "<em>food</em> /fuːd/ : voyelle longue /uː/ et finale /d/, rien à voir avec /ɒft/."]
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "How is the -ED pronounced in « wanted »?", options: ["/t/", "/d/", "/ɪd/"], answer: 2, explain: "Après un son /t/ ou /d/, -ED se prononce <strong>/ɪd/</strong> : wanted, needed.",
      rule: "Prononciation de <strong>-ED</strong> : <strong>/ɪd/</strong> (une syllabe en plus) uniquement après les sons <strong>/t/</strong> et <strong>/d/</strong> (<em>wanted, needed, started</em>) ; <strong>/t/</strong> après un son sourd (/p/, /k/, /f/, /s/, /ʃ/, /tʃ/ : <em>stopped, laughed</em>) ; <strong>/d/</strong> après un son sonore ou une voyelle (<em>played, saved</em>). <em>want</em> finit par /t/ → /ˈwɒntɪd/, deux syllabes.",
      examples: ["She <strong>wanted</strong> /ˈwɒntɪd/ a coffee. <em>(Elle voulait un café.)</em>", "We <strong>needed</strong> /ˈniːdɪd/ help. <em>(Nous avions besoin d'aide.)</em>", "It <strong>started</strong> /ˈstɑːtɪd/ to rain. <em>(Il a commencé à pleuvoir.)</em>"],
      whyWrong: ["/t/ s'applique après un son sourd <em>autre que /t/</em> ; coller un /t/ à <em>want</em> donnerait « want-t », imprononçable : on ajoute une syllabe /ɪd/.", "/d/ s'applique après un son sonore autre que /d/ ; or <em>want</em> se termine par /t/, ce qui impose /ɪd/.", ""],
      tip: "/ɪd/ seulement après T ou D : wan<strong>ted</strong>, nee<strong>ded</strong>."
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "How is the -ED pronounced in « laughed »?", options: ["/t/", "/d/", "/ɪd/"], answer: 0, explain: "Après un son sourd (/f/, /k/, /p/, /s/, /ʃ/, /tʃ/), -ED se prononce <strong>/t/</strong>.",
      rule: "<em>laugh</em> se termine par le son <strong>/f/</strong> (écrit <em>gh</em>), un son <strong>sourd</strong> (les cordes vocales ne vibrent pas). Après un son sourd autre que /t/, -ED se prononce <strong>/t/</strong> et n'ajoute pas de syllabe : <em>laughed</em> /lɑːft/. Rappel : /d/ après un son sonore, /ɪd/ après /t/ ou /d/.",
      examples: ["She <strong>laughed</strong> /lɑːft/. <em>(Elle a ri.)</em>", "He <strong>stopped</strong> /stɒpt/ the car. <em>(Il a arrêté la voiture.)</em>", "I <strong>washed</strong> /wɒʃt/ my hands. <em>(Je me suis lavé les mains.)</em>"],
      whyWrong: ["", "/d/ s'emploie après un son sonore (voyelle, /v/, /l/, /n/…) ; or le /f/ de <em>laugh</em> est sourd, et le -ED s'assimile : on dit /lɑːft/.", "/ɪd/ est réservé aux verbes terminés par le son /t/ ou /d/ (<em>wanted</em>) ; <em>laughed</em> n'a qu'une syllabe, on ne dit pas « laugh-ed »."],
      tip: "Main sur la gorge : si elle ne vibre pas sur le dernier son (f, k, p, s, sh, ch), -ED = /t/."
    },
    { type: "mcq", source: "Prononciation p. 7", prompt: "How is the -ED pronounced in « saved »?", options: ["/t/", "/d/", "/ɪd/"], answer: 1, explain: "Après un son sonore (/v/, voyelle…), -ED se prononce <strong>/d/</strong>.",
      rule: "<em>save</em> se termine par le son <strong>/v/</strong>, un son <strong>sonore</strong> (la gorge vibre) ; le <em>e</em> final est muet. Après un son sonore (voyelle, /b/, /g/, /v/, /z/, /l/, /m/, /n/…) autre que /d/, -ED se prononce <strong>/d/</strong>, sans syllabe supplémentaire : <em>saved</em> /seɪvd/.",
      examples: ["He <strong>saved</strong> /seɪvd/ money. <em>(Il a économisé de l'argent.)</em>", "We <strong>played</strong> /pleɪd/ cards. <em>(Nous avons joué aux cartes.)</em>", "She <strong>lived</strong> /lɪvd/ in Rome. <em>(Elle a vécu à Rome.)</em>"],
      whyWrong: ["/t/ s'emploie après un son sourd (/f/, /k/, /p/, /s/…) ; or /v/ est sonore. Attention : <em>saved</em> /seɪvd/ ≠ <em>safe</em> /seɪf/.", "", "/ɪd/ est réservé aux verbes terminés par /t/ ou /d/ ; <em>saved</em> n'a qu'une syllabe, on ne dit pas « save-ed »."]
    }
  ]
});
