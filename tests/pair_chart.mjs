import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('function comparablePairAxes'),html.indexOf('function sharedRadar'));
const axes=vm.runInNewContext(code+'\ncomparablePairAxes');
const result=axes([
  ['Насколько легко попросить помощь?','2 из 5','4 из 5'],
  ['Насколько часто возникает тревога?','3 из 5','4 из 5'],
  ['Насколько легко сделать паузу?','3 из 5',''],
  ['Насколько легко назвать потребность?','1 из 5','1 из 5'],
  ['Насколько легко сказать «нет»?','0 из 5','3 из 5'],
]);
assert.equal(result.length,2);
assert.equal(result[0].a,2);
assert.equal(result[0].b,4);
assert.equal(result[1].a,1);
console.log('Paired radar excludes unmatched, missing, out-of-range and noncomparable answers.');
