/* Ranking adapter. Editorial labels are never represented as measured statistics. */
const GuideRank=(()=>{
  const ranks=['OP','S','A','B','C','D','conditional','warning'];
  const order=r=>{const i=ranks.indexOf(r);return i<0?99:i;};
  const compare=(a,b,mode)=>{const pick=(b?.pickRate??-1)-(a?.pickRate??-1), rank=order(a?.rank)-order(b?.rank), pos=(a?.position??999)-(b?.position??999);return mode==="name"?0:mode==="public"?pick||rank||pos:mode==="source"?pos||rank||pick:rank||pick||pos;};
  function fromCombos(builds,aliases,catalog){const out=new Map();for(const [,names,tags] of builds){for(const name of names){const id=String(aliases[name]??'');if(!catalog[id]?.[2])continue;let rank,note;if(tags.includes('trap')){rank='warning';note='주의 사례';}else if(names.length>1||tags.includes('blackTech')||tags.includes('entertainment')){rank='conditional';note='조합 조건: '+names.join(' + ');}else if(tags.includes('god')){rank='S';note='공개 고점 사례';}else if(tags.includes('strong')){rank='A';note='공개 실전 사례';}else{rank='B';note='공개 단일 조합 사례';}const prev=out.get(id);if(!prev||order(rank)<order(prev.rank))out.set(id,{rank,note});}}return out;}
  function forChampion(data,name,id,aliases,catalog){const out=new Map();if(!data||typeof data.source!=='string'||!data.source.trim()||typeof data.patch!=='string'||!data.patch.trim())return out;const rows=data.champions?.[id]??data.champions?.[name];if(!Array.isArray(rows))return out;for(const row of rows){if(!row||typeof row!=='object')continue;const key=String(row.id??aliases[row.name]??'');if(!catalog[key]?.[2]||!ranks.slice(0,6).includes(row.rank))continue;const r={rank:row.rank};if(Number.isInteger(row.position)&&row.position>0)r.position=row.position;if(Number.isInteger(row.top)&&row.top>0)r.top=row.top;for(const k of ['pickRate','winRate','games'])if(typeof row[k]==='number'&&Number.isFinite(row[k])&&row[k]>=0&&(k==='games'?Number.isInteger(row[k]):row[k]<=100))r[k]=row[k];out.set(key,r);}return out;}
  let promise;function load(){return promise||(promise=fetch('./champion-augment-ranks.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('rank data');return r.json();}).catch(()=>null));}
  // Parse only explicit recommendation and tier ranking sections, not editorial prose.
  function parseSource(html,name,aliases,catalog){
    const doc=new DOMParser().parseFromString(html,'text/html');
    const heading=doc.querySelector('h1')?.textContent||'';
    if(!heading.includes(name))throw Error('원본 챔피언 이름 불일치');
    const patch=(doc.body.textContent.match(/패치\s*(\d{2}\.\d{1,2})/)||doc.title.match(/(\d{2}\.\d{1,2})\s*패치/)||[])[1];
    if(!patch)throw Error('원본 패치 확인 실패');
    const norm=x=>String(x||'').normalize('NFC').replace(/\s+/g,' ').trim();
    const activeNames=new Map();for(const [id,[n,r,active]] of Object.entries(catalog))if(active)activeNames.set(norm(n),{id,r});
    for(const [n,id] of Object.entries(aliases))if(catalog[id]?.[2])activeNames.set(norm(n),{id:String(id),r:catalog[id][1]});
    const names=[...activeNames.keys()].sort((a,b)=>b.length-a.length);
    const entries=new Map();let section='',rarity='',expected={},unmapped=0,seenRows=new Set();
    const rarityNames={프리즘:'prismatic',골드:'gold',실버:'silver'};
    function add(text){
      const t=norm(text);if(t.length>220)return;const start=t.match(/^(\d{1,3})[.\s]+(?:(\d{1,3})[.\s]+)?/);if(!start)return;
      const pos=Number(start[2]||start[1]);const rest=t.slice(start[0].length).trim();
      const end=rest.match(/(?:^|\s)(OP|S|A|B|C|D)\s*(?:(\d+(?:\.\d+)?)\s*%)?$/);if(!end)return;
      const label=rest.slice(0,end.index).trim().replace(/(?:숨은 꿀|표본 적음|프리즘|골드|실버)\s*$/g,'').trim().replace(/(?:숨은 꿀|표본 적음)\s*$/g,'').trim();
      let hit=activeNames.get(label);if(!hit){const found=names.find(n=>rest.startsWith(n+' ')&&/^(?:(?:숨은 꿀|표본 적음|프리즘|골드|실버)\s*)*(?:OP|S|A|B|C|D)(?:\s*\d+(?:\.\d+)?\s*%)?$/.test(rest.slice(n.length).trim()));if(found)hit=activeNames.get(found);}
      const rr=section==='top'?(Object.keys(rarityNames).find(k=>rest.includes(' '+k+' '))||''):'';
      if(!hit||section==='tier'&&hit.r!==rarity||section==='top'&&rr&&hit.r!==rarityNames[rr]){unmapped++;return;}
      const key=section+':'+hit.id;if(seenRows.has(key))return;seenRows.add(key);
      const prev=entries.get(hit.id)||{id:hit.id};if(section==='top'){prev.top=pos;prev.rank=end[1];}else{prev.position=pos;prev.rank=end[1];if(end[2]!=null)prev.pickRate=Number(end[2]);}entries.set(hit.id,prev);
    }
    // DOM order, headings define the boundaries. li/tr and leaf rank rows are supported.
    for(const el of doc.querySelectorAll('h1,h2,h3,h4,li,tr,[role="listitem"],div')){
      const tag=el.tagName;const walker=doc.createTreeWalker(el,4);const parts=[];while(walker.nextNode())parts.push(walker.currentNode.nodeValue);const t=norm(parts.join(' '));if(/^H[1-4]$/.test(tag)){
        if(tag==='H2'||tag==='H1'){section=t.includes('등급별 증강 순위')?'tier':t===name+' 추천 증강'?'top':'';rarity='';}
        if(section==='tier'&&tag==='H3'){const m=t.match(/^(프리즘|골드|실버)/);rarity=m?rarityNames[m[1]]:'';const count=t.match(/증강\s*(\d+)개/);if(rarity&&count)expected[rarity]=Number(count[1]);}continue;
      }
      if(!section||section==='tier'&&!rarity)continue;
      if(tag==='DIV'&&el.querySelector('div,li,tr,h1,h2,h3,h4,[role="listitem"]'))continue;
      add(t);
    }
    const rows=[...entries.values()].filter(r=>r.rank);const top=rows.filter(r=>r.top).sort((a,b)=>a.top-b.top);
    if(!rows.length||!top.length)throw Error('원본 순위 구조 확인 실패 · 원본 링크에서 확인하세요.');
    const counts={};for(const r of rows)if(r.position)counts[catalog[r.id][1]]=(counts[catalog[r.id][1]]||0)+1;
    const complete=top.length===10&&['prismatic','gold','silver'].every(k=>expected[k]>0&&counts[k]===expected[k]);
    return {source:'증바GG',patch,rows,complete,expected,counts,unmapped};
  }
  const requests=new Map();function request(slug){if(requests.has(slug))return requests.get(slug);const pending=new Promise((resolve,reject)=>{const id='guide-'+Math.random().toString(36).slice(2);const done=()=>{clearTimeout(timer);window.removeEventListener('message',handler);};const handler=e=>{if(e.source!==window||e.origin!==location.origin||e.data?.type!=='mayhem-guide-response'||e.data.id!==id)return;done();const r=e.data.result;if(r?.html)resolve(r);else reject(Error(r?.error||'원본 응답 없음'));};const timer=setTimeout(()=>{done();reject(Error('Chrome 확장 1.4.11 연결 또는 원본 응답을 확인하세요.'));},16000);window.addEventListener('message',handler);window.postMessage({type:'mayhem-guide-request',id,slug},location.origin==='null'?'*':location.origin);});requests.set(slug,pending);pending.then(()=>requests.delete(slug),()=>requests.delete(slug));return pending;}
  let shared=Object.create(null);const live=new Map();
  function validEntry(x){return x&&typeof x.source==='string'&&/^\d{2}\.\d{1,2}$/.test(x.patch||'')&&x.champions&&typeof x.champions==='object'&&Object.keys(x.champions).length===1&&Object.values(x.champions).every(rows=>Array.isArray(rows)&&rows.length<=300)&&Number.isFinite(Date.parse(x.fetchedAt));}
  function mergeEntry(old,data){
    if(!old)return data;if(!data)return old;
    if(Date.parse(data.fetchedAt)<Date.parse(old.fetchedAt))return old;
    if(old.patch!==data.patch)return data;
    const size=x=>Object.values(x.champions)[0].length;
    const base=old.complete&&!data.complete||!data.complete&&size(old)>size(data)?old:data;
    return {...base,items:ItemGuide.has(data)?data.items:ItemGuide.has(old)?old.items:undefined};
  }
  function hydrate(data,merge=false){if(!merge){shared=Object.create(null);live.clear();}if(data&&typeof data==='object')for(const [name,x] of Object.entries(data).slice(0,220))if(validEntry(x)&&Object.hasOwn(x.champions,name))shared[name]=mergeEntry(shared[name],x);}
  function cached(name){return mergeEntry(shared[name],live.get(name));}
  function remember(name,data,complete){if(validEntry(data)){data={...data,complete:complete===true};const old=cached(name),next=mergeEntry(old,data);if(JSON.stringify(old)!==JSON.stringify(next)){live.set(name,next);return true;}}}
  function coverage(names){return {total:names.length,ready:names.filter(n=>cached(n)).length,complete:names.filter(n=>cached(n)?.complete===true).length};}
  function stale(name){const x=cached(name);return !x||Date.now()-Date.parse(x.fetchedAt)>3600000;}
  function dump(){const result={...shared};for(const [name,data] of live){result[name]=mergeEntry(result[name],data);}return result;}
  return {coverage,order,compare,fromCombos,forChampion,load,parseSource,request,hydrate,cached,remember,stale,dump};
})();
