/* Convenience lock only; GitHub write credential stays in trusted extension storage. */
(()=>{
 const $=id=>document.getElementById(id);
 const status=(id,msg)=>{$(id).textContent=msg;};
 const copy=data=>JSON.parse(JSON.stringify(data));
 const keys={records:'mayhem-admin-draft-records-v178',notices:'mayhem-admin-draft-notices-v178'};
 let noticesDirty=false,noticeBase=0,guideRunning=false,guideStop=false;
 const snapshot=()=>({schema:2,...(noticesDirty?{noticeUpdate:{base:noticeBase,rows:GymNotices.get()}}:{}),date:new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date()),profiles:copy(profiles),rpg:GymRPG.dump(),guides:GuideRank.dump()});
 const signature=data=>{const s=JSON.stringify(data);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;};
 let published={records:snapshot(),notices:GymNotices.get()},loaded={records:false,notices:false},busy=false;
 let sessionDraft={},publishing=false,polling=false;
 const loginKey='mayhem-admin-unlocked-v1710';
 const setSession=on=>{try{if(on)sessionStorage.setItem(loginKey,'1');else sessionStorage.removeItem(loginKey);}catch{}};
 const hasSession=()=>{try{return sessionStorage.getItem(loginKey)==='1';}catch{return false;}};
 function controls(on){
   adminUnlocked=on;
   for(const id of ['admin-panel','dock-admin','register','extension-download','notice-admin-panel'])$(id).hidden=!on;
   $('admin-open').textContent='관리자 설정';
   status('extension-status',on?(extensionVerified?'웹 1.8.6 · 확장 프로그램 '+connectedExtension+' 연결':'웹 1.8.6 · 확장 프로그램 1.4.19 권장 · 연결 확인 필요'):'웹 1.8.6 · 조회 전용');
 }
 function save(kind,data){
   if(!adminUnlocked)return false;
   const draft={base:signature(published[kind]),data:copy(data)};
   sessionDraft[kind]=draft;
   try{localStorage.setItem(keys[kind],JSON.stringify(draft));status(kind==='records'?'admin-file-status':'notice-admin-status','이 브라우저 저장 완료 · 공개 사이트에는 아직 게시되지 않았습니다.');return true;}
   catch(e){status(kind==='records'?'admin-file-status':'notice-admin-status','브라우저 임시 저장 실패 · 현재 탭에는 유지됩니다. 파일을 다운로드하세요.');return false;}
 }
 function restore(kind){
   try{
     const draft=sessionDraft[kind]||JSON.parse(localStorage.getItem(keys[kind])||'null');
     if(!draft)return published[kind];
     if(kind==='records')validatedSnapshot(draft.data);else GymNotices.normalize(draft.data);
     if(kind==='records'&&draft.base!==signature(published[kind])){applySnapshot(draft.data,true);applySnapshot(published.records,true);return snapshot();}
     if(draft.base!==signature(published[kind])&&!confirm((kind==='records'?'전적':'공지')+' 공개 파일이 이전 작업 이후 변경되었습니다. 이전 브라우저 임시본을 불러올까요? (취소: 최신 공개 파일 사용)'))return published[kind];
     return draft.data;
   }catch(e){return published[kind];}
 }
 const syncStatus=(msg)=>{status('public-sync-status',msg);$('public-sync-status').dataset.state=msg.includes('실패')?'error':msg.includes('자동 동기화')?'ok':'pending';};
 const adminSync=(msg)=>status('auto-publish-status',msg);
 const revision=data=>Number.isSafeInteger(data?.revision)&&data.revision>=0?data.revision:0;
 const syncRequest=(type,snapshot)=>new Promise(resolve=>{
   const id=globalThis.crypto?.randomUUID?.()||'sync-'+Date.now()+'-'+Math.random();
   const done=result=>{clearTimeout(timer);window.removeEventListener('message',onMessage);resolve(result);};
   const onMessage=e=>{if(e.source===window&&e.origin===location.origin&&e.data?.type==='mayhem-public-result'&&e.data.id===id&&e.data.version==='1.4.19')done(e.data.result||{ok:false,error:'응답 없음'});};
   const timer=setTimeout(()=>done({ok:false,error:'확장 프로그램 응답 시간 초과 · 게시 상태를 확인하고 재시도하세요.'}),type==='mayhem-public-publish'?240000:6000);
   window.addEventListener('message',onMessage);
   window.postMessage({type,id,...(snapshot?{snapshot}:{})},location.origin==='null'?'*':location.origin);
 });
 async function checkPublishing(){
   if(!adminUnlocked)return;
   const result=await syncRequest('mayhem-public-status');
   if(adminUnlocked&&!publishing)adminSync(result.ok&&result.enabled?'자동 공개 게시 연결됨 · 전적 갱신 완료 후 자동 저장':'자동 게시 연결 필요 · 최초 설정 버튼으로 관리자 PC에서 연결하세요.');
 }
 async function publishRecords(fromBulk=false){
   if(!adminUnlocked||batch||publishing||guideSinglePending||(guideRunning&&!fromBulk))return false;
   publishing=true;
   for(const id of ['publish-now','refresh-all','refresh-full','refresh-selected','register','lookup','import-records','export-records','admin-logout'])$(id).disabled=true;
   for(const id of ['notice-editor','notice-import','notice-new-board','notice-export'])$(id).disabled=true;adminSync('GitHub 저장소에 공개 데이터 저장 중…');syncStatus('관리자 갱신 완료 · 공개 저장 중…');
   try{
     const result=await syncRequest('mayhem-public-publish',snapshot());
     if(!result.ok)throw Error(result.error||'게시 실패');
     validatedSnapshot(result.data);
     published.records=copy(result.data);loaded.records=true;applySnapshot(result.data);applyPublishedNotices(result.data);if(Array.isArray(result.data.notices))WebNoticeEditor.load(published.notices);noticesDirty=false;noticeBase=Number(result.data.noticeVersion)||0;delete sessionDraft.notices;try{localStorage.removeItem(keys.notices);}catch{}updateCoverage();
     delete sessionDraft.records;
     try{localStorage.removeItem(keys.records);}catch{}
     adminSync('공개 게시 완료 · 전적 버전 #'+revision(result.data)+' · 다른 기기는 자동으로 최신 전적 확인');
     status('admin-file-status','공개 데이터 저장 완료 · GitHub 버전 #'+revision(result.data));if(Array.isArray(result.data.notices))status('notice-admin-status','공지 공개 저장 완료');
     syncStatus('공개 전적 #'+revision(result.data)+' · '+result.data.date+' · 자동 동기화');
     return true;
   }catch(e){
     if(noticesDirty)status('notice-admin-status','공지 공개 실패 · 임시본 유지 · 공개 게시 재시도');
     adminSync('공개 게시 실패 · '+e.message+' · 현재 PC 전적은 유지됩니다. 설정 확인 후 공개 게시 재시도 버튼을 누르세요.');syncStatus('공개 게시 실패 · 다른 기기는 이전 공개 전적 표시 중');
     return false;
   }finally{
     publishing=false;for(const id of ['notice-editor','notice-import','notice-new-board','notice-export'])$(id).disabled=false;
     for(const id of ['publish-now','refresh-all','refresh-full','refresh-selected','register','lookup','import-records','export-records','admin-logout'])$(id).disabled=guideRunning;
   }
 }
 let guidePublishTimer;
 function scheduleGuidePublish(){clearTimeout(guidePublishTimer);guidePublishTimer=setTimeout(()=>{if(!adminUnlocked||batch||guideRunning)return;if(publishing||guideSinglePending){scheduleGuidePublish();return;}publishRecords();},3000);}
 function updateCoverage(){const names=Object.keys(championSlugs), c=GuideRank.coverage(names), publicCount=names.filter(n=>Array.isArray(published.records?.guides?.[n]?.champions?.[n])&&published.records.guides[n].champions[n].length).length;$('guide-coverage').textContent='공개 '+publicCount+'/'+c.total+' · 이 PC 수집 '+c.ready+'/'+c.total+' · 전체 순위 확인 '+c.complete+'/'+c.total+' · 공개 아이템 '+names.filter(n=>ItemGuide.has(published.records?.guides?.[n])).length+'/'+c.total+' · 이 PC 아이템 '+names.filter(n=>ItemGuide.has(GuideRank.cached(n))).length+'/'+c.total;}
 function saveNoticeDraft(data){if(!adminUnlocked)return false;noticesDirty=true;const saved=save('notices',data);save('records',snapshot());if(!guideRunning&&!batch)scheduleGuidePublish();return saved;}
 globalThis.MayhemLocalAdmin={scheduleGuidePublish,saveRecords:()=>save('records',snapshot()),saveNotices:saveNoticeDraft,publishRecords,isPublishing:()=>publishing,isGuideRunning:()=>guideRunning};
 $('guide-sync-stop').onclick=()=>{guideStop=true;$('guide-sync-status').textContent='현재 챔피언 수집이 끝나면 저장합니다…';};
 $('guide-sync-all').onclick=async()=>{
   if(!adminUnlocked||guideRunning||batch||publishing)return;if(guideSinglePending){$('guide-sync-status').textContent='현재 공략 조회 완료 후 다시 실행하세요.';return;}
   guideRunning=true;guideStop=false;$('publish-now').disabled=true;clearTimeout(guidePublishTimer);$('guide-sync-all').disabled=true;$('guide-sync-stop').disabled=false;
   const all=Object.keys(championSlugs),targets=all.filter(n=>!GuideRank.cached(n)?.complete||!ItemGuide.has(GuideRank.cached(n))||GuideRank.stale(n));
   const progress=$('guide-sync-progress');progress.max=Math.max(1,targets.length);progress.value=0;
   let done=0,ok=0,partial=0,failed=[],changed=0,consecutive=0,publishedOK=true;
   try{
     const connection=await syncRequest('mayhem-public-status');if(!connection.ok||!connection.enabled)throw Error('확장 프로그램 자동 게시를 먼저 연결하세요.');
     for(const name of targets){
       if(guideStop||!adminUnlocked)break;
       $('guide-sync-status').textContent=(done+1)+'/'+targets.length+' · '+name+' 수집 중…';
       try{const r=await collectChampionGuide(name);ok++;if(!r.complete)partial++;if(r.changed){changed++;save('records',snapshot());}consecutive=0;}
       catch(e){failed.push(name+': '+String(e.message).slice(0,100));consecutive++;}
       done++;progress.value=done;updateCoverage();
       if(changed>=15){publishedOK=await publishRecords(true);if(!publishedOK)break;changed=0;}
       if(consecutive>=3)break;
       if(!guideStop&&done<targets.length)await new Promise(r=>setTimeout(r,900));
     }
     if(publishedOK&&(changed||noticesDirty||!targets.length||signature(GuideRank.dump())!==signature(published.records?.guides||{})))publishedOK=await publishRecords(true);
     $('guide-sync-status').textContent='처리 '+done+'/'+targets.length+' · 수집 '+ok+' · 일부 '+partial+' · 실패 '+failed.length+(publishedOK?' · 공개 저장 확인':' · 공개 저장 실패 · 임시본 유지')+(done<targets.length?' · 남은 항목은 다시 실행':'')+(failed.length?' · '+failed.slice(0,3).join(' / '):'');
   }catch(e){$('guide-sync-status').textContent='수집 중단 · '+e.message;}
   finally{guideRunning=false;for(const id of ['publish-now','refresh-all','refresh-full','refresh-selected','register','lookup','import-records','export-records','admin-logout'])$(id).disabled=false;$('guide-sync-all').disabled=false;$('guide-sync-stop').disabled=true;updateCoverage();}
 };
 $('publish-now').onclick=()=>publishRecords();
 $('publish-settings').onclick=async()=>{if(!adminUnlocked)return;const r=await syncRequest('mayhem-public-settings');if(!r.ok)adminSync(r.error||'확장 프로그램 설정을 열 수 없습니다.');};
 async function readPublicRecords(){
   // Both public origins are read, then the newest verified revision is selected.
   const urls=['https://raw.githubusercontent.com/v3ev3e-max/lol/main/records.json','./records.json'];
   const results=await Promise.allSettled(urls.map(async url=>{
     const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
     try{const r=await fetch(url+'?ts='+Date.now(),{cache:'no-store',credentials:'omit',signal:controller.signal});if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();validatedSnapshot(data);return data;}finally{clearTimeout(timer);}
   }));
   const found=results.filter(x=>x.status==='fulfilled').map(x=>x.value).sort((a,b)=>revision(b)-revision(a)||(Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0));if(!found.length)throw Error('공개 조회 실패');return found[0];
 }
 function applyPublishedNotices(data){if(!Array.isArray(data?.notices))return false;try{const rows=GymNotices.normalize(data.notices);if(!loaded.notices||signature(rows)!==signature(published.notices))GymNotices.set(rows);published.notices=rows;loaded.notices=true;return true;}catch{return false;}}
 function acceptPublic(data){
   // A stale CDN response must never reverse a previously accepted publication.
   if(loaded.records&&revision(data)<revision(published.records))return false;
   if(!loaded.records||signature(data)!==signature(published.records)){
     applySnapshot(data);published.records=copy(data);loaded.records=true;applyPublishedNotices(data);updateCoverage();
   }
   syncStatus('공개 전적 '+(revision(data)?'#'+revision(data)+' · ':'')+(data.date||'날짜 미상')+' · 자동 동기화');
   return true;
 }
 async function refreshPublic(){
   if(adminUnlocked||busy||polling||document.hidden)return;
   polling=true;
   try{const data=await readPublicRecords();if(!adminUnlocked&&!busy){acceptPublic(data);if(!Array.isArray(published.records?.notices)){try{const rows=GymNotices.normalize(await fetchJson('notices'));if(!adminUnlocked&&signature(rows)!==signature(published.notices)){GymNotices.set(rows);published.notices=rows;loaded.notices=true;}}catch{}}}}
   catch{if(!adminUnlocked)syncStatus(loaded.records?'공개 연결 일시 실패 · 마지막 전적 유지 · 자동 재시도':'공개 전적 조회 실패 · 내장 백업 표시 중');}
   finally{polling=false;}
 }
 async function fetchJson(name){
   const r=await fetch('./'+name+'.json?ts='+Date.now(),{cache:'no-store'});
   if(!r.ok)throw Error('HTTP '+r.status);
   return r.json();
 }
 polling=true;
 const publicLoad=Promise.allSettled([
   readPublicRecords().then(data=>acceptPublic(data)).catch(()=>syncStatus('공개 전적 조회 실패 · 내장 백업 표시 중 · 자동 재시도')).finally(()=>{polling=false;}),
   fetchJson('notices').then(data=>{if(!Array.isArray(published.records?.notices)){GymNotices.set(data);published.notices=GymNotices.get();loaded.notices=true;}})
 ]);
 setInterval(refreshPublic,45000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(adminUnlocked)checkPublishing();else refreshPublic();}});
 window.addEventListener('focus',()=>{if(adminUnlocked)checkPublishing();else refreshPublic();});
 $('admin-open').onclick=()=>{showMainTab('admin');navigateTab('admin');if(!adminUnlocked)$('admin-password').focus();};
 async function login(){
   if(busy||adminUnlocked)return;
   busy=true;status('admin-login-status','전적 및 공지 불러오는 중…');
   try{
     await publicLoad;
     const draft=restore('records');applySnapshot(draft);
     const noticeDraft=restore('notices');WebNoticeEditor.load(noticeDraft);noticeBase=Number(published.records.noticeVersion)||0;noticesDirty=signature(noticeDraft)!==signature(published.notices);updateCoverage();
     controls(true);setSession(true);checkPublishing();$('admin-gate').hidden=true;status('admin-login-status','');
     if(draft!==published.records){status('admin-file-status','이 브라우저의 갱신 기록 복원 완료 · 공개 게시 별도');save('records',snapshot());}
     else status('admin-file-status',loaded.records?'관리자 로그인 완료 · 갱신하면 즉시 화면에 반영됩니다.':'공개 전적 파일 조회 실패 · 내장 백업 또는 저장된 임시본 표시 중');
     status('notice-admin-status',loaded.notices?'공지 관리 활성화 · 변경 후 공개 자동 게시':'공개 공지 파일 조회 실패 · 내장 백업 표시 중');
   }catch(err){setSession(false);WebNoticeEditor.close();controls(false);status('admin-login-status','로그인 실패: '+err.message);}finally{busy=false;}
 }
 $('admin-login').onsubmit=e=>{e.preventDefault();if(busy||adminUnlocked)return;const password=$('admin-password').value.trim();$('admin-password').value='';if(password!=='qwe123'){status('admin-login-status','비밀번호가 올바르지 않습니다.');return;}login();};
 if(hasSession())login();
 $('admin-logout').onclick=()=>{
   if(busy||batch||publishing||guideRunning||guideSinglePending){status('admin-file-status','작업이 끝난 뒤 로그아웃하세요.');return;}
   if(!confirm('로그아웃하면 공개 전적으로 돌아갑니다. 임시 작업은 다음 로그인에서 복원됩니다.'))return;
   setSession(false);controls(false);noticesDirty=false;WebNoticeEditor.close();applySnapshot(published.records);GymNotices.set(published.notices);
   status('admin-file-status','');$('admin-gate').hidden=false;refreshPublic();
 };
})();
