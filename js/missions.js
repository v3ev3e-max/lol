globalThis.GymMissions=(()=>{
 const daily=[['d1','일일 원판 검수','matches',3,100],['d2','경량화 각인','wins',2,200],['d3','챔피언 각인 수집','champions',3,150],['d4','연승 경량화 인증','winStreak',3,500]];
 const weekly=[['w1','주간 누적 검수','matches',30,800],['w2','주간 경량화 인증','wins',15,1000],['w3','다종 챔피언 각인','champions',10,500],['w4','증강 각인 도감','augments',30,500]];
 function date(t=Date.now()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day;}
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
 return {date,week,rows,rewards,nextMidnight,watchDay};
})();
