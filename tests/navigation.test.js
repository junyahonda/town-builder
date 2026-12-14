import test from 'node:test';
import assert from 'node:assert/strict';
import {OverlayHistory} from '../navigation.js';
import {visibleCharacters,hitCharacter} from '../characters.js';
import {createTown,placeBuilding,startJob} from '../engine.js';
function harness(){
  const entries=[null];let cursor=0,listener,leaves=0;const rendered=[];
  const events={addEventListener(type,fn){listener=fn;}};
  const history={get state(){return entries[cursor];},replaceState(v){entries[cursor]=v;},pushState(v){entries.splice(++cursor);entries[cursor]=v;},back(){this.go(-1);},go(delta){if(cursor+delta<0){leaves++;return;}cursor+=delta;listener({state:entries[cursor]});}};
  return {nav:new OverlayHistory(history,events,v=>rendered.push(v)),history,rendered,get leaves(){return leaves;}};
}
test('Android Back and UI dismissal unwind nested sheets without leaving',()=>{
  const h=harness();h.nav.push({panel:'people'});h.nav.push({panel:'people',personId:'farmer'});
  h.history.back();assert.deepEqual(h.rendered.at(-1),{panel:'people'});
  h.nav.back();assert.equal(h.rendered.at(-1),null);assert.equal(h.nav.depth,0);assert.equal(h.leaves,0);
  h.history.back();assert.equal(h.leaves,1); // no extra stale overlay entry
});
test('placement Back restores parent and confirmation clears the whole overlay stack',()=>{
  const h=harness();h.nav.push({panel:'building',buildingId:'hall-1'});h.nav.push({mode:'placement',placement:{type:'hall',id:'hall-1',x:5,y:5}});
  h.nav.replace({mode:'placement',placement:{type:'hall',id:'hall-1',x:11,y:5}});assert.equal(h.nav.depth,2);
  h.nav.back();assert.equal(h.nav.view.panel,'building');assert.equal(h.leaves,0);
  h.nav.push({panel:'help'});h.nav.home();assert.equal(h.nav.view,null);assert.equal(h.nav.depth,0);assert.equal(h.leaves,0);
});
test('reloading preserves current history depth and view',()=>{
  const h=harness();h.nav.push({panel:'settings'});h.nav.push({panel:'reset'});
  const nav=new OverlayHistory(h.history,{addEventListener(){}},()=>{});assert.equal(nav.depth,2);assert.equal(nav.view.panel,'reset');
});
test('all visible characters get generous unscaled hit areas and hidden neighbors do not',()=>{
  const s=createTown();placeBuilding(s,'hospital',11,5);placeBuilding(s,'school',11,9);
  const project=(x,y)=>({x:(x-y)*44,y:(x+y)*22});
  assert.equal(visibleCharacters(s).length,5);
  for(const zoom of [.4,.78,1,1.65])for(const p of visibleCharacters(s)){
    const origin=project(p.x,p.y),cy=origin.y-16*zoom;
    assert.equal(hitCharacter(s,origin.x,cy,project,zoom),p.id);
    assert.equal(hitCharacter(s,origin.x+21.9,cy,project,zoom),p.id);
  }
  startJob(s,'doctor',1);assert.ok(!visibleCharacters(s).some(p=>p.id==='doctor'));
});
