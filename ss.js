window.SS_SOURCE = window.SS_SOURCE || {"course":"Signals & Systems","title":"MCQ","questions":[]};

function getSSQuizzes() {
  const source = window.SS_SOURCE;
  const unitMap = {
    "I": { unitNum: 1, name: "Unit 1 - Signals & Systems", tags: ["unit-1", "unit-2"] },
    "II": { unitNum: 3, name: "Unit 3 - Signals & Systems", tags: ["unit-3", "unit-4"] },
    "III": { unitNum: 5, name: "Unit 5 - Signals & Systems", tags: ["unit-5"] }
  };

  const quizzes = [];
  const rawQuestions = source.questions || [];

  ["I", "II", "III"].forEach(uKey => {
    const info = unitMap[uKey];
    const uQuestions = rawQuestions.filter(q => q.unit === uKey);
    if (uQuestions.length === 0) return;

    quizzes.push({
      id: `ss-u${info.unitNum}`,
      subject: "S&S",
      unit: info.unitNum,
      name: info.name,
      title: info.name,
      category: "Signals & Systems",
      cycle: "engineering",
      difficulty: "medium",
      tags: ["s-and-s", "signals-and-systems", ...info.tags],
      questions: uQuestions.map((q, idx) => ({
        id: `ss-u${info.unitNum}-q${idx + 1}`,
        text: q.question,
        options: Object.values(q.options || {}),
        correct: typeof q.answer === 'string' ? q.answer.charCodeAt(0) - 65 : Number(q.answer)
      }))
    });
  });

  quizzes.push({
    id: "ss-combined",
    subject: "S&S",
    unit: [1, 3, 5],
    name: "S&S - All Units Combined",
    title: "Signals & Systems - All Units",
    category: "Signals & Systems",
    cycle: "engineering",
    difficulty: "medium",
    tags: ["s-and-s", "signals-and-systems", "combined"],
    questions: quizzes.flatMap(q => q.questions)
  });

  return quizzes;
}
