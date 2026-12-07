globalThis.GymRPG=(()=>{
 const key=s=>s.normalize('NFC').toLowerCase(), order=(a,b)=>a.id.length-b.id.length||a.id.localeCompare(b.id);
 let archive=new Map(), earned=new Map(), best=new Map();
 function clean(g){return {id:String(g.id),win:g.win,champion:g.champion,augments:g.augments.filter(a=>typeof a==='string'),day:typeof g.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(g.day)&&!isNaN(Date.parse(g.day))?g.day:null,dayBasis:['played','relative','observed'].includes(g.dayBasis)?g.dayBasis:null};}
 function valid(g){return g&&/^\d+$/.test(String(g.id))&&typeof g.win==='boolean'&&typeof g.champion==='string'&&Array.isArray(g.augments);}
 function list(name){return [...(archive.get(key(name))||new Map()).values()].sort(order);}
 function metrics(records){let w=0,l=0,ws=0,ls=0,winStreak=0,lossStreak=0;const champions=new Set(),augments=new Set();for(const g of records){champions.add(g.champion);for(const a of g.augments)if(!/^증강 3176|^(헤비|파워|스래시|둠)$/i.test(a))augments.add(a);if(g.win){w++;ws++;ls=0;winStreak=Math.max(winStreak,ws);}else{l++;ls++;ws=0;lossStreak=Math.max(lossStreak,ls);}}return {matches:records.length,wins:w,losses:l,champions:champions.size,augments:augments.size,winStreak,lossStreak};}
 function recentStats(records){const recent=[...new Map(records.map(g=>[String(g.id),g])).values()].sort((a,b)=>order({id:String(b.id)},{id:String(a.id)})).slice(0,20);const count=recent.length,wins=recent.filter(g=>g.win).length;return {count,wins,rate:count?100*wins/count:null,base:count?Math.round(1000*(count-wins)/count):null};}
 function weight(records,name,today=GymMissions.date()){const stat=recentStats(records),credits=name?reduction(name,today):{total:0,daily:0,weekly:0,active:0};const applied=stat.base==null?0:Math.min(credits.active,Math.floor(stat.base*.6));return {...stat,...credits,applied,final:stat.base==null?null:stat.base-applied};}
 function update(name,records,{observation=false,measure=true,now=Date.now()}={}){const k=key(name),map=archive.get(k)||new Map();const prior=[...map.values()].sort(order).at(-1),observedDay=observation?GymMissions.date(now):null;const today=GymMissions.date(now);const currentWeek=GymMissions.week(today);for(const g of records){if(!valid(g))continue;const id=String(g.id);const row=clean(g),old=map.get(id);
 // A previously archived date is immutable: repeated refreshes cannot award the same match on a new day.
 if(old){if(old.day){row.day=old.day;row.dayBasis=old.dayBasis;}if(old.augments.length>row.augments.length)row.augments=old.augments;}
 if(!row.day&&(observation||g.sourcePlayedAt||Number.isFinite(Date.parse(g.sourceObservedAt||''))||/^\d{4}[.\-/년]/.test(String(g.sourceAgo||'')))){
   const info=GymMissions.sourceInfo(g,now);
   if(info&&info.day<=today&&(GymMissions.week(info.day)===currentWeek||info.day>=GymMissions.startWeek)){row.day=info.day;row.dayBasis=info.basis;}
   // New latest IDs, with no usable timestamp, are assigned their first observation day only once.
   else if(observation&&!info&&!g.sourceAgo&&!g.sourcePlayedAt&&!old&&prior&&order(row,prior)>0){row.day=observedDay;row.dayBasis='observed';}
 }
 map.set(id,row);}archive.set(k,map);
 const all=list(name),m=metrics(all),prev=best.get(k)||{};if(measure&&records.length>=10){const weight=recentStats(records).base;prev.max=Math.max(prev.max??weight,weight);prev.min=Math.min(prev.min??weight,weight);}best.set(k,prev);m.maxWeight=prev.max??0;m.lightness=prev.min==null?0:1000-prev.min;
 const titles=earned.get(k)||new Set();for(const t of GymTitles)if(m[t.key]>=t.target)titles.add(t.id);earned.set(k,titles);return state(name);}
 function hydrate(data,replace=false){if(replace){archive=new Map();earned=new Map();best=new Map();}if(!data||!Array.isArray(data.members))return;for(const p of data.members){if(!p||typeof p.name!=='string'||!Array.isArray(p.records))continue;const k=key(p.name),map=archive.get(k)||new Map();for(const g of p.records)if(valid(g)){const row=clean(g),old=map.get(row.id);if(!old||(!old.day&&row.day))map.set(row.id,row);}archive.set(k,map);const titles=earned.get(k)||new Set();for(const id of (Array.isArray(p.titles)?p.titles:[]))if(GymTitles.some(t=>t.id===id))titles.add(id);earned.set(k,titles);const b=best.get(k)||{};for(const n of ['min','max'])if(Number.isFinite(p.best?.[n])&&p.best[n]>=0&&p.best[n]<=1000)b[n]=n==='min'?Math.min(b[n]??1000,p.best[n]):Math.max(b[n]??0,p.best[n]);best.set(k,b);}}
 function dump(){return {schema:1,members:[...archive.keys()].map(name=>({name,records:list(name),titles:[...(earned.get(name)||[])],best:best.get(name)||{}}))};}
 function state(name,today=GymMissions.date()){const records=list(name),m=metrics(records),b=best.get(key(name))||{},titles=GymTitles.filter(t=>earned.get(key(name))?.has(t.id));const xp=m.matches*35+m.wins*65+GymMissions.rewards(records,today)+titles.length*100;const level=Math.min(100,Math.floor(Math.sqrt(xp/100))+1),floor=100*(level-1)**2,next=100*level**2;return {name,records,...m,best:b,titles,xp,level,progress:level===100?1:(xp-floor)/(next-floor),remaining:Math.max(0,next-xp),reduction:GymMissions.reduction(records,today),missions:GymMissions.rows(records,today)};}
 function reduction(name,today=GymMissions.date()){return GymMissions.reduction(list(name),today);}
 function rank(l){return l>=100?'전설의 마스터피스 원판':l>=90?'프리즘 합금 원판':l>=70?'티타늄 합금 원판':l>=50?'정밀 단조 원판':l>=40?'열처리 합금 원판':l>=30?'강화 주철 원판':l>=20?'표준 주철 원판':l>=10?'검수 완료 원판':'신규 주조 원판';}
 return {update,hydrate,dump,state,metrics,reduction,rank,recentStats,weight};
})();
