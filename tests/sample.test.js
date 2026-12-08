    // sample data is valid for both languages
    for (const lang of ['en', 'he']) {
      const d = SP.sample.build(new Date(), lang);
      check('sample (' + lang + ') has exams in the future', d.exams.every((e) => e.startsAt > new Date()), true);
      check('sample (' + lang + ') exam subjects all exist', d.exams.every((e) => d.subjects.some((s) => s.name === e.subject)), true);
      const summary = L.gradeSummary(d.grades, d.subjects, settings);
      check('sample (' + lang + ') overall average computed', summary.overall !== null, true);
      check('sample (' + lang + ') exam ids are unique', new Set(d.exams.map((e) => e.id)).size, d.exams.length);
    }
    // study time is saved per test id, so a sample test must keep its id when the day or the language changes
    const sampleIds = (day, lang) => SP.sample.build(new Date(2026, 8, day, 8, 0), lang).exams.map((e) => e.id);
    check('sample exam ids stay the same on another day and language', sampleIds(25, 'he'), sampleIds(21, 'en'));
