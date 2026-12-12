// quiz-bank.js - Scalable Quiz Bank Loader and Manager
(function () {
  window.QuizBank = {
    data: [],
    loaded: false,

    async load(url = 'quizzes.json') {
      try {
        let result = null;
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (res.ok) {
            result = await res.json();
          }
        } catch (fetchErr) {
          console.warn('Network fetch failed, checking fallback data:', fetchErr);
        }

        if (!result && window.QUIZ_BANK_DATA && Array.isArray(window.QUIZ_BANK_DATA)) {
          result = window.QUIZ_BANK_DATA;
        }

        if (!Array.isArray(result)) {
          throw new Error('Invalid quiz data format. Expected an array of quizzes.');
        }

        this.data = result.map(q => {
          const unit = q.unit !== undefined ? q.unit : 1;
          const cycle = q.cycle || (/chem|bio|uhv|coi/i.test(q.subject) ? 'chemistry' : 'physics');
          return {
            id: q.id,
            name: q.name || q.title || `${q.subject} Unit ${unit}`,
            title: q.title || q.name,
            subject: q.subject || 'General',
            category: q.category || q.subject || 'General',
            unit: unit,
            cycle: cycle,
            description: q.description || '',
            difficulty: q.difficulty || 'medium',
            tags: Array.isArray(q.tags) ? q.tags : [],
            questionsCount: (q.questions || []).length,
            questions: (q.questions || []).map((qu, idx) => ({
              id: qu.id || `${q.id}-q${idx + 1}`,
              text: qu.text || qu.question || '',
              options: Array.isArray(qu.options) ? qu.options : [],
              correct: typeof qu.correct === 'number' ? qu.correct : 0,
              explanation: qu.explanation || null,
              difficulty: qu.difficulty || 'medium',
              category: qu.category || q.subject,
              tags: Array.isArray(qu.tags) ? qu.tags : []
            }))
          };
        });

        this.loaded = true;
        window.quizBank = this.data;
        window.allQuizzes = this.data.slice();

        if (typeof renderFilters === 'function') renderFilters();
        if (typeof renderQuizzes === 'function') renderQuizzes();
        if (typeof updateHeader === 'function') updateHeader();
        if (typeof updateFilterUI === 'function') updateFilterUI();

        return this.data;
      } catch (err) {
        console.error('QuizBank load error:', err);
        throw err;
      }
    },

    getById(id) {
      return this.data.find(q => q.id === id) || null;
    },

    filter({ cycle, subject, unit, difficulty, tag, search }) {
      return this.data.filter(q => {
        if (cycle && q.cycle !== cycle) return false;
        if (subject && q.subject !== subject) return false;
        if (unit !== undefined) {
          if (Array.isArray(q.unit) && !q.unit.includes(unit)) return false;
          if (!Array.isArray(q.unit) && q.unit !== unit) return false;
        }
        if (difficulty && q.difficulty !== difficulty) return false;
        if (tag && !q.tags.includes(tag)) return false;
        if (search) {
          const s = search.toLowerCase();
          const matchName = q.name.toLowerCase().includes(s);
          const matchSub = q.subject.toLowerCase().includes(s);
          const matchTags = q.tags.some(t => t.toLowerCase().includes(s));
          if (!matchName && !matchSub && !matchTags) return false;
        }
        return true;
      });
    }
  };
})();
