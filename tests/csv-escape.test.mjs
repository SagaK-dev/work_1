import test from 'node:test';import assert from 'node:assert/strict';import { csvEscape } from '../dist/assets/utils/core.js';
test('CSV exports formula-like imported strings as explicit text',()=>{
  for(const text of ['=1+1',' +1','-1','@formula','＝1','＋1','－1','＠test']) assert.equal(csvEscape(text),'"\t'+text+'"');
  for(const text of ['\t=1','\r=1','\n=1','\0=1'])assert.equal(csvEscape(text),'"\''+text+'"');
  assert.equal(csvEscape(-42),'"-42"');
  assert.equal(csvEscape('say "Hello", world'),'"say ""Hello"", world"');
});
