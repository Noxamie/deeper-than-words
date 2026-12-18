import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../docs/assets/signature-studies.js',import.meta.url),'utf8');
const {questions,ids}=vm.runInNewContext(source+'\n({questions:signatureEpisodeQuestions,ids:Object.keys(signatureEpisodes)})');
assert.equal(ids.length,20);
for(const id of ids){
  const study={id};
  const items=questions(study,'deep');
  assert.ok(items.length>questions(study,'short').length,id);
  assert.equal(new Set(items.map(item=>item.id)).size,items.length,id);
  assert.equal(new Set(items.map(item=>item.prompt)).size,items.length,id);
  assert.equal(questions(study,'deep',{[items[0].id]:0}).length,items.length-3,id);
  assert.equal(questions(study,'deep',{[items[0].id]:5}).length,items.length-3,id);
  assert.equal(questions(study,'deep',{[items[0].id]:2}).length,items.length,id);
}
console.log('Episode routing and stable unique wording passed in 20 studies.');
