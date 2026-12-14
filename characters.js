import {PEOPLE} from './engine.js';
// Shared by painting and hit testing so zoom, job visibility, and unlocks agree.
export function visibleCharacters(state){
  const result=[];let index=0;
  for(const[id,p]of Object.entries(PEOPLE)){
    if(!state.buildings.some(b=>b.type===p.building))continue;
    const job=state.jobs[id];if(job&&p.tasks[job.index][3])continue;
    result.push({id,x:8.45+Math.sin(index*2.2)*.25,y:5.2+index*1.7});index++;
  }
  return result;
}
export function hitCharacter(state,sx,sy,project,zoom){
  return visibleCharacters(state).map(p=>{
    const screen=project(p.x,p.y),cx=screen.x,cy=screen.y-16*zoom;
    return {...p,distance:Math.hypot(sx-cx,sy-cy),hit:Math.abs(sx-cx)<=Math.max(22,9*zoom)&&Math.abs(sy-cy)<=Math.max(22,18*zoom)};
  }).filter(p=>p.hit).sort((a,b)=>a.distance-b.distance)[0]?.id||null;
}
