/* GitHub is the authority. Credentials remain only in this tab's closure. */
(()=>{
 const $=id=>document.getElementById(id);
 const owner='v3ev3e-max',repo='lol',base='https://api.github.com/repos/'+owner+'/'+repo;
 let token='',branch='',files={},busy=false;
 let publicRecords=null,publicNotices=null;
 const status=(id,msg)=>{$(id).textContent=msg;};
 const decode=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0))));
 function encode(data){const bytes=new TextEncoder().encode(JSON.stringify(data,null,2)+'\n');let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(str);}
 async function request(url,secret,method='GET',body){
   const r=await fetch(url,{method,cache:'no-store',redirect:'error',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+secret,'X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
   if(!r.ok)throw Error('GitHub HTTP '+r.status+(r.status===409||r.status===422?' · 충돌 또는 브랜치 보호, 다시 로그인해 최신 파일을 확인하세요.':r.status===403?' · 토큰 쓰기 권한 또는 브랜치 설정을 확인하세요.':''));
   return r.json();
 }
 async function read(name,secret,ref){
   const data=await request(base+'/contents/'+name+'?ref='+encodeURIComponent(ref),secret);
   if(data.type!=='file'||!data.sha)throw Error(name+' 파일 확인 실패');
   const blob=data.encoding==='base64'?data:await request(base+'/git/blobs/'+data.sha,secret);
   if(blob.encoding!=='base64'||typeof blob.content!=='string')throw Error(name+' 인코딩 오류');
   return {sha:data.sha,data:decode(blob.content)};
 }
 function snapshot(){return {schema:2,date:new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date()),profiles,rpg:GymRPG.dump()};}
 function controls(on){
   adminUnlocked=on;
   for(const id of ['admin-panel','dock-admin','register','extension-download','notice-admin-panel'])$(id).hidden=!on;
   $('admin-open').textContent=on?'관리자 메뉴':'관리자 로그인';
   status('extension-status',on?(extensionVerified?'웹 1.7.5 · 확장 프로그램 1.4.2 연결':'웹 1.7.5 · 확장 프로그램 1.4.2 확인 필요'):'웹 1.7.5 · 조회 전용');
 }
 const publicLoad=Promise.allSettled([
   fetch('./records.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{applySnapshot(data);publicRecords=data;}),
   fetch('./notices.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{GymNotices.set(data);publicNotices=data;})
 ]);
 $('admin-open').onclick=()=>{if(adminUnlocked){$('admin-panel').scrollIntoView({behavior:'smooth'});return;}$('admin-gate').hidden=!$('admin-gate').hidden;if(!$('admin-gate').hidden)$('admin-password').focus();};
 $('admin-login').onsubmit=async e=>{
   e.preventDefault();if(busy||adminUnlocked)return;
   const secret=$('admin-password').value.trim(),ref=$('admin-branch').value.trim();$('admin-password').value='';
   if(location.hostname!=='v3ev3e-max.github.io'||!location.pathname.startsWith('/lol/')){status('admin-login-status','공식 GitHub Pages 주소에서만 로그인할 수 있습니다.');return;}
   if(!secret||!ref){status('admin-login-status','토큰과 브랜치를 입력하세요.');return;}
   busy=true;status('admin-login-status','GitHub 권한 및 최신 데이터 확인 중…');
   try{
     await publicLoad;
     const user=await request('https://api.github.com/user',secret);
     const metadata=await request(base,secret);
     if(user.login?.toLowerCase()!==owner||metadata.full_name?.toLowerCase()!==owner+'/'+repo||!metadata.permissions?.push)throw Error('저장소 소유자 및 쓰기 권한이 필요합니다.');
     const [records,notices]=await Promise.all([read('records.json',secret,ref),read('notices.json',secret,ref)]);
     validatedSnapshot(records.data);GymNotices.normalize(notices.data);
     publicRecords=records.data;publicNotices=notices.data;
     applySnapshot(records.data);WebNoticeEditor.load(notices.data);
     token=secret;branch=ref;files={'records.json':records,'notices.json':notices};
     controls(true);$('admin-gate').hidden=true;status('admin-login-status','');status('admin-file-status','GitHub 로그인 완료 · '+branch+' 브랜치 · 게시 시 토큰 쓰기 권한 확인');
   }catch(err){status('admin-login-status',err.message||'로그인 실패');}finally{busy=false;}
 };
 async function publish(name,data,id){
   if(!adminUnlocked||!token||busy||batch)return;
   busy=true;status(id,'GitHub 게시 중…');
   try{
     const frozen=JSON.parse(JSON.stringify(data)),sha=files[name].sha,content=encode(frozen);
     const result=await request(base+'/contents/'+name,token,'PUT',{message:'증바람 헬스 '+name+' 갱신',content,sha,branch});
     if(!result.content?.sha)throw Error('게시 응답 확인 실패');
     files[name]={sha:result.content.sha,data:frozen};
     if(name==='records.json')publicRecords=files[name].data;else publicNotices=files[name].data;
     status(id,'게시 완료 · GitHub Pages 배포가 끝나면 방문자에게 반영됩니다.');
   }catch(err){status(id,'게시 실패: '+err.message);}finally{busy=false;}
 }
 $('publish-records').onclick=()=>publish('records.json',snapshot(),'admin-file-status');
 $('publish-notices').onclick=()=>publish('notices.json',WebNoticeEditor.get(),'notice-admin-status');
 $('admin-logout').onclick=()=>{
   if(busy||batch){status('admin-file-status','작업이 끝난 뒤 로그아웃하세요.');return;}
   if(!confirm('게시하지 않은 변경은 취소됩니다. 로그아웃할까요?'))return;
   token='';branch='';files={};controls(false);WebNoticeEditor.close();if(publicRecords)applySnapshot(publicRecords);if(publicNotices)GymNotices.set(publicNotices);
   status('admin-file-status','');$('admin-gate').hidden=true;
 };
})();
