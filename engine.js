export const SAVE_KEY = 'pinehaven.save.v1';
export const SIZE = 18;
export const BUILDINGS = {
  cottage: {name:'Cozy cottage',category:'Homes',cost:180,size:2,color:'#f4dcad',roof:'#ce785a',description:'A warm light in the window. A good place to begin.',base:25,xp:12},
  school: {name:'Schoolhouse',category:'Community',cost:480,size:2,color:'#f2c58b',roof:'#6c8c94',description:'Big ideas start in a little red schoolhouse.',base:55,xp:32,unlock:'teacher'},
  hospital: {name:'Hospital',category:'Community',cost:700,size:2,color:'#eee8d3',roof:'#7f9c9e',description:'A little care goes a long way. Welcomes Dr. Fern.',base:80,xp:45,unlock:'doctor'},
  farm: {name:'Willow farm',category:'Community',cost:260,size:2,color:'#d88062',roof:'#6b7770',description:'Plant something today. Thank yourself tomorrow.',base:35,xp:20,unlock:'farmer'},
  cafe: {name:'Honeybee café',category:'Shops',cost:350,size:2,color:'#efd4aa',roof:'#597b73',description:'Fresh bread, slow mornings, and familiar faces.',base:45,xp:24,unlock:'baker'},
  hall: {name:'Town hall',category:'Community',cost:850,size:2,color:'#e9d9b2',roof:'#607d82',description:'The heart of a town that does things its own way.',base:95,xp:50,unlock:'mayor'},
  gazebo: {name:'Garden gazebo',category:'Decor',cost:140,size:1,color:'#f4edda',roof:'#82a49b',description:'For quiet afternoons and absolutely no plans.',xp:10},
  statue: {name:'Founders’ statue',category:'Decor',cost:220,size:1,color:'#8bada7',roof:'#86aaa2',description:'A small tribute to the people who planted roots.',xp:15},
  tree: {name:'Maple tree',category:'Decor',cost:45,size:1,color:'#69a46c',description:'A little shade. A lot of character.',xp:4},
  flowers: {name:'Flower garden',category:'Decor',cost:60,size:1,color:'#e7a29c',description:'A cheerful patch of something beautiful.',xp:5},
};
export const PEOPLE = {
  mayor:{name:'Robin',title:'Your friendly townkeeper',color:'#cf955b',building:'hall',bio:'Has a plan, a notebook, and time for everyone.',tasks:[['Greet the neighbors',15,30,null],['Sort the town mail',60,85,'hall'],['Plan a street fair',300,230,'hall'],['Dream up tomorrow',1800,750,'hall']]},
  farmer:{name:'Wren',title:'The green-thumbed grower',color:'#7a9c67',building:'farm',bio:'Knows when it will rain. Usually right.',tasks:[['Water the seedlings',15,25,null],['Tend the orchard',60,75,'farm'],['Mend the garden fence',300,210,null],['Prepare the harvest',1800,680,'farm']]},
  baker:{name:'Milo',title:'Baker & early bird',color:'#d8ac68',building:'cafe',bio:'Believes most problems can be solved with a pastry.',tasks:[['Deliver fresh bread',20,35,null],['Brew a fresh pot',90,100,'cafe'],['Bake honey buns',600,350,'cafe'],['Perfect a new recipe',3600,1100,'cafe']]},
  teacher:{name:'Ada',title:'Collector of bright ideas',color:'#8e8cad',building:'school',bio:'Makes even rainy days feel full of possibility.',tasks:[['Read in the park',20,40,null],['Teach a little lesson',120,145,'school'],['Start an art club',900,500,'school'],['Prepare tomorrow’s class',7200,1800,'school']]},
  doctor:{name:'Dr. Fern',title:'A kind heart & steady hands',color:'#80a9a6',building:'hospital',bio:'Prescribes fresh air, good company, and actual medicine.',tasks:[['Take a wellness walk',20,45,null],['See the first patient',120,160,'hospital'],['Run a neighborhood clinic',900,550,'hospital'],['Care for the night shift',28800,4200,'hospital']]},
};
export const REVENUE = [{label:'A little while',seconds:20,mult:1},{label:'A slow morning',seconds:300,mult:4},{label:'A full afternoon',seconds:3600,mult:14},{label:'A good night',seconds:28800,mult:50}];
export const CROPS = [{id:'radish',name:'Radishes',seconds:15,cost:10,reward:35,color:'#cc6781'},{id:'carrot',name:'Carrots',seconds:60,cost:25,reward:100,color:'#dc9650'},{id:'corn',name:'Sweet corn',seconds:600,cost:60,reward:330,color:'#e7c967'},{id:'pumpkin',name:'Pumpkins',seconds:3600,cost:150,reward:1000,color:'#d18548'}];
export const SEASONS = {spring:{name:'Spring',subtitle:'New beginnings, in bloom.',ground:'#a7c892',edge:'#7ca46e',tree:'#70a26d',accent:'#e8adb0'},summer:{name:'Summer',subtitle:'Long days, little adventures.',ground:'#acc98a',edge:'#85a369',tree:'#609464',accent:'#e9cc78'},autumn:{name:'Autumn',subtitle:'A town in warm colors.',ground:'#c5bd89',edge:'#a29867',tree:'#cf965d',accent:'#bd7454'},winter:{name:'Winter',subtitle:'A little blanket of quiet.',ground:'#dce6db',edge:'#afc5bd',tree:'#99b5ad',accent:'#ecf3ef'}};
export const QUESTS = [{id:'first',title:'Put down roots',description:'Place a building or a little decoration.',stat:'built',goal:1,reward:100},{id:'neighbor',title:'A helping hand',description:'Send a neighbor on their first task.',stat:'tasksStarted',goal:1,reward:80},{id:'harvest',title:'From little seeds',description:'Harvest your first crop at Willow farm.',stat:'harvested',goal:1,reward:120},{id:'community',title:'A town with heart',description:'Build a schoolhouse and welcome Ada.',building:'school',goal:1,reward:150},{id:'care',title:'Room for everyone',description:'Build a hospital and welcome Dr. Fern.',building:'hospital',goal:1,reward:200}];
export function createTown(now=Date.now()) {
  const building=(id,type,x,y)=>({id,type,x,y,revenue:null,crop:null});
  return {version:1,coins:2500,xp:0,season:'spring',createdAt:now,savedAt:now,buildings:[building('hall-1','hall',5,5),building('cottage-1','cottage',9,5),building('cafe-1','cafe',5,9),building('farm-1','farm',9,9),building('gazebo-1','gazebo',7,3)],jobs:{},stats:{built:0,tasksStarted:0,harvested:0,collected:0},claimed:[],nextId:1};
}
export function unlocked(state,id){return state.buildings.some(b=>b.type===PEOPLE[id].building);}
export function isRoad(x,y){return x===8||y===8;}
export function canPlace(state,type,x,y,ignoreId=null){
  const size=BUILDINGS[type]?.size;
  if(!size||!Number.isInteger(x)||!Number.isInteger(y)||x<1||y<1||x+size>SIZE-1||y+size>SIZE-1)return false;
  for(let a=x;a<x+size;a++)for(let b=y;b<y+size;b++)if(isRoad(a,b))return false;
  return !state.buildings.some(b=>b.id!==ignoreId&&x<b.x+BUILDINGS[b.type].size&&x+size>b.x&&y<b.y+BUILDINGS[b.type].size&&y+size>b.y);
}
export function placeBuilding(state,type,x,y){
  const def=BUILDINGS[type];
  if(!def||state.coins<def.cost)throw Error('Not enough coins just yet. Try a task or harvest.');
  if(!canPlace(state,type,x,y))throw Error('Find an open patch, away from the path.');
  state.coins-=def.cost;state.xp+=def.xp;state.stats.built++;
  const b={id:`placed-${state.nextId++}`,type,x,y,revenue:null,crop:null};state.buildings.push(b);return b;
}
export function moveBuilding(state,id,x,y){const b=state.buildings.find(b=>b.id===id);if(!b||!canPlace(state,b.type,x,y,id))throw Error('That patch is already taken.');b.x=x;b.y=y;}
export function startJob(state,id,index,now=Date.now()){
  const task=PEOPLE[id]?.tasks[index];
  if(!task||!unlocked(state,id)||state.jobs[id])throw Error('This neighbor is not available.');
  if(task[3]&&!state.buildings.some(b=>b.type===task[3]))throw Error('Build the right place first.');
  state.jobs[id]={index,started:now,ends:now+task[1]*1000};state.stats.tasksStarted++;
}
export function collectJob(state,id,now=Date.now()){
  const job=state.jobs[id];if(!job||now<job.ends)throw Error('A little more time.');
  const reward=PEOPLE[id].tasks[job.index][2];state.coins+=reward;state.xp+=12;delete state.jobs[id];state.stats.collected++;return reward;
}
export function startRevenue(state,id,index,now=Date.now()){
  const b=state.buildings.find(b=>b.id===id),option=REVENUE[index];
  if(!b||!BUILDINGS[b.type].base||!option||b.revenue)throw Error('This building is not available.');
  b.revenue={index,started:now,ends:now+option.seconds*1000};
}
export function collectRevenue(state,id,now=Date.now()){
  const b=state.buildings.find(b=>b.id===id);if(!b?.revenue||now<b.revenue.ends)throw Error('A little more time.');
  const reward=BUILDINGS[b.type].base*REVENUE[b.revenue.index].mult;state.coins+=reward;state.xp+=8;b.revenue=null;state.stats.collected++;return reward;
}
export function plantCrop(state,id,cropId,now=Date.now()){
  const b=state.buildings.find(b=>b.id===id),crop=CROPS.find(c=>c.id===cropId);
  if(!b||b.type!=='farm'||b.crop||!crop)throw Error('This field is not available.');
  if(state.coins<crop.cost)throw Error('Not enough coins for these seeds.');
  state.coins-=crop.cost;b.crop={id:cropId,started:now,ends:now+crop.seconds*1000};
}
export function harvestCrop(state,id,now=Date.now()){
  const b=state.buildings.find(b=>b.id===id);if(!b?.crop||now<b.crop.ends)throw Error('Still growing. Good things take time.');
  const reward=CROPS.find(c=>c.id===b.crop.id).reward;state.coins+=reward;state.xp+=15;state.stats.harvested++;b.crop=null;return reward;
}
export function questProgress(state,q){return q.building?Number(state.buildings.some(b=>b.type===q.building)):state.stats[q.stat];}
export function claimQuest(state,id){const q=QUESTS.find(q=>q.id===id);if(!q||state.claimed.includes(id)||questProgress(state,q)<q.goal)throw Error('A little more to do first.');state.coins+=q.reward;state.xp+=20;state.claimed.push(id);return q.reward;}
const finite=(v)=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
export function validateSave(s){
  if(!s||s.version!==1||!finite(s.coins)||!finite(s.xp)||!SEASONS[s.season]||!Array.isArray(s.buildings)||s.buildings.length>300||!s.buildings.length||!s.jobs||!s.stats||!Array.isArray(s.claimed)||!Number.isInteger(s.nextId)||s.nextId<1)throw Error('This save does not look like a Pinehaven town.');
  const ids=new Set();
  for(const b of s.buildings){
    if(!b||!Object.hasOwn(BUILDINGS,b.type)||typeof b.id!=='string'||!/^[a-z0-9-]{1,64}$/.test(b.id)||ids.has(b.id)||!canPlace({...s,buildings:s.buildings.filter(a=>a!==b)},b.type,b.x,b.y))throw Error('This save has an invalid town layout.');ids.add(b.id);
    for(const key of ['revenue','crop'])if(b[key]){const t=b[key];if(!finite(t.started)||!finite(t.ends)||t.ends<t.started)throw Error('Invalid timer in save.');}
    if(b.revenue&&(!BUILDINGS[b.type].base||!REVENUE[b.revenue.index]))throw Error('Invalid revenue in save.');
    if(b.crop&&(b.type!=='farm'||!CROPS.some(c=>c.id===b.crop.id)))throw Error('Invalid crop in save.');
  }
  for(const [id,j] of Object.entries(s.jobs)){if(!PEOPLE[id]?.tasks[j?.index]||!finite(j.started)||!finite(j.ends)||j.ends<j.started||!unlocked(s,id))throw Error('Invalid neighbor task in save.');}
  for(const key of ['built','tasksStarted','harvested','collected'])if(!finite(s.stats[key]))throw Error('Invalid progress in save.');
  if(s.claimed.some(id=>!QUESTS.some(q=>q.id===id))||new Set(s.claimed).size!==s.claimed.length)throw Error('Invalid journal in save.');
  return s;
}
export function loadTown(storage){try{const raw=storage.getItem(SAVE_KEY);if(!raw)return {state:createTown(),notice:null};return {state:validateSave(JSON.parse(raw)),notice:null};}catch{return {state:createTown(),notice:'Your saved town could not be loaded. A fresh town is open; the previous save has not been overwritten.'};}}
export function saveTown(state,storage,now=Date.now()){state.savedAt=now;storage.setItem(SAVE_KEY,JSON.stringify(state));}
export function duration(seconds){if(seconds<60)return `${Math.ceil(seconds)}s`;if(seconds<3600)return `${Math.floor(seconds/60)}m${seconds%60?` ${Math.ceil(seconds%60)}s`:''}`;return `${Math.floor(seconds/3600)}h${Math.floor(seconds%3600/60)?` ${Math.floor(seconds%3600/60)}m`:''}`;}
export function remaining(timer,now=Date.now()){return Math.max(0,Math.ceil((timer.ends-now)/1000));}
