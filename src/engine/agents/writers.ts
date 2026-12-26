import type { Agent } from "./simulation";

// The full string stays in the document for screen readers, selection and wrapping.
// Measure once at assignment time. Each stop is the end of a rendered character.
function measure(field: HTMLElement) {
  const copy = field.firstElementChild as HTMLElement;
  const text = copy.firstChild as Text;
  const box = copy.getBoundingClientRect();
  const range = document.createRange();
  const stops = [];
  for (let i=0; i<text.length; i++) {
    range.setStart(text,i);
    range.setEnd(text,i+1);
    const r=range.getBoundingClientRect();
    if (!r.height) continue;
    const x=Math.ceil(r.right-box.left);
    const y=Math.max(0,Math.round(r.top-box.top));
    const bottom=Math.ceil(r.bottom-box.top);
    stops.push({x,y,bottom});
  }
  return {copy,stops,left:box.left,top:box.top+scrollY};
}

type Job = ReturnType<typeof measure> & {
  field: HTMLElement;
  start: number;
  fromX: number;
  fromY: number;
  duration: number;
  index: number;
};

export function createWriters() {
  const fields=Array.from(document.querySelectorAll<HTMLElement>("[data-write]"));
  const jobs=new Map<number,Job>();
  const waiting=new Set<HTMLElement>();
  const finished=new WeakSet<HTMLElement>();
  let enabled=false;
  let serial=0;
  // Re-arm after the visitor scrolls back above the section, away from the text.
  const replay=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(enabled && !entry.isIntersecting && entry.boundingClientRect.top>innerHeight){
        const field=entry.target as HTMLElement;
        replay.unobserve(field);
        finished.delete(field);
        field.classList.add("pending-copy");
        observer.observe(field);
      }
    }
  },{rootMargin:"0px 0px 15% 0px"});
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const field=entry.target as HTMLElement;
      if(entry.isIntersecting && enabled && !finished.has(field)){
        waiting.add(field);
      } else if(waiting.delete(field)) {
        reveal(field);
      }
    }
  },{rootMargin:"0px 0px -7% 0px"});

  function reveal(field:HTMLElement){
    field.classList.remove("pending-copy","selecting");
    field.style.removeProperty("--writer");
    delete field.dataset.tool;
    (field.firstElementChild as HTMLElement).style.removeProperty("clip-path");
    finished.add(field);
    observer.unobserve(field);
    if(enabled)replay.observe(field);
  }

  function clear(){
    jobs.forEach(job=>reveal(job.field));
    jobs.clear();
  }

  function toggle(live:boolean){
    if(enabled===live)return;
    enabled=live;
    if(!live){
      observer.disconnect();
      replay.disconnect();
      clear();
      waiting.clear();
      fields.forEach(el=>el.classList.remove("pending-copy"));
      return;
    }
    for(const field of fields){
      if(finished.has(field)){replay.observe(field);continue;}
      field.classList.add("pending-copy");
      observer.observe(field);
    }
  }

  function tick(now:number, agents:Agent[], count:number, width:number, height:number, scroll:number){
    if(!waiting.size && !jobs.size)return;
    // Resolve simultaneous requests before styling any of the newly assigned fields.
    const assigned:Job[]=[];
    for(const field of Array.from(waiting)){
      if(jobs.size>=count)break;
      const preferred=Number(field.dataset.write)%count;
      let id=preferred;
      while(jobs.has(id)) id=(id+1)%count;
      waiting.delete(field);
      const a=agents[id];
      if(field.firstElementChild?.firstChild?.nodeType!==Node.TEXT_NODE){
        reveal(field);
        continue;
      }
      const data=measure(field);
      const job={...data,field,start:now,fromX:a.x,fromY:a.y,index:-1,
        duration:Math.min(2450,Math.max(760,data.stops.length*14))*(.89+(serial++%4)*.07)};
      jobs.set(id,job);
      assigned.push(job);
    }
    for(const [id,job] of Array.from(jobs)){
      const a=agents[id];
      const {field,copy,stops}=job;
      if(assigned.includes(job)){
        field.dataset.tool=a.label+" / Typing";
        field.style.setProperty("--writer",a.color);
        field.classList.add("selecting");
      }
      const top=job.top-scroll;
      const elapsed=now-job.start;
      const progress=(elapsed-300)/job.duration;
      if(progress>=1 || !stops.length || top>height || top+stops[stops.length-1].bottom<0){
        reveal(field);
        jobs.delete(id);
        continue;
      }
      const index=Math.max(0,Math.floor(progress*stops.length));
      const {x,y,bottom}=stops[index];
      if(progress>=0 && job.index!==index){
        copy.style.clipPath="polygon(0 0,100% 0,100% "+y+"px,"+x+"px "+y+"px,"+x+"px "+bottom+"px,0 "+bottom+"px)";
        field.classList.remove("pending-copy");
        job.index=index;
      }
      const travel=1-Math.pow(1-Math.min(1,elapsed/300),3);
      const tx=Math.min(width-36,job.left+x+37);
      const ty=Math.min(height-22,Math.max(35,top+bottom+14));
      a.x=job.fromX+(tx-job.fromX)*travel;
      a.y=job.fromY+(ty-job.fromY)*travel;
      a.vx=a.vy=0;
    }
  }
  return {toggle,tick,clear,writing:(id:number)=>jobs.has(id)};
}