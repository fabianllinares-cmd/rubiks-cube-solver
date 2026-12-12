import {guideDictionary} from './guide-translations.js';
import {uiDictionary} from './ui-translations.js';
export const dictionary={...guideDictionary,...uiDictionary};
export const supportedLanguages=['en','es','de'];
const words={
 es:{Up:'Arriba',Down:'Abajo',Right:'Derecha',Left:'Izquierda',Front:'Frontal',Back:'Trasera',Top:'Superior',Bottom:'Inferior',Rear:'Trasero',white:'blanco',red:'rojo',green:'verde',yellow:'amarillo',orange:'naranja',blue:'azul',top:'superior',bottom:'inferior',right:'derecha',left:'izquierda',front:'frontal',back:'trasera'},
 de:{Up:'Oben',Down:'Unten',Right:'Rechts',Left:'Links',Front:'Vorn',Back:'Hinten',Top:'Obere',Bottom:'Untere',Rear:'Hintere',white:'weiß',red:'rot',green:'grün',yellow:'gelb',orange:'orange',blue:'blau',top:'obere',bottom:'untere',right:'rechte',left:'linke',front:'vordere',back:'hintere'}
};
export function translate(text,lang='en'){
 if(!text||!supportedLanguages.includes(lang)||lang==='en')return text;
 const source=text.trim(),leading=text.match(/^\s*/)[0],trailing=text.match(/\s*$/)[0];
 const index=lang==='es'?0:1,w=words[lang],choose=(es,de)=>lang==='es'?es:de;
 let translated=dictionary[source]?.[index];
 let m;
 if(translated===undefined){
  if(w[source])translated=w[source];
  else if((m=source.match(/^STEP (\d+) OF (\d+)$/)))translated=choose(`PASO ${m[1]} DE ${m[2]}`,`SCHRITT ${m[1]} VON ${m[2]}`);
  else if((m=source.match(/^PRACTICE (\d+)$/)))translated=choose(`PRÁCTICA ${m[1]}`,`ÜBUNG ${m[1]}`);
  else if((m=source.match(/^(\d+) \/ (\d+) moves$/)))translated=choose(`${m[1]} / ${m[2]} movimientos`,`${m[1]} / ${m[2]} Züge`);
  else if((m=source.match(/^(\d+) \/ (\d+) (stages )?practised$/)))translated=choose(`${m[1]} / ${m[2]} ${m[3]?'etapas practicadas':'practicados'}`,`${m[1]} / ${m[2]} ${m[3]?'Schritte geübt':'geübt'}`);
  else if((m=source.match(/^Move (\d+) \/ (\d+) · (.+)$/)))translated=choose(`Movimiento ${m[1]} / ${m[2]} · ${m[3]}`,`Zug ${m[1]} / ${m[2]} · ${m[3]}`);
  else if((m=source.match(/^Watch at (\d+:\d+)$/)))translated=choose(`Ver en ${m[1]}`,`Ansehen ab ${m[1]}`);
  else if((m=source.match(/^(Up|Down|Right|Left|Front|Back) · (white|red|green|yellow|orange|blue)$/)))translated=`${w[m[1]]} · ${w[m[2]]}`;
  else if((m=source.match(/^Select (.+)$/)))translated=choose(`Elegir ${translate(m[1],lang)}`,`${translate(m[1],lang)} wählen`);
  else if((m=source.match(/^(.+), row (\d+), column (\d+): (white|red|green|yellow|orange|blue)$/)))translated=choose(`${translate(m[1],lang)}, fila ${m[2]}, columna ${m[3]}: ${w[m[4]]}`,`${translate(m[1],lang)}, Zeile ${m[2]}, Spalte ${m[3]}: ${w[m[4]]}`);
  else if((m=source.match(/^(Up|Down|Right|Left|Front|Back) face: (.+), looking directly at that face\.$/))){
   const turn={'90° clockwise':choose('90° horario','90° im Uhrzeigersinn'),'90° anticlockwise':choose('90° antihorario','90° gegen den Uhrzeigersinn'),'180° in either direction':choose('180° en cualquier sentido','180° in beide Richtungen'),'half turn (180°)':choose('media vuelta (180°)','halbe Drehung (180°)'),'clockwise (90°)':choose('sentido horario (90°)','im Uhrzeigersinn (90°)'),'counterclockwise (90°)':choose('sentido antihorario (90°)','gegen den Uhrzeigersinn (90°)')}[m[2]];
   if(turn)translated=choose(`Cara ${w[m[1]].toLowerCase()}: ${turn}, mirando de frente a esa cara.`,`${w[m[1]]}: ${turn}, direkt auf diese Fläche gesehen.`);
  }
  else if((m=source.match(/^(Top|Bottom|Right|Left|Front|Back) face: (.+), looking directly at that face\.$/))){
   const turn=m[2]==='180° in either direction'?choose('180° en cualquier sentido','180° in beide Richtungen'):m[2]==='90° clockwise'?choose('90° horario','90° im Uhrzeigersinn'):choose('90° antihorario','90° gegen den Uhrzeigersinn');
   translated=choose(`Cara ${w[m[1]].toLowerCase()}: ${turn}, mirando de frente a esa cara.`,`${w[m[1]]} Fläche: ${turn}, direkt auf diese Fläche gesehen.`);
  }
  else if((m=source.match(/^(Top|Right|Left|Rear) (tip only|corner layer, including tip): 120° (anticlockwise|clockwise), looking from that vertex toward the centre\. Keep your grip\.$/)))translated=choose(`${w[m[1]]}: ${m[2]==='tip only'?'solo la punta':'capa del vértice, incluida la punta'}, 120° ${m[3]==='clockwise'?'horario':'antihorario'}, mirando desde ese vértice al centro. Mantén el agarre.`,`${({Top:'Obere',Right:'Rechte',Left:'Linke',Rear:'Hintere'})[m[1]]} Ecke: ${m[2]==='tip only'?'nur die Spitze':'Eckebene einschließlich Spitze'}, 120° ${m[3]==='clockwise'?'im Uhrzeigersinn':'gegen den Uhrzeigersinn'}, von dieser Ecke zum Zentrum gesehen. Griff beibehalten.`);
  else if((m=source.match(/^View the (top|bottom|right|left|front|back) face directly$/)))translated=choose(`Mira de frente la cara ${w[m[1]]}`,`${w[m[1]][0].toUpperCase()+w[m[1]].slice(1)} Fläche direkt ansehen`);
  else if((m=source.match(/^90° (CCW|CW)$/)))translated=choose(`90° ${m[1]==='CW'?'horario':'antihorario'}`,`90° ${m[1]==='CW'?'im':'gegen den'} Uhrzeigersinn`);
  else if((m=source.match(/^(.+) move diagrams$/)))translated=choose(`Diagramas de ${translate(m[1],lang)}`,`Zugdiagramme: ${translate(m[1],lang)}`);
  else if((m=source.match(/^Move sequence (.+); scroll horizontally to see all moves$/)))translated=choose(`Secuencia ${m[1]}; desplázate horizontalmente para ver todos los movimientos`,`Zugfolge ${m[1]}; horizontal scrollen, um alle Züge zu sehen`);
  else if((m=source.match(/^Enlarge (.+) illustration$/)))translated=choose(`Ampliar ilustración: ${translate(m[1],lang)}`,`Bild vergrößern: ${translate(m[1],lang)}`);
  else if((m=source.match(/^(.+): red Apple Cube with cyan target outlines and blue guide arrow$/)))translated=choose(`${translate(m[1],lang)}: cubo manzana rojo con contornos cian y flecha azul`,`${translate(m[1],lang)}: roter Apfelwürfel mit türkisen Markierungen und blauem Pfeil`);
  else if((m=source.match(/^(.+) (cube pattern|move-by-move reference)$/)))translated=choose(`${translate(m[1],lang)}: ${m[2]==='cube pattern'?'patrón del cubo':'referencia paso a paso'}`,`${translate(m[1],lang)}: ${m[2]==='cube pattern'?'Würfelmuster':'Referenz Zug für Zug'}`);
  else if((m=source.match(/^Original reference (.+)$/)))translated=choose(`Referencia original ${m[1]}`,`Originalreferenz ${m[1]}`);
 }
 return translated===undefined?text:leading+translated+trailing;
}
export function chooseLanguage({query,saved,browser='en'}={}){
 for(const candidate of [query,saved,browser]){const code=candidate?.toLowerCase().split('-')[0];if(supportedLanguages.includes(code))return code;}
 return 'en';
}
export function enableLanguages(root){
 const texts=new WeakMap(),attributes=new WeakMap();
 const url=new URL(location.href);let saved;try{saved=localStorage.getItem('cube-compass-language');}catch{}
 let language=chooseLanguage({query:url.searchParams.get('lang'),saved,browser:navigator.language});
 const host=document.createElement('label');host.className='language-picker';host.innerHTML='<span>Language</span><select id="language" aria-label="Language" translate="no"><option value="en" lang="en">English</option><option value="es" lang="es">Español</option><option value="de" lang="de">Deutsch</option></select>';
 root.querySelector('header').append(host);const select=host.querySelector('select');select.value=language;
 const options={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt','title']};
 const observer=new MutationObserver(apply);
 function update(current,cache,set){
  if(!cache||current!==cache.last)cache={source:current,last:current};
  const value=translate(cache.source,language);if(value!==current)set(value);cache.last=value;return cache;
 }
 function apply(){
  observer.disconnect();
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode())){
   if(!node.parentElement||node.parentElement.closest('script,style,code,[translate="no"]'))continue;
   texts.set(node,update(node.nodeValue,texts.get(node),value=>{node.nodeValue=value;}));
  }
  root.querySelectorAll('[aria-label],[alt],[title]').forEach(el=>{
   const cache=attributes.get(el)||{};
   for(const name of ['aria-label','alt','title'])if(el.hasAttribute(name))cache[name]=update(el.getAttribute(name),cache[name],value=>el.setAttribute(name,value));
   attributes.set(el,cache);
  });
  document.documentElement.lang=language;
  document.title=translate('Cube Compass · Solve & Learn',language);
  observer.observe(root,options);
 }
 select.addEventListener('change',()=>{
  language=select.value;
  try{localStorage.setItem('cube-compass-language',language);}catch{}
  try{const next=new URL(location.href);next.searchParams.set('lang',language);history.replaceState(null,'',next);}catch{}
  apply();
 });
 apply();return {apply,get language(){return language;}};
}
