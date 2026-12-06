/* Public read-only notice board; shared renderer with local administrator. */
globalThis.GymNotices=(()=>{
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const $=id=>document.getElementById(id);
 function normalize(data){
  if(!Array.isArray(data)||data.length>1000)throw Error('공지 파일 형식 오류 (최대 1000건)');
  const ids=new Set();
  return data.map((r,i)=>{
    if(!r||typeof r.title!=='string'||!r.title.trim()||r.title.length>120||typeof r.body!=='string'||r.body.length>20000)throw Error('공지 '+(i+1)+'번 형식 오류');
    let id=typeof r.id==='string'&&r.id.trim()?r.id:'legacy-'+i;
    while(ids.has(id))id+='-copy';ids.add(id);
    return {id,title:r.title.trim(),body:r.body,date:typeof r.date==='string'?r.date.slice(0,40):'',category:['공지','업데이트','점검','이벤트'].includes(r.category)?r.category:'공지',pinned:r.pinned===true};
  });
 }
 let rows=[],page=1,query='',opened=null,editHandler=null;
 function render(){
  const root=$('notice-list');if(!root)return;root.replaceChildren();
  const match=rows.filter(r=>(r.title+' '+r.body+' '+r.category).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.date.replaceAll('.','-').localeCompare(a.date.replaceAll('.','-')));
  const max=Math.max(1,Math.ceil(match.length/10));page=Math.max(1,Math.min(page,max));
  const table=el('div',undefined,'notice-board');const header=el('div',undefined,'notice-row notice-header');for(const h of ['번호','제목','작성자','작성일'])header.append(el('span',h));table.append(header);
  for(const r of match.slice((page-1)*10,page*10)){
   const line=el('div',undefined,'notice-row');line.append(el('span',r.pinned?'고정':String(rows.length-rows.indexOf(r)),'notice-number'));
   const b=el('button',undefined,'notice-title');b.type='button';b.setAttribute('aria-expanded',String(opened===r.id));b.append(el('span',r.category,'notice-category'),el('span',r.title));b.onclick=()=>{opened=opened===r.id?null:r.id;render();};line.append(b,el('span','관리자'),el('span',r.date));table.append(line);
   if(opened===r.id){const article=el('article',undefined,'notice-body');article.append(el('h3',r.title),el('small','관리자 · '+r.date),el('p',r.body));if(editHandler){const e=el('button','수정');e.type='button';e.onclick=()=>editHandler(r);article.append(e);}table.append(article);}
  }
  if(!match.length)table.append(el('p','등록된 공지사항이 없습니다.','notice-empty'));
  root.append(table);const nav=el('div',undefined,'notice-pagination');for(const [label,delta] of [['이전',-1],['다음',1]]){const b=el('button',label);b.type='button';b.disabled=delta===-1?page===1:page===max;b.onclick=()=>{page+=delta;opened=null;render();};nav.append(b);if(delta===-1)nav.append(el('span',page+' / '+max+' · '+match.length+'건'));}root.append(nav);
 }
 function set(data){rows=normalize(data);page=1;opened=null;render();}
 function init(data){$('notice-search').oninput=e=>{query=e.target.value;page=1;render();};set(data);}
 return {normalize,init,set,render,get:()=>rows.map(x=>({...x})),enableEdit:fn=>{editHandler=fn;render();}};
})();
