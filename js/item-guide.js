/* Public item statistics, not copied editorial guide text. */
const ItemGuide=(()=>{
 const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,' ').trim();
 const kinds={boots:'신발',first:'선템',path:'구매 순서별 템트리',popular:'인기 아이템',hidden:'숨은 추천 아이템'};
 function parse(html){
  const doc=new DOMParser().parseFromString(html,'text/html'), rows=[], seen=new Set();let kind='';
  const put=(kind,names,rate,rank)=>{if(!names.length||names.length>8||!Number.isFinite(rate)||rate<0||rate>100)return;const key=kind+JSON.stringify(names);if(seen.has(key))return;seen.add(key);rows.push({kind,names,rate,rank:rank||null});};
  for(const el of doc.querySelectorAll('h1,h2,h3,h4,li,tr,div')){
   const t=norm(el.textContent);
   if(/^H[1-4]$/.test(el.tagName)){
    if(/^신발/.test(t))kind='boots';else if(/^선템|^첫 아이템/.test(t))kind='first';else if(/^템트리\s*\(/.test(t))kind='path';else if(/^많이 가는 아이템/.test(t))kind='popular';else if(/^숨은 꿀템/.test(t))kind='hidden';else kind='';continue;
   }
   if(!kind||el.querySelector('li,tr,h1,h2,h3,h4')||el.tagName==='DIV'&&el.querySelector('div'))continue;
   const hidden=kind==='popular'&&el.closest('div')?.parentElement?.textContent?.trim().startsWith('숨은 꿀템');const names=[...el.querySelectorAll('img[alt]')].map(x=>norm(x.getAttribute('alt'))).filter(x=>x&&x.length<=70);
   const rates=[...t.matchAll(/(\d+(?:\.\d+)?)\s*%/g)];if(!names.length||rates.length!==1)continue;
   const rank=t.match(/(?:^|\s)([SABCD])(?=\s|$)/)?.[1]||t.match(/([SABCD])\s*\d+(?:\.\d+)?\s*%/)?.[1];
   if(kind==='path'&&names.length<2||kind!=='path'&&names.length!==1)continue;
   put(hidden?'hidden':kind,names,Number(rates[0][1]),rank);
  }
  return rows.slice(0,150);
 }
 function valid(rows){return Array.isArray(rows)&&rows.length>0&&rows.length<=150&&rows.every(r=>Object.hasOwn(kinds,r.kind)&&Array.isArray(r.names)&&r.names.length>0&&r.names.length<=8&&r.names.every(n=>typeof n==='string'&&n.length<=70)&&Number.isFinite(r.rate)&&r.rate>=0&&r.rate<=100&&(!r.rank||/^[SABCD]$/.test(r.rank)));}
 function has(entry){return valid(entry?.items);}
 return{parse,valid,has,kinds};
})();
