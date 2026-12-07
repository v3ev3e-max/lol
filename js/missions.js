globalThis.GymMissions=(()=>{
 // PATCH 12: existing FP rewards remain untouched; new weight rewards start on release day/week.
 const startDay='2026-12-08', startWeek='2026-12-07';
 const legacyDaily=[['d1','일일 원판 검수','matches',3,100],['d2','경량화 각인','wins',2,200],['d3','챔피언 각인 수집','champions',3,150],['d4','연승 경량화 인증','winStreak',3,500]];
 const legacyWeekly=[['w1','주간 누적 검수','matches',30,800],['w2','주간 경량화 인증','wins',15,1000],['w3','다종 챔피언 각인','champions',10,500],['w4','증강 각인 도감','augments',30,500]];
 // [id, name, metric, target, existing FP, reduction in whole tonnes]
 const daily=[
 ['d1','일일 원판 검수','matches',3,100,15],['d2','경량화 각인','wins',2,200,20],['d3','챔피언 각인 수집','champions',3,150,15],['d4','연승 경량화 인증','winStreak',3,500,25],
 ['d5','추가 열처리','matches',5,0,15],['d6','강철 단조','matches',8,0,20],['d7','정밀 가공','matches',12,0,25],['d8','승리의 압연','wins',4,0,20],['d9','고강도 경량화','wins',6,0,25],['d10','완벽한 단조','wins',8,0,30],
 ['d11','다종 원판 시험','champions',5,0,15],['d12','다방면 검수','champions',8,0,20],['d13','증강 합금 실험','augments',12,0,15],['d14','희귀 합금 개발','augments',24,0,20],['d15','연승 마스터','winStreak',5,0,30]];
 const weekly=[
 ['p12w1','주간 고강도 검수','matches',40,0,35],['p12w2','대형 단조 프로젝트','matches',60,0,45],['p12w3','산업용 정밀 가공','matches',80,0,60],
 ['p12w4','주간 승리 압연','wins',22,0,40],['p12w5','고밀도 합금 정제','wins',35,0,50],['p12w6','주간 최종 경량화','wins',45,0,65],
 ['p12w7','다종 챔피언 시험','champions',18,0,30],['p12w8','챔피언 대백과','champions',30,0,45],['p12w9','증강 연구소','augments',60,0,30],['p12w10','초대형 증강 도감','augments',100,0,45],['p12w11','연승 정밀 단조','winStreak',5,0,35],['p12w12','전설의 연승 주조','winStreak',8,0,55]];
 function date(t=Date.now()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day;}
 // Resolve game dates from source time; for rounded ages crossing midnight,
 // use the first verified observation as the mission date (not an exact play date).
 function sourceInfo(g,now=Date.now()){
   const observed=Date.parse(g?.sourceObservedAt||'');
   const reference=Number.isFinite(observed)&&observed<=now?observed:now;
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
 function grouped(records,today){const days=new Map(),weeks=new Map();for(const g of records){if(!g.day||g.day>today)continue;const w=week(g.day);if(!days.has(g.day))days.set(g.day,[]);if(!weeks.has(w))weeks.set(w,[]);days.get(g.day).push(g);weeks.get(w).push(g);}return {days,weeks};}
 function rows(records,now=date()){const {days,weeks}=grouped(records,now),w=week(now),dm=GymRPG.metrics(days.get(now)||[]),wm=GymRPG.metrics(weeks.get(w)||[]);return [...daily.map(x=>[x,now,false,dm]),...weekly.map(x=>[x,w,true,wm])].map(([x,period,weekly,m])=>{const [id,name,key,target,xp,reduction]=x;return {id,name,key,target,xp,reduction,period,weekly,progress:m[key]||0,eligible:period>=(weekly?startWeek:startDay)};});}
 function rewards(records,today=date()){let total=0;const {days,weeks}=grouped(records,today);for(const [map,defs] of [[days,legacyDaily],[weeks,legacyWeekly]])for(const games of map.values()){const m=GymRPG.metrics(games);for(const [, ,key,target,xp] of defs)if(m[key]>=target)total+=xp;}return total;}
 // Deterministic reward per member, period and mission ID. Repeated refreshes never add credits twice.
 function reduction(records,today=date()){const {days,weeks}=grouped(records,today);let total=0,dailyNow=0,weeklyNow=0,active=0;const cutoff=new Date(Date.parse(today+'T00:00:00Z')-6*86400000).toISOString().slice(0,10);for(const [map,defs,start,current,isWeek] of [[days,daily,startDay,today,false],[weeks,weekly,startWeek,week(today),true]])for(const [period,games] of map){if(period<start)continue;const m=GymRPG.metrics(games);for(const [,,key,target,,amount] of defs)if(m[key]>=target){total+=amount;if(isWeek?period===current:period>=cutoff)active+=amount;if(period===current){if(isWeek)weeklyNow+=amount;else dailyNow+=amount;}}}return {total,daily:dailyNow,weekly:weeklyNow,active};}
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
 return {date,sourceInfo,sourceDay,week,rows,rewards,reduction,startDay,startWeek,nextMidnight,watchDay};
})();
