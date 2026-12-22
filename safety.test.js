import test from 'node:test';
import assert from 'node:assert/strict';
import { safetySignal } from './safety.js';
test('flags direct urgent wording and never labels ordinary discussion urgent',()=>{
  for (const x of ['I am going to kill myself','They said they would end my life','possible overdose','I took too many tablets','I cannot breathe','I will hurt someone']) assert.equal(safetySignal(x).urgent,true,x);
  for (const x of ['I feel low today','Can we discuss suicide prevention?','I saw an overdose in a film','I need alcohol support']) assert.equal(safetySignal(x).urgent,false,x);
});
test('normalizes text and bounds what the safety panel receives',()=>{
  assert.equal(safetySignal('I will end my l\u200bife').urgent,true);
  assert.equal(safetySignal('x'.repeat(3000)).text.length,2000);
});
