// ARAM has two opposing teams. Matching game IDs and outcomes establish
// registered-account same-team participation, not pre-game party membership.
globalThis.MayhemParty=(()=>{
  const key=value=>String(value).normalize('NFC').trim().toLowerCase();
  function build(profiles,archive=[]){
    const matches=new Map();
    const known=new Map(profiles.map(p=>[key(p.player),p.player]));
    function add(name,records){
      const account=key(name);if(!known.has(account)||!Array.isArray(records))return;
      for(const g of records){
        const id=String(g?.id||'');if(!/^\d+$/.test(id)||typeof g.win!=='boolean')continue;
        if(!matches.has(id))matches.set(id,new Map());
        matches.get(id).set(account,{name:known.get(account),win:g.win});
      }
    }
    // Current snapshot takes precedence over archived copies.
    for(const p of archive)add(p.name,p.records);
    for(const p of profiles)add(p.player,p.records);
    return matches;
  }
  function describe(index,game){
    const own=key(game.player), allies=[],opponents=[];
    for(const [account,row] of index.get(String(game.id))||[]){
      if(account===own)continue;
      (row.win===game.win?allies:opponents).push(row.name);
    }
    const sort=(a,b)=>a.localeCompare(b,'ko');allies.sort(sort);opponents.sort(sort);
    // More than five accounts on one team signals inconsistent source records.
    const inconsistent=allies.length>4||opponents.length>5;
    const count=allies.length+1;
    return {allies,opponents,count,inconsistent,label:inconsistent?'팀 기록 불일치':count>1?count+'인큐 추정':'동행 미확인'};
  }
  return {build,describe};
})();
