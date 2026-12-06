/* Local editor: actual publishing requires GitHub repository write access. */
(()=>{
 const $=id=>document.getElementById(id);
 const status=text=>{$('notice-admin-status').textContent=text;};
 let draft=[],ready=false,editing=null;
 function allowed(){return adminUnlocked&&ready;}
 function today(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
 function clear(){editing=null;$('notice-title').value='';$('notice-body').value='';$('notice-category').value='공지';$('notice-pin').checked=false;$('notice-delete').disabled=true;$('notice-save').textContent='공지 등록';}
 function show(persist=true){GymNotices.set(draft);if(persist)globalThis.MayhemLocalAdmin?.saveNotices(draft);$('notice-editor').disabled=!ready;}
 function edit(r){if(!allowed())return;editing=r.id;$('notice-title').value=r.title;$('notice-body').value=r.body;$('notice-category').value=r.category;$('notice-pin').checked=r.pinned;$('notice-delete').disabled=false;$('notice-save').textContent='수정 저장';$('notice-title').focus();}
 globalThis.WebNoticeEditor={load(data){draft=GymNotices.normalize(data);ready=true;clear();show(false);GymNotices.enableEdit(edit);},close(){ready=false;draft=[];clear();GymNotices.enableEdit(null);},get(){return draft.map(r=>({...r}));}};
 $('notice-import').onchange=async e=>{
  if(!adminUnlocked)return;const file=e.target.files[0];if(!file)return;
  if(ready&&!confirm('현재 작업 중인 공지 목록을 가져온 파일로 교체할까요? 내보내지 않은 변경사항은 사라집니다.')){e.target.value='';return;}
  try{if(file.size>25000000)throw Error('파일 크기 제한');const next=GymNotices.normalize(JSON.parse(await file.text()));if(!adminUnlocked)return;draft=next;ready=true;clear();show();status(draft.length+'건 불러오기 완료');}catch(err){status('불러오기 실패: '+err.message);}finally{e.target.value='';}
 };
 $('notice-new-board').onclick=()=>{if(!adminUnlocked)return;if(!confirm('기존 공지가 없는 새 게시판을 시작할까요? 기존 공개 파일을 덮어쓰지 않도록 주의하세요.'))return;draft=[];ready=true;clear();show();status('새 게시판 준비 완료');};
 $('notice-form').onsubmit=e=>{e.preventDefault();if(!allowed())return;const title=$('notice-title').value.trim(),body=$('notice-body').value.trim();if(!title||!body){status('제목과 내용을 입력하세요.');return;}const old=draft.find(r=>r.id===editing);if(!old&&draft.length>=1000){status('최대 1000건입니다.');return;}const row={id:old?.id||('notice-'+Date.now()+'-'+Math.random().toString(36).slice(2)),date:old?.date||today(),title,body,category:$('notice-category').value,pinned:$('notice-pin').checked};
 if(old)draft=draft.map(r=>r.id===editing?row:r);else draft.unshift(row);clear();show();status('저장 완료 · 전체 공개용 공지 파일은 공지 저장 버튼으로 다운로드하세요.');};
 $('notice-cancel').onclick=()=>{if(allowed())clear();};
 $('notice-delete').onclick=()=>{if(!allowed()||!editing)return;if(!confirm('선택한 공지를 삭제할까요?'))return;draft=draft.filter(r=>r.id!==editing);clear();show();status('삭제 완료 · 전체 공개용 공지 파일을 저장해 업로드하세요.');};
 $('notice-export').onclick=()=>{if(!allowed()){status('최신 notices.json을 먼저 불러오세요.');return;}const url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));const a= document.createElement('a');a.href=url;a.download='notices.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status('내보내기 완료 · GitHub의 notices.json을 교체하세요.');};
})();
