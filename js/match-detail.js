/* Public match details: only observed values; never infer damage or roster slots. */
globalThis.MayhemMatch=(()=>{
  const key=v=>String(v||'').normalize('NFC').replace(/\s*#\s*/g,'#').trim().toLowerCase();
  const str=(v,max=100)=>typeof v==='string'?v.trim().slice(0,max):'';
  const num=v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000?v:null;
  const build=v=>Array.isArray(v)?v.slice(0,12).flatMap(a=>Array.isArray(a)&&a.length===2&&(String(a[0]||'')||str(a[1],80))?[[/^\d{1,9}$/.test(String(a[0]))?String(a[0]):'',str(a[1],80)]]:[]):null;
  function clean(d){
    if(!d||!Array.isArray(d.teams)||d.teams.length!==2)return null;
    const seen=new Set(),teams=[];
    for(const team of d.teams){
      if(typeof team?.win!=='boolean'||!Array.isArray(team.players)||team.players.length>5)return null;
      const players=[];
      for(const p of team.players){
        const name=str(p?.name),champion=str(p?.champion,60),championId=String(p?.championId||'');
        if(!name||!champion||!/^\d{1,5}$/.test(championId)||seen.has(key(name)))return null;
        seen.add(key(name));
        const kda=Array.isArray(p.kda)&&p.kda.length===3&&p.kda.every(v=>num(v)!==null)?p.kda:null;
        players.push({name,champion,championId,kda,damage:num(p.damage),taken:num(p.taken),level:num(p.level),gold:num(p.gold),items:build(p.items),augments:build(p.augments)});
      }
      teams.push({win:team.win,players});
    }
    if(teams[0].win===teams[1].win||!seen.size)return null;
    return {teams,duration:str(d.duration,40)};
  }
  const score=d=>d?d.teams.flatMap(t=>t.players).reduce((n,p)=>n+1+(p.kda?1:0)+(p.damage!==null?2:0)+(p.taken!==null?1:0)+(p.gold!==null?1:0)+(Array.isArray(p.augments)?2:0)+(Array.isArray(p.items)?2:0),0):0;
  const full=d=>!!d&&d.teams.length===2&&d.teams.every(t=>t.players.length===5&&t.players.every(p=>p.name.includes('#')&&p.kda&&p.damage!=null&&p.taken!=null&&p.gold!=null&&Array.isArray(p.items)&&Array.isArray(p.augments)));
  function isPlayer(p,name){return key(p.name)===key(name)||(!p.name.includes('#')&&key(p.name)===key(String(name).split('#')[0]));}
  function matches(d,game,name){return !!d&&d.teams.flatMap(t=>t.players).filter(p=>isPlayer(p,name)).length===1&&d.teams.some(t=>t.win===game.win&&t.players.some(p=>isPlayer(p,name)&&p.championId===String(game.championId))); }
  function choose(before,after){
    const a=clean(before),b=clean(after);
    if(!a)return b;if(!b)return a;
    const preferred=score(b)>=score(a)?b:a,other=preferred===b?a:b;
    const same=(p,q)=>String(p.championId)===String(q.championId)&&(isPlayer(p,q.name)||isPlayer(q,p.name));
    for(const t of preferred.teams){
      const src=other.teams.find(x=>x.win===t.win);if(!src)continue;
      for(const q of src.players){
        const candidates=t.players.filter(p=>same(p,q));
        if(candidates.length===1){const p=candidates[0];if(src.players.filter(x=>same(p,x)).length!==1)continue;
          for(const field of ['kda','damage','taken','level','gold','items','augments'])if(p[field]==null)p[field]=q[field];
          if(!p.name.includes('#')&&q.name.includes('#')&&!preferred.teams.some(x=>x.players.some(y=>y!==p&&key(y.name)===key(q.name))))p.name=q.name;
        }else if(!candidates.length&&t.players.length<5&&!preferred.teams.some(x=>x.players.some(p=>key(p.name)===key(q.name)||same(p,q))))t.players.push(q);
      }
    }
    if(!preferred.duration)preferred.duration=other.duration;
    return preferred;
  }
  function index(profiles){
    const byId=new Map(),known=new Map();
    for(const p of profiles)for(const g of p.records){
      const id=String(g.id);if(!known.has(id))known.set(id,[]);
      known.get(id).push({...g,name:p.player});
      const d=clean(g.matchDetail);
      if(matches(d,g,p.player))byId.set(id,choose(byId.get(id),d));
    }
    return {byId,known};
  }
  function resolve(idx,g){
    const d=idx.byId.get(String(g.id));
    
    const registered=idx.known.get(String(g.id))||[];
    const known=registered.map(p=>({name:p.name,champion:p.champion,championId:String(p.championId),win:p.win,kda:null,damage:null,taken:null,level:null,gold:null,items:null,augments:null}));
    const fallback={teams:[{win:g.win,players:known.filter(p=>p.win===g.win).slice(0,5)},{win:!g.win,players:known.filter(p=>p.win!==g.win).slice(0,5)}],duration:''};
    if(matches(d,g,g.player)){const merged=choose(d,fallback)||d;return {teams:[merged.teams.find(t=>t.win===g.win),merged.teams.find(t=>t.win!==g.win)],duration:merged.duration,verified:true};}
    return {...fallback,verified:false};
  }
  function render(detail,g,{element,gameIcon,augmentIcon,championNames}){
    const e=element, root=e('div','','scoreboard');
    const title=e('div','','scoreboard-head');
    title.append(e('strong','경기 상세 · 10인 전투 기록'),e('small',(detail.duration?detail.duration+' · ':'')+'경기 ID '+g.id,'scoreboard-id'));
    root.append(title);
    const all=detail.teams.flatMap(t=>t.players);
    const dealtMax=Math.max(1,...all.map(p=>p.damage??0)),takenMax=Math.max(1,...all.map(p=>p.taken??0));
    const complete=detail.verified&&full(detail); 
    const coverage=all.length+'/10명 · 딜량 '+all.filter(p=>p.damage!=null).length+'/10명';
    const info=e('p',complete?'10인 전투·빌드 수집 완료 · 피해량은 각각 10인 동일 기준으로 비교합니다.':detail.verified?'수집 '+coverage+' · 미수집 항목은 — · 다음 갱신 때 재시도':'등록 원판만 확인됨 · 10인 상세 재수집 필요 (관리자 전적 갱신)','scoreboard-note');
    root.append(info);
    const pills=e('div','','scoreboard-legend');
    pills.append(e('span','가한 피해량','legend-dealt'),e('span','받은 피해량','legend-taken'));
    root.append(pills);
    const teams=e('div','','scoreboard-teams');
    function bar(value,max,kind){
      const wrap=e('div','','scoreboard-meter '+kind);
      const track=e('div','','scoreboard-track');
      if(value!==null){const fill=e('span');fill.style.width=(100*value/max)+'%';track.append(fill);}
      const label=e('span',value===null?'—':value.toLocaleString('ko-KR'),'scoreboard-value');
      wrap.append(label,track);wrap.setAttribute('aria-label',(kind==='dealt'?'가한 피해량 ':'받은 피해량 ')+(value===null?'미수집':value.toLocaleString('ko-KR')));return wrap;
    }
    for(const [i,t] of detail.teams.entries()){
      const panel=e('div','','scoreboard-team '+(i?'enemy':'ally'));
      const head=e('div','','scoreboard-team-head');
      head.append(e('strong',i?'상대팀':'우리팀'),e('span',t.win?'승리':'패배',t.win?'win-text':'loss-text'));
      if(t.players.length===5&&t.players.every(p=>p.kda))head.append(e('small','총 '+t.players.reduce((a,p)=>a+p.kda[0],0)+'킬'));
      else head.append(e('small','확인 '+t.players.length+'/5명'));
      panel.append(head);
      const labels=e('div','','scoreboard-columns');labels.append(e('span','닉네임 / 챔피언'),e('span','증강'),e('span','K / D / A'),e('span','피해량'),e('span','골드'),e('span','최종 아이템'));panel.append(labels);
      for(const p of t.players){
        const self=isPlayer(p,g.player)&&p.championId===String(g.championId)&&t.win===g.win;
        const line=e('div','','scoreboard-player'+(self?' is-self':''));
        const identity=e('div','','scoreboard-identity'),icon=gameIcon('c'+p.championId),copy=e('div','','scoreboard-copy');
        if(icon)identity.append(icon);
        const name=e('strong',p.name,'scoreboard-name');name.title=p.name;copy.append(name,e('small',(championNames.get(p.championId)||p.champion)+(p.level!==null?' · Lv.'+p.level:'')));
        if(self)copy.append(e('span','선택 원판','scoreboard-self'));
        identity.append(copy);
        const kda=e('div','','scoreboard-kda');
        kda.append(e('strong',p.kda?p.kda.join(' / '):'—'));
        if(p.kda)kda.append(e('small',p.kda[1]===0?'데스 없음':((p.kda[0]+p.kda[2])/p.kda[1]).toFixed(2)+' KDA'));
        const bars=e('div','','scoreboard-bars');
        bars.append(bar(p.damage,dealtMax,'dealt'),bar(p.taken,takenMax,'taken'));
        function icons(entries,kind){const block=e('div','','scoreboard-build '+kind);if(!Array.isArray(entries)){block.append(e('small','—'));return block;}for(const [id,n] of entries){const icon=kind==='items'?gameIcon('i'+id):(augmentIcon(n,id||undefined)||augmentIcon(n));const tile=e('span','','scoreboard-build-icon');tile.title=n||id;tile.setAttribute('aria-label',n||id);if(icon)tile.append(icon);else tile.append(e('small',n||id));block.append(tile);}if(!entries.length)block.append(e('small','—'));return block;}
        const gold=e('div',p.gold==null?'—':p.gold.toLocaleString('ko-KR'),'scoreboard-gold');
        line.append(identity,icons(p.augments,'augments'),kda,bars,gold,icons(p.items,'items'));panel.append(line);
      }
      if(t.players.length<5)panel.append(e('p','나머지 '+(5-t.players.length)+'명 미수집','scoreboard-note'));
      teams.append(panel);
    }
    root.append(teams);
    const source=e('a','원본 경기 상세 열기 ↗','scoreboard-source');
    source.href='https://playaram.gg/ko/profile/kr/'+encodeURIComponent(g.player)+'/match/'+encodeURIComponent(g.id);source.target='_blank';source.rel='noopener noreferrer';root.append(source);
    return root;
  }
  return {clean,choose,score,full,index,resolve,render,matches};
})();
