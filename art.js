import {BUILDINGS,PEOPLE,SEASONS,SIZE} from './engine.js';
export const TILE_W=88,TILE_H=44;
export const iso=(x,y)=>({x:(x-y)*TILE_W/2,y:(x+y)*TILE_H/2});
const rand=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
function poly(c,points,fill,stroke=null,width=1.5){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke();}}
function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
function line(c,x,y,a,b,color,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function window(c,x,y,w=13,h=18){c.fillStyle='#f9efcc';c.fillRect(x-2,y-2,w+4,h+4);c.fillStyle='#7caaa9';c.fillRect(x,y,w,h);line(c,x+w/2,y,x+w/2,y+h,'#f2e9c9',2);line(c,x,y+h/2,x+w,y+h/2,'#f2e9c9',2);c.fillStyle='#d3ae7b';c.fillRect(x-3,y+h,w+6,3);}
export function drawTree(c,x,y,scale=1,season='spring',variant=0){c.save();c.translate(x,y);c.scale(scale,scale);const col=SEASONS[season].tree;ellipse(c,3,1,22,9,'#446c3b22');line(c,0,0,0,-45,'#8d7754',7);line(c,0,-23,14,-40,'#8d7754',4);if(variant%3===0){poly(c,[[-28,-24],[0,-87],[28,-24]],col);poly(c,[[-23,-47],[0,-99],[23,-47]],col);poly(c,[[0,-99],[23,-47],[6,-47]],'#345e3a22');}else{ellipse(c,-13,-50,22,26,col);ellipse(c,13,-52,22,28,col);ellipse(c,0,-70,25,26,col);ellipse(c,-10,-75,13,14,'#ffffff18');if(season==='spring'){for(let i=0;i<8;i++)ellipse(c,(rand(i+variant)*40)-20,-42-rand(i+50)*40,3,2.5,'#ead4bc');}if(season==='winter'){ellipse(c,0,-80,21,9,'#f2f5e9');ellipse(c,-15,-59,17,6,'#f2f5e9');}}c.restore();}
export function drawPerson(c,x,y,id,scale=1,walking=false){c.save();c.translate(x,y);c.scale(scale,scale);const color=PEOPLE[id]?.color||'#c88b65';ellipse(c,0,0,7,3,'#415e4333');line(c,-2,-7,-3,0,'#50544a',3);line(c,3,-7,4,0,'#50544a',3);c.fillStyle=color;c.fillRect(-5,-19,10,13);ellipse(c,0,-24,6,7,'#e6bd91');ellipse(c,0,-28,6,3,id==='doctor'?'#eae8db':'#6c5947');if(id==='farmer'){ellipse(c,0,-28,10,2,'#dab774');}if(id==='doctor'){c.fillStyle='#f7f3e7';c.fillRect(-5,-18,10,11);line(c,0,-17,0,-8,'#789b98',1);}line(c,-6,-16,-8,-9,'#e6bd91',3);line(c,6,-16,8,-9,'#e6bd91',3);c.restore();}
export function drawBuilding(c,type,x,y,{scale=1,season='spring',crop=null,selected=false,ghost=false,valid=true}={}){
  const d=BUILDINGS[type];c.save();c.translate(x,y);c.scale(scale,scale);
  if(ghost)c.globalAlpha=.72;
  ellipse(c,6,4,d.size===2?76:39,d.size===2?29:16,'#48683d24');
  if(type==='tree'){drawTree(c,0,0,1.1,season,2);c.restore();return;}
  if(type==='flowers'){poly(c,[[-34,0],[0,-17],[34,0],[0,17]],'#778858');for(let i=0;i<15;i++){const a=(rand(i+7)-.5)*52,b=(rand(i+19)-.5)*17;line(c,a,b,a,b-8,'#69905b',2);ellipse(c,a,b-10,4,3,['#e8b0a7','#f4dfa2','#db8f89'][i%3]);}c.restore();return;}
  if(type==='statue'){poly(c,[[-23,-1],[0,-13],[23,-1],[0,11]],'#c6c5aa');poly(c,[[-17,-5],[0,3],[0,-19],[-17,-27]],'#b8bba5');poly(c,[[0,3],[17,-5],[17,-27],[0,-19]],'#959f8e');poly(c,[[-20,-29],[0,-39],[20,-29],[0,-19]],'#d0d0b5');drawPerson(c,0,-34,'doctor',1.35);ellipse(c,0,-68,10,10,'#87a29a');poly(c,[[-11,-59],[8,-59],[13,-33],[-15,-33]],'#87a29a');line(c,9,-54,23,-65,'#87a29a',5);c.restore();return;}
  if(type==='gazebo'){
    poly(c,[[-38,0],[0,18],[38,0],[0,-17]],'#d2caad');poly(c,[[-35,-4],[0,13],[35,-4],[0,-22]],'#efe8cf');for(const [a,b]of[[-27,-5],[0,8],[27,-5],[0,-19]])line(c,a,b,a,b-41,'#f7f1de',5);line(c,-27,-17,0,-4,'#e8dfc4',4);line(c,0,-4,27,-17,'#e8dfc4',4);poly(c,[[-41,-47],[0,-70],[41,-47],[0,-26]],d.roof,'#678a81');poly(c,[[-41,-47],[0,-84],[41,-47],[0,-58]],'#9cbbb0');poly(c,[[0,-84],[41,-47],[0,-58]],'#719c90');ellipse(c,0,-83,3,3,'#ddc99c');c.restore();return;
  }
  // An original miniature, drawn as a tiny paper-and-painted-wood diorama.
  const farm=type==='farm',hall=type==='hall',hospital=type==='hospital',school=type==='school',cafe=type==='cafe';
  if(farm){
    poly(c,[[-78,0],[-10,-34],[78,10],[10,44]],'#b6aa79');
    for(let i=0;i<5;i++){line(c,0+i*12,9-i*6,29+i*10,24-i*6,'#826545',5);for(let j=0;j<4;j++){const a=3+i*12+j*7,b=6-i*6+j*3.5;line(c,a,b,a,b-9,'#668550',3);if(crop)ellipse(c,a,b-8,3.5,3,crop==='radish'?'#c97189':crop==='carrot'?'#e3aa60':'#d9c571');}}
    c.translate(-24,-13);c.scale(.72,.72);
  }
  const w=65,h=hall?63:hospital?62:school?61:48,deep=31;
  poly(c,[[-w,0],[0,32],[w,0],[0,-32]],'#d6cfb0');
  poly(c,[[-w,-h],[0,-h+32],[0,29],[-w,-3]],d.color,'#a28e6b',1);
  poly(c,[[0,-h+32],[w,-h],[w,-3],[0,29]],hospital?'#d4d9c5':cafe?'#dbc199':'#ddbf90','#a28e6b',1);
  // Roof, with softened eaves and separate sunny and shady planes.
  poly(c,[[-72,-h-4],[-6,-h-40],[72,-h-4],[6,-h+33]],d.roof,'#576c61',1.5);
  poly(c,[[-72,-h-4],[-39,-h-40],[26,-h+1],[6,-h+33]],d.roof);
  poly(c,[[-39,-h-40],[26,-h+1],[72,-h-4],[6,-h-43]],d.roof);
  poly(c,[[-39,-h-40],[26,-h+1],[6,-h+33],[-72,-h-4]],'#ffffff12');
  line(c,-72,-h-4,6,-h+33,'#e1d3ae',4);line(c,6,-h+33,72,-h-4,'#bdba98',3);
  for(let i=1;i<5;i++)line(c,-68+i*13,-h-7-i*6,8+i*12,-h+27-i*6,'#304b4220',1.2);
  // A little chimney.
  poly(c,[[29,-h-24],[41,-h-30],[41,-h-51],[29,-h-45]],'#c8bfa1');poly(c,[[29,-h-45],[41,-h-51],[33,-h-55],[21,-h-49]],'#eee3c6');poly(c,[[21,-h-49],[29,-h-45],[29,-h-24],[21,-h-28]],'#e1d1ae');
  c.save();c.transform(1,.49,0,1,0,0);window(c,-53,-h+9,13,18);window(c,-29,-h+9,13,18);c.fillStyle='#7b8269';c.fillRect(-9,-h+18,18,h-16);c.fillStyle='#acb295';c.fillRect(-6,-h+21,12,15);ellipse(c,5,-h+46,1.5,1.5,'#ead7a4');c.restore();
  c.save();c.transform(1,-.49,0,1,0,0);window(c,16,-h+43,13,18);window(c,40,-h+43,13,18);c.restore();
  if(cafe){poly(c,[[-61,-29],[-3,-1],[-3,-15],[-61,-43]],'#f3e5be');for(let i=0;i<6;i++)poly(c,[[-61+i*10,-43+i*4.9],[-51+i*10,-38+i*4.9],[-51+i*10,-24+i*4.9],[-61+i*10,-29+i*4.9]],i%2?'#e7d7ad':'#81a08e');line(c,-61,-27,-61,-3,'#7d8c70',2);line(c,-3,0,-3,27,'#7d8c70',2);ellipse(c,55,19,17,8,'#e0cd9f');line(c,55,19,55,31,'#938063',3);ellipse(c,40,28,6,3,'#789581');ellipse(c,73,20,6,3,'#789581');}
  if(hospital){c.fillStyle='#f1efda';c.fillRect(15,-h-13,26,25);c.fillStyle='#bd7668';c.fillRect(25,-h-9,7,17);c.fillRect(20,-h+2,17,7);}
  if(school||hall){poly(c,[[-16,-h-30],[0,-h-38],[16,-h-30],[0,-h-21]],'#eee2bd');poly(c,[[-16,-h-30],[0,-h-21],[0,-h-57],[-16,-h-66]],'#e6d4a9');poly(c,[[0,-h-21],[16,-h-30],[16,-h-66],[0,-h-57]],'#ceb98d');poly(c,[[-21,-h-64],[0,-h-85],[21,-h-64],[0,-h-54]],d.roof);ellipse(c,-8,-h-46,6,8,'#f8eac9');line(c,-8,-h-46,-8,-h-51,'#7d816b',1.5);line(c,-8,-h-46,-4,-h-44,'#7d816b',1.5);if(hall){line(c,0,-h-83,0,-h-109,'#858b73',2);poly(c,[[0,-h-108],[21,-h-103],[0,-h-97]],'#d29469');}}
  if(farm){c.restore();return;}
  // Flower boxes, entry steps, and shrubs make every lot feel lived in.
  poly(c,[[-13,20],[8,30],[23,23],[2,13]],'#ddd4b6');poly(c,[[-13,24],[8,34],[23,27],[23,23],[8,30],[-13,20]],'#bdb69b');ellipse(c,-59,5,11,7,'#789562');ellipse(c,52,8,11,6,'#789562');for(let i=0;i<5;i++)ellipse(c,-65+i*4,1-rand(i)*4,2,2,'#e9bd9f');
  if(season==='winter'){line(c,-68,-h-5,5,-h+29,'#f3f6e9',5);line(c,5,-h+29,67,-h-5,'#f3f6e9',4);}
  if(selected){ellipse(c,0,39,5,2,'#f7e7a7');}
  c.restore();
}
export class TownRenderer {
  constructor(canvas,getState,onTap,onChange){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.getState=getState;this.onTap=onTap;this.onChange=onChange;this.camera={x:0,y:0,zoom:1};this.placement=null;this.selected=null;this.pointers=new Map();this.drag=null;this.resize();new ResizeObserver(()=>this.resize()).observe(canvas);this.bind();this.frame=0;this.animate=this.animate.bind(this);requestAnimationFrame(this.animate);}
  resize(){const r=this.canvas.getBoundingClientRect();this.w=r.width;this.h=r.height;const d=Math.min(devicePixelRatio||1,2);this.canvas.width=r.width*d;this.canvas.height=r.height*d;this.dpr=d;if(!this.initialized){this.camera.zoom=r.width<600?.78:1;this.initialized=true;}this.dirty=true;}
  center(){this.camera.x=0;this.camera.y=0;this.dirty=true;}
  zoom(delta){this.camera.zoom=Math.max(.4,Math.min(1.65,this.camera.zoom+delta));this.dirty=true;}
  origin(){return {x:this.w/2+this.camera.x,y:this.h*(this.w<600?.48:.53)+this.camera.y};}
  screenToCell(sx,sy){const o=this.origin(),x=(sx-o.x)/this.camera.zoom,y=(sy-o.y)/this.camera.zoom+396;return {x:Math.floor(x/TILE_W+y/TILE_H),y:Math.floor(y/TILE_H-x/TILE_W)};}
  cellToScreen(x,y){const p=iso(x,y),o=this.origin();return {x:o.x+p.x*this.camera.zoom,y:o.y+(p.y-396)*this.camera.zoom};}
  bind(){const cv=this.canvas;cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(this.pointers.size===1)this.drag={x:e.clientX,y:e.clientY,cx:this.camera.x,cy:this.camera.y,moved:false};if(this.pointers.size===2){const p=[...this.pointers.values()];this.pinch={distance:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),zoom:this.camera.zoom};if(this.drag)this.drag.moved=true;}});
    cv.addEventListener('pointermove',e=>{if(!this.pointers.has(e.pointerId))return;this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(this.pointers.size===2&&this.pinch){const p=[...this.pointers.values()];this.camera.zoom=Math.max(.4,Math.min(1.65,this.pinch.zoom*Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/this.pinch.distance));this.dirty=true;return;}if(!this.drag)return;const dx=e.clientX-this.drag.x,dy=e.clientY-this.drag.y;if(Math.hypot(dx,dy)>7)this.drag.moved=true;if(this.drag.moved){this.camera.x=Math.max(-900,Math.min(900,this.drag.cx+dx));this.camera.y=Math.max(-650,Math.min(650,this.drag.cy+dy));this.dirty=true;}});
    // Open UI only on click, not pointerup: touch browsers synthesize a click
    // after pointerup, which otherwise falls through onto the newly opened UI.
    const finish=e=>{const drag=this.drag;this.pointers.delete(e.pointerId);this.pendingTap=null;if(!this.pointers.size){if(drag&&!drag.moved&&e.type!=='pointercancel'){const r=cv.getBoundingClientRect();this.pendingTap={x:e.clientX-r.left,y:e.clientY-r.top};}this.drag=null;this.pinch=null;}else if(drag)drag.moved=true;};cv.addEventListener('pointerup',finish);cv.addEventListener('pointercancel',finish);
    cv.addEventListener('click',()=>{const tap=this.pendingTap;this.pendingTap=null;if(tap)this.onTap(this.screenToCell(tap.x,tap.y),tap);});
    cv.addEventListener('wheel',e=>{e.preventDefault();this.zoom(e.deltaY<0?.07:-.07);},{passive:false});cv.addEventListener('keydown',e=>{const dirs={ArrowLeft:[45,0],ArrowRight:[-45,0],ArrowUp:[0,35],ArrowDown:[0,-35]};if(dirs[e.key]){e.preventDefault();this.camera.x+=dirs[e.key][0];this.camera.y+=dirs[e.key][1];this.dirty=true;}if(e.key==='+'||e.key==='=')this.zoom(.1);if(e.key==='-')this.zoom(-.1);});
  }
  hitBuilding(sx,sy){const state=this.getState();return [...state.buildings].sort((a,b)=>(b.x+b.y)-(a.x+a.y)).find(b=>{const p=this.cellToScreen(b.x+BUILDINGS[b.type].size/2,b.y+BUILDINGS[b.type].size/2),z=this.camera.zoom;return Math.abs(sx-p.x)<(BUILDINGS[b.type].size===2?71:33)*z&&sy<p.y+22*z&&sy>p.y-(BUILDINGS[b.type].size===2?130:80)*z;});}
  animate(t){if(this.dirty||t-this.frame>900){this.draw(t);this.frame=t;this.dirty=false;}requestAnimationFrame(this.animate);}
  draw(t=0){const c=this.ctx,s=this.getState(),season=SEASONS[s.season],z=this.camera.zoom,o=this.origin();c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,this.w,this.h);c.fillStyle=s.season==='winter'?'#e7ede3':'#e8eddf';c.fillRect(0,0,this.w,this.h);
    c.save();c.translate(o.x,o.y);c.scale(z,z);c.translate(0,-396);
    const corners=[[0,0],[792,396],[0,792],[-792,396]];poly(c,corners.map(([x,y])=>[x,y+14]),'#6d8b6530');poly(c,[[0,4],[792,400],[792,413],[0,809],[-792,413],[-792,400]],season.edge);poly(c,corners,season.ground);
    // Grass tufts and a quiet riverbank around the edge.
    for(let i=0;i<650;i++){const gx=rand(i+1)*17.8,gy=rand(i+900)*17.8;if(Math.abs(gx-8.5)<.8||Math.abs(gy-8.5)<.8)continue;const p=iso(gx,gy);line(c,p.x,p.y,p.x+3,p.y-1,i%3===0?'#ffffff22':'#587e4620',1.4);}
    for(let i=0;i<SIZE;i++){for(const [x,y]of[[8,i],[i,8]]){const p=iso(x,y);poly(c,[[p.x,p.y],[p.x+44,p.y+22],[p.x,p.y+44],[p.x-44,p.y+22]],'#dbd1ae');line(c,p.x-40,p.y+23,p.x,p.y+43,'#b4ae8e66',1);}}
    for(let i=1;i<17;i+=2){const p=iso(8.5,i+.1);ellipse(c,p.x,p.y,1.6,.8,'#b4ab87');}
    // Small village pond at the far western edge.
    const pond=iso(2.1,11.7);ellipse(c,pond.x,pond.y,99,50,'#c3c79d');ellipse(c,pond.x,pond.y-4,90,42,'#86b8b8');ellipse(c,pond.x-13,pond.y-8,70,29,'#94c4bf');for(let i=0;i<6;i++)line(c,pond.x-50+rand(i)*95,pond.y-24+rand(i+30)*40,pond.x-40+rand(i)*95,pond.y-24+rand(i+30)*40,'#c9dfcf',1.7);ellipse(c,pond.x+35,pond.y+8,8,3,'#789f73');ellipse(c,pond.x+35,pond.y+5,3,2,'#f0d4c6');
    const objects=[];
    for(let i=0;i<40;i++){const gx=1+rand(i+44)*15,gy=1+rand(i+124)*15;if((gx>4&&gx<13&&gy>3&&gy<13)||Math.abs(gx-8.5)<1||Math.abs(gy-8.5)<1||(gx<4&&gy>9&&gy<14)||s.buildings.some(b=>gx>b.x-.5&&gx<b.x+BUILDINGS[b.type].size+.5&&gy>b.y-.5&&gy<b.y+BUILDINGS[b.type].size+.5))continue;objects.push({depth:gx+gy,draw:()=>{const p=iso(gx,gy);drawTree(c,p.x,p.y,.65+rand(i+3)*.4,s.season,i);}});}
    for(const b of s.buildings){if(this.placement?.id===b.id)continue;const d=BUILDINGS[b.type],p=iso(b.x+d.size/2,b.y+d.size/2);objects.push({depth:b.x+b.y+d.size,draw:()=>{if(this.selected===b.id){poly(c,[[p.x-87,p.y],[p.x,p.y-44],[p.x+87,p.y],[p.x,p.y+44]],'#f9ebad77','#f7e3a2',2);}drawBuilding(c,b.type,p.x,p.y,{season:s.season,crop:b.crop?.id,selected:this.selected===b.id});if((b.revenue&&Date.now()>=b.revenue.ends)||(b.crop&&Date.now()>=b.crop.ends)){const yy=p.y-143+(Math.sin(t/500)*2);ellipse(c,p.x,yy,15,15,'#fff9df');ellipse(c,p.x,yy,10,10,'#dfb858');c.fillStyle='#806a32';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('+',p.x,yy+4);}else if(b.revenue||b.crop){const timer=b.crop||b.revenue,progress=Math.min(1,(Date.now()-timer.started)/(timer.ends-timer.started));c.fillStyle='#f6f0da';c.fillRect(p.x-22,p.y+31,44,5);c.fillStyle='#6c9376';c.fillRect(p.x-22,p.y+31,44*progress,5);}}});}
    let idx=0;for(const[id,person]of Object.entries(PEOPLE)){if(!s.buildings.some(b=>b.type===person.building))continue;const j=s.jobs[id];if(j&&person.tasks[j.index][3])continue;const x=8.45+Math.sin(idx*2.2)*.25,y=5.2+idx*1.7,p=iso(x,y);objects.push({depth:x+y+.2,draw:()=>drawPerson(c,p.x,p.y,id,1.08)});idx++;}
    objects.sort((a,b)=>a.depth-b.depth).forEach(o=>o.draw());
    if(this.placement){const p=this.placement,d=BUILDINGS[p.type];for(let x=1;x<17;x++)for(let y=1;y<17;y++){const q=iso(x,y);poly(c,[[q.x,q.y],[q.x+44,q.y+22],[q.x,q.y+44],[q.x-44,q.y+22]],'#ffffff06','#ffffff2a',1);}const q=iso(p.x+d.size/2,p.y+d.size/2);poly(c,[[q.x-d.size*44,q.y],[q.x,q.y-d.size*22],[q.x+d.size*44,q.y],[q.x,q.y+d.size*22]],p.valid?'#f7e6a380':'#d7897980',p.valid?'#fff6c4':'#a35045',3);drawBuilding(c,p.type,q.x,q.y,{season:s.season,ghost:true,valid:p.valid});}
    c.restore();
    // A few subtle seasonal petals or snowflakes, never a blinding overlay.
    if(s.season==='winter'||s.season==='autumn'){for(let i=0;i<23;i++){const x=rand(i+3)*this.w,y=(rand(i+17)*this.h+t*(s.season==='winter'?.009:.005))%this.h;ellipse(c,x,y,s.season==='winter'?2:3,2,s.season==='winter'?'#ffffffbb':'#ba815555');}}
  }
}
