// quizzes.js - Modular Quiz Bank Helper & Data Interface
// Scalable loader for external quizzes.json with query, filter, and validation utilities.

(function () {
  const QuizService = {
    cache: null,

    /**
     * Load quizzes from external JSON or fallback
     * @param {string} url - Path to quizzes.json
     * @returns {Promise<Array>}
     */
    async loadQuizzes(url = 'quizzes.json') {
      if (this.cache) return this.cache;

      try {
        let rawData = null;

        // Try fetching external JSON
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (res.ok) {
            rawData = await res.json();
          }
        } catch (fetchErr) {
          console.warn('quizzes.js: Network fetch failed, checking offline fallback:', fetchErr);
        }

        // Offline fallback
        if (!rawData && typeof window !== 'undefined' && window.QUIZ_BANK_DATA) {
          rawData = window.QUIZ_BANK_DATA;
        }

        if (!Array.isArray(rawData)) {
          throw new Error('quizzes.js: Quiz bank data must be an array');
        }

        this.cache = rawData.map(q => this.normalizeQuiz(q));
        return this.cache;
      } catch (err) {
        console.error('quizzes.js: Error loading quizzes:', err);
        throw err;
      }
    },

    /**
     * Normalize a quiz and its questions to ensure scalable schema compliance
     */
    normalizeQuiz(quiz) {
      const unit = quiz.unit !== undefined ? quiz.unit : 1;
      const cycle = quiz.cycle || (/chem|bio|uhv|coi/i.test(quiz.subject) ? 'chemistry' : 'physics');
      
      return {
        id: String(quiz.id || ''),
        name: String(quiz.name || quiz.title || `${quiz.subject} Unit ${unit}`),
        title: String(quiz.title || quiz.name || ''),
        subject: String(quiz.subject || 'General'),
        category: String(quiz.category || quiz.subject || 'General'),
        unit: unit,
        cycle: cycle,
        difficulty: quiz.difficulty || 'medium',
        description: quiz.description || '',
        tags: Array.isArray(quiz.tags) ? quiz.tags.map(String) : [],
        note: quiz.note || '',
        questionsCount: Array.isArray(quiz.questions) ? quiz.questions.length : 0,
        questions: (Array.isArray(quiz.questions) ? quiz.questions : []).map((q, idx) => ({
          id: String(q.id || `${quiz.id || 'quiz'}-q${idx + 1}`),
          text: String(q.text || q.question || ''),
          options: Array.isArray(q.options) ? q.options.map(String) : [],
          correct: typeof q.correct === 'number' ? q.correct : 0,
          explanation: q.explanation ? String(q.explanation) : null,
          difficulty: q.difficulty || 'medium',
          category: q.category || q.topic || quiz.subject,
          tags: Array.isArray(q.tags) ? q.tags.map(String) : []
        }))
      };
    },

    /**
     * Filter quizzes by metadata
     */
    filterQuizzes(quizzes, filters = {}) {
      if (!Array.isArray(quizzes)) return [];
      return quizzes.filter(q => {
        if (filters.cycle && q.cycle !== filters.cycle) return false;
        if (filters.subject && q.subject !== filters.subject) return false;
        if (filters.unit !== undefined) {
          if (Array.isArray(q.unit) && !q.unit.includes(filters.unit)) return false;
          if (!Array.isArray(q.unit) && q.unit !== filters.unit) return false;
        }
        if (filters.difficulty && q.difficulty !== filters.difficulty) return false;
        if (filters.tag && !q.tags.includes(filters.tag)) return false;
        if (filters.search) {
          const s = filters.search.toLowerCase();
          const matchName = q.name.toLowerCase().includes(s);
          const matchSub = q.subject.toLowerCase().includes(s);
          const matchTag = q.tags.some(t => t.toLowerCase().includes(s));
          if (!matchName && !matchSub && !matchTag) return false;
        }
        return true;
      });
    }
  };

  if (typeof window !== 'undefined') {
    window.QuizService = QuizService;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizService;
  }
})();
