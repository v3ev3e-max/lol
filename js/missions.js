globalThis.GymMissions=(()=>{
 const daily=[['d1','워밍업','matches',3,100],['d2','원판 감량 프로젝트','wins',2,200],['d3','전신 운동','champions',3,150],['d4','고강도 집중 세트','winStreak',3,500]];
 const weekly=[['w1','철의 출석부','matches',30,800],['w2','승리의 루틴','wins',15,1000],['w3','기구 순회','champions',10,500],['w4','보충제 조합 연구','augments',30,500]];
 function date(t=Date.now()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day;}
 function week(d){const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);return t.toISOString().slice(0,10);}
 function rows(records,now=date()){return [...daily.map(x=>[x,now,false]),...weekly.map(x=>[x,week(now),true])].map(([x,period,w])=>{const [id,name,key,target,xp]=x;const subset=records.filter(g=>g.day&&(w?week(g.day)===period:g.day===period));return {id,name,key,target,xp,period,weekly:w,progress:GymRPG.metrics(subset)[key]||0};});}
 function rewards(records){let total=0;const days=[...new Set(records.map(g=>g.day).filter(Boolean))],weeks=new Set();for(const d of days)for(const m of rows(records,d)){if(m.weekly){const key=m.id+m.period;if(weeks.has(key))continue;weeks.add(key);}if(m.progress>=m.target)total+=m.xp;}return total;}
 return {date,week,rows,rewards};
})();
