import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('const catalogBridgeRules ='),html.indexOf('const privateObservationIds'));
const predicate=html.slice(html.indexOf('function catalogBridgeEvidence'),html.indexOf('function catalogBridgeObservations('));
const program=code+predicate;
const {rules,match}=vm.runInNewContext(program+'\n({rules:catalogBridgeRules,match:catalogBridgeEvidence})');
assert.equal(rules.length,13);
for(const [id,a,i,x,b,j,y] of rules) {
  assert.notEqual(a,b);
  assert(match({[a+'-'+i]:x,[b+'-'+j]:y}).some(row=>row[0]===id));
  assert(!match({[a+'-'+i]:x}).some(row=>row[0]===id));
  assert(!match({[a+'-'+i]:x,[b+'-'+j]:-1}).some(row=>row[0]===id));
  assert(!match({[a+'-'+i]:(x+1)%3,[b+'-'+j]:y}).some(row=>row[0]===id));
}
console.log('Thirteen cross-study rules require both exact choices and exclude changed/skipped answers.');
