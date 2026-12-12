const faceNames={U:'top',D:'bottom',R:'right',L:'left',F:'front',B:'back'};
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function describePuzzleMove(move,kind){
 const prime=move.endsWith("'"), small=move[0]===move[0].toLowerCase(),f=move[0].toUpperCase();
 if(kind==='pyraminx')return `${f==='B'?'Rear':faceNames[f][0].toUpperCase()+faceNames[f].slice(1)} ${small?'tip only':'corner layer, including tip'}: 120° ${prime?'anticlockwise':'clockwise'}, looking from that vertex toward the centre. Keep your grip.`;
 return `${faceNames[f][0].toUpperCase()+faceNames[f].slice(1)} face: ${move.endsWith('2')?'180° in either direction':`90° ${prime?'anticlockwise':'clockwise'}`}, looking directly at that face.`;
}
export function puzzleDiagram(move,kind){
 const f=move[0].toUpperCase(),prime=move.endsWith("'"),half=move.endsWith('2');
 const title=describePuzzleMove(move,kind);
 let drawing='';
 if(kind==='pyraminx'){
  const positions={U:[90,22],L:[25,125],R:[155,125],B:[90,92]};
  drawing='<path d="M90 22 L25 125 L155 125 Z" fill="#cad4de" stroke="#1b2737" stroke-width="3"/><path d="M68 57 H112 M47 91 H134 M68 57 L112 125 M112 57 L68 125 M47 91 L68 125 M134 91 L112 125 M68 57 L47 91 M112 57 L134 91 M47 91 H134" stroke="#55677b" fill="none" stroke-width="2"/>';
  const [x,y]=positions[f];
  drawing+=`<circle cx="${x}" cy="${y}" r="${move[0]===move[0].toLowerCase()?10:20}" fill="#72dfbf" fill-opacity=".7" stroke="#10261f" stroke-width="2" ${f==='B'?'stroke-dasharray="4 3"':''}/>`;
  drawing+='<text x="90" y="13">U</text><text x="12" y="137">L</text><text x="169" y="137">R</text><text x="90" y="97">B</text>';
 }else{
  const face=(fn,name)=>{for(let r=0;r<2;r++)for(let c=0;c<2;c++){
   const points=[fn(c,r),fn(c+1,r),fn(c+1,r+1),fn(c,r+1)].map(p=>p.join(',')).join(' ');
   const lit=name===f || name==='F'&&(f==='L'&&c===0||f==='R'&&c===1||f==='U'&&r===0||f==='D'&&r===1) || name==='U'&&(f==='L'&&c===0||f==='R'&&c===1||f==='F'&&r===1||f==='B'&&r===0) || name==='R'&&(f==='U'&&r===0||f==='D'&&r===1||f==='F'&&c===0||f==='B'&&c===1);
   drawing+=`<polygon points="${points}" fill="${lit?'#72dfbf':'#cad4de'}" stroke="#1b2737" stroke-width="2"/>`;
  }};
  face((x,y)=>[25+42*x,56+36*y],'F');
  face((x,y)=>[25+42*x+20*(2-y),56-16*(2-y)],'U');
  face((x,y)=>[109+20*x,56-16*x+36*y],'R');
  drawing+='<text x="66" y="96">F</text><text x="83" y="45">U</text><text x="131" y="85">R</text>';
 }
 const angle=kind==='pyraminx'?'120°':half?'180°':'90°';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 205" role="img" aria-label="${escape(title)}"><rect width="180" height="205" rx="8" fill="#fff"/><g font-family="Arial,sans-serif" text-anchor="middle" fill="#142131" font-size="14" font-weight="bold">${drawing}<text x="90" y="161" font-size="23">${escape(move.replace("'",'′'))} · ${angle}</text><text x="90" y="183">${half?'Either direction':prime?'↶ Anticlockwise':'↷ Clockwise'}</text><text x="90" y="199" font-size="10">${kind==='pyraminx'?'View from the turning vertex':`View the ${faceNames[f]} face directly`}</text></g></svg>`;
}
export function mountPuzzleGuide(root,guide){
 let timer=null,active=null,index=0,done=[];
 const key=`cube-compass-${guide.id}-progress`;
 try{done=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(done))done=[];}catch{}
 root.innerHTML=`<div class="apple-intro"><span class="eyebrow">${guide.subtitle}</span><h2>${guide.title}</h2><p>${guide.intro}</p><div class="apple-key"><b>Notation and grip</b><p>${guide.notation}</p><p>Diagrams show which part to turn and the viewing direction; they do not track your puzzle’s colours.</p></div><p class="apple-source">${guide.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`).join(' · ')}</p><p class="guide-progress" aria-live="polite"></p></div><div class="apple-lessons">${guide.steps.map((s,i)=>`<article class="apple-card guide-card"><div class="apple-card-copy"><span class="eyebrow">STEP ${i+1} OF ${guide.steps.length}</span><h3>${s.title}</h3><div class="apple-hold"><b>Hold</b><p>${s.hold}</p></div><p>${s.body}</p><p class="apple-check"><b>Check:</b> ${s.check}</p><label><input type="checkbox" data-guide-complete="${s.id}" ${done.includes(s.id)?'checked':''}> Practised</label></div>${s.algorithms.map(a=>`<section class="apple-algorithm"><h4>${a.label}</h4><p>${a.note}</p><code>${a.moves}</code><div class="apple-strip" tabindex="0" aria-label="${a.label} move diagrams">${a.moves.split(' ').map(m=>`<div class="apple-move">${puzzleDiagram(m,guide.id)}</div>`).join('')}</div><button data-guide-start="${a.id}">Practise these moves</button><div class="apple-player" data-guide-player="${a.id}" hidden><div class="apple-player-top"><div class="apple-player-move"></div><div><p class="apple-player-count" aria-live="polite"></p><p class="apple-player-description"></p></div></div><div class="apple-player-controls"><button data-guide-action="back">Previous</button><button data-guide-action="play">Play</button><button data-guide-action="next">Next</button><button data-guide-action="repeat">Repeat set</button><button data-guide-action="close">Close</button></div><label class="apple-speed">Playback <select data-guide-speed><option value="1600">Slow</option><option value="900">Normal</option><option value="450">Fast</option></select></label></div></section>`).join('')}</article>`).join('')}</div>`;
 const progress=()=>root.querySelector('.guide-progress').textContent=`${root.querySelectorAll('[data-guide-complete]:checked').length} / ${guide.steps.length} stages practised`;
 function pause(){clearInterval(timer);timer=null;if(active)active.el.querySelector('[data-guide-action="play"]').textContent='Play';}
 function render(){
  const {el,moves}=active,finished=index===moves.length;
  el.querySelector('.apple-player-move').innerHTML=finished?'<span class="apple-finished">✓</span>':puzzleDiagram(moves[index],guide.id);
  el.querySelector('.apple-player-count').textContent=finished?'Set complete':`Move ${index+1} / ${moves.length} · ${moves[index]}`;
  el.querySelector('.apple-player-description').textContent=finished?'Inspect your puzzle and follow this case’s instructions before repeating.':describePuzzleMove(moves[index],guide.id);
  el.querySelector('[data-guide-action="back"]').disabled=index===0;
  el.querySelector('[data-guide-action="next"]').disabled=finished;
 }
 root.addEventListener('change',e=>{
  if(e.target.matches('[data-guide-speed]'))pause();
  if(e.target.matches('[data-guide-complete]')){try{localStorage.setItem(key,JSON.stringify([...root.querySelectorAll('[data-guide-complete]:checked')].map(e=>e.dataset.guideComplete)));}catch{}progress();}
 });
 root.addEventListener('click',e=>{
  const start=e.target.closest('[data-guide-start]');
  if(start){pause();root.querySelectorAll('.apple-player').forEach(el=>el.hidden=true);const a=guide.steps.flatMap(s=>s.algorithms).find(a=>a.id===start.dataset.guideStart);active={el:root.querySelector(`[data-guide-player="${a.id}"]`),moves:a.moves.split(' ')};index=0;active.el.hidden=false;render();return;}
  const action=e.target.closest('[data-guide-action]')?.dataset.guideAction;
  if(!active||!action)return;
  if(action==='play'){
   if(timer){pause();return;}if(index===active.moves.length)index=0;
   render();active.el.querySelector('[data-guide-action="play"]').textContent='Pause';
   timer=setInterval(()=>{index++;render();if(index===active.moves.length)pause();},+active.el.querySelector('[data-guide-speed]').value);return;
  }
  pause();if(action==='close'){active.el.hidden=true;return;}
  if(action==='back')index=Math.max(0,index-1);
  if(action==='next')index=Math.min(active.moves.length,index+1);
  if(action==='repeat')index=0;
  render();
 });
 progress();return {pause};
}
