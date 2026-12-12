raw = open('C:/Users/Hp/Documents/coding/kannada2.txt', encoding='utf-8').read()
js = (
    "function getKannadaQuiz2() {\n"
    "  const rawQuestions = `" + raw + "`;\n"
    "  const questions = rawQuestions.trim().split(/\\r?\\n/).map((line) => {\n"
    "    const [number, text, ...options] = line.split('\\t');\n"
    "    return {\n"
    "      text: text.trim(),\n"
    "      options: options.map((option) => option.trim()),\n"
    "      correct: 0\n"
    "    };\n"
    "  });\n"
    "  return {\n"
    "    id: \"kannada-quiz-u2\",\n"
    "    subject: \"Kannada\",\n"
    "    unit: 2,\n"
    "    name: \"Unit 2 - Balake Kannada\",\n"
    "    questions\n"
    "  };\n"
    "}\n"
)
open('C:/Users/Hp/Documents/coding/kannada2func.txt', 'w', encoding='utf-8').write(js)
print('ok', len(js))
