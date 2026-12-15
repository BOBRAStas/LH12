// Writing section: opinion essays with automatic analysis, self-assessment grid and model essay.
(function () {
  "use strict";

  const STORE_KEY = "lh12-writing-v1";
  const U = () => window.LH12;
  const esc = s => U().esc(s);

  // ---------- Storage ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function save(all) { localStorage.setItem(STORE_KEY, JSON.stringify(all)); }
  function entry(id) {
    const all = load();
    return all[id] || { draft: "", history: [] };
  }
  function putEntry(id, e) {
    const all = load();
    all[id] = e;
    save(all);
  }

  // ---------- Link words (course week 3) ----------
  const LINKS = [
    { cat: "Donner son avis", words: ["in my opinion", "in my view", "to my mind", "personally", "i strongly believe", "i believe", "i partly agree", "i fully agree", "i totally agree", "i agree", "i disagree", "it seems to me"] },
    { cat: "Structurer", words: ["firstly", "first of all", "to begin with", "secondly", "thirdly", "finally", "lastly", "in conclusion", "to sum up", "to conclude", "all in all"] },
    { cat: "Ajouter", words: ["in addition", "moreover", "furthermore", "what is more", "besides", "another reason why", "not only", "as well as"] },
    { cat: "Opposer", words: ["however", "although", "even though", "on the one hand", "on the other hand", "whereas", "nevertheless", "despite", "in spite of", "yet"] },
    { cat: "Expliquer / conséquence", words: ["indeed", "in fact", "consequently", "as a result", "therefore", "that is why", "because of", "because", "thanks to", "this is why"] },
    { cat: "Donner un exemple", words: ["for example", "for instance", "such as", "like"] }
  ];

  function findLinks(text) {
    const t = ` ${text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ")} `;
    return LINKS.map(group => {
      // Longest expressions first so « i partly agree » is not also counted as « i agree ».
      let rest = t;
      const used = [];
      group.words.slice().sort((a, b) => b.length - a.length).forEach(w => {
        if (rest.includes(` ${w} `)) { used.push(w); rest = rest.split(` ${w} `).join(" ## "); }
      });
      return { cat: group.cat, used };
    });
  }

  // ---------- Typical mistakes of French speakers ----------
  const base = w => w.replace(/ies$/i, "y").replace(/(sh|ch|x|ss|o)es$/i, "$1").replace(/s$/i, "");
  const NOT_VERBS = /^(always|perhaps|sometimes|nevertheless|besides|towards|afterwards|nowadays|thus|less|unless|across|hers|ours|yours|theirs|news|series|physics|mathematics|economics|politics|species|means|whereas|its|his|this|has|was|is|as|us|yes|various|serious|famous|previous|obvious|dangerous|enormous|numerous|anxious|nervous|curious|generous|religious|conscious|continuous|ambitious|precious|delicious|efficient)$/i;

  const RULES = [
    { re: /\binformations\b/gi, fix: "information", msg: "<strong>information</strong> est indénombrable : jamais de -s. On dit <em>some information</em> ou <em>a piece of information</em>." },
    { re: /\ban information\b/gi, fix: "some information / a piece of information", msg: "<strong>information</strong> est indénombrable : pas de <em>an</em>." },
    { re: /\badvices\b|\ban advice\b/gi, fix: "advice / a piece of advice", msg: "<strong>advice</strong> est indénombrable : <em>some advice</em>, <em>a piece of advice</em>." },
    { re: /\b(luggages|furnitures|equipments|knowledges|homeworks|traffics|feedbacks)\b/gi, fix: m => m.replace(/s$/i, ""), msg: "Nom <strong>indénombrable</strong> en anglais : pas de -s au pluriel." },
    { re: /\ba research\b|\bresearches\b/gi, level: "warn", fix: "research / a research project", msg: "Le nom <strong>research</strong> est indénombrable : <em>do research</em>, <em>a research project</em>." },
    { re: /\bthe news are\b/gi, fix: "the news is", msg: "<strong>news</strong> est indénombrable : verbe au singulier." },
    { re: /\b(i am|i'm|we are|we're|they are|they're|you are|you're|he is|she is) agree\b/gi, fix: m => m.split(/ /)[0].replace(/'m|'re/i, "") + " agree", msg: "<strong>agree</strong> est un verbe : <em>I agree</em>, jamais <em>I am agree</em>." },
    { re: /\bdepend(s|ed|ing)? of\b/gi, fix: m => m.replace(/of$/i, "on"), msg: "On dit <strong>depend on</strong> (« dépendre de »)." },
    { re: /\baccording to me\b/gi, fix: "in my opinion / to my mind", msg: "<em>According to</em> sert à citer quelqu'un d'autre (<em>according to the article</em>). Pour ton avis : <strong>In my opinion</strong>." },
    { re: /\bsince (\d+|one|two|three|four|five|six|seven|eight|nine|ten|several|many|a few) (years?|months?|weeks?|days?|hours?|decades?|centuries)\b/gi, fix: m => m.replace(/^since/i, "for"), msg: "Avec une <strong>durée</strong>, on emploie <strong>for</strong> (<em>for three years</em>). <strong>since</strong> + point de départ (<em>since 2019</em>)." },
    { re: /\bmore (bigger|smaller|cheaper|faster|easier|better|worse|higher|lower|stronger|weaker|older|younger|longer|shorter|safer|cleaner|richer|poorer|greener|larger|quicker|happier)\b/gi, fix: m => m.replace(/^more /i, ""), msg: "Double comparatif : un adjectif court prend <em>-er</em> seul (<em>cheaper</em>), jamais <em>more cheaper</em>." },
    { re: /\bmore (good|bad)\b/gi, fix: m => (/good/i.test(m) ? "better" : "worse"), msg: "Comparatifs irréguliers : good → <strong>better</strong>, bad → <strong>worse</strong>." },
    { re: /\bmost [a-z]+est\b/gi, skip: m => /\bmost (honest|modest|interest)/i.test(m), fix: m => m.replace(/^most /i, ""), msg: "Double superlatif : <em>the biggest</em> ou <em>the most important</em>, jamais les deux." },
    { re: /\b(people|police) (is|was|has)\b/gi, fix: m => m.replace(/is$/i, "are").replace(/was$/i, "were").replace(/has$/i, "have"), msg: "<strong>people</strong> est un pluriel : <em>people are</em>, <em>people have</em>." },
    { re: /\bpeoples\b/gi, level: "warn", fix: "people", msg: "<strong>people</strong> est déjà un pluriel (= des gens). <em>peoples</em> veut dire « des peuples »." },
    { re: /(?<!\b(?:does|did|doesn't|didn't|can|could|will|would|should|must|might|may|let|make|made|makes|help|helps|why|where|what|how|when)\s)\b(he|she|it) (have|do|don't)\b/gi, fix: m => m.replace(/have$/i, "has").replace(/don't$/i, "doesn't").replace(/ do$/i, " does"), msg: "3e personne du singulier : <em>he / she / it <strong>has</strong>, <strong>does</strong>, <strong>doesn't</strong></em>." },
    { re: /\b(i|you|we|they) has\b/gi, fix: m => m.replace(/has$/i, "have"), msg: "<em>I / you / we / they <strong>have</strong></em> (has seulement avec he / she / it)." },
    { re: /(?<!\b(?:if|wish|as if)\s)\b(he|she|it) (are|were)\b/gi, fix: m => m.replace(/are$/i, "is").replace(/were$/i, "was"), msg: "Avec <em>he / she / it</em> : <strong>is / was</strong>." },
    { re: /\b(doesn't|does not|didn't|did not|don't|do not|can't|cannot|can|could|couldn't|will|won't|would|wouldn't|should|shouldn't|must|mustn't|might|may) ([a-z]+[^s\W]s)\b/gi, skip: m => { const w = m.split(/\s+/).pop(); return NOT_VERBS.test(w) || /(us|is)$/i.test(w); }, fix: m => { const p = m.split(/\s+/); const v = p.pop(); return `${p.join(" ")} ${base(v)}`; }, msg: "Après un auxiliaire (<em>do, does, did</em>) ou un modal (<em>can, will, must…</em>) : verbe à la <strong>base</strong>, sans -s." },
    { re: /\b(didn't|did not|doesn't|does not|don't|do not) (went|was|were|had|did|saw|took|made|gone|came|got|left|thought|knew|bought|said|told|found|gave|wrote|began|ate|drank|spoke|became|felt|kept|brought)\b/gi, msg: "Après <em>did / didn't / does / don't</em> : <strong>base verbale</strong> (<em>didn't go</em>, pas <em>didn't went</em>)." },
    { re: /(?<!\bthe\s)\b(must|can|should|could|might|may|will|would) to\b/gi, fix: m => m.replace(/ to$/i, ""), msg: "Pas de <em>to</em> après un modal : <em>must go</em>, <em>can do</em>, <em>should be</em>." },
    { re: /\b(will|would|can|could|must|should|might|may) (?!(?:need|feed|bleed|exceed|succeed|proceed|breed|speed|seed|indeed|embed)\b)([a-z]+ed)\b/gi, msg: "Après un modal : verbe à la base (<em>can use</em>, pas <em>can used</em>). Au passif : <em>can <strong>be</strong> used</em>." },
    { re: /(?<!\b(?:wonder|know|ask|asked|sure|see|unclear|doubt|whether)\s)\bif\b[^.?!;:,]{1,60}?\bwill\b/gi, level: "warn", msg: "Dans une condition, pas de <strong>will</strong> après <em>if</em> : <em>If it rains, we will stay</em>. Exception : <em>if</em> = « est-ce que » (<em>I wonder if it will rain</em>)." },
    { re: /\bdespite of\b/gi, fix: "despite / in spite of", msg: "<strong>despite</strong> s'emploie sans <em>of</em> (sinon : <em>in spite of</em>)." },
    { re: /\bdiscuss(es|ed|ing)? about\b/gi, fix: m => m.replace(/ about$/i, ""), msg: "<strong>discuss</strong> est transitif : <em>discuss a problem</em> (mais <em>talk about</em>)." },
    { re: /\bexplain(s|ed|ing)? (me|him|her|us|them)\b/gi, fix: m => m.replace(/ (\w+)$/, " to $1"), msg: "<em>explain something <strong>to</strong> someone</em> : <em>explain to me</em>." },
    { re: /\b(make|makes|made|making) (a |some )?researche?s?\b/gi, fix: "do research / carry out research", msg: "On dit <strong>do / carry out research</strong>." },
    { re: /\bin the same time\b/gi, fix: "at the same time", msg: "« en même temps » = <strong>at the same time</strong>." },
    { re: /\bfor to\b/gi, fix: "to", msg: "« pour + verbe » = <strong>to</strong> + verbe (<em>I came to study</em>), jamais <em>for to</em>." },
    { re: /\bactually\b/gi, level: "info", msg: "Faux ami : <em>actually</em> = « en fait ». Pour « actuellement », écris <strong>currently</strong> ou <strong>nowadays</strong>." },
    { re: /\bpossibility to\b/gi, level: "warn", fix: "possibility of + -ing", msg: "<em>the possibility <strong>of</strong> doing</em> (ou <em>it is possible to</em>)." },
    { re: /\bthe (nature|society|humanity|mankind)\b(?! of)/gi, level: "warn", fix: m => m.replace(/^the /i, ""), msg: "Sens général : pas d'article (<em>nature</em>, <em>society</em>), sauf si le nom est précisé (<em>the society of the future</em>)." },
    { re: /\bthe (life|money|technology|pollution|science|energy|education|meat|happiness)(?=\s+(?:is|are|has|can|will|must|should|was|becomes)\b)/gi, level: "warn", fix: m => m.replace(/^the /i, ""), msg: "Nom pris au sens général : pas d'article (<em>Technology is…</em>, <em>Life is…</em>)." },
    { re: /\bevery(one|body) (are|have|were)\b/gi, fix: m => m.replace(/are$/i, "is").replace(/have$/i, "has").replace(/were$/i, "was"), msg: "<em>everyone / everybody</em> + verbe au <strong>singulier</strong> : <em>everyone is</em>." },
    { re: /\ba lots of\b/gi, fix: "a lot of / lots of", msg: "<em>a lot of</em> ou <em>lots of</em>, pas <em>a lots of</em>." },
    { re: /\bmuch (people|students|cars|jobs|things|countries|problems|ideas|machines|workers|planes|flights|animals|engineers|patients|robots|companies|tourists|children|reasons)\b/gi, fix: m => m.replace(/^much/i, "many"), msg: "Nom dénombrable au pluriel → <strong>many</strong> (ou <em>a lot of</em>)." },
    { re: /\bmany (money|information|time|water|pollution|energy|advice|research|work|food|meat|electricity|fuel|traffic|knowledge|progress|damage|waste)\b/gi, fix: m => m.replace(/^many/i, "much / a lot of"), msg: "Nom indénombrable → <strong>much</strong> (ou <em>a lot of</em>)." },
    { re: /\bless (people|cars|jobs|students|flights|planes|animals|workers|accidents)\b/gi, level: "warn", fix: m => m.replace(/^less/i, "fewer"), msg: "Avec un nom dénombrable au pluriel, l'anglais soigné dit <strong>fewer</strong>." },
    { re: /\bthere is (many|several|two|three|four|five|lots of|a lot of people|some people)\b/gi, fix: m => m.replace(/^there is/i, "there are"), msg: "Sujet pluriel → <strong>there are</strong>." },
    { re: /\b(more|less) (important|expensive|dangerous|efficient|useful|interesting|difficult|polluting|reliable|powerful|common|popular|serious|ecological|practical|comfortable) that\b/gi, fix: m => m.replace(/that$/i, "than"), msg: "Comparatif + <strong>than</strong> (« que »), pas <em>that</em>." },
    { re: /\b(bigger|smaller|cheaper|faster|easier|worse|higher|lower|stronger|safer|cleaner|greener|quicker|longer|shorter) that\b/gi, level: "warn", fix: m => m.replace(/that$/i, "than"), msg: "Comparatif + <strong>than</strong> (« que »)." },
    { re: /\bon (19|20)\d\d\b/gi, fix: m => m.replace(/^on/i, "in"), msg: "Devant une année : <strong>in</strong> (<em>in 2024</em>)." },
    { re: /\b(have|has) (been|gone|seen|done|made|taken|had|lived|worked|visited|studied|started|finished|travelled|traveled|bought|lost|won|decided|created)\b[^.!?]{0,40}?\b(ago|yesterday|last (?:year|week|month|summer)|in (?:19|20)\d\d)\b/gi, msg: "Moment passé et terminé (<em>ago, last year, in 2020</em>) → <strong>simple past</strong>, pas le present perfect." },
    { re: /\b(i|we|they|you|he|she) (am|is|are|live|lives|work|works|study|studies|know|knows|play|plays)\b[^.!?]{0,40}?\b(since (?:19|20)\d\d|for (?:\d+|two|three|four|five|six|seven|eight|nine|ten|several|many) (?:years|months|weeks))\b/gi, level: "warn", msg: "Action qui dure jusqu'à maintenant (<em>since / for</em>) → <strong>present perfect</strong> : <em>I have lived here since 2019</em>." },
    { re: /\bi think that (yes|no)\b/gi, fix: "I think so / I do not think so", msg: "Calque du français : <em>I think so</em> / <em>I do not think so</em>." },
    { re: /\bvery much (important|expensive|interesting|dangerous|difficult|useful|polluting|efficient)\b/gi, fix: m => m.replace(/^very much/i, "very"), msg: "Devant un adjectif : <strong>very</strong> (pas <em>very much</em>)." },
    { re: /\bpermits? (to|us to|people to)\b/gi, level: "warn", fix: "allows (people) to / enables (people) to", msg: "« permettre de » → <strong>allow someone to</strong> / <strong>enable someone to</strong>." },
    { re: /\bassist(s|ed|ing)? (to|at)\b/gi, fix: m => m.replace(/assist\w*/i, w => w.replace(/assist/i, "attend")).replace(/ (to|at)$/i, ""), msg: "Faux ami : « assister à » = <strong>attend</strong> (<em>assist</em> = aider)." },
    { re: /\ban important (number|amount|increase|quantity)\b/gi, level: "warn", fix: m => m.replace(/important/i, "large"), msg: "Faux ami : pour une quantité, on dit <strong>a large number / a big increase</strong>." },
    { re: /\b(a|the) formation\b/gi, fix: m => m.replace(/formation/i, "training"), msg: "Faux ami : « une formation » = <strong>training</strong> / <em>a training course</em>." },
    { re: /(^|[\s("“])i(?=[\s',.!?;:]|$)/g, fix: "I", msg: "Le pronom <strong>I</strong> s'écrit toujours en majuscule.", trimStart: true },
    { re: /\b(french|english|british|european|american|german|spanish|chinese|italian|african|japanese|ugandan|indian)\b/g, fix: m => m[0].toUpperCase() + m.slice(1), msg: "Nationalités et langues : <strong>majuscule</strong> (<em>French, English…</em>)." },
    { re: /\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|shouldn't|wouldn't|it's|they're|we're|there's|that's|i'm)\b/gi, level: "info", fix: m => U().expand(m), msg: "Style : dans un essay, préfère les formes pleines (<em>do not, cannot, it is</em>)." }
  ];

  function analyse(text) {
    const t = text.replace(/[’‘]/g, "'");
    const found = [];
    RULES.forEach((rule, ri) => {
      rule.re.lastIndex = 0;
      let m;
      while ((m = rule.re.exec(t))) {
        let start = m.index, str = m[0];
        if (rule.trimStart) { const lead = str.match(/^[\s("“]*/)[0].length; start += lead; str = str.slice(lead); }
        if (!str) { rule.re.lastIndex++; continue; }
        if (!(rule.skip && rule.skip(str))) {
          const fix = typeof rule.fix === "function" ? rule.fix(str) : rule.fix;
          found.push({ rule: ri, level: rule.level || "error", start, end: start + str.length, text: str, fix, msg: rule.msg });
        }
        if (m[0].length === 0) rule.re.lastIndex++;
      }
    });
    return found.sort((a, b) => a.start - b.start);
  }

  function highlightText(text, issues) {
    const t = text.replace(/[’‘]/g, "'");
    let out = "", pos = 0;
    issues.forEach((it, k) => {
      if (it.start < pos) return; // overlapping: keep the first
      out += esc(t.slice(pos, it.start));
      out += `<mark class="w-${it.level}" title="${esc(it.fix || "")}" data-k="${k}">${esc(t.slice(it.start, it.end))}</mark>`;
      pos = it.end;
    });
    out += esc(t.slice(pos));
    return out.split(/\n/).join("<br>");
  }

  const countWords = t => (t.trim().match(/[A-Za-zÀ-ÿ0-9'’-]+/g) || []).length;
  const paragraphs = t => t.split(/\n+/).map(p => p.trim()).filter(Boolean);
  const sentences = t => t.split(/[.!?]+/).map(s => s.trim()).filter(s => countWords(s) > 0);

  // ---------- Self-assessment grid ----------
  const GRID = [
    { name: "Réponse au sujet et opinion", levels: ["Hors sujet", "Opinion floue", "Opinion présente mais peu justifiée", "Opinion claire et justifiée", "Opinion claire, nuancée, toujours liée à la question"] },
    { name: "Organisation", levels: ["Pas de paragraphes", "Paragraphes mal découpés", "Intro + conclusion, peu de mots de liaison", "5 paragraphes, mots de liaison variés", "Plan très clair, transitions naturelles"] },
    { name: "Grammaire", levels: ["Erreurs qui gênent la compréhension", "Nombreuses erreurs de base (3e pers., temps)", "Quelques erreurs, structures simples", "Peu d'erreurs, structures du cours utilisées", "Presque aucune erreur, structures variées (if, passif, present perfect…)"] },
    { name: "Vocabulaire", levels: ["Très limité, mots français", "Répétitif", "Suffisant mais simple", "Varié, vocabulaire du thème", "Précis et riche, expressions idiomatiques"] },
    { name: "Longueur, orthographe, ponctuation", levels: ["Moins de 100 mots", "Trop court ou nombreuses fautes", "Longueur correcte, quelques fautes", "Longueur respectée, peu de fautes", "Longueur respectée, quasiment sans faute"] }
  ];

  // ---------- Views ----------
  let timer = null;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function viewList(app) {
    stopTimer();
    const subjects = window.COURSE.writing || [];
    const all = load();
    app.innerHTML = `
      <h1>Writing</h1>
      <div class="card">
        <p>${subjects.length} sujets d'<strong>opinion essay</strong> sur les thèmes du fascicule (200 à 250 mots, 40 minutes).</p>
        <ul>
          <li><strong>Mode guidé</strong> : plan, idées, vocabulaire et grammaire à placer.</li>
          <li><strong>Mode examen</strong> : chrono de 40 minutes, aides masquées.</li>
          <li><strong>Analyse automatique</strong> de ton texte, <strong>grille d'auto-évaluation</strong> sur 20 et <strong>essay modèle</strong>.</li>
          <li>Pour une correction complète, utilise le bouton <strong>« Copier pour correction »</strong> et colle ton texte dans le chat de Copilot.</li>
        </ul>
      </div>
      <div class="grid">
        ${subjects.map(s => {
          const e = all[s.id];
          const last = e && e.history && e.history.length ? e.history[e.history.length - 1] : null;
          const draftWords = e && e.draft ? countWords(e.draft) : 0;
          return `<div class="card week-tile w-tile" data-id="${s.id}">
            <div class="tag">${s.week ? `Semaine ${s.week}` : "Sujet d'examen"} · ${s.words[0]}-${s.words[1]} mots</div>
            <h3>${esc(s.title)}</h3>
            <div class="muted w-q">${esc(s.question)}</div>
            <div class="muted">${last ? `Dernière auto-évaluation : ${last.self === null ? "—" : last.self + "/20"} · ${last.words} mots` : draftWords ? `Brouillon : ${draftWords} mots` : "Pas encore rédigé"}</div>
          </div>`;
        }).join("")}
      </div>`;
    app.querySelectorAll(".w-tile").forEach(t => t.onclick = () => { location.hash = `#/writing/${t.dataset.id}`; });
  }

  function helpHtml(s) {
    return `
      <details open><summary><strong>Idées</strong></summary>
        <div class="w-ideas"><div><h4>Pour / Yes</h4><ul>${s.ideasFor.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>
        <div><h4>Contre / No</h4><ul>${s.ideasAgainst.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div></div></details>
      <details><summary><strong>Vocabulaire utile</strong></summary>
        <table class="w-vocab">${s.vocab.map(v => `<tr><td><strong>${esc(v.en)}</strong></td><td>${esc(v.fr)}</td></tr>`).join("")}</table></details>
      <details><summary><strong>Grammaire à placer</strong></summary><ul>${s.grammar.map(g => `<li>${g}</li>`).join("")}</ul></details>
      <details><summary><strong>Mots de liaison du cours</strong></summary>
        <table class="w-vocab">${LINKS.map(g => `<tr><td><strong>${g.cat}</strong></td><td>${g.words.filter(w => !/^i /.test(w) || /agree|disagree/.test(w)).slice(0, 8).join(", ")}</td></tr>`).join("")}</table></details>`;
  }

  const OPINION_RE = /\b(in my (opinion|view)|to my mind|personally|i (strongly |partly |fully |totally |do not |don't )?(agree|disagree|believe|think))\b/i;
  const CONCL_RE = /^\s*(in conclusion|to sum up|to conclude|all in all|to summarise|to summarize|in short|overall)\b/i;
  const startsWithLink = t => {
    const s = ` ${t.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]+/g, " ")}`;
    return LINKS.some(g => g.words.some(w => s.startsWith(` ${w} `) || s.startsWith(` ${w}`) && s.length === w.length + 1));
  };

  const argCheck = (t, minWords) => {
    if (!startsWithLink(t)) return { ok: false, label: "commence ce paragraphe par un mot de liaison (Firstly, Moreover, However…)" };
    const n = countWords(t);
    if (minWords && n < minWords) return { ok: false, label: `développe davantage : ${n}/${minWords} mots (argument + justification + exemple)` };
    return { ok: true, label: "mot de liaison et paragraphe bien développé" };
  };

  // The essay is written part by part; plan[i] of the subject gives the specific advice for each part.
  const PARTS = [
    { key: "intro", label: "Introduction", plan: 0, rows: 4,
      hint: "Une phrase générale sur le thème → reformule la question → donne <strong>ton avis</strong> (d'accord, en partie d'accord, pas d'accord).",
      starters: ["Nowadays,", "Over the last few years,", "Many people believe that", "In my opinion,", "I partly agree that", "I strongly believe that"],
      check: t => ({ ok: OPINION_RE.test(t), label: "ton avis est donné (In my opinion, I partly agree…)" }) },
    { key: "p1", label: "Développement · Argument 1", plan: 1, rows: 5,
      hint: "Mot de liaison + <strong>ton 1er argument</strong> + justification + exemple concret (chiffre, fait, expérience).",
      starters: ["Firstly,", "First of all,", "To begin with,", "For example,", "Indeed,", "As a result,"],
      check: t => argCheck(t, 35) },
    { key: "p2", label: "Développement · Argument 2", plan: 2, rows: 5,
      hint: "Mot de liaison + <strong>un 2e argument différent</strong> + justification + exemple.",
      starters: ["Secondly,", "Moreover,", "In addition,", "Furthermore,", "What is more,", "For instance,"],
      check: t => argCheck(t, 35) },
    { key: "p3", label: "Développement · Argument 3 ou contre-argument (facultatif)", plan: 3, rows: 5, optional: true,
      hint: "Un 3e argument, <strong>ou</strong> l'avis opposé que tu présentes puis nuances.",
      starters: ["However,", "On the other hand,", "Although", "Nevertheless,", "Thirdly,", "Finally,"],
      check: t => argCheck(t, 0) },
    { key: "concl", label: "Conclusion", plan: 4, rows: 4,
      hint: "Résume tes arguments en une phrase et <strong>redis ton avis avec d'autres mots</strong>. Pas de nouvel argument.",
      starters: ["In conclusion,", "To sum up,", "All in all,", "Although", "I believe that"],
      check: t => ({ ok: CONCL_RE.test(t), label: "commence par In conclusion / To sum up…" }) }
  ];

  const joinParts = parts => PARTS.map(p => (parts[p.key] || "").replace(/\s*\n+\s*/g, " ").trim()).filter(Boolean).join("\n\n");

  // Older drafts were a single text: first paragraph → intro, last → conclusion, the rest → arguments.
  function partsFrom(e) {
    if (e.parts) return e.parts;
    const paras = paragraphs(e.draft || "");
    const parts = {};
    if (!paras.length) return parts;
    parts.intro = paras.shift();
    if (paras.length) parts.concl = paras.pop();
    ["p1", "p2"].forEach(k => { if (paras.length) parts[k] = paras.shift(); });
    if (paras.length) parts.p3 = paras.join(" ");
    return parts;
  }

  function viewSubject(id, app) {
    stopTimer();
    const s = (window.COURSE.writing || []).find(x => x.id === id);
    if (!s) { location.hash = "#/writing"; return; }
    const parts = partsFrom(entry(id));
    app.innerHTML = `
      <div class="muted"><a href="#/writing">← Tous les sujets</a> · ${s.week ? `Semaine ${s.week}` : "Sujet d'examen"}</div>
      <div class="card">
        <h1 class="l-title">${esc(s.title)}</h1>
        <div class="w-question">${esc(s.question)}</div>
        <p class="muted">${s.context}</p>
        <p class="muted">Write an opinion essay of <strong>${s.words[0]} to ${s.words[1]} words</strong>: an <strong>introduction</strong>, two or three <strong>paragraphs</strong> (développement) and a <strong>conclusion</strong>.</p>
        <div class="actions">
          <label class="inline"><input type="checkbox" id="w-help-toggle" checked> Afficher les aides</label>
          <button class="secondary" id="w-timer-btn">Mode examen : chrono ${s.minutes} min</button>
          <span class="timer" id="w-timer"></span>
        </div>
      </div>
      <div class="w-layout">
        <div class="card w-help" id="w-help">${helpHtml(s)}</div>
        <div class="card w-editor">
          <div class="w-stats" id="w-stats"></div>
          ${PARTS.map((p, i) => `
            <section class="w-part" data-part="${p.key}">
              <div class="w-part-head"><span class="w-part-num">${i === 0 ? "1" : i === PARTS.length - 1 ? "3" : "2"}</span>
                <strong>${p.label}</strong><span class="w-part-count" id="w-count-${p.key}"></span></div>
              <div class="w-guide">
                <div>${p.hint}</div>
                ${s.plan[p.plan] ? `<div class="w-plan-tip">${s.plan[p.plan]}</div>` : ""}
                <div class="w-starters">${p.starters.map(st => `<button type="button" class="w-starter" data-part="${p.key}">${esc(st)}</button>`).join("")}</div>
              </div>
              <textarea id="w-${p.key}" rows="${p.rows}" spellcheck="false" placeholder="${p.optional ? "Facultatif…" : "Write here…"}">${esc(parts[p.key] || "")}</textarea>
              <div class="w-part-check" id="w-check-${p.key}"></div>
            </section>`).join("")}
          <div class="actions">
            <button id="w-analyse">Analyser mon texte</button>
            <button class="secondary" id="w-copy">Copier pour correction</button>
            <button class="secondary" id="w-model-btn">Voir l'essay modèle</button>
          </div>
          <div class="muted" id="w-saved"></div>
        </div>
      </div>
      <div id="w-report"></div>
      <div id="w-model"></div>`;

    const area = key => document.getElementById(`w-${key}`);
    const current = () => { const o = {}; PARTS.forEach(p => { o[p.key] = area(p.key).value; }); return o; };
    const fullText = () => joinParts(current());

    const stats = () => {
      const t = fullText();
      const n = countWords(t);
      const p = paragraphs(t).length;
      const links = findLinks(t).reduce((k, g) => k + g.used.length, 0);
      const cls = n < s.words[0] * 0.8 ? "ko" : n > s.words[1] * 1.2 ? "warn" : n >= s.words[0] ? "ok" : "";
      document.getElementById("w-stats").innerHTML =
        `<span class="w-chip ${cls}">${n} / ${s.words[0]}-${s.words[1]} mots</span><span class="w-chip ${p >= 4 && p <= 5 ? "ok" : ""}">${p} paragraphe${p > 1 ? "s" : ""}</span><span class="w-chip ${links >= 6 ? "ok" : ""}">${links} mot${links > 1 ? "s" : ""} de liaison</span>`;
      PARTS.forEach(part => {
        const v = area(part.key).value;
        const w = countWords(v);
        document.getElementById(`w-count-${part.key}`).textContent = w ? `${w} mots` : "";
        const c = part.check(v);
        document.getElementById(`w-check-${part.key}`).innerHTML = !v.trim()
          ? (part.optional ? "" : `<span class="muted">À rédiger</span>`)
          : `<span class="${c.ok ? "ok-text" : "ko-text"}">${c.ok ? "✓" : "✗"} ${c.label}</span>`;
      });
    };

    let saveTimer = null;
    const scheduleSave = () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        const cur = entry(id);
        cur.parts = current();
        cur.draft = fullText();
        cur.updated = new Date().toISOString();
        putEntry(id, cur);
        document.getElementById("w-saved").textContent = "Brouillon enregistré automatiquement.";
      }, 600);
    };
    PARTS.forEach(p => area(p.key).addEventListener("input", () => { stats(); scheduleSave(); }));
    stats();

    // Starter buttons insert the expression at the cursor of their part.
    app.querySelectorAll(".w-starter").forEach(b => b.onclick = () => {
      const ta = area(b.dataset.part);
      const text = b.textContent;
      const start = ta.selectionStart, end = ta.selectionEnd, v = ta.value;
      const before = v.slice(0, start), after = v.slice(end);
      const sep = before && !/\s$/.test(before) ? " " : "";
      ta.value = `${before}${sep}${text} ${after.replace(/^\s+/, "")}`;
      const pos = before.length + sep.length + text.length + 1;
      ta.focus();
      ta.setSelectionRange(pos, pos);
      stats(); scheduleSave();
    });

    const setHelp = show => {
      document.getElementById("w-help").hidden = !show;
      app.querySelectorAll(".w-guide").forEach(g => { g.hidden = !show; });
    };
    document.getElementById("w-help-toggle").onchange = ev => setHelp(ev.target.checked);
    document.getElementById("w-timer-btn").onclick = () => {
      if (timer) { stopTimer(); document.getElementById("w-timer").textContent = ""; document.getElementById("w-timer-btn").textContent = `Mode examen : chrono ${s.minutes} min`; return; }
      document.getElementById("w-help-toggle").checked = false;
      setHelp(false);
      document.getElementById("w-timer-btn").textContent = "Arrêter le chrono";
      const endAt = Date.now() + s.minutes * 60000;
      const tick = () => {
        const left = Math.max(0, endAt - Date.now());
        const el = document.getElementById("w-timer");
        if (!el) return stopTimer();
        el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
        el.classList.toggle("late", left < 5 * 60000);
        if (left <= 0) { stopTimer(); alert("Temps écoulé ! Relis ton texte puis clique sur « Analyser mon texte »."); }
      };
      tick();
      timer = setInterval(tick, 1000);
      area("intro").focus();
    };
    document.getElementById("w-analyse").onclick = () => report(s, fullText());
    document.getElementById("w-copy").onclick = () => copyForCorrection(s, fullText());
    document.getElementById("w-model-btn").onclick = () => {
      if (countWords(fullText()) < 80 && !confirm("Essaie d'abord d'écrire ton propre essay. Voir le modèle quand même ?")) return;
      showModel(s);
    };
  }

  function report(s, text) {
    const n = countWords(text);
    const paras = paragraphs(text);
    const sents = sentences(text);
    const issues = analyse(text);
    const links = findLinks(text);
    const linkCount = links.reduce((k, g) => k + g.used.length, 0);
    const intro = paras[0] || "";
    const concl = paras.length > 1 ? paras[paras.length - 1] : "";
    const opinionRe = OPINION_RE;
    const conclRe = CONCL_RE;
    const vocabUsed = s.vocab.filter(v => text.toLowerCase().includes(v.en.toLowerCase().replace(/^(to|a|an|the) /, "").split(/[ /(]/)[0]));
    const avg = sents.length ? Math.round(n / sents.length) : 0;
    const checks = [
      { ok: n >= s.words[0] && n <= s.words[1] * 1.15, label: `Longueur : ${n} mots (attendu : ${s.words[0]}-${s.words[1]})` },
      { ok: paras.length >= 4 && paras.length <= 6, label: `${paras.length} paragraphe(s) (attendu : 4 ou 5, séparés par une ligne vide)` },
      { ok: opinionRe.test(intro), label: "L'introduction donne ton opinion (In my opinion, I partly agree…)" },
      { ok: conclRe.test(concl), label: "La conclusion commence par un mot de conclusion (In conclusion, To sum up…)" },
      { ok: linkCount >= 6, label: `${linkCount} mots de liaison différents (vise au moins 6, dans plusieurs catégories)` },
      { ok: avg >= 8 && avg <= 25, label: `Longueur moyenne des phrases : ${avg} mots (8 à 25 conseillé)` },
      { ok: vocabUsed.length >= 4, label: `Vocabulaire du thème réutilisé : ${vocabUsed.length} expression(s) de la liste` }
    ];
    const errors = issues.filter(i => i.level === "error"), warns = issues.filter(i => i.level === "warn"), infos = issues.filter(i => i.level === "info");
    const all = entry(s.id);
    const el = document.getElementById("w-report");
    el.innerHTML = `
      <div class="card">
        <h2 style="margin-top:0">Analyse de ton texte</h2>
        <p class="muted">Analyse automatique : elle repère la structure et les fautes typiques des francophones, mais pas toutes les erreurs.
        Pour une vraie correction, clique sur « Copier pour correction » et colle le texte dans le chat de Copilot.</p>
        <h3>Structure</h3>
        <ul class="checklist">${checks.map(c => `<li class="${c.ok ? "ok" : "ko"}">${c.ok ? "✓" : "✗"} ${c.label}</li>`).join("")}</ul>
        <h3>Mots de liaison utilisés</h3>
        <table class="w-vocab">${links.map(g => `<tr><td><strong>${g.cat}</strong></td><td>${g.used.length ? g.used.map(w => `<span class="w-chip ok">${esc(w)}</span>`).join(" ") : `<span class="muted">aucun</span>`}</td></tr>`).join("")}</table>
        <h3>Erreurs repérées (${errors.length} erreur${errors.length > 1 ? "s" : ""}, ${warns.length} point${warns.length > 1 ? "s" : ""} à vérifier, ${infos.length} conseil${infos.length > 1 ? "s" : ""} de style)</h3>
        ${issues.length ? `<div class="w-marked">${highlightText(text, issues)}</div>
          <ol class="w-issues">${issues.map(i => `<li class="w-${i.level}">
            <span class="w-lvl">${i.level === "error" ? "Erreur" : i.level === "warn" ? "À vérifier" : "Style"}</span>
            « <del>${esc(i.text)}</del> »${i.fix ? ` → <ins>${esc(i.fix)}</ins>` : ""}<br><span>${i.msg}</span></li>`).join("")}</ol>`
          : `<p class="ok-text">Aucune faute typique repérée. Relis quand même : accords, temps, articles, orthographe.</p>`}
        <h3>Auto-évaluation (grille sur 20)</h3>
        <p class="muted">Pour chaque critère, choisis le niveau qui correspond le mieux à ton texte. Compare ensuite avec l'essay modèle.</p>
        <table class="w-grid">${GRID.map((c, ci) => `<tr><th>${c.name}</th>${c.levels.map((l, li) => `<td><label><input type="radio" name="g${ci}" value="${li}"> <strong>${li}</strong> ${l}</label></td>`).join("")}</tr>`).join("")}</table>
        <div class="actions"><button id="w-save-eval">Enregistrer ma note</button><span id="w-self" class="score-mid"></span></div>
        ${all.history && all.history.length ? `<h3>Historique</h3><ul>${all.history.slice(-5).reverse().map(h => `<li>${new Date(h.date).toLocaleString("fr-FR")} : ${h.words} mots, ${h.errors} erreur(s) repérée(s)${h.self !== null ? `, auto-évaluation ${h.self}/20` : ""}</li>`).join("")}</ul>` : ""}
      </div>`;
    el.scrollIntoView({ behavior: "smooth" });
    document.getElementById("w-save-eval").onclick = () => {
      const picks = GRID.map((c, ci) => { const r = document.querySelector(`input[name="g${ci}"]:checked`); return r ? Number(r.value) : null; });
      if (picks.some(p => p === null)) { alert("Choisis un niveau pour chaque critère."); return; }
      const self = picks.reduce((a, b) => a + b, 0);
      document.getElementById("w-self").textContent = `${self}/20`;
      const cur = entry(s.id);
      cur.draft = text;
      cur.history = (cur.history || []).concat({ date: new Date().toISOString(), words: n, errors: errors.length, self, text });
      putEntry(s.id, cur);
    };
  }

  function showModel(s) {
    const linkWords = LINKS.flatMap(g => g.words).filter(w => !/^(like|yet|because)$/.test(w)).sort((a, b) => b.length - a.length);
    const mark = p => {
      let html = esc(p);
      linkWords.forEach(w => {
        const re = new RegExp(`\\b(${w.replace(/ /g, "\\s+")})\\b`, "gi");
        html = html.replace(re, (m, g, off, str) => (str.slice(0, off).lastIndexOf("<strong") > str.slice(0, off).lastIndexOf("</strong>") ? m : `<strong class="w-link">${m}</strong>`));
      });
      return html;
    };
    const n = countWords(s.model.join(" "));
    document.getElementById("w-model").innerHTML = `
      <div class="card">
        <h2 style="margin-top:0">Essay modèle (${n} mots)</h2>
        <p class="muted">Les mots de liaison du cours sont en gras.</p>
        <div class="w-model">${s.model.map((p, i) => {
          const label = i === 0 ? "Introduction" : i === s.model.length - 1 ? "Conclusion" : `Développement · argument ${i}`;
          return `<div class="w-model-part"><span class="w-model-label">${label}</span><p>${mark(p)}</p></div>`;
        }).join("")}</div>
        <h3>Pourquoi ce texte fonctionne</h3>
        <ul>${s.modelNotes.map(x => `<li>${x}</li>`).join("")}</ul>
      </div>`;
    document.getElementById("w-model").scrollIntoView({ behavior: "smooth" });
  }

  function copyForCorrection(s, text) {
    if (countWords(text) < 30) { alert("Écris d'abord ton essay."); return; }
    const payload = `Corrige mon opinion essay d'anglais (cours LH12, niveau B1, examen final dans un mois).
Sujet : ${s.question}
Consigne : ${s.words[0]}-${s.words[1]} mots, introduction + 2-3 paragraphes + conclusion.

Donne-moi : 1) une note estimée sur 20 avec la grille (réponse au sujet, organisation, grammaire, vocabulaire, longueur/orthographe), 2) chaque erreur avec la correction et la règle en français, 3) une version corrigée, 4) trois conseils pour progresser.

Mon texte (${countWords(text)} mots) :
${text.trim()}`;
    const done = () => alert("Copié ! Colle-le (Ctrl+V) dans le chat de Copilot pour obtenir une correction détaillée.");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(done, () => fallback(payload, done));
    } else fallback(payload, done);
  }

  function fallback(payload, done) {
    const t = document.createElement("textarea");
    t.value = payload;
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); done(); } catch (e) { prompt("Copie ce texte :", payload); }
    t.remove();
  }

  window.WRITING = { list: viewList, show: viewSubject, stop: stopTimer, analyse, findLinks };
})();
