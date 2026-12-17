
export interface Moment { day: string; type: string; minutes: number; mood_before: number; mood_after: number }
export const DEMO = { moments: [
 {day:"2026-12-07",type:"call",minutes:30,mood_before:3,mood_after:6},
 {day:"2026-12-08",type:"walk",minutes:45,mood_before:4,mood_after:6},
 {day:"2026-12-09",type:"message",minutes:10,mood_before:4,mood_after:5},
 {day:"2026-12-10",type:"group",minutes:60,mood_before:5,mood_after:7},
 {day:"2026-12-11",type:"call",minutes:40,mood_before:5,mood_after:7}] };
const r1=(x:number)=>Math.round(x*10)/10;
export function analyze(input:any){
 const m:Moment[]=input?.moments;
 if(!Array.isArray(m)||m.length===0) throw new Error('no moments: expected {"moments":[...]}');
 for(const x of m){ if(!(x.minutes>=0)||x.mood_before<0||x.mood_before>10||x.mood_after<0||x.mood_after>10) throw new Error("invalid moment values"); }
 const byType:Record<string,{count:number;lift:number}>={};
 for(const x of m){ byType[x.type]??={count:0,lift:0}; byType[x.type].count++; byType[x.type].lift+=x.mood_after-x.mood_before; }
 let best=""; let bestAvg=-Infinity;
 for(const [t,v] of Object.entries(byType)){ const a=v.lift/v.count; if(a>bestAvg){bestAvg=a;best=t;} }
 const days=new Set(m.map(x=>x.day)).size;
 return { agent:"ara1185", moments:m.length, days, total_minutes:m.reduce((a,x)=>a+x.minutes,0),
  avg_lift:r1(m.reduce((a,x)=>a+(x.mood_after-x.mood_before),0)/m.length),
  best_type:best, best_type_avg_lift:r1(bestAvg),
  suggestion:"Your "+best+" moments lifted you most — a small one today counts.",
  disclaimer:"Not therapy or diagnosis; does not replace a qualified professional or support service." }; }
export function demo(){ return analyze(DEMO); }
