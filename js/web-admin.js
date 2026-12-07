/* Convenience lock only; GitHub write credential stays in trusted extension storage. */
(()=>{
 const $=id=>document.getElementById(id);
 const status=(id,msg)=>{$(id).textContent=msg;};
 const copy=data=>JSON.parse(JSON.stringify(data));
 const keys={records:'mayhem-admin-draft-records-v178',notices:'mayhem-admin-draft-notices-v178'};
 const snapshot=()=>({schema:2,date:new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date()),profiles:copy(profiles),rpg:GymRPG.dump(),guides:GuideRank.dump()});
 const signature=data=>{const s=JSON.stringify(data);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;};
 let published={records:snapshot(),notices:GymNotices.get()},loaded={records:false,notices:false},busy=false;
 let sessionDraft={},publishing=false,polling=false;
 const loginKey='mayhem-admin-unlocked-v1710';
 const setSession=on=>{try{if(on)sessionStorage.setItem(loginKey,'1');else sessionStorage.removeItem(loginKey);}catch{}};
 const hasSession=()=>{try{return sessionStorage.getItem(loginKey)==='1';}catch{return false;}};
 function controls(on){
   adminUnlocked=on;
   for(const id of ['admin-panel','dock-admin','register','extension-download','notice-admin-panel'])$(id).hidden=!on;
   $('admin-open').textContent=on?'관리자 메뉴':'관리자 로그인';
   status('extension-status',on?(extensionVerified?'웹 1.7.26 · 확장 프로그램 '+connectedExtension+' 연결':'웹 1.7.26 · 확장 프로그램 1.4.8 권장 · 연결 확인 필요'):'웹 1.7.26 · 조회 전용');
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
 const syncStatus=(msg)=>status('public-sync-status',msg);
 const adminSync=(msg)=>status('auto-publish-status',msg);
 const revision=data=>Number.isSafeInteger(data?.revision)&&data.revision>=0?data.revision:0;
 const syncRequest=(type,snapshot)=>new Promise(resolve=>{
   const id=globalThis.crypto?.randomUUID?.()||'sync-'+Date.now()+'-'+Math.random();
   const done=result=>{clearTimeout(timer);window.removeEventListener('message',onMessage);resolve(result);};
   const onMessage=e=>{if(e.source===window&&e.origin===location.origin&&e.data?.type==='mayhem-public-result'&&e.data.id===id&&e.data.version==='1.4.8')done(e.data.result||{ok:false,error:'응답 없음'});};
   const timer=setTimeout(()=>done({ok:false,error:'확장 프로그램 응답 시간 초과 · 게시 상태를 확인하고 재시도하세요.'}),type==='mayhem-public-publish'?240000:6000);
   window.addEventListener('message',onMessage);
   window.postMessage({type,id,...(snapshot?{snapshot}:{})},location.origin==='null'?'*':location.origin);
 });
 async function checkPublishing(){
   if(!adminUnlocked)return;
   const result=await syncRequest('mayhem-public-status');
   if(adminUnlocked&&!publishing)adminSync(result.ok&&result.enabled?'자동 공개 게시 연결됨 · 전적 갱신 완료 후 자동 저장':'자동 게시 연결 필요 · 최초 설정 버튼으로 관리자 PC에서 연결하세요.');
 }
 async function publishRecords(){
   if(!adminUnlocked||batch||publishing)return false;
   publishing=true;
   for(const id of ['publish-now','refresh-all','refresh-selected','register','lookup','import-records','export-records','admin-logout'])$(id).disabled=true;
   adminSync('GitHub 저장소에 공개 전적 저장 중…');syncStatus('관리자 갱신 완료 · 공개 저장 중…');
   try{
     const result=await syncRequest('mayhem-public-publish',snapshot());
     if(!result.ok)throw Error(result.error||'게시 실패');
     validatedSnapshot(result.data);
     published.records=copy(result.data);loaded.records=true;applySnapshot(result.data);
     delete sessionDraft.records;
     try{localStorage.removeItem(keys.records);}catch{}
     adminSync('공개 게시 완료 · 전적 버전 #'+revision(result.data)+' · 다른 기기는 자동으로 최신 전적 확인');
     status('admin-file-status','공개 전적 저장 완료 · GitHub 전적 버전 #'+revision(result.data));
     syncStatus('공개 전적 #'+revision(result.data)+' · '+result.data.date+' · 자동 동기화');
     return true;
   }catch(e){
     adminSync('공개 게시 실패 · '+e.message+' · 현재 PC 전적은 유지됩니다. 설정 확인 후 공개 게시 재시도 버튼을 누르세요.');syncStatus('공개 게시 실패 · 다른 기기는 이전 공개 전적 표시 중');
     return false;
   }finally{
     publishing=false;
     for(const id of ['publish-now','refresh-all','refresh-selected','register','lookup','import-records','export-records','admin-logout'])$(id).disabled=false;
   }
 }
 let guidePublishTimer;
 function scheduleGuidePublish(){clearTimeout(guidePublishTimer);guidePublishTimer=setTimeout(()=>{if(!adminUnlocked||batch)return;if(publishing){scheduleGuidePublish();return;}publishRecords();},3000);}
 globalThis.MayhemLocalAdmin={scheduleGuidePublish,saveRecords:()=>save('records',snapshot()),saveNotices:data=>save('notices',data),publishRecords,isPublishing:()=>publishing};
 $('publish-now').onclick=()=>publishRecords();
 $('publish-settings').onclick=async()=>{if(!adminUnlocked)return;const r=await syncRequest('mayhem-public-settings');if(!r.ok)adminSync(r.error||'확장 프로그램 설정을 열 수 없습니다.');};
 async function readPublicRecords(){
   // Raw repository reads avoid waiting for the static site build. If unavailable, use Pages.
   const urls=['https://raw.githubusercontent.com/v3ev3e-max/lol/main/records.json','./records.json'];
   let error;
   for(const url of urls){
     const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
     try{
       const r=await fetch(url+'?ts='+Date.now(),{cache:'no-store',credentials:'omit',signal:controller.signal});
       if(!r.ok)throw Error('HTTP '+r.status);
       const data=await r.json();validatedSnapshot(data);return data;
     }catch(e){error=e;}finally{clearTimeout(timer);}
   }
   throw error||Error('공개 조회 실패');
 }
 function acceptPublic(data){
   // A stale CDN response must never reverse a previously accepted publication.
   if(loaded.records&&revision(data)<revision(published.records))return false;
   if(!loaded.records||signature(data)!==signature(published.records)){
     applySnapshot(data);published.records=copy(data);loaded.records=true;
   }
   syncStatus('공개 전적 '+(revision(data)?'#'+revision(data)+' · ':'')+(data.date||'날짜 미상')+' · 자동 동기화');
   return true;
 }
 async function refreshPublic(){
   if(adminUnlocked||busy||polling||document.hidden)return;
   polling=true;
   try{const data=await readPublicRecords();if(!adminUnlocked&&!busy)acceptPublic(data);}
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
   fetchJson('notices').then(data=>{GymNotices.set(data);published.notices=GymNotices.get();loaded.notices=true;})
 ]);
 setInterval(refreshPublic,45000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(adminUnlocked)checkPublishing();else refreshPublic();}});
 window.addEventListener('focus',()=>{if(adminUnlocked)checkPublishing();else refreshPublic();});
 $('admin-open').onclick=()=>{if(adminUnlocked){$('admin-panel').scrollIntoView({behavior:'smooth'});return;}$('admin-gate').hidden=!$('admin-gate').hidden;if(!$('admin-gate').hidden)$('admin-password').focus();};
 async function login(){
   if(busy||adminUnlocked)return;
   busy=true;status('admin-login-status','전적 및 공지 불러오는 중…');
   try{
     await publicLoad;
     const draft=restore('records');applySnapshot(draft);
     WebNoticeEditor.load(restore('notices'));
     controls(true);setSession(true);checkPublishing();$('admin-gate').hidden=true;status('admin-login-status','');
     if(draft!==published.records){status('admin-file-status','이 브라우저의 갱신 기록 복원 완료 · 공개 게시 별도');save('records',snapshot());}
     else status('admin-file-status',loaded.records?'관리자 로그인 완료 · 갱신하면 즉시 화면에 반영됩니다.':'공개 전적 파일 조회 실패 · 내장 백업 또는 저장된 임시본 표시 중');
     status('notice-admin-status',loaded.notices?'공지 관리 활성화 · 변경 내용은 브라우저 임시본에 저장됩니다.':'공개 공지 파일 조회 실패 · 내장 백업 표시 중');
   }catch(err){setSession(false);WebNoticeEditor.close();controls(false);status('admin-login-status','로그인 실패: '+err.message);}finally{busy=false;}
 }
 $('admin-login').onsubmit=e=>{e.preventDefault();if(busy||adminUnlocked)return;const password=$('admin-password').value.trim();$('admin-password').value='';if(password!=='qwe123'){status('admin-login-status','비밀번호가 올바르지 않습니다.');return;}login();};
 if(hasSession())login();
 $('admin-logout').onclick=()=>{
   if(busy||batch||publishing){status('admin-file-status','작업이 끝난 뒤 로그아웃하세요.');return;}
   if(!confirm('로그아웃하면 공개 전적으로 돌아갑니다. 임시 작업은 다음 로그인에서 복원됩니다.'))return;
   setSession(false);controls(false);WebNoticeEditor.close();applySnapshot(published.records);GymNotices.set(published.notices);
   status('admin-file-status','');$('admin-gate').hidden=true;refreshPublic();
 };
})();
