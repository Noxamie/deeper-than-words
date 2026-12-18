import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../docs/assets/context-studies.js',import.meta.url),'utf8');
const lib=vm.runInNewContext(source+'\n({atlasContextStudies,atlasContextQuestions,atlasContextResults})');
assert.equal(Object.keys(lib.atlasContextStudies).length,16);
for(const id of Object.keys(lib.atlasContextStudies)){
  const study={id};
  const items=lib.atlasContextQuestions(study,'deep');
  assert.equal(items.length,6);
  assert.equal(lib.atlasContextQuestions(study,'short').length,2);
  assert.equal(new Set(items.map(item=>item.id)).size,6);
  const answers={[items[0].id]:5,[items[1].id]:4};
  assert.equal(lib.atlasContextQuestions(study,'deep',answers).length,5);
  assert.equal(lib.atlasContextResults(study,answers).length,0);
  answers[items[0].id]=0;
  assert.equal(lib.atlasContextResults(study,answers)[0].values.join(','),'0,4');
}
console.log('16 studies: stable contextual identifiers, mode depth, conditional branches and missing responses passed.');
