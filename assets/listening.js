// Listening section: text-to-speech playback of radio scripts + exam-style questions graded on 20.
(function () {
  "use strict";

  const STORE_KEY = "lh12-listening-v1";
  const synth = window.speechSynthesis;
  const U = () => window.LH12; // helpers exposed by app.js (esc, normalize)
  const esc = s => U().esc(s);
  const norm = s => U().normalize(s);

  // ---------- Scores ----------
  function loadScores() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveScore(id, score) {
    const all = loadScores();
    const s = all[id] || { best: 0, attempts: 0 };
    s.attempts++;
    s.last = score;
    s.best = Math.max(s.best, score);
    all[id] = s;
    localStorage.setItem(STORE_KEY, JSON.stringify(all));
  }

  // ---------- Voices ----------
  let voices = [];
  function refreshVoices() {
    voices = synth ? synth.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)) : [];
    const warn = document.getElementById("l-novoice");
    if (warn && voices.length) warn.remove();
  }
  if (synth) {
    refreshVoices();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", refreshVoices);
    else synth.onvoiceschanged = refreshVoices;
  }

  const FEMALE = /female|zira|hazel|susan|libby|sonia|maisie|aria|jenny|emma|michelle|samantha|karen|moira|tessa|serena|kate|fiona|victoria|natasha|clara|ava|allison|joanna|amy|salli|kimberly|ivy|olivia|ruby|abbi|bella|hollie|elsie|mia|ana\b|catherine|heather|linda|eva/i;
  const MALE = /\bmale|david|george|ryan|thomas|guy\b|mark|daniel|alex\b|fred|oliver|arthur|james|eric|christopher|roger|brian|matthew|justin|joey|russell|william|liam|noah|ethan|alfie|elliot|harry|connor|andrew|richard|sean|davis|tony|jason/i;

  function voiceGender(v) {
    if (FEMALE.test(v.name)) return "female";
    if (MALE.test(v.name)) return "male";
    return "unknown";
  }

  function voiceScore(v) {
    let s = 0;
    if (/natural|neural|online/i.test(v.name)) s += 4;
    if (/en[-_]GB/i.test(v.lang)) s += 2;
    else if (/en[-_](US|IE|AU)/i.test(v.lang)) s += 1;
    if (/google/i.test(v.name)) s += 1;
    return s;
  }

  // One distinct voice per speaker when possible; pitch differences as a fallback.
  function castVoices(speakers) {
    const sorted = voices.slice().sort((a, b) => voiceScore(b) - voiceScore(a));
    const used = new Set();
    return speakers.map(sp => {
      let v = sorted.find(x => !used.has(x.name) && voiceGender(x) === sp.gender)
        || sorted.find(x => !used.has(x.name) && voiceGender(x) === "unknown")
        || sorted.find(x => !used.has(x.name))
        || sorted.find(x => voiceGender(x) === sp.gender)
        || sorted[0]
        || null;
      if (v) used.add(v.name);
      const genderOk = v && voiceGender(v) === sp.gender;
      return { voice: v, pitch: genderOk ? 1 : sp.gender === "male" ? 0.8 : 1.25 };
    });
  }

  // Chrome stops long utterances: speak sentence chunks of ~220 characters max.
  function chunk(text) {
    const sentences = text.match(/[^.!?]+[.!?]+[»'"]?\s*|[^.!?]+$/g) || [text];
    const out = [];
    let cur = "";
    sentences.forEach(s => {
      if ((cur + s).length > 220 && cur) { out.push(cur.trim()); cur = ""; }
      cur += s;
    });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  // ---------- Player ----------
  let player = null;

  function stopAll() {
    if (player) { player.stopped = true; player.timers.forEach(clearTimeout); }
    player = null;
    if (synth) synth.cancel();
    if (session && session.countdown) { clearInterval(session.countdown); session.countdown = null; }
  }

  // Plays script lines [from, to) and calls hooks.onLine(i) / hooks.onEnd().
  function play(doc, opts, hooks) {
    stopAll();
    if (!synth) { alert("Ton navigateur ne gère pas la synthèse vocale. Utilise Microsoft Edge ou Google Chrome."); return; }
    refreshVoices();
    const cast = castVoices(doc.speakers);
    const from = opts.from || 0;
    const to = opts.to === undefined ? doc.script.length : opts.to;
    const queue = [];
    for (let i = from; i < to; i++) chunk(doc.script[i].t).forEach(t => queue.push({ line: i, s: doc.script[i].s, t }));
    const p = { stopped: false, timers: [], utterances: [] };
    player = p;
    let k = 0;
    function next() {
      if (p.stopped) return;
      if (k >= queue.length) { player = null; if (hooks.onEnd) hooks.onEnd(); return; }
      const item = queue[k];
      const prev = queue[k - 1];
      if (hooks.onLine && (!prev || prev.line !== item.line)) hooks.onLine(item.line);
      const u = new SpeechSynthesisUtterance(item.t);
      const c = cast[item.s] || cast[0] || {};
      if (c.voice) { u.voice = c.voice; u.lang = c.voice.lang; } else u.lang = "en-GB";
      u.pitch = c.pitch || 1;
      u.rate = opts.rate || 1;
      u.onend = () => {
        k++;
        const nextItem = queue[k];
        const gap = nextItem && nextItem.s !== item.s ? 450 : 120;
        p.timers.push(setTimeout(next, gap));
      };
      u.onerror = u.onend;
      p.utterances.push(u); // keep a reference: Chrome may otherwise drop the onend event
      synth.speak(u);
    }
    next();
  }

  // ---------- Grading ----------
  // A key matches whole words, tolerating endings (plural, -ed, -ing, 's): "night train" matches "night trains".
  const reEscape = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const hasKey = (answer, variants) => {
    const a = norm(answer);
    return variants.some(v => {
      const words = norm(v).split(" ").filter(Boolean);
      if (!words.length) return false;
      return new RegExp(`(^| )${words.map(reEscape).join("[a-z']* ")}[a-z']*( |$)`).test(a);
    });
  };
  const half = x => Math.round(x * 2) / 2;

  function grade(q, ans) {
    if (q.type === "open" || q.type === "short") {
      const groups = q.type === "open" ? q.keys : q.answers;
      const found = groups.map(g => hasKey(ans || "", g));
      return { pts: half(q.points * found.filter(Boolean).length / groups.length), found };
    }
    if (q.type === "mcq") return { pts: ans === q.answer ? q.points : 0 };
    if (q.type === "gaps") {
      const ok = q.blanks.map((b, i) => !!(ans && ans[i]) && b.some(v => norm(v) === norm(ans[i])));
      return { pts: half(q.points * ok.filter(Boolean).length / q.blanks.length), ok };
    }
    if (q.type === "tf") {
      const ok = q.statements.map((st, i) => ans && ans[i] && ans[i].v === (st.answer ? "T" : "F"));
      return { pts: half(q.points * ok.filter(Boolean).length / q.statements.length), ok };
    }
    return { pts: 0 };
  }

  // ---------- Views ----------
  let session = null;

  const words = doc => doc.script.reduce((n, l) => n + l.t.split(/\s+/).length, 0);
  const minutes = doc => Math.max(1, Math.round(words(doc) / 150 * 2) / 2);
  const weekLabel = doc => (doc.week ? `Semaine ${doc.week}` : "Sujet d'examen");

  function viewList(app) {
    stopAll();
    refreshVoices();
    const docs = window.COURSE.listenings || [];
    const scores = loadScores();
    const voiceOk = synth && voices.length;
    app.innerHTML = `
      <h1>Listening</h1>
      <div class="card">
        <p>${docs.length} document${docs.length > 1 ? "s" : ""} audio au format de l'examen : émission de radio, questions comme dans le fascicule, note sur 20.</p>
        <ul>
          <li><strong>Mode examen</strong> : 1 minute pour lire les questions, <strong>3 écoutes</strong> séparées par 1 minute de pause, sans script.</li>
          <li><strong>Mode entraînement</strong> : écoutes illimitées, vitesse réglable, pause.</li>
        </ul>
        <p class="muted">Les voix sont générées par le navigateur. Pour des voix britanniques naturelles, utilise <strong>Microsoft Edge</strong>.
        Les documents ont été écrits pour l'entraînement (stations et personnes fictives).</p>
        ${voiceOk ? "" : `<div class="tip" id="l-novoice">Aucune voix anglaise détectée pour l'instant. Si rien ne se lance, ouvre l'application dans Edge ou Chrome, ou installe une voix anglaise dans Windows (Paramètres › Heure et langue › Voix).</div>`}
      </div>
      <div class="grid">
        ${docs.map(d => {
          const s = scores[d.id];
          return `<div class="card week-tile listen-tile" data-id="${d.id}">
            <div class="tag">${weekLabel(d)} · ~${minutes(d)} min · ${d.speakers.length} voix</div>
            <h3>${esc(d.title)}</h3>
            <div class="muted">${esc(d.programme)} · ${esc(d.station)}</div>
            ${U().bar(s ? s.best / 20 : null)}
            <div class="muted">${s ? `Meilleure note : ${s.best}/20 (${s.attempts} essai${s.attempts > 1 ? "s" : ""})` : "Pas encore fait"}</div>
          </div>`;
        }).join("")}
      </div>`;
    app.querySelectorAll(".listen-tile").forEach(t => t.onclick = () => { location.hash = `#/listening/${t.dataset.id}`; });
  }

  function questionForm(q, i) {
    const name = `q${i}`;
    let body = "";
    if (q.type === "open") body = `<textarea data-q="${i}" rows="3" placeholder="Answer in English…"></textarea>`;
    else if (q.type === "short") body = `<input type="text" data-q="${i}" autocomplete="off" spellcheck="false" placeholder="Answer…">`;
    else if (q.type === "mcq") body = `<div class="l-options">${q.options.map((o, k) =>
      `<label class="l-opt"><input type="radio" name="${name}" value="${k}"> ${esc(o)}</label>`).join("")}</div>`;
    else if (q.type === "gaps") {
      const parts = esc(q.text).split(/\{(\d+)\}/);
      body = `<div class="l-gaps">${parts.map((p, k) => (k % 2
        ? `<input type="text" class="gap" data-q="${i}" data-b="${p}" autocomplete="off" spellcheck="false" placeholder="(${Number(p) + 1})">`
        : p)).join("")}</div>`;
    } else if (q.type === "tf") {
      body = `<table class="l-tf">${q.statements.map((st, k) => `<tr>
        <td>${esc(st.text)}</td>
        <td class="nowrap"><label><input type="radio" name="${name}-${k}" value="T"> True</label>
          <label><input type="radio" name="${name}-${k}" value="F"> False</label></td>
        <td><input type="text" class="tf-corr" data-q="${i}" data-s="${k}" placeholder="Correction si False…" autocomplete="off"></td>
      </tr>`).join("")}</table>`;
    }
    return `<div class="l-question"><div class="l-prompt"><strong>${i + 1}-</strong> ${esc(q.prompt)}</div>${body}</div>`;
  }

  function collect(doc) {
    return doc.questions.map((q, i) => {
      if (q.type === "open" || q.type === "short") return document.querySelector(`[data-q="${i}"]`).value;
      if (q.type === "mcq") { const r = document.querySelector(`input[name="q${i}"]:checked`); return r ? Number(r.value) : null; }
      if (q.type === "gaps") return q.blanks.map((b, k) => document.querySelector(`.gap[data-q="${i}"][data-b="${k}"]`).value);
      if (q.type === "tf") return q.statements.map((st, k) => {
        const r = document.querySelector(`input[name="q${i}-${k}"]:checked`);
        return { v: r ? r.value : null, c: document.querySelector(`.tf-corr[data-q="${i}"][data-s="${k}"]`).value };
      });
      return null;
    });
  }

  function viewDoc(id, app) {
    stopAll();
    const doc = (window.COURSE.listenings || []).find(d => d.id === id);
    if (!doc) { location.hash = "#/listening"; return; }
    session = { doc, mode: null, plays: 0, countdown: null };
    app.innerHTML = `
      <div class="muted"><a href="#/listening">← Tous les documents</a> · ${weekLabel(doc)}</div>
      <div class="card">
        <h1 class="l-title">${esc(doc.title)}</h1>
        <div class="muted">${esc(doc.date || "")} · ~${minutes(doc)} min · ${doc.speakers.length} intervenant(e)s</div>
        <div id="l-setup" class="actions">
          <button id="mode-exam">Mode examen (3 écoutes)</button>
          <button class="secondary" id="mode-train">Mode entraînement</button>
        </div>
        <div id="l-player" class="l-player" hidden></div>
      </div>
      <form class="card" id="l-form" onsubmit="return false">
        <h2 style="margin-top:0">Questions</h2>
        <p class="muted">Avant l'écoute, lis le titre et les questions, et essaie de deviner le contenu du document.</p>
        ${doc.questions.map(questionForm).join("")}
        <div class="actions"><button type="button" id="l-submit">Valider mes réponses</button></div>
      </form>`;
    document.getElementById("mode-exam").onclick = () => startExam(doc);
    document.getElementById("mode-train").onclick = () => startTraining(doc);
    document.getElementById("l-submit").onclick = () => {
      if (session && session.mode === "exam" && session.plays < 3 && !confirm("Tu n'as pas fini les 3 écoutes. Valider quand même ?")) return;
      showResults(doc, collect(doc), app);
    };
  }

  function playerEl() { return document.getElementById("l-player"); }

  function startExam(doc) {
    session.mode = "exam";
    document.getElementById("l-setup").hidden = true;
    const el = playerEl();
    el.hidden = false;
    countdown(60, "Lecture des questions", () => examPlay(doc));
  }

  function countdown(sec, label, then) {
    const el = playerEl();
    let left = sec;
    const render = () => {
      el.innerHTML = `<div class="l-status"><span class="l-badge">${label}</span>
        <span class="timer">${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</span></div>
        <div class="actions"><button class="secondary" id="l-skip">Passer</button></div>`;
      document.getElementById("l-skip").onclick = finish;
    };
    function finish() { clearInterval(session.countdown); session.countdown = null; then(); }
    render();
    session.countdown = setInterval(() => { left--; if (left <= 0) finish(); else render(); }, 1000);
  }

  function examPlay(doc) {
    session.plays++;
    const n = session.plays;
    const el = playerEl();
    el.innerHTML = `<div class="l-status"><span class="l-badge playing">Écoute ${n}/3</span>
      <span class="muted" id="l-progress"></span></div>${U().bar(0)}`;
    play(doc, { rate: 1 }, {
      onLine: i => {
        const p = document.getElementById("l-progress");
        if (p) p.textContent = `${Math.round(i / doc.script.length * 100)} %`;
        const b = el.querySelector(".bar > div");
        if (b) b.style.width = `${Math.round(i / doc.script.length * 100)}%`;
      },
      onEnd: () => {
        if (n < 3) countdown(60, `Pause avant l'écoute ${n + 1}`, () => examPlay(doc));
        else el.innerHTML = `<div class="l-status"><span class="l-badge">Écoutes terminées</span>
          <span class="muted">Termine tes réponses puis clique sur « Valider mes réponses ».</span></div>`;
      }
    });
  }

  function startTraining(doc) {
    session.mode = "train";
    document.getElementById("l-setup").hidden = true;
    const el = playerEl();
    el.hidden = false;
    let current = 0;
    const render = playing => {
      el.innerHTML = `<div class="l-status"><span class="l-badge ${playing ? "playing" : ""}">${playing ? "Lecture…" : "Entraînement"}</span>
        <span class="muted">Écoutes : ${session.plays}</span></div>
        ${U().bar(current / doc.script.length)}
        <div class="actions">
          ${playing ? `<button id="l-pause">Pause</button>` : `<button id="l-play">${current ? "Reprendre" : "Écouter"}</button>`}
          <button class="secondary" id="l-restart">Depuis le début</button>
          <label class="inline">Vitesse
            <select id="l-rate">${[0.75, 0.85, 1, 1.1].map(r => `<option value="${r}" ${r === (session.rate || 1) ? "selected" : ""}>${r === 1 ? "normale" : "×" + r}</option>`).join("")}</select>
          </label>
        </div>`;
      document.getElementById("l-rate").onchange = e => { session.rate = Number(e.target.value); };
      document.getElementById("l-restart").onclick = () => { current = 0; go(); };
      if (playing) document.getElementById("l-pause").onclick = () => { stopAll(); render(false); };
      else document.getElementById("l-play").onclick = go;
    };
    const go = () => {
      if (current === 0) session.plays++;
      render(true);
      play(doc, { rate: session.rate || 1, from: current }, {
        onLine: i => { current = i; const b = el.querySelector(".bar > div"); if (b) b.style.width = `${Math.round(i / doc.script.length * 100)}%`; },
        onEnd: () => { current = 0; render(false); }
      });
    };
    render(false);
  }

  // ---------- Results ----------
  function highlight(text, evidence) {
    let html = esc(text);
    (evidence || []).forEach(ev => {
      const e = esc(ev);
      if (e && html.includes(e)) html = html.split(e).join(`<mark>${e}</mark>`);
    });
    return html;
  }

  function evidenceLines(doc, q) {
    const set = new Set();
    (q.evidence || []).forEach(ev => doc.script.forEach((l, i) => { if (l.t.includes(ev)) set.add(i); }));
    return [...set].sort((a, b) => a - b);
  }

  function correctionFor(doc, q, ans, g, i) {
    let detail = "";
    if (q.type === "open" || q.type === "short") {
      const groups = q.type === "open" ? q.keys : q.answers;
      const labels = q.keyLabels || groups.map(gr => gr[0]);
      detail = `
        <div class="corr-row"><span class="lbl">Ta réponse</span><span>${ans ? esc(ans) : "<em class='muted'>(vide)</em>"}</span></div>
        <div class="corr-row"><span class="lbl">Réponse modèle</span><span class="good">${esc(q.model || "")}</span></div>
        <div class="corr-block"><span class="lbl">Éléments attendus</span>
          <ul class="checklist">${groups.map((gr, k) => `<li class="${g.found[k] ? "ok" : "ko"}">${g.found[k] ? "✓" : "✗"} ${esc(labels[k] || gr[0])}
            ${g.found[k] ? "" : `<span class="muted">(mots attendus : ${gr.slice(0, 3).map(esc).join(", ")})</span>`}</li>`).join("")}</ul></div>`;
    } else if (q.type === "mcq") {
      detail = `
        <div class="corr-row"><span class="lbl">Ta réponse</span><span>${ans === null || ans === undefined ? "<em class='muted'>(aucune)</em>" : g.pts ? esc(q.options[ans]) : `<del>${esc(q.options[ans])}</del>`}</span></div>
        <div class="corr-row"><span class="lbl">Bonne réponse</span><span class="good">${esc(q.options[q.answer])}</span></div>`;
    } else if (q.type === "gaps") {
      const parts = esc(q.text).split(/\{(\d+)\}/);
      detail = `<div class="corr-block" style="border:0;padding:0;margin:0"><span class="lbl">Texte corrigé</span>
        <div class="l-gaps">${parts.map((p, k) => {
          if (!(k % 2)) return p;
          const b = Number(p);
          const given = ans && ans[b] ? ans[b] : "";
          return g.ok[b] ? `<ins>${esc(given)}</ins>`
            : `${given ? `<del>${esc(given)}</del> ` : ""}<ins>${esc(q.blanks[b][0])}</ins>`;
        }).join("")}</div></div>`;
    } else if (q.type === "tf") {
      detail = `<table class="l-tf result">${q.statements.map((st, k) => {
        const a = ans && ans[k];
        const given = a && a.v ? (a.v === "T" ? "True" : "False") : "—";
        return `<tr class="${g.ok[k] ? "ok" : "ko"}">
          <td>${esc(st.text)}</td>
          <td class="nowrap">${g.ok[k] ? "✓" : "✗"} ${given} → <strong>${st.answer ? "True" : "False"}</strong></td>
          <td>${st.answer ? "" : `<span class="good">${esc(st.correction || "")}</span>${a && a.c ? `<br><span class="muted">Ta correction : ${esc(a.c)}</span>` : ""}`}</td>
        </tr>`;
      }).join("")}</table>`;
    }
    const lines = evidenceLines(doc, q);
    return `<div class="card l-result">
      <div class="l-prompt"><span><strong>${i + 1}-</strong> ${esc(q.prompt)}</span>
        <span class="l-pts ${g.pts === q.points ? "full" : g.pts ? "part" : "zero"}">${g.pts}/${q.points}</span></div>
      <div class="correction">
        ${detail}
        ${q.explain ? `<div class="corr-block rule"><span class="lbl">Explication</span><div>${q.explain}</div></div>` : ""}
        ${lines.length ? `<div class="corr-block"><span class="lbl">Où l'entendre</span>
          ${lines.map(li => `<div class="l-evidence"><strong>${esc(doc.speakers[doc.script[li].s].name)} :</strong> « ${highlight(doc.script[li].t, q.evidence)} »</div>`).join("")}
          <button class="secondary small l-replay" data-from="${lines[0]}" data-to="${lines[lines.length - 1] + 1}">▶ Réécouter ce passage</button></div>` : ""}
      </div>
    </div>`;
  }

  function showResults(doc, answers, app) {
    stopAll();
    const graded = doc.questions.map((q, i) => grade(q, answers[i]));
    const total = half(graded.reduce((s, g) => s + g.pts, 0));
    const max = doc.questions.reduce((s, q) => s + q.points, 0);
    const score20 = half(total / max * 20);
    saveScore(doc.id, score20);
    const allEvidence = doc.questions.flatMap(q => q.evidence || []);
    app.innerHTML = `
      <div class="muted"><a href="#/listening">← Tous les documents</a></div>
      <div class="card">
        <h1 class="l-title">${esc(doc.title)}</h1>
        <div class="score-big">${score20}/20</div>
        <div class="muted">${total}/${max} points · ${esc(doc.programme)}, ${esc(doc.station)}</div>
        <p class="muted">Les réponses rédigées sont notées en cherchant les éléments clés attendus. Compare toujours avec la réponse modèle.</p>
        <div class="actions">
          <a class="btn" href="#/listening/${doc.id}" id="l-again">Refaire ce document</a>
          <a class="btn secondary" href="#l-transcript">Voir le script</a>
          <a class="btn secondary" href="#/listening">Autres documents</a>
        </div>
      </div>
      ${doc.questions.map((q, i) => correctionFor(doc, q, answers[i], graded[i], i)).join("")}
      <div class="card" id="l-transcript">
        <h2 style="margin-top:0">Script complet</h2>
        <p class="muted">En surligné : les passages qui contiennent les réponses. Clique sur ▶ pour réécouter une réplique.</p>
        ${doc.script.map((l, i) => `<div class="l-line" data-line="${i}">
          <button class="secondary small l-replay" data-from="${i}" data-to="${i + 1}" title="Réécouter">▶</button>
          <strong>${esc(doc.speakers[l.s].name)}</strong> <span class="muted">(${esc(doc.speakers[l.s].role)})</span> : ${highlight(l.t, allEvidence)}
        </div>`).join("")}
        <div class="actions"><button class="secondary" id="l-all">▶ Tout réécouter avec le script</button></div>
      </div>`;
    document.getElementById("l-again").onclick = e => { e.preventDefault(); viewDoc(doc.id, app); window.scrollTo(0, 0); };
    document.querySelector('a[href="#l-transcript"]').onclick = e => { e.preventDefault(); document.getElementById("l-transcript").scrollIntoView(); };
    const follow = i => {
      app.querySelectorAll(".l-line").forEach(el => el.classList.toggle("speaking", Number(el.dataset.line) === i));
    };
    app.querySelectorAll(".l-replay").forEach(b => b.onclick = () =>
      play(doc, { from: Number(b.dataset.from), to: Number(b.dataset.to) }, { onLine: follow, onEnd: () => follow(-1) }));
    document.getElementById("l-all").onclick = () => play(doc, {}, {
      onLine: i => { follow(i); const el = app.querySelector(`.l-line[data-line="${i}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); },
      onEnd: () => follow(-1)
    });
    window.scrollTo(0, 0);
  }

  window.LISTENING = {
    list: viewList,
    show: viewDoc,
    stop: stopAll,
    grade
  };
})();
