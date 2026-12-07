/* Compact match journal; full builds and scoreboard are rendered on demand. */
globalThis.MayhemMatchList=(()=>{
  const expanded=new Set();
  let visible=[];
  const byId=id=>document.getElementById(id);
  const key=v=>String(v||'').normalize('NFC').replace(/\s*#\s*/g,'#').trim().toLowerCase();
  const number=v=>v==null?'—':v.toLocaleString('ko-KR');
  function totals(total,wins,filter){
    byId('match-totals').textContent=total+'경기 · '+wins+'승 '+(total-wins)+'패'+(total?' · '+(100*wins/total).toFixed(1)+'%':'');
    for(const b of byId('match-list-wrap').querySelectorAll('[data-match-filter]')){
      b.setAttribute('aria-pressed',String(b.dataset.matchFilter===filter));
      b.textContent=({all:'전체',win:'승리',loss:'패배'}[b.dataset.matchFilter])+' '+({all:total,win:wins,loss:total-wins}[b.dataset.matchFilter]);
    }
  }
  function controls(){
    byId('match-expand-all').disabled=!visible.some(v=>!v.open);
    byId('match-collapse-all').disabled=!visible.some(v=>v.open);
  }
  function setAll(open){for(const item of visible)item.setOpen(open);controls();}
  function render(entries,offset,{element:e,gameIcon,augmentIcon,augmentChip,championNames}){
    const root=byId('match-list'),frag=document.createDocumentFragment();
    const active=document.activeElement?.dataset?.matchKey;
    visible=[];
    function mini(icon,label,kind=''){
      const box=e('span','','ml-icon '+kind);
      box.title=label;box.setAttribute('role','img');box.setAttribute('aria-label',label);
      const fallback=e('span',Array.from(label).slice(0,2).join(''),'ml-icon-fallback');
      if(icon){
        box.append(icon);
        if(icon.tagName==='IMG')icon.addEventListener('error',()=>{if(!box.contains(fallback))box.append(fallback);},{once:true});
      }else box.append(fallback);
      return box;
    }
    function icons(title,values,kind){
      const section=e('div','','ml-icon-group '+kind);
      section.append(e('small',title+' '+values.length));
      const line=e('div','','ml-icon-line');
      line.append(...values);
      if(!values.length)line.append(e('span','기록 없음','ml-missing'));
      section.append(line);return section;
    }
    function partyBlock(party){
      const block=e('div','','ml-party-detail');
      const heading=e('strong','동행 원판 · '+party.label);
      block.append(heading,e('small','등록 원판의 동일 경기·같은 팀 전적 기준 추정이며 실제 파티 여부는 확인되지 않습니다.'));
      for(const [name,values,cls] of [['우리팀 등록 원판',party.allies,''],['상대팀 등록 원판',party.opponents,'party-opponents']]){
        const row=e('div','','ml-party-row');row.append(e('small',name));const names=e('div','','party-names '+cls);
        for(const value of values)names.append(e('span',value,'party-name'));
        if(!values.length)names.append(e('span','확인된 원판 없음','ml-missing'));
        row.append(names);block.append(row);
      }
      if(party.inconsistent)block.append(e('small','원본 기록 확인 필요'));
      return block;
    }
    for(const [i,entry] of entries.entries()){
      const g=entry.game,d=entry.detail,party=entry.party,identity=g.player+'|'+g.id;
      const self=d.teams[0].players.find(p=>(key(p.name)===key(g.player)||(!p.name.includes('#')&&key(p.name)===key(g.player.split('#')[0])))&&String(p.championId)===String(g.championId));
      const card=e('article','','ml-card '+(g.win?'ml-win':'ml-loss'));
      const summary=e('div','','ml-summary');
      const result=e('div','','ml-result');
      result.append(e('small','#'+(offset+i+1)),e('strong',g.win?'승리':'패배'));
      if(d.duration)result.append(e('small',d.duration,'ml-duration'));
      const who=e('div','','ml-who');
      who.append(mini(gameIcon('c'+g.championId),g.champion,'ml-portrait'));
      const copy=e('div','','ml-who-copy');copy.append(e('strong',g.champion),e('span',g.player,'ml-account'));
      if(party.allies.length||party.inconsistent)copy.append(e('span',party.label,'party-label'+(!party.inconsistent?' party-group':'')));
      who.append(copy);
      const metrics=e('div','','ml-metrics');
      metrics.append(e('small','K / D / A'),e('strong',self?.kda?self.kda.join(' / '):'—'),e('small','가한 피해 '+number(self?.damage),'ml-dealt'));
      const build=e('div','','ml-build');
      const a=icons('증강',g.augments.map(n=>mini(augmentIcon(n),n)),'ml-augments');
      if(g.headliner)a.append(e('small','헤드라이너 · '+g.headliner,'ml-headliner'));
      build.append(a,icons('아이템',g.items.map(([id,n])=>mini(gameIcon('i'+id),n)),'ml-items'));
      const teams=e('div','','ml-teams');
      d.teams.forEach((team,index)=>{
        const line=e('div','','ml-team '+(index?'ml-enemy':'ml-ally'));line.append(e('small',index?'상대팀':'우리팀'));
        const faces=e('div','','ml-icon-line');
        for(const p of team.players)faces.append(mini(gameIcon('c'+p.championId),p.name+' · '+(championNames.get(String(p.championId))||p.champion)));
        for(let j=team.players.length;j<5;j++)faces.append(e('span','?','ml-unknown'));
        line.append(faces);teams.append(line);
      });
      const observed=d.teams.flatMap(t=>t.players);
      if(observed.length<10||!d.verified||observed.some(p=>!p.name.includes('#')||p.damage==null||p.taken==null||p.gold==null||!p.kda))teams.append(e('small','명단 '+observed.length+'/10 · 딜량 '+observed.filter(p=>p.damage!=null).length+'/10','ml-missing'));
      const toggle=e('button','','ml-toggle');toggle.type='button';toggle.dataset.matchKey=identity;
      const body=e('div','','ml-detail');body.id='match-record-detail-'+(offset+i);body.hidden=true;
      toggle.setAttribute('aria-controls',body.id);
      const state={open:false,setOpen(open){
        state.open=open;body.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'접기 ▴':'상세 ▾';
        toggle.setAttribute('aria-label',g.player+' '+g.champion+' 경기 '+(open?'상세 접기':'상세 펼치기'));
        if(open){
          expanded.add(identity);
          if(!body.firstChild){
            const columns=e('div','','ml-detail-build');
            const section=(label,parts,cls)=>{const section=e('section','','ml-build-panel '+cls);section.append(e('h3',label));const chips=e('div','','combo-parts');chips.append(...parts);if(!parts.length)chips.append(e('small','기록 없음'));section.append(chips);return section;};
            const aug=g.augments.map(n=>augmentChip(n));
            if(g.headliner)aug.push(e('span','헤드라이너: '+g.headliner+(g.headlinerUpgrades?.length?' · '+g.headlinerUpgrades.join(' / '):''),'combo-chip'));
            const items=g.items.map(([id,n])=>{const chip=e('span','','combo-chip has-icon'),img=gameIcon('i'+id);if(img)chip.append(img);chip.append(e('span',n,'chip-label'));return chip;});
            columns.append(section('선택 증강 · '+g.augments.length+'개',aug,'ml-augment-panel'),section('최종 아이템 · '+g.items.length+'개',items,'ml-item-panel'));
            body.append(columns,partyBlock(party),MayhemMatch.render(d,g,{element:e,gameIcon,augmentIcon,championNames}));
          }
        }else expanded.delete(identity);
        controls();
      }};
      toggle.onclick=()=>state.setOpen(!state.open);
      summary.append(result,who,metrics,build,teams,toggle);card.append(summary,body);frag.append(card);visible.push(state);
      state.setOpen(expanded.has(identity));
    }
    if(!entries.length)frag.append(e('p','조건에 맞는 경기 기록이 없습니다.','ml-empty'));
    root.replaceChildren(frag);controls();
    if(active){const target=[...root.querySelectorAll('.ml-toggle')].find(b=>b.dataset.matchKey===active);target?.focus({preventScroll:true});}
  }
  function openMatch(name,id){expanded.add(name+'|'+id);}
  function focusMatch(name,id){const button=[...byId('match-list').querySelectorAll('.ml-toggle')].find(b=>b.dataset.matchKey===name+'|'+id);if(button){button.focus({preventScroll:true});button.closest('.ml-card').scrollIntoView({block:'start',behavior:'auto'});}}
  return {render,totals,setAll,openMatch,focusMatch};
})();
