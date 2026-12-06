/* Convenience lock only. No GitHub token, no server-side authentication. */
(()=>{
 const $=id=>document.getElementById(id);
 const status=(id,msg)=>{$(id).textContent=msg;};
 const copy=data=>JSON.parse(JSON.stringify(data));
 const keys={records:'mayhem-admin-draft-records-v178',notices:'mayhem-admin-draft-notices-v178'};
 const snapshot=()=>({schema:2,date:new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date()),profiles:copy(profiles),rpg:GymRPG.dump()});
 const signature=data=>{const s=JSON.stringify(data);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;};
 let published={records:snapshot(),notices:GymNotices.get()},loaded={records:false,notices:false},busy=false;
 let sessionDraft={};
 const loginKey='mayhem-admin-unlocked-v1710';
 const setSession=on=>{try{if(on)sessionStorage.setItem(loginKey,'1');else sessionStorage.removeItem(loginKey);}catch{}};
 const hasSession=()=>{try{return sessionStorage.getItem(loginKey)==='1';}catch{return false;}};
 function controls(on){
   adminUnlocked=on;
   for(const id of ['admin-panel','dock-admin','register','extension-download','notice-admin-panel'])$(id).hidden=!on;
   $('admin-open').textContent=on?'관리자 메뉴':'관리자 로그인';
   status('extension-status',on?(extensionVerified?'웹 1.7.18 · 확장 프로그램 '+connectedExtension+' 연결':'웹 1.7.18 · 확장 프로그램 1.4.4 권장 · 연결 확인 필요'):'웹 1.7.18 · 조회 전용');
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
 globalThis.MayhemLocalAdmin={saveRecords:()=>save('records',snapshot()),saveNotices:data=>save('notices',data)};
 async function fetchJson(name){
   const r=await fetch('./'+name+'.json?ts='+Date.now(),{cache:'no-store'});
   if(!r.ok)throw Error('HTTP '+r.status);
   return r.json();
 }
 const publicLoad=Promise.allSettled([
   fetchJson('records').then(data=>{validatedSnapshot(data);applySnapshot(data);published.records=copy(data);loaded.records=true;}),
   fetchJson('notices').then(data=>{GymNotices.set(data);published.notices=GymNotices.get();loaded.notices=true;})
 ]);
 $('admin-open').onclick=()=>{if(adminUnlocked){$('admin-panel').scrollIntoView({behavior:'smooth'});return;}$('admin-gate').hidden=!$('admin-gate').hidden;if(!$('admin-gate').hidden)$('admin-password').focus();};
 async function login(){
   if(busy||adminUnlocked)return;
   busy=true;status('admin-login-status','전적 및 공지 불러오는 중…');
   try{
     await publicLoad;
     const draft=restore('records');applySnapshot(draft);
     WebNoticeEditor.load(restore('notices'));
     controls(true);setSession(true);$('admin-gate').hidden=true;status('admin-login-status','');
     if(draft!==published.records){status('admin-file-status','이 브라우저의 갱신 기록 복원 완료 · 공개 게시 별도');save('records',snapshot());}
     else status('admin-file-status',loaded.records?'관리자 로그인 완료 · 갱신하면 즉시 화면에 반영됩니다.':'공개 전적 파일 조회 실패 · 내장 백업 또는 저장된 임시본 표시 중');
     status('notice-admin-status',loaded.notices?'공지 관리 활성화 · 변경 내용은 브라우저 임시본에 저장됩니다.':'공개 공지 파일 조회 실패 · 내장 백업 표시 중');
   }catch(err){setSession(false);WebNoticeEditor.close();controls(false);status('admin-login-status','로그인 실패: '+err.message);}finally{busy=false;}
 }
 $('admin-login').onsubmit=e=>{e.preventDefault();if(busy||adminUnlocked)return;const password=$('admin-password').value.trim();$('admin-password').value='';if(password!=='qwe123'){status('admin-login-status','비밀번호가 올바르지 않습니다.');return;}login();};
 if(hasSession())login();
 $('admin-logout').onclick=()=>{
   if(busy||batch){status('admin-file-status','작업이 끝난 뒤 로그아웃하세요.');return;}
   if(!confirm('로그아웃하면 공개 전적으로 돌아갑니다. 임시 작업은 다음 로그인에서 복원됩니다.'))return;
   setSession(false);controls(false);WebNoticeEditor.close();applySnapshot(published.records);GymNotices.set(published.notices);
   status('admin-file-status','');$('admin-gate').hidden=true;
 };
})();
