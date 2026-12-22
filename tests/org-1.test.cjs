const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const read = f => fs.readFileSync(__dirname + '/../' + f, 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const part = (from, to) => html.slice(html.indexOf(from), html.indexOf(to, html.indexOf(from)));
assert(html.includes('<script src="org-1.js"></script>'));
assert(sw.includes("'./org-1.js'"));
const progress = {qp:{'igpr-1:1':{box:3}}, qEdit:{}};
const app = new Function('S','esc',[
  read('tgp-2026.js'),read('english-1.js'),read('org-1.js'),
  part('const BUILTIN_EXAMS =','function parseQuestions'),
  part('function questionPlan(', 'function rpdNote('),
  part('const ORAL_STOP =','let oralRec ='),
  'return {getExam, getQ, allExams, examTextDecks, examCardDecks, oralCheck, questionPlan, questionSources, qStatus}'
].join('\n'))(progress,String);
const ex = app.getExam('org-1');
const ids = app.allExams().map(e => e.id);
assert.equal(ids.length, new Set(ids).size);
assert.equal(ex.questions.length,50);
assert(!ex.answers);
// Titles in the supplied 2026/27 DOCX, trimming surrounding spaces only.
assert.equal(createHash('sha256').update(ex.questions.map(q=>q.q).join('\n')).digest('hex'),
  '048913110ff99aa4b5c5fc37ad9b6e71fa8eeb7a0c756b9ba45c343b4f9060fc');
const deck = app.examTextDecks().find(d=>d.id==='exam-org-1');
const cards = app.examCardDecks().find(d=>d.id==='exam-org-1').cards;
assert.equal(deck.items.length,50);
assert.equal(new Set(cards.map(c=>c.id)).size,200);
for(const [i,q] of ex.questions.entries()){
  assert.equal(q.n,i+1);
  assert(ex.modules[q.m]);
  assert.equal(q.groups.length,3);
  assert.equal(q.plan.length,6);
  assert(q.plan.every(t=>t.trim().length>40));
  assert.equal(q.cards.length,4);
  assert(q.cards.every(c=>c.q.endsWith('?')&&q.plan.includes(c.a)));
  assert.equal(app.oralCheck(q,q.plan.join(' ')).score,100);
  assert(deck.items[i].text.includes(q.plan[5]));
  assert.equal(app.questionPlan(ex,q).match(/<li>/g).length,6);
  assert(app.questionSources(ex,q).includes('PDF'));
  for(const x of q.norms.filter(x=>!x.includes('PDF'))) assert.match(ex.sourceUrls[x],/^https:\/\//);
}
progress.qEdit['org-1:1']={plan:['Свой план']};
assert.match(app.questionPlan(ex,app.getQ(ex,1)),/Свой план/);
assert.equal(app.qStatus(app.getExam('igpr-1'),1),'known');
console.log('OK: ORG 50 titles, plans, sources, 200 cards, oral check, edits, progress, cache');
