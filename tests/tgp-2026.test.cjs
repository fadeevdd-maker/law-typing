const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'..');
const data = fs.readFileSync(path.join(root,'tgp-2026.js'),'utf8');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const sw = fs.readFileSync(path.join(root,'sw.js'),'utf8');
const exams = new Function(data+'\nreturn buildTgp2026Exams();')();
const hash = s => {let h=2166136261; for(const c of s) h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(16).padStart(8,'0');};
assert.deepEqual(exams.map(e=>e.questions.length),[60,70]);
assert.deepEqual(exams.map(e=>hash(e.questions.map(q=>q.q).join('\n'))),['edb5249e','991b8e94']);
const ids = new Set();
for(const e of exams) {
 assert(!ids.has(e.id)); ids.add(e.id);
 for(const [i,q] of e.questions.entries()){
  assert.equal(q.n,i+1);assert(e.modules[q.m]);assert(q.q.trim());
  assert(q.plan.length>=3);assert(q.plan.every(p=>typeof p==='string' && p.trim()));
  assert(q.cards.length>=3);assert(q.cards.every(c=>c.q.trim() && c.a.trim()));
  assert(q.norms.length && q.norms.every(n=>n.trim()));
 }
}
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script); new Function(sw);
const decl = script.slice(script.indexOf('const BUILTIN_EXAMS = '),script.indexOf('\nconst Q_STATUS = '));
const integrated = new Function(data+'\n'+decl+'\nreturn BUILTIN_EXAMS;')();
assert.equal(new Set(integrated.map(e=>e.id)).size,integrated.length);
assert.deepEqual(integrated.filter(e=>e.id.startsWith('tgp-')).map(e=>[e.id,e.questions.length]),[['tgp-zachet-2026',60],['tgp-exam-2027',70],['tgp-1',90]]);
const archive=integrated.find(e=>e.id==='tgp-1');
assert.equal(new Set(archive.questions.map(q=>q.n)).size,90);
assert(html.indexOf('<script src="tgp-2026.js"></script>')<html.indexOf('<script>'));
assert(sw.includes("'./tgp-2026.js'"));
assert(sw.includes('law-typing-v15'));
console.log('OK: 60 + 70 exact titles; all plans/cards/sources, 90 archive IDs, JS syntax, integrated data and offline cache.');
