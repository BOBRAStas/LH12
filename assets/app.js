(function () {
  "use strict";

  const COURSE = window.COURSE;
  const app = document.getElementById("app");
  const STORE_KEY = "lh12-stats-v1";

  // ---------- Utils ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Expands contractions and removes punctuation, keeping the original case (used for display).
  function expand(s) {
    return String(s)
      .replace(/[\u2018\u2019\u02bc`´]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/\b(w)on't\b/gi, "$1ill not")
      .replace(/\b(c)an't\b/gi, "$1an not")
      .replace(/\b(c)annot\b/gi, "$1an not")
      .replace(/\b(s)han't\b/gi, "$1hall not")
      .replace(/n't\b/gi, " not")
      .replace(/'m\b/gi, " am")
      .replace(/'re\b/gi, " are")
      .replace(/'ve\b/gi, " have")
      .replace(/'ll\b/gi, " will")
      .replace(/[.!?,;:"«»]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Makes typed answers comparable: case, apostrophes, spaces, punctuation, contractions.
  function normalize(s) {
    return expand(s).toLowerCase();
  }

  function isFillCorrect(q, input) {
    const n = normalize(input);
    return q.answers.some(a => normalize(a) === n);
  }

  // mcq and error are answered by clicking; fill, order and translate by typing.
  const isTyped = q => q.type !== "mcq" && q.type !== "error";

  const TYPE_LABELS = {
    order: "Remets les mots dans l'ordre",
    error: "Clique sur la partie fausse",
    translate: "Traduis en anglais"
  };

  function correctedSentence(q) {
    return q.parts.map((p, i) => (i === q.answer ? `<strong>${esc(q.fix)}</strong>` : esc(p))).join(" ");
  }

  // ---------- Detailed correction ----------
  const tokens = s => expand(s).split(" ").filter(Boolean);

  // Word-level diff (longest common subsequence) between the student's answer and an expected answer.
  function diffWords(given, expected) {
    const a = tokens(given), b = tokens(expected);
    const la = a.map(w => w.toLowerCase()), lb = b.map(w => w.toLowerCase());
    const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        L[i][j] = la[i] === lb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ops = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && la[i] === lb[j]) { ops.push({ t: "=", w: a[i], e: b[j] }); i++; j++; }
      else if (j < b.length && (i === a.length || L[i][j + 1] >= L[i + 1][j])) { ops.push({ t: "+", w: b[j] }); j++; }
      else { ops.push({ t: "-", w: a[i] }); i++; }
    }
    return { ops, common: L[0][0], a, b };
  }

  function closestAnswer(q, given) {
    let best = q.answers[0], bestScore = -Infinity;
    q.answers.forEach(ans => {
      const d = diffWords(given, ans);
      const score = d.common * 2 - d.a.length - d.b.length;
      if (score > bestScore) { bestScore = score; best = ans; }
    });
    return best;
  }

  function diffHtml(ops, side) {
    return ops.map(o => {
      if (o.t === "=") return esc(side === "expected" ? o.e : o.w);
      if (side === "given" && o.t === "-") return `<del>${esc(o.w)}</del>`;
      if (side === "expected" && o.t === "+") return `<ins>${esc(o.w)}</ins>`;
      return "";
    }).filter(Boolean).join(" ");
  }

  // Automatic analysis of a typed answer, complemented by the question's own "trap" text.
  function typedWhy(ops) {
    const removed = ops.filter(o => o.t === "-").map(o => o.w);
    const added = ops.filter(o => o.t === "+").map(o => o.w);
    const lines = [];
    const bag = list => list.map(w => w.toLowerCase()).sort().join(" ");
    if (removed.length && bag(removed) === bag(added)) {
      lines.push("Tous les mots sont là, mais <strong>l'ordre n'est pas correct</strong>.");
    } else {
      if (removed.length && added.length) lines.push(`Tu as écrit <del>${esc(removed.join(" "))}</del> là où il fallait <ins>${esc(added.join(" "))}</ins>.`);
      else if (removed.length) lines.push(`En trop : <del>${esc(removed.join(" "))}</del>.`);
      else if (added.length) lines.push(`Il manque : <ins>${esc(added.join(" "))}</ins>.`);
    }
    return lines.join("<br>");
  }

  function whyHtml(q, raw) {
    if (raw === undefined || raw === null) return "";
    if (q.type === "mcq") {
      const specific = q.whyWrong && q.whyWrong[raw];
      return `Tu as choisi : <del>${q.options[raw]}</del>${specific ? `<br>${specific}` : ""}`;
    }
    if (q.type === "error") {
      const where = raw === q.answer
        ? `Tu as bien trouvé la partie fausse, <del>${esc(q.parts[q.answer])}</del>.`
        : `<strong>${esc(q.parts[raw])}</strong> est correct ici. L'erreur était dans <del>${esc(q.parts[q.answer])}</del>, qu'il fallait remplacer par <ins>${esc(q.fix)}</ins>.`;
      return `${where}${q.whyWrong ? ` ${q.whyWrong}` : ""}`;
    }
    const d = diffWords(raw, closestAnswer(q, raw));
    return [typedWhy(d.ops), q.trap].filter(Boolean).join("<br>");
  }

  function correctionHtml(q, raw) {
    const hasRaw = raw !== undefined && raw !== null && raw !== "";
    let yours = "", good;
    if (q.type === "mcq") {
      if (hasRaw) yours = q.options[raw];
      good = q.options[q.answer];
    } else if (q.type === "error") {
      if (hasRaw) yours = q.parts.map((p, i) => (i === raw ? `<del>${esc(p)}</del>` : esc(p))).join(" ");
      good = correctedSentence(q);
    } else {
      const target = hasRaw ? closestAnswer(q, raw) : q.answers[0];
      if (hasRaw) {
        const d = diffWords(raw, target);
        yours = diffHtml(d.ops, "given");
        good = diffHtml(d.ops, "expected");
      } else good = esc(target);
    }
    const shown = isTyped(q) ? (hasRaw ? closestAnswer(q, raw) : q.answers[0]) : null;
    const otherList = isTyped(q) ? q.answers.filter(a => a !== shown) : [];
    const others = otherList.length
      ? `<div class="corr-row"><span class="lbl">Aussi accepté</span><span>${otherList.slice(0, 4).map(esc).join(" · ")}${otherList.length > 4 ? ` · <span class="muted">(+${otherList.length - 4} variantes)</span>` : ""}</span></div>`
      : "";
    const why = hasRaw ? whyHtml(q, raw) : (q.trap || "");
    const rule = q.rule || q.explain;
    const examples = q.examples && q.examples.length
      ? `<ul class="corr-examples">${q.examples.map(e => `<li>${e}</li>`).join("")}</ul>` : "";
    return `<div class="correction">
      ${hasRaw ? `<div class="corr-row"><span class="lbl">Ta réponse</span><span class="yours">${yours}</span></div>` : ""}
      <div class="corr-row"><span class="lbl">Bonne réponse</span><span class="good">${good}</span></div>
      ${others}
      ${why ? `<div class="corr-block why"><span class="lbl">Pourquoi c'est faux</span><div>${why}</div></div>` : ""}
      ${rule ? `<div class="corr-block rule"><span class="lbl">La règle</span><div>${rule}</div></div>` : ""}
      ${examples ? `<div class="corr-block"><span class="lbl">Exemples</span>${examples}</div>` : ""}
      ${q.tip ? `<div class="corr-block tip-box"><span class="lbl">Astuce</span><div>${q.tip}</div></div>` : ""}
      <div class="corr-link"><a href="#/fiches/${q.week}">Revoir la fiche de la semaine ${q.week} →</a></div>
    </div>`;
  }

  // ---------- Data index ----------
  const weeks = COURSE.weeks.slice().sort((a, b) => a.id - b.id);
  const allQuestions = [];
  const allVocab = [];
  weeks.forEach(w => {
    (w.questions || []).forEach((q, i) => allQuestions.push(Object.assign({ id: `w${w.id}-q${i}`, week: w.id }, q)));
    (w.vocab || []).forEach((v, i) => allVocab.push(Object.assign({ id: `w${w.id}-v${i}`, week: w.id }, v)));
  });
  const weekById = id => weeks.find(w => w.id === id);

  // ---------- Stats ----------
  function loadStats() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { q: {}, v: {} }; }
    catch (e) { return { q: {}, v: {} }; }
  }
  let stats = loadStats();
  function saveStats() { localStorage.setItem(STORE_KEY, JSON.stringify(stats)); }
  function record(kind, id, ok, given) {
    const s = stats[kind][id] || (stats[kind][id] = { ok: 0, ko: 0, last: null });
    ok ? s.ok++ : s.ko++;
    s.last = ok;
    // Keep the last wrong answer so "Mes erreurs" can show a full correction.
    if (ok) delete s.given;
    else if (given !== undefined) s.given = given;
    saveStats();
  }
  function weekRate(weekId) {
    let ok = 0, total = 0;
    allQuestions.filter(q => q.week === weekId).forEach(q => {
      const s = stats.q[q.id];
      if (s) { ok += s.ok; total += s.ok + s.ko; }
    });
    return total ? { rate: ok / total, total } : null;
  }
  function isWeak(q) {
    const s = stats.q[q.id];
    return s && (s.last === false || s.ko > s.ok);
  }

  function bar(rate) {
    if (rate == null) return `<div class="bar"><div style="width:0"></div></div>`;
    const cls = rate >= 0.75 ? "good" : rate >= 0.5 ? "mid" : "bad";
    return `<div class="bar ${cls}"><div style="width:${Math.round(rate * 100)}%"></div></div>`;
  }

  // ---------- Week selector ----------
  function weekChips(selected) {
    return `<div class="chips" id="week-chips">${weeks.map(w =>
      `<span class="chip ${selected.includes(w.id) ? "on" : ""}" data-week="${w.id}">S${w.id} · ${esc(w.title)}</span>`
    ).join("")}</div>`;
  }
  function bindChips() {
    $$("#week-chips .chip").forEach(c => c.addEventListener("click", () => c.classList.toggle("on")));
  }
  function selectedWeeks() {
    return $$("#week-chips .chip.on").map(c => Number(c.dataset.week));
  }

  // ---------- Views ----------
  function viewHome() {
    const done = Object.keys(stats.q).length;
    app.innerHTML = `
      <h1>Révisions anglais B1 · fascicule complet (semaines 1 à ${weeks.length})</h1>
      <div class="card">
        <p><strong>${weeks.length}</strong> semaines · <strong>${allQuestions.length}</strong> questions · <strong>${allVocab.length}</strong> flashcards.
        Tu as déjà répondu à <strong>${done}</strong> questions différentes.</p>
        <p class="muted">Ordre conseillé pour ce soir : lire la fiche d'une semaine, faire son quiz, puis passer à la suivante.
        Termine par un examen blanc et retravaille tes erreurs.</p>
        <div class="actions">
          <a class="btn" href="#/quiz">Lancer un quiz</a>
          <a class="btn secondary" href="#/examen">Examen blanc</a>
          <a class="btn secondary" href="#/erreurs">Mes points faibles</a>
          <a class="btn secondary" href="#/listening">Listening (${(COURSE.listenings || []).length} audios)</a>
          <a class="btn secondary" href="#/writing">Writing (${(COURSE.writing || []).length} sujets)</a>
        </div>
      </div>
      <div class="grid">
        ${weeks.map(w => {
          const r = weekRate(w.id);
          return `<div class="card week-tile" data-week="${w.id}">
            <div class="tag">Semaine ${w.id}</div>
            <h3>${esc(w.title)}</h3>
            <div class="muted">${(w.objectives || []).map(esc).join(" · ")}</div>
            ${bar(r && r.rate)}
            <div class="muted">${r ? `${Math.round(r.rate * 100)} % de réussite (${r.total} réponses)` : "Pas encore travaillé"}</div>
            <div class="actions">
              <a class="btn secondary" href="#/fiches/${w.id}">Fiche</a>
              <a class="btn" href="#/quiz/${w.id}">Quiz</a>
            </div>
          </div>`;
        }).join("")}
      </div>`;
  }

  function viewSheets(id) {
    const w = weekById(Number(id)) || weeks[0];
    app.innerHTML = `
      <div class="chips">${weeks.map(x =>
        `<a class="chip ${x.id === w.id ? "on" : ""}" href="#/fiches/${x.id}">S${x.id}</a>`).join("")}</div>
      <div class="card sheet">
        <div class="muted">Semaine ${w.id}${w.pages ? ` · pages ${esc(w.pages)}` : ""}</div>
        <h1>${esc(w.title)}</h1>
        ${w.objectives && w.objectives.length ? `<div class="objectives"><strong>Objectifs :</strong> ${w.objectives.map(esc).join(" · ")}</div>` : ""}
        ${(w.sections || []).map(s => `<h2>${esc(s.title)}</h2>${s.html}`).join("")}
        ${w.vocab && w.vocab.length ? `<h2>Vocabulaire</h2>
          <table><tr><th>Anglais</th><th>Français</th><th>Exemple</th></tr>
          ${w.vocab.map(v => `<tr><td><strong>${esc(v.en)}</strong></td><td>${esc(v.fr)}</td><td class="ex">${esc(v.ex || "")}</td></tr>`).join("")}
          </table>` : ""}
        <div class="actions">
          <a class="btn" href="#/quiz/${w.id}">Faire le quiz de la semaine ${w.id}</a>
          ${w.id < weeks.length ? `<a class="btn secondary" href="#/fiches/${w.id + 1}">Semaine suivante →</a>` : ""}
        </div>
      </div>`;
  }

  // ----- Flashcards -----
  function viewFlashSetup() {
    app.innerHTML = `
      <h1>Flashcards</h1>
      <div class="card">
        <p>Semaines à réviser :</p>
        ${weekChips(weeks.map(w => w.id))}
        <label class="inline">Sens
          <select id="dir">
            <option value="en">Anglais → Français</option>
            <option value="fr">Français → Anglais</option>
          </select>
        </label>
        <label class="inline"><input type="checkbox" id="weak-only"> Seulement les cartes ratées</label>
        <div class="actions"><button id="go">Commencer</button></div>
      </div>`;
    bindChips();
    $("#go").onclick = () => {
      const ws = selectedWeeks();
      let cards = allVocab.filter(v => ws.includes(v.week));
      if ($("#weak-only").checked) cards = cards.filter(v => stats.v[v.id] && stats.v[v.id].last === false);
      if (!cards.length) return alert("Aucune carte pour cette sélection.");
      runFlash(shuffle(cards), $("#dir").value);
    };
  }

  function runFlash(queue, dir) {
    let known = 0, again = 0, flipped = false;
    const total = queue.length;

    function render() {
      if (!queue.length) {
        app.innerHTML = `<div class="card"><h1>Terminé !</h1>
          <p>${total} cartes · ${known} sues du premier coup · ${again} à revoir.</p>
          <div class="actions"><a class="btn" href="#/flashcards">Recommencer</a><a class="btn secondary" href="#/quiz">Passer au quiz</a></div></div>`;
        return;
      }
      const c = queue[0];
      const front = dir === "en" ? c.en : c.fr;
      const back = dir === "en" ? c.fr : c.en;
      app.innerHTML = `
        <div class="counter">Reste ${queue.length} · Semaine ${c.week}</div>
        <div class="card flash" id="card">
          <div>${esc(front)}</div>
          ${flipped
            ? `<div class="back"><strong>${esc(back)}</strong>${c.ex ? `<div class="ex">${esc(c.ex)}</div>` : ""}</div>`
            : `<div class="back">(clique ou Espace pour retourner)</div>`}
        </div>
        <div class="actions" style="justify-content:center">
          ${flipped
            ? `<button class="ko" id="again">À revoir (1)</button><button class="ok" id="know">Je savais (2)</button>`
            : `<button id="flip">Retourner</button>`}
        </div>`;
      $("#card").onclick = flip;
      if (flipped) { $("#again").onclick = () => answer(false); $("#know").onclick = () => answer(true); }
      else $("#flip").onclick = flip;
    }
    function flip() { if (!flipped) { flipped = true; render(); } }
    function answer(ok) {
      const c = queue.shift();
      record("v", c.id, ok);
      if (ok) { if (!c._seen) known++; }
      else {
        if (!c._seen) again++;
        c._seen = true;
        queue.splice(Math.min(3, queue.length), 0, c);
      }
      flipped = false;
      render();
    }
    setKeys(e => {
      if (e.key === " ") { e.preventDefault(); flip(); }
      else if (flipped && e.key === "1") answer(false);
      else if (flipped && e.key === "2") answer(true);
    });
    render();
  }

  // ----- Quiz & exam -----
  function viewQuizSetup(weekId) {
    const pre = weekId ? [Number(weekId)] : weeks.map(w => w.id);
    app.innerHTML = `
      <h1>Quiz</h1>
      <div class="card">
        <p>Semaines :</p>
        ${weekChips(pre)}
        <label class="inline">Nombre de questions <input type="number" id="n" min="5" max="200" value="20" style="width:5rem"></label>
        <label class="inline"><input type="checkbox" id="weak-only"> Seulement mes erreurs</label>
        <p class="muted">Correction immédiate après chaque question, avec explication.</p>
        <div class="actions"><button id="go">Commencer</button></div>
      </div>`;
    bindChips();
    $("#go").onclick = () => {
      const ws = selectedWeeks();
      let qs = allQuestions.filter(q => ws.includes(q.week));
      if ($("#weak-only").checked) qs = qs.filter(isWeak);
      if (!qs.length) return alert("Aucune question pour cette sélection.");
      runQuiz(shuffle(qs).slice(0, Number($("#n").value) || 20), { exam: false });
    };
  }

  function viewExamSetup() {
    app.innerHTML = `
      <h1>Examen blanc</h1>
      <div class="card">
        <p>Questions tirées au hasard dans les semaines choisies, <strong>sans correction pendant l'épreuve</strong>.
        Résultat détaillé par semaine à la fin.</p>
        ${weekChips(weeks.map(w => w.id))}
        <label class="inline">Questions <input type="number" id="n" min="5" max="200" value="40" style="width:5rem"></label>
        <label class="inline">Durée (min) <input type="number" id="t" min="0" max="180" value="40" style="width:5rem"></label>
        <span class="muted">(0 = sans chrono)</span>
        <div class="actions"><button id="go">Démarrer l'examen</button></div>
      </div>`;
    bindChips();
    $("#go").onclick = () => {
      const ws = selectedWeeks();
      const n = Number($("#n").value) || 40;
      const pool = allQuestions.filter(q => ws.includes(q.week));
      if (!pool.length) return alert("Choisis au moins une semaine.");
      // Spread questions evenly across the selected weeks.
      const byWeek = ws.map(id => shuffle(pool.filter(q => q.week === id)));
      const picked = [];
      while (picked.length < n && byWeek.some(b => b.length)) {
        byWeek.forEach(b => { if (b.length && picked.length < n) picked.push(b.shift()); });
      }
      runQuiz(shuffle(picked), { exam: true, minutes: Number($("#t").value) || 0 });
    };
  }

  function runQuiz(questions, opts) {
    let idx = 0, answered = false, timerId = null;
    const results = [];
    const deadline = opts.exam && opts.minutes ? Date.now() + opts.minutes * 60000 : null;

    function finish() {
      clearInterval(timerId);
      setKeys(null);
      for (let i = results.length; i < questions.length; i++) {
        results.push({ q: questions[i], ok: false, given: "(pas de réponse)" });
        record("q", questions[i].id, false);
      }
      showResults(results, opts);
    }

    function header() {
      return `<div class="q-meta">Question ${idx + 1}/${questions.length} · Semaine ${questions[idx].week}
        ${questions[idx].source ? ` · ${esc(questions[idx].source)}` : ""}
        ${deadline ? ` · <span class="timer" id="timer"></span>` : ""}</div>
        ${bar(idx / questions.length)}`;
    }

    function tick() {
      const el = $("#timer");
      const left = Math.max(0, deadline - Date.now());
      if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
      if (left <= 0) finish();
    }

    function render() {
      answered = false;
      const q = questions[idx];
      let body;
      if (q.type === "mcq") {
        const order = shuffle(q.options.map((o, i) => i));
        body = `<div class="options">${order.map(i =>
          `<button class="option" data-i="${i}">${q.options[i]}</button>`).join("")}</div>`;
      } else if (q.type === "error") {
        body = `<div class="parts">${q.parts.map((p, i) =>
          `<button class="part" data-i="${i}">${esc(p)}</button>`).join("")}</div>`;
      } else {
        body = `${q.type === "order" ? `<div class="chips" id="words">${shuffle(q.words).map(w =>
            `<span class="chip">${esc(w)}</span>`).join("")}</div>` : ""}
          <input type="text" id="answer" autocomplete="off" spellcheck="false" placeholder="Ta réponse…">
          ${q.hint ? `<div class="muted" style="margin-top:.4rem">Indice : ${q.hint}</div>` : ""}
          <div class="actions">${q.type === "order" ? `<button class="secondary" id="clear">Effacer</button>` : ""}<button id="submit">Valider (Entrée)</button></div>`;
      }
      const label = TYPE_LABELS[q.type];
      app.innerHTML = `<div class="card">${header()}
        ${label ? `<div class="q-type">${label}</div>` : ""}
        ${q.prompt ? `<div class="q-prompt">${q.prompt}</div>` : ""}
        ${body}
        <div id="fb"></div>
        <div class="actions" id="nav">${opts.exam ? `<button class="secondary" id="stop">Terminer l'examen</button>` : `<button class="secondary" id="stop">Arrêter</button>`}</div>
      </div>`;
      if (q.type === "mcq") $$(".option").forEach(b => b.onclick = () => submit(Number(b.dataset.i)));
      else if (q.type === "error") $$(".part").forEach(b => b.onclick = () => submit(Number(b.dataset.i)));
      else {
        const input = $("#answer");
        input.focus();
        $("#submit").onclick = () => submit(input.value);
        if (q.type === "order") {
          $$("#words .chip").forEach(c => c.onclick = () => {
            if (answered || c.classList.contains("on")) return;
            c.classList.add("on");
            input.value = (input.value.trim() + " " + c.textContent).trim();
            input.focus();
          });
          $("#clear").onclick = () => {
            input.value = "";
            $$("#words .chip").forEach(c => c.classList.remove("on"));
            input.focus();
          };
        }
      }
      $("#stop").onclick = () => { if (confirm("Terminer maintenant ?")) finish(); };
      if (deadline) tick();
    }

    function submit(val) {
      if (answered) return;
      const q = questions[idx];
      if (isTyped(q) && !String(val).trim()) return;
      answered = true;
      const ok = isTyped(q) ? isFillCorrect(q, val) : val === q.answer;
      const given = q.type === "mcq" ? q.options[val] : q.type === "error" ? esc(q.parts[val]) : esc(val);
      const res = { q, ok, given, raw: val };
      results.push(res);
      record("q", q.id, ok, val);
      if (opts.exam) return next();

      if (!isTyped(q)) {
        $$(q.type === "mcq" ? ".option" : ".part").forEach(b => {
          const i = Number(b.dataset.i);
          b.disabled = true;
          if (i === q.answer) b.classList.add("correct");
          else if (i === val) b.classList.add("wrong");
        });
      } else {
        $("#answer").disabled = true;
        $("#submit").disabled = true;
        if ($("#clear")) $("#clear").disabled = true;
      }
      $("#fb").innerHTML = ok
        ? `<div class="feedback ok"><strong>Correct !</strong>
            ${q.type === "error" ? `<br>Phrase corrigée : ${correctedSentence(q)}` : ""}
            ${q.explain ? `<br>${q.explain}` : ""}</div>`
        : `<div class="feedback ko"><strong>Faux. Voici la correction :</strong>${correctionHtml(q, val)}</div>`;
      $("#nav").innerHTML = `${!ok && isTyped(q) ? `<button class="secondary" id="override">J'avais bon (faute de frappe)</button>` : ""}
        <button id="next">${idx + 1 < questions.length ? "Suivante (Entrée)" : "Voir le résultat"}</button>`;
      $("#next").onclick = next;
      $("#next").focus();
      const ov = $("#override");
      if (ov) ov.onclick = () => {
        res.ok = true;
        const s = stats.q[q.id]; s.ko--; s.ok++; s.last = true; saveStats();
        next();
      };
    }

    function next() {
      idx++;
      if (idx >= questions.length) finish();
      else render();
    }

    setKeys(e => {
      if (e.key !== "Enter") return;
      if (!answered && questions[idx] && isTyped(questions[idx])) { e.preventDefault(); submit($("#answer").value); }
      else if (answered && !opts.exam && document.activeElement !== $("#override")) { e.preventDefault(); next(); }
    });
    if (deadline) timerId = setInterval(tick, 1000);
    render();
  }

  function showResults(results, opts) {
    const ok = results.filter(r => r.ok).length;
    const total = results.length;
    const perWeek = {};
    results.forEach(r => {
      const p = perWeek[r.q.week] || (perWeek[r.q.week] = { ok: 0, total: 0 });
      p.total++; if (r.ok) p.ok++;
    });
    const note = total ? Math.round((ok / total) * 200) / 10 : 0;
    app.innerHTML = `
      <div class="card">
        <h1>${opts.exam ? "Résultat de l'examen blanc" : "Résultat du quiz"}</h1>
        <div class="score-big">${ok}/${total}</div>
        <div class="muted">soit ${note}/20</div>
        <h2>Par semaine</h2>
        ${Object.keys(perWeek).sort((a, b) => a - b).map(id => {
          const p = perWeek[id];
          return `<div><strong>S${id} · ${esc(weekById(Number(id)).title)}</strong> — ${p.ok}/${p.total}${bar(p.ok / p.total)}</div>`;
        }).join("")}
        <div class="actions">
          <a class="btn" href="#/erreurs">Retravailler mes erreurs</a>
          <a class="btn secondary" href="#/">Accueil</a>
        </div>
      </div>
      <div class="card">
        <h2>Correction</h2>
        ${results.map(r => `<div class="review-item ${r.ok ? "ok" : ""}">
          <div class="q-meta">Semaine ${r.q.week}</div>
          <div>${r.q.prompt || TYPE_LABELS[r.q.type] || ""}${r.q.type === "error" ? `<br>${r.q.parts.map(esc).join(" ")}` : ""}</div>
          ${r.ok ? `<div>Ta réponse : <strong>${r.given}</strong> ✓</div>` : correctionHtml(r.q, r.raw)}
        </div>`).join("")}
      </div>`;
  }

  function viewErrors() {
    const weak = allQuestions.filter(isWeak)
      .sort((a, b) => (stats.q[b.id].ko - stats.q[b.id].ok) - (stats.q[a.id].ko - stats.q[a.id].ok));
    const weakCards = allVocab.filter(v => stats.v[v.id] && stats.v[v.id].last === false);
    app.innerHTML = `
      <h1>Mes points faibles</h1>
      <div class="card">
        <h2 style="margin-top:0">Réussite par semaine</h2>
        ${weeks.map(w => {
          const r = weekRate(w.id);
          return `<div><strong>S${w.id} · ${esc(w.title)}</strong> — ${r ? Math.round(r.rate * 100) + " %" : "non travaillé"}${bar(r && r.rate)}</div>`;
        }).join("")}
        <div class="actions">
          <button id="redo" ${weak.length ? "" : "disabled"}>Refaire mes ${weak.length} questions ratées</button>
          <a class="btn secondary" href="#/flashcards">Flashcards (${weakCards.length} à revoir)</a>
          <button class="secondary" id="reset">Remettre à zéro</button>
        </div>
      </div>
      <div class="card">
        <h2 style="margin-top:0">Questions ratées</h2>
        ${weak.length ? weak.map(q => `<div class="review-item">
          <div class="q-meta">Semaine ${q.week} · ratée ${stats.q[q.id].ko} fois</div>
          <div>${q.prompt || TYPE_LABELS[q.type] || ""}${q.type === "error" ? `<br>${q.parts.map(esc).join(" ")}` : ""}</div>
          ${correctionHtml(q, stats.q[q.id].given)}
        </div>`).join("") : `<p class="muted">Aucune erreur enregistrée pour l'instant.</p>`}
      </div>`;
    $("#redo").onclick = () => runQuiz(shuffle(weak), { exam: false });
    $("#reset").onclick = () => {
      if (confirm("Effacer toute ta progression ?")) { stats = { q: {}, v: {} }; saveStats(); viewErrors(); }
    };
  }

  // ---------- Router ----------
  let keyHandler = null;
  function setKeys(fn) {
    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = fn;
    if (fn) document.addEventListener("keydown", fn);
  }

  function route() {
    setKeys(null);
    if (window.LISTENING) window.LISTENING.stop();
    if (window.WRITING) window.WRITING.stop();
    const [, page, arg] = (location.hash || "#/").split("/");
    $$(".topbar nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#/${page || ""}`));
    window.scrollTo(0, 0);
    switch (page) {
      case "fiches": return viewSheets(arg || 1);
      case "flashcards": return viewFlashSetup();
      case "quiz": return viewQuizSetup(arg);
      case "examen": return viewExamSetup();
      case "erreurs": return viewErrors();
      case "listening": return arg ? window.LISTENING.show(arg, app) : window.LISTENING.list(app);
      case "writing": return arg ? window.WRITING.show(arg, app) : window.WRITING.list(app);
      default: return viewHome();
    }
  }

  // Home tiles are clickable as a whole.
  app.addEventListener("click", e => {
    const tile = e.target.closest(".week-tile[data-week]");
    if (tile && !e.target.closest("a")) location.hash = `#/fiches/${tile.dataset.week}`;
  });

  // Shared with assets/listening.js and assets/writing.js.
  window.LH12 = { esc, normalize, expand, bar };

  window.addEventListener("hashchange", route);
  route();
})();
