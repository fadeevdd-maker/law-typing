const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = p => fs.readFileSync(__dirname+'/../'+p,'utf8');
const app = new Function(read('tgp-2026.js')+'\n'+read('tgp-terms.js')+
  '\nreturn {questions:buildTgp2026Exams()[0].questions, terms:TgpStudy.deck.cards};')();
const {terms, questions}=app;
assert.equal(terms.length,120);
assert.equal(new Set(terms.map(c=>c.id)).size,120);
assert.equal(new Set(terms.map(c=>c.q.toLowerCase().replaceAll('ё','е'))).size,120);
terms.forEach((c,i)=>{
  assert(c.a[0].length>35 && c.example.length>25);
  assert.match(c.ref,/^[МК]\d+(?:[–, ]+\d+)*$/);
  assert.equal(new Set(c.qs).size,c.qs.length);
  assert(c.qs.every(n=>questions[n-1]));
  assert.equal(Math.floor((c.qs[0]-1)/10),Math.floor(i/20));
});
for(const q of questions) {
  assert(terms.filter(c=>c.qs.includes(q.n)).length>=2);
  assert(q.cards.every(c=>c.a && !c.a.includes('/')));
}
assert(read('sw.js').includes("'./tgp-terms.js'"));
assert(read('index.html').includes('<script src="tgp-terms.js"></script>'));
console.log('OK: 120 distinct terms, 6 × 20 in order, definitions, examples, sources and all 60 tickets');
