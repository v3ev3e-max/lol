globalThis.GymMissions=(()=>{
 const daily=[['d1','일일 원판 검수','matches',3,100],['d2','경량화 각인','wins',2,200],['d3','챔피언 각인 수집','champions',3,150],['d4','연승 경량화 인증','winStreak',3,500]];
 const weekly=[['w1','주간 누적 검수','matches',30,800],['w2','주간 경량화 인증','wins',15,1000],['w3','다종 챔피언 각인','champions',10,500],['w4','증강 각인 도감','augments',30,500]];
 function date(t=Date.now()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day;}
 // Resolve game dates from source time; for rounded ages crossing midnight,
 // use the first verified observation as the mission date (not an exact play date).
 function sourceInfo(g,now=Date.now()){
   const observed=Date.parse(g?.sourceObservedAt||'');
   const reference=Number.isFinite(observed)&&observed<=now&&now-observed<=600000?observed:now;
   const today=date(reference),raw=String(g?.sourceAgo||'').trim().replace(/\s+/g,' ');
   const exact=g?.sourcePlayedAt;
   if(typeof exact==='string'&&/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(exact)){
     const ts=Date.parse(exact);if(Number.isFinite(ts)&&ts<=now)return {day:date(ts),basis:'played'};
   }
   const abs=raw.match(/^(\d{4})\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})(?:[.일])?(?:\s.*)?$/);
   if(abs){const d=abs[1]+'-'+abs[2].padStart(2,'0')+'-'+abs[3].padStart(2,'0');const t=Date.parse(d+'T00:00:00+09:00');if(Number.isFinite(t)&&date(t)===d&&d<=today)return {day:d,basis:'played'};}
   if(/^오늘(?:\s|$)/.test(raw))return {day:today,basis:'played'};
   if(/^어제(?:\s|$)/.test(raw))return {day:date(reference-86400000),basis:'played'};
   const m=raw.match(/^(\d+)\s*(초|분|시간|일|주)\s*전$/),en=raw.match(/^(\d+)\s*(second|minute|hour|day|week)s?\s+ago$/i);
   const match=m||en,n=match?Number(match[1]):0,unit=match?({초:1000,분:60000,시간:3600000,일:86400000,주:604800000,second:1000,minute:60000,hour:3600000,day:86400000,week:604800000})[match[2].toLowerCase()]:60000;
   if(!match&&!/^(방금(?:\s*전)?|just now|몇\s*초\s*전|몇\s*분\s*전)$/i.test(raw))return null;
   if(!Number.isSafeInteger(n)||n>1000000||!unit)return null;
   const latest=date(reference-n*unit),earliest=date(reference-(n+1)*unit);
   if(latest===earliest)return {day:latest,basis:'relative'};
   // Only a recent result whose possible time includes today may be counted on observation day.
   if(latest===today&&n*unit<86400000&&unit<86400000)return {day:today,basis:'observed'};
   return null;
 }
 function sourceDay(g,now=Date.now()){return sourceInfo(g,now)?.day||null;}
 function week(d){const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);return t.toISOString().slice(0,10);}
 function rows(records,now=date()){return [...daily.map(x=>[x,now,false]),...weekly.map(x=>[x,week(now),true])].map(([x,period,w])=>{const [id,name,key,target,xp]=x;const subset=records.filter(g=>g.day&&(w?week(g.day)===period:g.day===period));return {id,name,key,target,xp,period,weekly:w,progress:GymRPG.metrics(subset)[key]||0};});}
 function rewards(records){let total=0;const days=[...new Set(records.map(g=>g.day).filter(Boolean))],weeks=new Set();for(const d of days)for(const m of rows(records,d)){if(m.weekly){const key=m.id+m.period;if(weeks.has(key))continue;weeks.add(key);}if(m.progress>=m.target)total+=m.xp;}return total;}
 // Korea has a fixed UTC+09:00 offset. Schedule the next date boundary,
 // but recheck periodically and after a suspended tab becomes active.
 function nextMidnight(t=Date.now()){const d=new Date(date(t)+'T00:00:00+09:00');return d.getTime()+86400000;}
 function watchDay(onChange){
   let last=date(),timer;
   function check(){
     clearTimeout(timer);
     const now=Date.now(),today=date(now),before=last;
     last=today;
     timer=setTimeout(check,Math.max(1,Math.min(30000,nextMidnight(now)-now+25)));
     if(today!==before)onChange(today,before);
   }
   document.addEventListener('visibilitychange',check);
   window.addEventListener('focus',check);
   window.addEventListener('pageshow',check);
   check();
   return check;
 }
 return {date,sourceInfo,sourceDay,week,rows,rewards,nextMidnight,watchDay};
})();
