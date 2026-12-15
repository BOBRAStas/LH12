# LH12 · Révisions anglais B1

Application web de révision pour le cours d'anglais LH12 (UTC) : tout le fascicule, semaines 1 à 10 (p. 4 à 88).

## Lancer l'application

Ouvrir `index.html` dans un navigateur (double-clic). Aucune installation, aucun serveur.
La progression est enregistrée dans le navigateur (`localStorage`).

## Fonctions

- **Fiches** : synthèse de chaque semaine (grammaire, lectures, vocabulaire).
- **Flashcards** : vocabulaire et verbes irréguliers, dans les deux sens ; les cartes ratées reviennent dans la série.
- **Quiz** : environ 1 000 questions de 5 types (QCM, réponse à taper, phrase à remettre dans l'ordre, erreur à repérer, traduction français → anglais), corrigées tout de suite avec explication. On peut choisir les semaines ou ne refaire que ses erreurs.
- **Examen blanc** : questions réparties sur les semaines choisies, chronomètre, note sur 20 et détail par semaine.
- **Mes erreurs** : taux de réussite par semaine et liste des questions ratées.
- **Listening** : 12 émissions de radio (une par thème de semaine et deux sujets d'examen), lues par la synthèse vocale du navigateur avec une voix par intervenant. Questions au format du fascicule (présentation du document, réponse à entourer, texte à trous, vrai/faux, réponses courtes), note sur 20. En mode examen : 1 minute de lecture des questions, puis 3 écoutes séparées par 1 minute de pause. Le mode entraînement permet des écoutes illimitées, de régler la vitesse et de faire pause. Après validation, la correction montre et fait réécouter le passage de chaque réponse. Les meilleures voix sont celles de Microsoft Edge.
- **Writing** : 12 sujets d'opinion essay (200 à 250 mots) sur les thèmes du fascicule. Chaque sujet propose :
  - un mode guidé (plan, idées pour et contre, vocabulaire, grammaire à placer) ou un mode examen (chrono de 40 minutes, aides masquées) ;
  - une analyse automatique : longueur, paragraphes, mots de liaison, et une quarantaine de fautes typiques des francophones (*informations*, *since three years*, *I am agree*, *depend of*, *if… will*…) avec leur correction ;
  - une grille d'auto-évaluation sur 20 et un essay modèle commenté ;
  - un bouton pour copier le texte et le faire corriger dans le chat.

Raccourcis : `Entrée` valide puis passe à la question suivante ; en flashcards, `Espace` retourne la carte, `1` = à revoir, `2` = je savais.

## Structure

```
index.html          page unique
assets/style.css    mise en page
assets/app.js       logique (navigation, quiz, flashcards, statistiques)
data/course.js      conteneur des données
data/weekN.js       contenu de la semaine N (sections, vocab, questions)
data/extra/weekN.js exercices supplémentaires de la semaine N (COURSE.addQuestions)
data/listening/lNN.js  documents de listening (script, intervenants, questions)
assets/listening.js lecteur audio (synthèse vocale), notation et correction du listening
data/writing/wNN.js sujets de writing (consigne, aides, essay modèle)
assets/writing.js   éditeur, analyse automatique et auto-évaluation du writing
```

### Ajouter une question

Dans `data/weekN.js` (tableau `questions`) ou `data/extra/weekN.js` :

```js
{ type: "mcq", prompt: "…", options: ["a", "b", "c"], answer: 1, explain: "…" }
{ type: "fill", prompt: "… ___ …", answers: ["réponse", "variante"], explain: "…" }
{ type: "order", words: ["She", "has", "lived", "here"], answers: ["She has lived here"], explain: "…" }
{ type: "error", parts: ["She", "don't", "like", "coffee."], answer: 1, fix: "doesn't", explain: "…" }
{ type: "translate", prompt: "Phrase en français", answers: ["traduction", "variante"], explain: "…" }
```

Ajouter les nouvelles questions **à la fin** des tableaux : la progression est enregistrée par position.

Champs facultatifs pour la correction détaillée affichée en cas d'erreur :

- `rule` : la règle complète (HTML, en français) ;
- `examples` : 2 ou 3 phrases d'exemple ;
- `whyWrong` : pour un QCM, tableau aligné sur `options` (`""` pour la bonne réponse) ; pour `error`, une phrase ;
- `trap` : pour `fill`, `translate` et `order`, les erreurs typiques et pourquoi elles sont fausses ;
- `tip` : une astuce pour mémoriser.

Les réponses tapées sont comparées sans tenir compte de la casse, de la ponctuation ni des contractions (`didn't` = `did not`).
