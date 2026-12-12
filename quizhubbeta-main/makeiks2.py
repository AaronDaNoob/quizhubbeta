import docx, json, re

d = docx.Document(r'C:/Users/Hp/Downloads/Question Bank UNIT - 2.docx')
qs = []
for t in d.tables:
    cur = None
    for r in t.rows:
        cells = [c.text.strip() for c in r.cells]
        if cells[0].isdigit():
            if cur: qs.append(cur)
            cur = {'num': int(cells[0]), 'text': cells[2], 'opts': [], 'correct': None}
        elif cur is not None and cells[1] in ('a)', 'b)', 'c)', 'd)'):
            cell = r.cells[2]
            isbold = any(run.bold for p in cell.paragraphs for run in p.runs)
            opt_text = re.sub(r'^[a-zA-Z]\)\s*', '', cells[2])
            cur['opts'].append((opt_text, isbold))
            if isbold: cur['correct'] = len(cur['opts']) - 1
    if cur: qs.append(cur)

questions = []
for q in qs:
    questions.append({
        "text": q['text'],
        "options": [o[0] for o in q['opts']],
        "correct": q['correct']
    })

obj = {
    "id": "iks-u2",
    "subject": "IKS",
    "unit": 2,
    "name": "Unit 2 - Indian Knowledge System",
    "questions": questions
}

func = "function getIKSQuiz2() {\n  return " + json.dumps(obj, ensure_ascii=False) + ";\n}\n"
open('C:/Users/Hp/Documents/coding/iks2func.txt', 'w', encoding='utf-8').write(func)
print('ok', len(questions))
