import {test} from 'node:test';
import assert from 'node:assert/strict';
import {translate,chooseLanguage,dictionary} from '../src/i18n.js';
import {guideSource,guideSpanish,guideGerman} from '../src/guide-translations.js';
import {describe} from '../src/model.js';
import {describePuzzleMove} from '../src/puzzle-guides.js';
test('all guide instructions have Spanish and German translations',()=>{
 assert.equal(guideSource.length,96);
 for(const [index,text] of guideSource.entries()){
  assert.ok(guideSpanish[index]?.trim());assert.ok(guideGerman[index]?.trim());
  for(const lang of ['es','de'])assert.notEqual(translate(text,lang),text,text+' '+lang);
 }
 for(const translations of Object.values(dictionary))assert.equal(translations.length,2);
});
test('translated status, errors and move descriptions retain move notation and angle',()=>{
 assert.equal(translate('STEP 2 OF 5','es'),'PASO 2 DE 5');
 assert.equal(translate('Move 3 / 8 · Ri','de'),'Zug 3 / 8 · Ri');
 assert.equal(translate('0 / 4 stages practised','de'),'0 / 4 Schritte geübt');
 assert.equal(translate('  Play ','es'),'  Reproducir ');
 for(const lang of ['es','de']){
  for(const face of 'URFDLB')for(const suffix of ['',"'",'2']){
   const original=describe(face+suffix);assert.notEqual(translate(original,lang),original);
   const pocket=describePuzzleMove(face+suffix,'pocket');assert.notEqual(translate(pocket,lang),pocket);
  }
  for(const move of ['U',"L'",'R','B',"u'"]){const original=describePuzzleMove(move,'pyraminx');const result=translate(original,lang);assert.notEqual(result,original);assert.match(result,/120°/);}
  assert.notEqual(translate('Each color needs exactly nine stickers.',lang),'Each color needs exactly nine stickers.');
  assert.equal(translate("R U R' U'",lang),"R U R' U'");
 }
});
test('language selection honours explicit links, saved preference, browser and fallback',()=>{
 assert.equal(chooseLanguage({query:'es',saved:'de',browser:'en'}),'es');
 assert.equal(chooseLanguage({saved:'de',browser:'es-ES'}),'de');
 assert.equal(chooseLanguage({browser:'es-ES'}),'es');
 assert.equal(chooseLanguage({browser:'de-DE'}),'de');
 assert.equal(chooseLanguage({query:'fr',saved:'bad',browser:'fr'}),'en');
});
