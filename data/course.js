// Shared container; each data/weekN.js file pushes one week into it.
window.COURSE = {
  weeks: [],
  // Filled by data/listening/lNN.js.
  listenings: [],
  // Filled by data/writing/wNN.js.
  writing: [],
  // Used by data/extra/weekN.js, loaded after the week files: appends without changing existing question ids.
  addQuestions(weekId, questions) {
    const week = this.weeks.find(w => w.id === weekId);
    if (!week) throw new Error(`Week ${weekId} must be loaded before its extra questions`);
    week.questions.push(...questions);
  }
};

