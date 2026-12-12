import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Cube} from '../src/model.js';
import {pocketGuide,pyraminxGuide} from '../src/puzzle-guides-data.js';
import {describePuzzleMove,puzzleDiagram} from '../src/puzzle-guides.js';

test('2×2 positioning cases perform their advertised corner permutations and preserve the first layer',()=>{
 const cases=pocketGuide.steps.find(s=>s.id==='position').algorithms;
 const expected=[[0,2,3,1,4,5,6,7],[1,0,2,3,4,5,6,7],[2,1,0,3,4,5,6,7]];
 cases.forEach((a,i)=>{
  const cube=new Cube().move(a.moves);
  assert.deepEqual(cube.cp,expected[i]);
  assert.deepEqual(cube.co.slice(4),[0,0,0,0]);
 });
});

// Independent tetrahedral edge-sticker model: a clockwise vertex turn cycles
// the three incident edges and their face normals. The base is opposite U.
const cycles={U:{U:'U',L:'B',R:'L',B:'R'},L:{L:'L',U:'R',B:'U',R:'B'},R:{R:'R',U:'B',L:'U',B:'L'},B:{B:'B',U:'L',R:'U',L:'R'}};
const edgeIds=['BL','BR','BU','LR','LU','RU'];
const solved=()=>Object.fromEntries(edgeIds.map(e=>[e,{origin:e,stickers:Object.fromEntries('ULRB'.split('').filter(f=>!e.includes(f)).map(f=>[f,f]))}]));
function pyraminx(alg){
 let state=solved();
 for(const move of alg.split(' ')){
  for(let turn=0;turn<(move.endsWith("'")?2:1);turn++){
   const next={};
   for(const [e,piece] of Object.entries(state)){
    const map=e.includes(move[0])?cycles[move[0]]:Object.fromEntries('ULRB'.split('').map(v=>[v,v]));
    next[e.split('').map(v=>map[v]).sort().join('')]={origin:piece.origin,stickers:Object.fromEntries(Object.entries(piece.stickers).map(([f,color])=>[map[f],color]))};
   }
   state=next;
  }
 }
 return state;
}
test('Pyraminx last-layer sequences preserve the solved base and flip exactly the named two edges',()=>{
 const [cycle,flip]=pyraminxGuide.steps.find(s=>s.id==='last').algorithms;
 const base=['BL','BR','LR'],original=solved(),cycled=pyraminx(cycle.moves),flipped=pyraminx(flip.moves);
 for(const e of base){assert.deepEqual(cycled[e],original[e]);assert.deepEqual(flipped[e],original[e]);}
 assert.deepEqual(pyraminx(Array(3).fill(cycle.moves).join(' ')),original);
 for(const e of edgeIds)assert.equal(flipped[e].origin,e);
 for(const e of ['BU',...base])assert.deepEqual(flipped[e],original[e]);
 for(const e of ['LU','RU'])assert.ok(Object.entries(flipped[e].stickers).every(([f,color])=>f!==color));
});
test('puzzle notation distinguishes 120 degree main turns from tips and cube turns',()=>{
 assert.match(describePuzzleMove('R','pyraminx'),/corner layer, including tip: 120° clockwise/);
 assert.match(describePuzzleMove("u'",'pyraminx'),/tip only: 120° anticlockwise/);
 assert.match(describePuzzleMove('R2','pocket'),/180°/);
 assert.match(puzzleDiagram('R','pocket'),/90°/);
 assert.match(puzzleDiagram('R','pyraminx'),/120°/);
});
