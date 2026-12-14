import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
test('starter town is valid and unlocks three neighbors',()=>{
  const s=E.createTown(1000);assert.equal(E.validateSave(s),s);assert.deepEqual(Object.keys(E.PEOPLE).filter(id=>E.unlocked(s,id)),['mayor','farmer','baker']);
});
test('placement pays once, disallows collisions and paths, and moving is free',()=>{
  const s=E.createTown();const before=s.coins;const b=E.placeBuilding(s,'hospital',11,5);assert.equal(s.coins,before-700);assert.equal(E.unlocked(s,'doctor'),true);
  assert.throws(()=>E.placeBuilding(s,'school',11,5));assert.equal(s.coins,before-700);assert.equal(E.canPlace(s,'cottage',7,7),false);assert.equal(E.canPlace(s,'tree',-1,4),false);assert.equal(E.canPlace(s,'cottage',16,16),false);assert.equal(E.canPlace(s,'tree',1.3,4),false);
  E.moveBuilding(s,b.id,12,11);assert.equal(s.coins,before-700);assert.equal(b.x,12);assert.throws(()=>E.moveBuilding(s,b.id,5,5));assert.equal(b.x,12);
});
test('insufficient funds cannot buy a building or seeds',()=>{
  const s=E.createTown();s.coins=0;assert.throws(()=>E.placeBuilding(s,'tree',3,3));assert.throws(()=>E.plantCrop(s,'farm-1','radish'));assert.equal(s.buildings.length,5);assert.equal(s.buildings.find(b=>b.type==='farm').crop,null);
});
test('jobs survive serialization, finish offline, and cannot double-pay',()=>{
  const s=E.createTown();E.startJob(s,'farmer',0,1000);assert.throws(()=>E.startJob(s,'farmer',1,1000));assert.throws(()=>E.startJob(s,'doctor',0,1000));assert.throws(()=>E.collectJob(s,'farmer',15999));const loaded=E.validateSave(JSON.parse(JSON.stringify(s)));assert.equal(E.collectJob(loaded,'farmer',86400000),25);assert.throws(()=>E.collectJob(loaded,'farmer',86400000));assert.equal(loaded.coins,2525);
});
test('every neighbor has 3–6 progressively more rewarding tasks including indoor work',()=>{
  for(const p of Object.values(E.PEOPLE)){assert.ok(p.tasks.length>=3&&p.tasks.length<=6);assert.ok(p.tasks.some(t=>t[3]));for(let i=1;i<p.tasks.length;i++){assert.ok(p.tasks[i][1]>p.tasks[i-1][1]);assert.ok(p.tasks[i][2]>p.tasks[i-1][2]);}}
});
test('building income respects the timer and pays just once',()=>{
  const s=E.createTown();E.startRevenue(s,'hall-1',0,1000);assert.throws(()=>E.startRevenue(s,'hall-1',1,1000));assert.throws(()=>E.collectRevenue(s,'hall-1',20999));assert.equal(E.collectRevenue(s,'hall-1',21000),95);assert.throws(()=>E.collectRevenue(s,'hall-1',21000));assert.equal(s.coins,2595);E.startRevenue(s,'hall-1',3,22000);assert.equal(E.collectRevenue(s,'hall-1',28822000),4750);
});
test('farm crops and building income are independent and harvest charges seeds only once',()=>{
  const s=E.createTown();E.plantCrop(s,'farm-1','radish',1000);E.startRevenue(s,'farm-1',0,1000);assert.equal(s.coins,2490);assert.throws(()=>E.plantCrop(s,'farm-1','corn',2000));assert.throws(()=>E.harvestCrop(s,'farm-1',15999));assert.equal(E.harvestCrop(s,'farm-1',16000),35);assert.throws(()=>E.harvestCrop(s,'farm-1',16000));assert.equal(E.collectRevenue(s,'farm-1',21000),35);assert.equal(s.coins,2560);assert.equal(s.stats.harvested,1);
});
test('quest rewards cannot be claimed early or more than once',()=>{
  const s=E.createTown();assert.throws(()=>E.claimQuest(s,'first'));E.placeBuilding(s,'flowers',3,3);assert.equal(E.claimQuest(s,'first'),100);assert.throws(()=>E.claimQuest(s,'first'));assert.equal(s.coins,2540);
});
test('storage round trip retains layout, currency, tasks, crops, season and progress',()=>{
  const s=E.createTown();s.season='winter';E.placeBuilding(s,'school',11,5);E.startJob(s,'teacher',1,1000);E.plantCrop(s,'farm-1','corn',1000);E.startRevenue(s,'hall-1',1,1000);E.claimQuest(s,'first');const storage={value:null,getItem(){return this.value;},setItem(k,v){this.value=v;}};E.saveTown(s,storage,2000);const loaded=E.loadTown(storage);assert.deepEqual(loaded.state,s);assert.equal(loaded.notice,null);
});
test('corrupt saves are reported, never overwritten by loading, and imports reject broken state',()=>{
  const storage={getItem:()=>'{broken',setItem:()=>{throw Error('must not write');}};assert.ok(E.loadTown(storage).notice);for(const change of [s=>s.coins=-1,s=>s.buildings[0].x=8,s=>s.buildings[0].id='\"onclick=bad',s=>s.jobs.doctor={index:0,started:1,ends:5},s=>s.buildings[0].revenue={index:9,started:1,ends:2},s=>s.buildings[0].crop={id:'radish',started:1,ends:2},s=>s.claimed=['fake']]){const s=E.createTown();change(s);assert.throws(()=>E.validateSave(s));}
});
