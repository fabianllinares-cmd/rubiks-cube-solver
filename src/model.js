import Cube from 'cubejs';
export { Cube };
export const faces = ['U','R','F','D','L','B'];
export const names = {U:'Up · white',R:'Right · red',F:'Front · green',D:'Down · yellow',L:'Left · orange',B:'Back · blue'};
export function validate(text) {
 if(text.length!==54 || /[^URFDLB]/.test(text)) throw Error('Enter all 54 stickers.');
 for (const f of faces) if([...text].filter(x=>x===f).length!==9) throw Error('Each color needs exactly nine stickers.');
 faces.forEach((f,i)=>{if(text[i*9+4]!==f) throw Error('Keep each center in its original position.');});
 const c=Cube.fromString(text), s=c.toJSON();
 const permutation=(a,n)=>a.length===n && new Set(a).size===n && a.every(x=>Number.isInteger(x)&&x>=0&&x<n);
 if(!permutation(s.cp,8)||!permutation(s.ep,12)||c.asString()!==text) throw Error('These colors do not form the twelve edges and eight corners of a cube.');
 const parity=a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>y<x).length,0)%2;
 if(s.co.reduce((a,b)=>a+b,0)%3 || s.eo.reduce((a,b)=>a+b,0)%2 || parity(s.cp)!==parity(s.ep)) throw Error('This state is impossible: check for a flipped edge, twisted corner or swapped pieces.');
 return c;
}
export function describe(move){return `${names[move[0]].split(' · ')[0]} face: ${move.endsWith('2')?'half turn (180°)':move.endsWith("'")?'counterclockwise (90°)':'clockwise (90°)'}, looking directly at that face.`;}
