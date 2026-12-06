/* Visual weight classes only: no changes to the underlying statistics. */
globalThis.GymPlates=(()=>{
 const specs=[
 ['zero','무중량 원판','0t',w=>w===0],['ultralight','초경량 합금 원판','0t 초과 ~ 200t',w=>w<=200],['alloy','경량 합금 원판','200t 초과 ~ 350t',w=>w<=350],['light','경량 강철 원판','350t 초과 ~ 500t 미만',w=>w<500],['standard','표준 균형 원판','500t',w=>w===500],['over','표준 초과 원판','500t 초과 ~ 550t 미만',w=>w<550],['steel','육중한 강철 원판','550t ~ 600t 미만',w=>w<600],['cast','고밀도 주철 원판','600t ~ 650t 미만',w=>w<650],['warning','과적 경고 원판','650t ~ 700t 미만',w=>w<700],['forklift','지게차 전용 원판','700t ~ 800t 미만',w=>w<800],['industrial','산업용 초고밀도 원판','800t ~ 900t 미만',w=>w<900],['collapse','랙 붕괴급 원판','900t ~ 1000t',w=>w<=1000]];
 const unknown=['unmeasured','검수 대기 원판','10경기 미만'];
 function spec(w){return typeof w==='number'&&Number.isFinite(w)&&w>=0&&w<=1000?specs.find(s=>s[3](w)):unknown;}
 function image(w,cls=''){const s=spec(w),img=document.createElement('img');img.className='plate-art '+cls;img.src='./assets/plates/'+s[0]+'.svg';img.alt='';img.width=256;img.height=256;img.decoding='async';return img;}
 function display(w,cls=''){const box=document.createElement('span');box.className='plate-visual '+cls;box.setAttribute('aria-hidden','true');box.append(image(w));const stamp=document.createElement('span');stamp.className='plate-actual-weight';stamp.textContent=w==null?'검수 대기':w.toFixed(1)+'t';box.append(stamp);return box;}
 function catalog(){const root=document.createElement('details');root.className='plate-catalog';const summary=document.createElement('summary');summary.textContent='중량별 원판 외형 도감 (13종)';root.append(summary);const grid=document.createElement('div');grid.className='plate-catalog-grid';for(const s of [unknown,...specs]){const c=document.createElement('article');c.className='plate-catalog-card';const im=document.createElement('img');im.className='plate-art';im.src='./assets/plates/'+s[0]+'.svg';im.alt='';im.width=256;im.height=256;im.loading='lazy';c.append(im);const h=document.createElement('strong');h.textContent=s[1];const p=document.createElement('small');p.textContent=s[2];c.append(h,p);grid.append(c);}root.append(grid);return root;}
 return {spec,image,display,catalog};
})();
