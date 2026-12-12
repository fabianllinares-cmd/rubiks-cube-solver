import {moveCode} from './apple-data.js';
// Face-relative notation diagrams: front, right and top are kept in one fixed view.
export function moveDiagram(move, label=true) {
 const face=move[0], inverse=move.includes("'"), half=move.endsWith('2');
 const polys=[];
 const polygon=(points,fill)=>polys.push(`<polygon points="${points.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>`);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){
  const front=(x,y)=>[8+x*28,49+y*28];
  const top=(x,y)=>[8+x*28+(3-y)*14,49-(3-y)*12];
  const right=(x,y)=>[92+x*14,49-x*12+y*28];
  const whiteF=face==='R'&&c===2||face==='L'&&c===0||face==='U'&&r===0||face==='D'&&r===2||face==='F';
  polygon([front(c,r),front(c+1,r),front(c+1,r+1),front(c,r+1)],whiteF?'#fff':'#999');
  polygon([top(c,r),top(c+1,r),top(c+1,r+1),top(c,r+1)],face==='U'||face==='R'&&c===2||face==='L'&&c===0?'#fff':'#aaa');
  polygon([right(c,r),right(c+1,r),right(c+1,r+1),right(c,r+1)],face==='R'||face==='U'&&r===0||face==='D'&&r===2?'#fff':'#888');
 }
 let arrow='';
 const line=(x1,y1,x2,y2)=>{
  const a=Math.atan2(y2-y1,x2-x1),len=11,w=6,bx=x2-len*Math.cos(a),by=y2-len*Math.sin(a);
  return `<path d="M${x1} ${y1} L${bx} ${by}" stroke="#111" stroke-width="5" fill="none"/><polygon points="${x2},${y2} ${bx-w*Math.sin(a)},${by+w*Math.cos(a)} ${bx+w*Math.sin(a)},${by-w*Math.cos(a)}" fill="#111"/>`;
 };
 if(face==='U'||face==='D'){
  const y=face==='U'?63:119;const left=face==='U'?!inverse:inverse;arrow=left?line(82,y,16,y):line(16,y,82,y);
 }else if(face==='R'||face==='L'){
  const x=face==='R'?78:22;const up=face==='R'?!inverse:inverse;arrow=up?line(x,125,x,54):line(x,54,x,125);
 }else if(face==='F'){
  arrow=inverse?'<path d="M75 110 C110 74 77 40 42 57" fill="none" stroke="#111" stroke-width="5"/><polygon points="34,61 45,45 48,63" fill="#111"/>':'<path d="M35 104 C10 70 42 43 73 60" fill="none" stroke="#111" stroke-width="5"/><polygon points="80,67 64,61 77,51" fill="#111"/>';
 }
 if(face==='B'){
  arrow='<text x="72" y="85" text-anchor="middle" font-family="Arial" font-size="17" fill="#111">Back face</text><text x="72" y="109" text-anchor="middle" font-family="Arial" font-size="14" fill="#111">'+(inverse?'90° CCW':'90° CW')+'</text>';
 }
 const code=moveCode(move);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 145 ${label?165:142}" role="img" aria-label="${code}"><rect width="145" height="165" fill="white"/>${polys.join('')}${arrow}${half?'<text x="115" y="125" font-size="18" fill="#111">2</text>':''}${label?`<text x="71" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="bold" fill="#111">${code}</text>`:''}</svg>`;
}
export function moveStrip(moves){return moves.split(' ').map(m=>`<div class="apple-move">${moveDiagram(m)}</div>`).join('');}
