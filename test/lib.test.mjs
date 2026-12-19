import test from 'node:test';import assert from 'node:assert';import {normalizePrediction,urgency,mockTranslate,transcriptText} from '../lib.mjs';
test('normalizes nested prediction + log confidence',()=>{const c=normalizePrediction({prediction:[[{prediction:'Hello',confidence:Math.log(.8),timestamp_start_sec:0,timestamp_end_sec:1}]]});assert.equal(c[0].text,'Hello');assert.ok(Math.abs(c[0].confidence-.8)<1e-9)});
test('urgency triage',()=>{assert.equal(urgency('I have chest pain'),'urgent');assert.equal(urgency('I have fever'),'attention');assert.equal(urgency('hello'),'routine')});
test('mock labeled',()=>assert.match(mockTranslate().note,/MOCK/));
test('transcript',()=>assert.match(transcriptText([{time:'1',speaker:'Staff',text:'Hi'}]),/Staff: Hi/));
