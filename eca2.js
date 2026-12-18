async function loadECAQuizzes() {
  const response = await fetch('ECA_MCQ_all_units.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Unable to load ECA question bank');
  const source = await response.json();
  
  // Mapping requested by user:
  // original 1 -> 2
  // original 2 -> 3
  // original 3 -> 1
  // original 4 -> 5
  // original 5 -> 4
  const unitMapping = { 1: 2, 2: 3, 3: 1, 4: 5, 5: 4 };

  const mappedUnits = source.units.map((unit) => {
    const newUnitNum = unitMapping[unit.unit] || unit.unit;
    return {
      ...unit,
      originalUnit: unit.unit,
      unit: newUnitNum
    };
  }).sort((a, b) => a.unit - b.unit);

  const quizzes = mappedUnits.map((unit) => ({
    id: `eca2-u${unit.unit}`,
    subject: 'ECA-2',
    unit: unit.unit,
    name: `Unit ${unit.unit} - Electric Circuit Analysis`,
    title: `Electric Circuit Analysis - Unit ${unit.unit}`,
    category: 'Electric Circuit Analysis',
    cycle: 'engineering',
    difficulty: 'medium',
    note: 'The answers have not been crosschecked/verified!',
    tags: ['eca-2', 'electric-circuit-analysis', `unit-${unit.unit}`],
    questions: unit.questions.map((question) => ({
      id: `eca2-${unit.originalUnit}-${question.id}`,
      text: question.question,
      options: Object.values(question.options),
      correct: question.answer.charCodeAt(0) - 65,
      category: question.btl || 'ECA-2',
      tags: ['eca-2', 'electric-circuit-analysis', `unit-${unit.unit}`]
    }))
  }));

  quizzes.push({
    id: 'eca2-combined',
    subject: 'ECA-2',
    unit: quizzes.map((q) => q.unit).sort((a, b) => a - b),
    name: 'ECA-2 - All Units Combined',
    title: 'Electric Circuit Analysis - All Units',
    category: 'Electric Circuit Analysis',
    cycle: 'engineering',
    difficulty: 'medium',
    note: 'The answers have not been crosschecked/verified!',
    tags: ['eca-2', 'electric-circuit-analysis', 'combined'],
    questions: quizzes.flatMap((quiz) => quiz.questions)
  });

  return quizzes;
}

async function registerECAQuizzes() {
  try {
    const quizzes = await loadECAQuizzes();
    quizzes.forEach((quiz) => {
      if (!allQuizzes.some((existing) => existing.id === quiz.id)) allQuizzes.push(quiz);
    });
    renderFilters();
    renderQuizzes();
  } catch (error) {
    console.error('ECA-2 quiz loading failed:', error);
  }
}
