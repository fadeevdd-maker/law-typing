const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = file => fs.readFileSync(__dirname + '/../' + file, 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const answers = JSON.parse(read('answers/english-1.json'));
const part = (from, to) => html.slice(html.indexOf(from), html.indexOf(to,html.indexOf(from)));
assert(html.indexOf('<script src="english-1.js"></script>') >= 0);
for (const path of ['english-1.js','answers/english-1.json']) assert(sw.includes('./'+path));
const app = new Function('S','fetch','esc',[
  read('tgp-2026.js'),read('english-1.js'),
  part('const BUILTIN_EXAMS =','function parseQuestions'),
  part('const ANSWERS =','function rpdNote'),
  part('const ORAL_STOP =','let oralRec ='),
  'return {allExams, getExam, examTextDecks, examCardDecks, showAnswer, oralCheck}'
].join('\n'))({}, async url => ({ok:true,json:()=>JSON.parse(read(url))}),String);
(async () => {
  const ex = app.getExam('english-1');
  const ids = app.allExams().map(e => e.id);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(ex.questions.length,15);
  assert.equal(answers.length,15);
  const deck = app.examTextDecks().find(d=>d.id==='exam-english-1');
  assert.equal(deck.lang,'en');
  assert.equal(deck.items.length,15);
  const cards = app.examCardDecks().find(d=>d.id==='exam-english-1').cards;
  assert.equal(new Set(cards.map(c=>c.id)).size,45);
  for(const [i,q] of ex.questions.entries()){
    const a=answers[i],box={};
    assert.equal(q.n,i+1);
    assert.equal(q.n,a.n);
    assert(ex.modules[q.m] && q.plan.length===3 && q.cards.length===3);
    await app.showAnswer(ex,q.n,box);
    for(const s of [...a.answer,a.brief,a.extra[0].q,a.extra[0].a]) assert(s && box.innerHTML.includes(s));
    const result = app.oralCheck(q,a.answer.join(' '));
    assert(result.score >= 65,'Low coverage for topic '+q.n);
  }
  console.log('OK: English exam, 15 answers, oral checks, 45 cards, typing and cache');
})().catch(err=>{console.error(err);process.exitCode=1});
