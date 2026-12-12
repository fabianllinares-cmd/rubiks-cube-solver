import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Cube,validate} from '../src/model.js';
test('valid solved and random cube states round trip',()=>{for(let i=0;i<30;i++){const c=Cube.random();assert.equal(validate(c.asString()).asString(),c.asString());}assert.ok(validate(new Cube().asString()).isSolved());});
test('rejects invalid counts, centers, flipped edge, corner twist, parity',()=>{const s=new Cube().asString();assert.throws(()=>validate(s.slice(1)));let a=[...s];a[0]='R';assert.throws(()=>validate(a.join('')));for(const edit of [c=>{c.eo[0]=1},c=>{c.co[0]=1},c=>{[c.ep[0],c.ep[1]]=[c.ep[1],c.ep[0]]}]){const c=new Cube();edit(c);assert.throws(()=>validate(c.asString()));}});
test('solver solves random states and playback reverses correctly',()=>{Cube.initSolver();for(let i=0;i<8;i++){const c=Cube.random(),start=c.asString(),solution=c.solve();c.move(solution);assert.ok(c.isSolved());c.move(Cube.inverse(solution));assert.equal(c.asString(),start);}});
