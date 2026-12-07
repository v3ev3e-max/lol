let adminUnlocked=false;
let guideSinglePending=0;
const recipes={"1001":{"name":"장화","from":[]},"1004":{"name":"요정의 부적","from":[]},"1006":{"name":"원기 회복의 구슬","from":[]},"1011":{"name":"거인의 허리띠","from":["1028"]},"1018":{"name":"민첩성의 망토","from":[]},"1026":{"name":"방출의 마법봉","from":[]},"1027":{"name":"사파이어 수정","from":[]},"1028":{"name":"루비 수정","from":[]},"1029":{"name":"천 갑옷","from":[]},"1031":{"name":"쇠사슬 조끼","from":["1029"]},"1033":{"name":"마법무효화의 망토","from":[]},"1036":{"name":"롱소드","from":[]},"1037":{"name":"곡괭이","from":[]},"1038":{"name":"B.F. 대검","from":[]},"1042":{"name":"단검","from":[]},"1043":{"name":"곡궁","from":["1042"]},"1052":{"name":"증폭의 고서","from":[]},"1053":{"name":"흡혈의 낫","from":["1036"]},"1057":{"name":"음전자 망토","from":["1033"]},"1058":{"name":"쓸데없이 큰 지팡이","from":[]},"2003":{"name":"체력 물약","from":[]},"2019":{"name":"강철 인장","from":["1029","1036","1029"]},"2020":{"name":"야수화","from":["2022","1037"]},"2021":{"name":"땅굴 채굴기","from":["1036","1028"]},"2022":{"name":"빛나는 티끌","from":[]},"2031":{"name":"충전형 물약","from":[]},"2051":{"name":"수호자의 뿔피리","from":[]},"2065":{"name":"슈렐리아의 군가","from":["3113","4642"]},"2420":{"name":"추적자의 팔목 보호대","from":["1052","1029","1052"]},"2421":{"name":"부서진 팔목 보호대","from":["1052","1029","1052"]},"2501":{"name":"지배자의 피갑옷","from":["2021","2021"]},"2502":{"name":"끝없는 절망","from":["1031","3067","1028"]},"2503":{"name":"어둠불꽃 횃불","from":["3802","2508"]},"2504":{"name":"케이닉 루컨","from":["3211","1057"]},"2508":{"name":"운명의 재","from":["1052"]},"2510":{"name":"황혼과 새벽","from":["3057","1026","3067","1042"]},"2512":{"name":"악마사냥꾼의 화살","from":["3086","3144"]},"2517":{"name":"끝없는 갈망","from":["3133","1037","1036"]},"2522":{"name":"실체화 장비","from":["3802","1026"]},"2523":{"name":"마법광학 장치 C44","from":["1037","6670","1036"]},"2526":{"name":"속삭이는 머리띠","from":["3114","1028","3070"]},"2530":{"name":"악곡의 왕관","from":[]},"3003":{"name":"대천사의 지팡이","from":["3070","3802","3108"]},"3006":{"name":"광전사의 군화","from":["1001","1042","1042"]},"3008":{"name":"탐욕의 군화","from":["1001"]},"3009":{"name":"신속의 장화","from":["1001"]},"3020":{"name":"마법사의 신발","from":["1001"]},"3024":{"name":"얼음 방패","from":["1029","1027","2022"]},"3031":{"name":"무한의 대검","from":["1038","1037","1018"]},"3032":{"name":"윤 탈 야생화살","from":["1038","3144","1036"]},"3033":{"name":"필멸자의 운명","from":["3123","3035","1018"]},"3035":{"name":"최후의 속삭임","from":["1036","1036"]},"3036":{"name":"도미닉 경의 인사","from":["3035","6670"]},"3040":{"name":"대천사의 포옹","from":[]},"3042":{"name":"무라마나","from":[]},"3044":{"name":"탐식의 망치","from":["1028","1036"]},"3046":{"name":"유령 무희","from":["1042","3086","1042"]},"3047":{"name":"판금 장화","from":["1001","1029"]},"3050":{"name":"지크의 융합","from":["3067","1029","1033"]},"3051":{"name":"온기가 필요한 자의 도끼","from":["1036","1042","1036"]},"3053":{"name":"스테락의 도전","from":["1037","2021","1028"]},"3057":{"name":"광휘의 검","from":["2022"]},"3065":{"name":"정령의 형상","from":["3211","3067"]},"3066":{"name":"비상의 월갑","from":["1028"]},"3067":{"name":"점화석","from":["1028","2022"]},"3068":{"name":"태양불꽃 방패","from":["6660","1031","1028"]},"3070":{"name":"여신의 눈물","from":[]},"3071":{"name":"칠흑의 양날 도끼","from":["3044","3067","1037"]},"3072":{"name":"피바라기","from":["1038","1037","1053"]},"3073":{"name":"실험적 마공학판","from":["2021","1042","3044"]},"3074":{"name":"굶주린 히드라","from":["3077","1053","3133"]},"3075":{"name":"가시 갑옷","from":["3076","1031","1028"]},"3076":{"name":"덤불 조끼","from":["1029","1029"]},"3077":{"name":"티아맷","from":["1036","1036"]},"3078":{"name":"삼위일체","from":["3057","3044","3051"]},"3082":{"name":"파수꾼의 갑옷","from":["1029","1029"]},"3083":{"name":"워모그의 갑옷","from":["1011","1011","3801"]},"3084":{"name":"강철심장","from":["1011","3801","1011"]},"3085":{"name":"루난의 허리케인","from":["3086","3144"]},"3086":{"name":"열정의 검","from":["1018","1042"]},"3087":{"name":"스태틱의 단검","from":["3144","3113","1037"]},"3089":{"name":"라바돈의 죽음모자","from":["1058","1058"]},"3091":{"name":"마법사의 최후","from":["1043","1057","1043"]},"3094":{"name":"고속 연사포","from":["3086","3144"]},"3095":{"name":"폭풍갈퀴","from":["1038","1018","3144"]},"3100":{"name":"리치베인","from":["3057","3113","1026"]},"3102":{"name":"밴시의 장막","from":["1058","4632"]},"3107":{"name":"구원","from":["3108","3114"]},"3108":{"name":"악마의 마법서","from":["1052","2022"]},"3110":{"name":"얼어붙은 심장","from":["3082","3024"]},"3111":{"name":"헤르메스의 발걸음","from":["1001","1033"]},"3113":{"name":"에테르 환영","from":["1052"]},"3114":{"name":"금지된 우상","from":["1004"]},"3115":{"name":"내셔의 이빨","from":["1043","1026","3108"]},"3116":{"name":"라일라이의 수정홀","from":["1026","1011","1052"]},"3118":{"name":"악의","from":["3802","1026"]},"3119":{"name":"혹한의 손길","from":["3070","1011","3067"]},"3121":{"name":"종말의 겨울","from":[]},"3123":{"name":"처형인의 대검","from":["1036"]},"3124":{"name":"구인수의 격노검","from":["1052","1043","1037"]},"3133":{"name":"콜필드의 전투 망치","from":["1036","2022","1036"]},"3134":{"name":"톱날 단검","from":["1036","1036"]},"3135":{"name":"공허의 지팡이","from":["4630","1026"]},"3137":{"name":"무덤꽃","from":["4630","3108","3108"]},"3139":{"name":"헤르메스의 시미터","from":["3140","1037","1053"]},"3140":{"name":"수은 장식띠","from":["1033"]},"3142":{"name":"요우무의 유령검","from":["3134","6690","1036"]},"3143":{"name":"란두인의 예언","from":["3082","1011"]},"3144":{"name":"정찰병의 새총","from":["1042","1042"]},"3145":{"name":"마법공학 교류 발전기","from":["1052","1052"]},"3146":{"name":"마법공학 총검","from":["1053","3145","1052"]},"3147":{"name":"기괴한 가면","from":["1052","1028"]},"3152":{"name":"마법공학 로켓 벨트","from":["3145","3067","1028"]},"3153":{"name":"몰락한 왕의 검","from":["1053","1043","1037"]},"3155":{"name":"주문포식자","from":["1036","1033","1036"]},"3156":{"name":"맬모셔스의 아귀","from":["3155","3133"]},"3157":{"name":"존야의 모래시계","from":["1058","2420"]},"3158":{"name":"명석함의 아이오니아 장화","from":["1001","2022"]},"3161":{"name":"쇼진의 창","from":["1037","2021","1028"]},"3165":{"name":"모렐로노미콘","from":["3916","1026","3067"]},"3177":{"name":"수호자의 검","from":[]},"3211":{"name":"망령의 두건","from":["1028","1033","1006"]},"3222":{"name":"미카엘의 축복","from":["3067","3114"]},"3302":{"name":"경계","from":["3051","1043"]},"3504":{"name":"불타는 향로","from":["3113","3114"]},"3508":{"name":"정수 약탈자","from":["3057","3133","1018"]},"3748":{"name":"거대한 히드라","from":["3077","2021","1011"]},"3801":{"name":"수정 팔 보호구","from":["1028","1006"]},"3802":{"name":"사라진 양피지","from":["1052","1027","2022"]},"3803":{"name":"억겁의 카탈리스트","from":["1028","1028","1027"]},"3814":{"name":"밤의 끝자락","from":["3134","2021"]},"3916":{"name":"망각의 구","from":["1052"]},"4005":{"name":"제국의 명령","from":["1052","4642","1052"]},"4401":{"name":"대자연의 힘","from":["1057","1028","3066"]},"4628":{"name":"지평선의 초점","from":["3108","3108","1052"]},"4629":{"name":"우주의 추진력","from":["3067","3113","3108"]},"4630":{"name":"역병의 보석","from":["1052"]},"4632":{"name":"신록의 장벽","from":["1052","1033","1052"]},"4633":{"name":"균열 생성기","from":["3147","3108"]},"4642":{"name":"밴들유리 거울","from":["1004","1052","2022"]},"4645":{"name":"그림자불꽃","from":["3145","1058"]},"4646":{"name":"폭풍 쇄도","from":["3145","3113"]},"6333":{"name":"죽음의 무도","from":["2019","1037","3133"]},"6610":{"name":"갈라진 하늘","from":["2021","3133"]},"6617":{"name":"월석 재생기","from":["3067","4642"]},"6620":{"name":"헬리아의 메아리","from":["3067","4642"]},"6621":{"name":"새벽심장","from":["1026","3114","3114"]},"6631":{"name":"발걸음 분쇄기","from":["3077","3044","1042"]},"6653":{"name":"리안드리의 고통","from":["3147","2508"]},"6655":{"name":"루덴의 메아리","from":["3802","3145"]},"6657":{"name":"영겁의 지팡이","from":["1026","3803"]},"6660":{"name":"바미의 불씨","from":["1028","2022"]},"6664":{"name":"공허한 광휘","from":["6660","3211"]},"6665":{"name":"해신 작쇼","from":["1011","1031","1057"]},"6670":{"name":"절정의 화살","from":["1036","1018"]},"6672":{"name":"크라켄 학살자","from":["6690","3051","1043"]},"6675":{"name":"나보리 명멸검","from":["1042","3086","1042"]},"6676":{"name":"징수의 총","from":["1037","3134","1018"]},"6690":{"name":"꽁지깃","from":["1036"]},"6692":{"name":"월식","from":["3133","1037","1036"]},"6694":{"name":"세릴다의 원한","from":["3133","3035"]},"6695":{"name":"독사의 송곳니","from":["3134","1037"]},"6696":{"name":"원칙의 원형낫","from":["2020","3133"]},"6699":{"name":"벼락폭풍검","from":["2020","1036","1036"]},"8010":{"name":"핏빛 저주","from":["3147","3108"]},"8020":{"name":"심연의 가면","from":["3067","1057"]},"123430":{"name":"파멸의식 고서","from":["1018","3113","3108"]},"124011":{"name":"꽃피는 새벽의 검","from":["3114","1052","3067"]},"126697":{"name":"오만","from":["3134","3133"]},"223069":{"name":"공허의 불길","from":[]},"226668":{"name":"궁극의 히드라","from":[]},"228002":{"name":"우글렛의 마녀 모자","from":[]},"994403":{"name":"황금 뒤집개","from":[]}};
const championFiles={"1":"Annie.png","2":"Olaf.png","3":"Galio.png","4":"TwistedFate.png","5":"XinZhao.png","6":"Urgot.png","7":"Leblanc.png","8":"Vladimir.png","9":"Fiddlesticks.png","10":"Kayle.png","11":"MasterYi.png","12":"Alistar.png","13":"Ryze.png","14":"Sion.png","15":"Sivir.png","16":"Soraka.png","17":"Teemo.png","18":"Tristana.png","19":"Warwick.png","20":"Nunu.png","21":"MissFortune.png","22":"Ashe.png","23":"Tryndamere.png","24":"Jax.png","25":"Morgana.png","26":"Zilean.png","27":"Singed.png","28":"Evelynn.png","29":"Twitch.png","30":"Karthus.png","31":"Chogath.png","32":"Amumu.png","33":"Rammus.png","34":"Anivia.png","35":"Shaco.png","36":"DrMundo.png","37":"Sona.png","38":"Kassadin.png","39":"Irelia.png","40":"Janna.png","41":"Gangplank.png","42":"Corki.png","43":"Karma.png","44":"Taric.png","45":"Veigar.png","48":"Trundle.png","50":"Swain.png","51":"Caitlyn.png","53":"Blitzcrank.png","54":"Malphite.png","55":"Katarina.png","56":"Nocturne.png","57":"Maokai.png","58":"Renekton.png","59":"JarvanIV.png","60":"Elise.png","61":"Orianna.png","62":"MonkeyKing.png","63":"Brand.png","64":"LeeSin.png","67":"Vayne.png","68":"Rumble.png","69":"Cassiopeia.png","72":"Skarner.png","74":"Heimerdinger.png","75":"Nasus.png","76":"Nidalee.png","77":"Udyr.png","78":"Poppy.png","79":"Gragas.png","80":"Pantheon.png","81":"Ezreal.png","82":"Mordekaiser.png","83":"Yorick.png","84":"Akali.png","85":"Kennen.png","86":"Garen.png","89":"Leona.png","90":"Malzahar.png","91":"Talon.png","92":"Riven.png","96":"KogMaw.png","98":"Shen.png","99":"Lux.png","101":"Xerath.png","102":"Shyvana.png","103":"Ahri.png","104":"Graves.png","105":"Fizz.png","106":"Volibear.png","107":"Rengar.png","110":"Varus.png","111":"Nautilus.png","112":"Viktor.png","113":"Sejuani.png","114":"Fiora.png","115":"Ziggs.png","117":"Lulu.png","119":"Draven.png","120":"Hecarim.png","121":"Khazix.png","122":"Darius.png","126":"Jayce.png","127":"Lissandra.png","131":"Diana.png","133":"Quinn.png","134":"Syndra.png","136":"AurelionSol.png","141":"Kayn.png","142":"Zoe.png","143":"Zyra.png","145":"Kaisa.png","147":"Seraphine.png","150":"Gnar.png","154":"Zac.png","157":"Yasuo.png","161":"Velkoz.png","163":"Taliyah.png","164":"Camille.png","166":"Akshan.png","200":"Belveth.png","201":"Braum.png","202":"Jhin.png","203":"Kindred.png","221":"Zeri.png","222":"Jinx.png","223":"TahmKench.png","233":"Briar.png","234":"Viego.png","235":"Senna.png","236":"Lucian.png","238":"Zed.png","240":"Kled.png","245":"Ekko.png","246":"Qiyana.png","254":"Vi.png","266":"Aatrox.png","267":"Nami.png","268":"Azir.png","350":"Yuumi.png","360":"Samira.png","412":"Thresh.png","420":"Illaoi.png","421":"RekSai.png","427":"Ivern.png","429":"Kalista.png","432":"Bard.png","497":"Rakan.png","498":"Xayah.png","516":"Ornn.png","517":"Sylas.png","518":"Neeko.png","523":"Aphelios.png","526":"Rell.png","555":"Pyke.png","711":"Vex.png","777":"Yone.png","799":"Ambessa.png","800":"Mel.png","804":"Yunara.png","805":"Locke.png","875":"Sett.png","876":"Lillia.png","887":"Gwen.png","888":"Renata.png","893":"Aurora.png","895":"Nilah.png","897":"KSante.png","901":"Smolder.png","902":"Milio.png","904":"Zaahen.png","910":"Hwei.png","950":"Naafiri.png"};
const defaultNames=profiles.map(profile=>profile.player);
const byId=id=>document.getElementById(id);
const accountKey='mayhem-four-accounts-v1';
let extraAccounts=[];
const names=[...new Map([...extraAccounts,...defaultNames].map(name=>[name.normalize('NFC').toLocaleLowerCase(),name])).values()];
const accountIdentity=value=>value.normalize('NFC').toLocaleLowerCase();
function findAccount(value){
  const exact=names.find(name=>accountIdentity(name)===accountIdentity(value));
  const matches=names.filter(name=>accountIdentity(name.split('#')[0])===accountIdentity(value));
  return exact||(matches.length===1?matches[0]:undefined);
}
function validRecord(game){
  return game&&/^\d+$/.test(String(game.id))&&typeof game.champion==='string'&&game.champion.trim()&&/^\d+$/.test(String(game.championId))&&typeof game.win==='boolean'&&Array.isArray(game.augments)&&game.augments.every(a=>typeof a==='string')&&Array.isArray(game.items)&&game.items.every(i=>Array.isArray(i)&&i.length===2&&typeof i[0]==='string'&&typeof i[1]==='string');
}
function mergeRecords(oldRecords,newRecords){
  const map=new Map();
  for(const game of [...oldRecords,...newRecords])if(validRecord(game)){
    const id=String(game.id);
    const old=map.get(id);
    const next={...old,...game,id,championId:String(game.championId)};
    const detail=MayhemMatch.choose(old?.matchDetail,game.matchDetail);if(detail)next.matchDetail=detail;else delete next.matchDetail;
    // A partially loaded source must not erase already collected item/augment detail.
    for(const field of ['augments','items','headlinerUpgrades','sourcePlayedAt'])if(old?.[field]?.length&&!game[field]?.length)next[field]=old[field];
    map.set(id,next);
  }
  return [...map.values()].sort((a,b)=>a.id.length!==b.id.length?b.id.length-a.id.length:b.id.localeCompare(a.id)).slice(0,50);
}
function flattenedProfiles(){
  const pentakillMarker='증강 3176 · pentakill';
  const song=/^(?:(?:펜타킬|Pentakill)\s*[:：]\s*)?(?:헤비|파워|스래시|둠|HEAVY|POWER|THRASH|DOOM)$/iu;
  return profiles.flatMap(profile=>profile.records.map(record=>{
    const pentakill=record.headliner==='펜타킬'||record.augments.includes(pentakillMarker);
    const augments=record.augments.filter(name=>name!==pentakillMarker&&!(pentakill&&song.test(name)));
    return {...record,augments,headliner:pentakill?'펜타킬':record.headliner,player:profile.player};
  }));
}
let games=flattenedProfiles();
let player='';
function selectPlayer(name){
  if(player!==name){
    player=name;
    byId('champion-filter').value='';
    byId('champion-search').value='';
    byId('query').value='';
  }
}
let currentPage=1;
const pageSize=15;
const selectedSizes=new Set([2]);
const tabs=[];
function addTab(name){
  const button=document.createElement('button');
  button.textContent=name||'전체';
  button.onclick=()=>{selectPlayer(name);gotoAnalysis('games');resetPage();navigateTab('account');};
  byId('players').append(button);
  tabs.push([name,button]);
  if(name){
    const option=document.createElement('option');
    option.value=name;
    byId('account-options').append(option);
  }
}
['',...profiles.map(profile=>profile.player)].forEach(addTab);
byId('accounts').onsubmit=event=>{
  event.preventDefault();
  const field=byId('account');
  const value=field.value.trim().replace(/\s*#\s*/g,'#');
  const status=byId('account-status');
  if(!value){status.textContent='원판 이름(Riot ID)을 입력하세요.';return;}
  const existing=findAccount(value);
  const id=value.match(/^([^#,|]+)#([\p{L}\p{N}]{3,5})$/u);
  if(event.submitter?.id==='register'){
    if(!adminUnlocked)return;
    if(!existing&&!id){status.textContent='태그가 포함된 Riot ID를 입력하세요. 예시 이름#KR1';return;}
    const target=existing||value;
    field.value=target;
    status.textContent=target+' 전적을 갱신한 뒤 표시합니다.';
    startRefresh([target],status);
    return;
  }
  if(existing&&profiles.some(p=>accountIdentity(p.player)===accountIdentity(existing))){
    selectPlayer(existing);
    gotoAnalysis('games');navigateTab('account');
    currentPage=1;
    status.textContent=player+' 원판의 기록을 표시합니다.';
    render();
    return;
  }
  if(id&&adminUnlocked){startRefresh([existing||value],status);return;}
  const suggestions=names.filter(name=>accountIdentity(name.split('#')[0]).includes(accountIdentity(value)));
  if(suggestions.length){
    status.textContent='등록된 원판 '+suggestions.join(', ')+'을 찾았습니다. 선택 기록에서 원판을 고르세요.';
    return;
  }
  status.textContent='등록된 원판이 없습니다. 관리자에게 원판 등록을 요청하세요.';
};

function augmentSets(values,size,offset=0,chosen=[]){
  if(chosen.length===size)return [chosen];
  const sets=[];
  for(let i=offset;i<=values.length-(size-chosen.length);i++){
    sets.push(...augmentSets(values,size,i+1,[...chosen,values[i]]));
  }
  return sets;
}
function isCurrentAugment(name){return Boolean(augmentCatalog[augmentAliases[name]]?.[2]);}
function summarize(records,mode,{sizes=[2],pool=false}={}){
  const counts=new Map();
  for(const game of records){
    const selectedAugments=game.augments.filter(isCurrentAugment);
    let values;
    switch(mode){
      case 'set': {
        values=sizes.flatMap(count=>augmentSets(selectedAugments,count)).map(parts=>({parts}));
        break;
      }
      case 'pair': values=selectedAugments.map(augment=>({parts:[game.champion,augment]}));break;
      case 'build': values=selectedAugments.length===game.augments.length&&selectedAugments.length?[{parts:[game.champion,...selectedAugments]}]:[];break;
      case 'items': {
        const items=[...game.items].sort((a,b)=>a[0].localeCompare(b[0],'ko',{numeric:true}));
        values=items.length?[{parts:[game.champion,...items.map(item=>item[1])],key:items.map(item=>item[0]),itemIds:items.map(item=>item[0])}]:[];
        break;
      }
      case 'item-pairs': {
        const items=[...new Map(game.items)].sort((a,b)=>a[0].localeCompare(b[0],'ko',{numeric:true}));
        values=augmentSets(items,2).map(pair=>({parts:[game.champion,...pair.map(([,name])=>name)],itemIds:pair.map(([id])=>id)}));
        break;
      }
      case 'mixed': values=game.augments.flatMap(augment=>[...new Map(game.items)].map(([id,name])=>({parts:[game.champion,augment,name],itemIds:[null,id]})));break;
      case 'full-mixed': {
        const items=[...game.items].sort((a,b)=>a[0].localeCompare(b[0],'ko',{numeric:true}));
        values=items.length&&selectedAugments.length===game.augments.length&&selectedAugments.length?[{parts:[game.champion,...selectedAugments,...items.map(([,name])=>name)],itemIds:[...selectedAugments.map(()=>null),...items.map(([id])=>id)]}]:[];
        break;
      }
      case 'item-frequency': values=[...new Map(game.items)].map(([id,name])=>({parts:[name],key:[id],recipeId:id,itemIds:[id]}));break;
      case 'item': values=[...new Map(game.items)].map(([id,name])=>({parts:[game.champion,name],key:[id],recipeId:id,itemIds:[id]}));break;
      case 'champion': values=[{parts:[game.champion]}];break;
      case 'augment': values=selectedAugments.map(augment=>({parts:[augment]}));break;
    }
    const player=pool?'전체 원판':game.player;
    for(const {parts,key=parts,recipeId,itemIds} of values){
      const group=JSON.stringify([player,mode==='item'||mode==='items'?game.champion:'',key]);
      const entry=counts.get(group)||{player,parts,count:0,wins:0,recipeId,itemIds};
      entry.count++;
      if(game.win)entry.wins++;
      counts.set(group,entry);
    }
  }
  return [...counts.values()].sort((a,b)=>b.count-a.count||a.player.localeCompare(b.player,'ko')||a.parts.join(' ').localeCompare(b.parts.join(' '),'ko'));
}
function recipeTree(ids,parents=[]){
  const list=document.createElement('ul');
  for(const id of ids){
    const item=recipes[id];
    const li=document.createElement('li');
    const label=element('span','','recipe-label');
    const icon=gameIcon('i'+id);
    if(icon)label.append(icon);
    label.append(item?.name||('아이템 '+id));
    li.append(label);
    if(item?.from.length&&!parents.includes(id))li.append(recipeTree(item.from,[...parents,id]));
    list.append(li);
  }
  return list;
}
function searchKey(value){
  return value.normalize('NFC').toLocaleLowerCase().replace(/\s+/g,'');
}
const optionSignatures=new Map();
function setSuggestions(id,values){
  const signature=values.join('\n');
  if(optionSignatures.get(id)===signature)return;
  optionSignatures.set(id,signature);
  byId(id).replaceChildren(...values.map(value=>{
    const option=element('option');
    option.value=value;
    return option;
  }));
}
let suggestionRecords;
let suggestionValues=[];
function updateSearchOptions(records,mode){
  const signature=JSON.stringify([mode,records.map(game=>[game.player,game.id])]);
  if(suggestionRecords!==signature){
    suggestionRecords=signature;
    const extra=mode==='tiers'?Object.keys(augmentAliases).filter(isCurrentAugment):mode==='ideas'?[...Object.keys(allChampionData),...Object.keys(augmentAliases).filter(isCurrentAugment)]:[];
    suggestionValues=[...new Set([...extra,...records.flatMap(game=>[game.champion,...game.augments,...game.items.map(([,name])=>name)])])].sort((a,b)=>a.localeCompare(b,'ko'));
  }
  const term=searchKey(byId('query').value);
  const matching=term?suggestionValues.filter(name=>searchKey(name).includes(term)):suggestionValues;
  setSuggestions('query-options',matching.slice(0,50));
}
const comboIdeas=[{"champion":"샤코","name":"단검 폭발","augments":["벌이다!!!","3연발"],"play":"E 단검에 피해를 집중하는 커뮤니티 실험 조합입니다.","source":"증바GG 샤코 예능 조합","url":"https://jeungba.gg/champions/shaco/"},{"champion":"샤코","name":"평타 폭발","augments":["붐 앤 베이스","묵직한 한 방"],"play":"평타 중심으로 방향을 잡을 때 시도할 조합입니다.","source":"증바GG 샤코 예능 조합","url":"https://jeungba.gg/champions/shaco/"},{"champion":"이렐리아","name":"Q 연속 사용","augments":["환영 무기","신비한 주먹"],"play":"Q에 적중 효과를 연결해 스킬을 빨리 다시 쓰는 데 초점을 둡니다.","source":"ARAM Mayhem 환영 무기 콤보","url":"https://arammayhem.com/ko-kr/combo/augment/ethereal-weapon/"},{"champion":"헤카림","name":"회오리 베기 연타","augments":["환영 무기","신비한 주먹"],"play":"Q에 적중 효과를 연결해 재사용 대기시간을 줄이는 조합입니다.","source":"ARAM Mayhem 신비한 주먹 가이드","url":"https://arammayhem.com/ko-kr/augments/mystic-punch/"},{"champion":"벨코즈","name":"스킬 가속 연계","augments":["유레카","속행"],"play":"스킬을 자주 쓰는 데 초점을 둔 조합입니다.","source":"증바GG 벨코즈 증강 콤보","url":"https://jeungba.gg/champions/velkoz/"},{"champion":"탐 켄치","name":"Q 적중 연계","augments":["벌이다!!!","환영 무기"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/tahmkench/"},{"champion":"탐 켄치","name":"거대 혀 채찍","augments":["환영 무기","거인"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/tahmkench/"},{"champion":"갱플랭크","name":"치명타 화약통","augments":["보석 건틀릿","보석 팔찌","취약"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/gangplank/"},{"champion":"갱플랭크","name":"한 방 강화","augments":["묵직한 한 방","기본으로 돌아가기"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/gangplank/"},{"champion":"요네","name":"평타로 스킬 회전","augments":["신비한 주먹","붐 앤 베이스"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/yone/"},{"champion":"조이","name":"눈덩이 이동 연계","augments":["데굴데굴 눈덩이!","핀볼"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/zoe/"},{"champion":"신 짜오","name":"삼조격 회전","augments":["신비한 주먹","환영 무기"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/xinzhao/"},{"champion":"애니","name":"티버 연계","augments":["벌이다!!!"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/annie/"},{"champion":"소나","name":"주문력 성장","augments":["대마법사"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/champions/sona/"},{"champion":"말파이트","name":"방어력 활용","augments":["장갑 충격"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-armored"},{"champion":"헤카림","name":"스킬 연타","augments":["환영 무기","신비한 주먹","붐 앤 베이스"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-punch"},{"champion":"그라가스","name":"근접 연계","augments":["붐 앤 베이스"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-boom"},{"champion":"그레이브즈","name":"평타 한 방","augments":["검을 뽑아라","묵직한 한 방"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-sword"},{"champion":"케이틀린","name":"치명타 집중","augments":["보석 건틀릿","보석 팔찌","묵직한 한 방"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-crit"},{"champion":"트위스티드 페이트","name":"스킬 반복","augments":["고반동","메아리 시전"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-skill"},{"champion":"카이사","name":"적중 연계","augments":["벌이다!!!","환영 무기"],"source":"증바GG 예능 증강","url":"https://jeungba.gg/augments/fun/#fun-bees"}];
const funCategories=[["장갑 충격","armored",36],["벌이다!!!","bees",49],["신비한 주먹 · 환영 무기","punch",38],["붐 앤 베이스","boom",24],["검을 뽑아라","sword",8],["묵직한 한 방 · 보석 증강","crit",30],["스킬 연계","skill",33],["기타 예능 증강","etc",82],["증강 짝","pairs",25]];
const allChampionData={"아트록스":["266","Aatrox",["Fighter"]],"아리":["103","Ahri",["Mage","Assassin"]],"아칼리":["84","Akali",["Assassin"]],"아크샨":["166","Akshan",["Marksman","Assassin"]],"알리스타":["12","Alistar",["Tank","Support"]],"암베사":["799","Ambessa",["Fighter","Assassin"]],"아무무":["32","Amumu",["Tank","Support"]],"애니비아":["34","Anivia",["Mage"]],"애니":["1","Annie",["Mage","Support"]],"아펠리오스":["523","Aphelios",["Marksman"]],"애쉬":["22","Ashe",["Marksman","Support"]],"아우렐리온 솔":["136","AurelionSol",["Mage"]],"오로라":["893","Aurora",["Mage","Assassin"]],"아지르":["268","Azir",["Mage","Marksman"]],"바드":["432","Bard",["Support","Mage"]],"벨베스":["200","Belveth",["Fighter"]],"블리츠크랭크":["53","Blitzcrank",["Tank","Support"]],"브랜드":["63","Brand",["Mage","Support"]],"브라움":["201","Braum",["Tank","Support"]],"브라이어":["233","Briar",["Fighter","Assassin"]],"케이틀린":["51","Caitlyn",["Marksman"]],"카밀":["164","Camille",["Fighter","Assassin"]],"카시오페아":["69","Cassiopeia",["Mage"]],"초가스":["31","Chogath",["Tank","Mage"]],"코르키":["42","Corki",["Marksman","Mage"]],"다리우스":["122","Darius",["Fighter","Tank"]],"다이애나":["131","Diana",["Fighter","Assassin"]],"드레이븐":["119","Draven",["Marksman"]],"문도 박사":["36","DrMundo",["Tank","Fighter"]],"에코":["245","Ekko",["Assassin","Mage"]],"엘리스":["60","Elise",["Assassin","Mage"]],"이블린":["28","Evelynn",["Assassin","Mage"]],"이즈리얼":["81","Ezreal",["Marksman","Mage"]],"피들스틱":["9","Fiddlesticks",["Mage","Support"]],"피오라":["114","Fiora",["Fighter","Assassin"]],"피즈":["105","Fizz",["Assassin","Fighter"]],"갈리오":["3","Galio",["Tank","Mage"]],"갱플랭크":["41","Gangplank",["Fighter"]],"가렌":["86","Garen",["Fighter","Tank"]],"나르":["150","Gnar",["Fighter","Tank"]],"그라가스":["79","Gragas",["Fighter","Mage"]],"그레이브즈":["104","Graves",["Marksman"]],"그웬":["887","Gwen",["Fighter"]],"헤카림":["120","Hecarim",["Fighter","Tank"]],"하이머딩거":["74","Heimerdinger",["Mage","Support"]],"흐웨이":["910","Hwei",["Mage","Support"]],"일라오이":["420","Illaoi",["Fighter","Tank"]],"이렐리아":["39","Irelia",["Fighter","Assassin"]],"아이번":["427","Ivern",["Support","Mage"]],"잔나":["40","Janna",["Support","Mage"]],"자르반 4세":["59","JarvanIV",["Fighter","Tank"]],"잭스":["24","Jax",["Fighter"]],"제이스":["126","Jayce",["Fighter","Marksman"]],"진":["202","Jhin",["Marksman","Mage"]],"징크스":["222","Jinx",["Marksman"]],"카이사":["145","Kaisa",["Marksman","Mage"]],"칼리스타":["429","Kalista",["Marksman"]],"카르마":["43","Karma",["Mage","Support"]],"카서스":["30","Karthus",["Mage"]],"카사딘":["38","Kassadin",["Assassin","Mage"]],"카타리나":["55","Katarina",["Assassin","Mage"]],"케일":["10","Kayle",["Marksman","Mage"]],"케인":["141","Kayn",["Fighter","Assassin"]],"케넨":["85","Kennen",["Mage"]],"카직스":["121","Khazix",["Assassin"]],"킨드레드":["203","Kindred",["Marksman"]],"클레드":["240","Kled",["Fighter"]],"코그모":["96","KogMaw",["Marksman","Mage"]],"크산테":["897","KSante",["Tank","Fighter"]],"르블랑":["7","Leblanc",["Assassin","Mage"]],"리 신":["64","LeeSin",["Fighter","Assassin"]],"레오나":["89","Leona",["Tank","Support"]],"릴리아":["876","Lillia",["Fighter","Mage"]],"리산드라":["127","Lissandra",["Mage"]],"로크":["805","Locke",["Assassin","Mage"]],"루시안":["236","Lucian",["Marksman","Assassin"]],"룰루":["117","Lulu",["Support","Mage"]],"럭스":["99","Lux",["Mage","Support"]],"말파이트":["54","Malphite",["Tank","Mage"]],"말자하":["90","Malzahar",["Mage"]],"마오카이":["57","Maokai",["Tank","Support"]],"마스터 이":["11","MasterYi",["Fighter","Assassin"]],"멜":["800","Mel",["Mage","Support"]],"밀리오":["902","Milio",["Support","Mage"]],"미스 포츈":["21","MissFortune",["Marksman","Mage"]],"오공":["62","MonkeyKing",["Fighter","Tank"]],"모데카이저":["82","Mordekaiser",["Fighter","Mage"]],"모르가나":["25","Morgana",["Support","Mage"]],"나피리":["950","Naafiri",["Assassin","Fighter"]],"나미":["267","Nami",["Support","Mage"]],"나서스":["75","Nasus",["Fighter","Tank"]],"노틸러스":["111","Nautilus",["Tank","Support"]],"니코":["518","Neeko",["Mage","Support"]],"니달리":["76","Nidalee",["Assassin","Mage"]],"닐라":["895","Nilah",["Fighter","Assassin"]],"녹턴":["56","Nocturne",["Fighter","Assassin"]],"누누와 윌럼프":["20","Nunu",["Tank","Mage"]],"올라프":["2","Olaf",["Fighter","Tank"]],"오리아나":["61","Orianna",["Mage","Support"]],"오른":["516","Ornn",["Tank"]],"판테온":["80","Pantheon",["Fighter","Assassin"]],"뽀삐":["78","Poppy",["Tank","Fighter"]],"파이크":["555","Pyke",["Support","Assassin"]],"키아나":["246","Qiyana",["Assassin"]],"퀸":["133","Quinn",["Marksman","Assassin"]],"라칸":["497","Rakan",["Support"]],"람머스":["33","Rammus",["Tank"]],"렉사이":["421","RekSai",["Fighter","Tank"]],"렐":["526","Rell",["Tank","Support"]],"레나타 글라스크":["888","Renata",["Support","Mage"]],"레넥톤":["58","Renekton",["Fighter","Tank"]],"렝가":["107","Rengar",["Assassin","Fighter"]],"리븐":["92","Riven",["Fighter","Assassin"]],"럼블":["68","Rumble",["Fighter","Mage"]],"라이즈":["13","Ryze",["Mage"]],"사미라":["360","Samira",["Marksman","Assassin"]],"세주아니":["113","Sejuani",["Tank"]],"세나":["235","Senna",["Support","Marksman"]],"세라핀":["147","Seraphine",["Support","Mage"]],"세트":["875","Sett",["Fighter","Tank"]],"샤코":["35","Shaco",["Assassin"]],"쉔":["98","Shen",["Tank"]],"쉬바나":["102","Shyvana",["Fighter","Tank"]],"신지드":["27","Singed",["Tank","Mage"]],"사이온":["14","Sion",["Tank","Fighter"]],"시비르":["15","Sivir",["Marksman"]],"스카너":["72","Skarner",["Tank","Fighter"]],"스몰더":["901","Smolder",["Marksman","Mage"]],"소나":["37","Sona",["Support","Mage"]],"소라카":["16","Soraka",["Support","Mage"]],"스웨인":["50","Swain",["Mage","Support"]],"사일러스":["517","Sylas",["Mage","Assassin"]],"신드라":["134","Syndra",["Mage"]],"탐 켄치":["223","TahmKench",["Tank","Support"]],"탈리야":["163","Taliyah",["Mage","Support"]],"탈론":["91","Talon",["Assassin"]],"타릭":["44","Taric",["Support","Tank"]],"티모":["17","Teemo",["Marksman","Mage"]],"쓰레쉬":["412","Thresh",["Support","Tank"]],"트리스타나":["18","Tristana",["Marksman","Assassin"]],"트런들":["48","Trundle",["Fighter","Tank"]],"트린다미어":["23","Tryndamere",["Fighter","Assassin"]],"트위스티드 페이트":["4","TwistedFate",["Mage","Marksman"]],"트위치":["29","Twitch",["Marksman","Assassin"]],"우디르":["77","Udyr",["Fighter","Tank"]],"우르곳":["6","Urgot",["Fighter","Tank"]],"바루스":["110","Varus",["Marksman","Mage"]],"베인":["67","Vayne",["Marksman","Assassin"]],"베이가":["45","Veigar",["Mage"]],"벨코즈":["161","Velkoz",["Mage","Support"]],"벡스":["711","Vex",["Mage"]],"바이":["254","Vi",["Fighter","Assassin"]],"비에고":["234","Viego",["Fighter","Assassin"]],"빅토르":["112","Viktor",["Mage"]],"블라디미르":["8","Vladimir",["Mage","Fighter"]],"볼리베어":["106","Volibear",["Fighter","Tank"]],"워윅":["19","Warwick",["Fighter","Tank"]],"자야":["498","Xayah",["Marksman"]],"제라스":["101","Xerath",["Mage","Support"]],"신 짜오":["5","XinZhao",["Fighter","Tank"]],"야스오":["157","Yasuo",["Fighter","Assassin"]],"요네":["777","Yone",["Fighter","Assassin"]],"요릭":["83","Yorick",["Fighter","Tank"]],"유나라":["804","Yunara",["Marksman"]],"유미":["350","Yuumi",["Support","Mage"]],"자헨":["904","Zaahen",["Fighter"]],"자크":["154","Zac",["Tank","Fighter"]],"제드":["238","Zed",["Assassin"]],"제리":["221","Zeri",["Marksman"]],"직스":["115","Ziggs",["Mage"]],"질리언":["26","Zilean",["Support","Mage"]],"조이":["142","Zoe",["Mage"]],"자이라":["143","Zyra",["Mage","Support"]]};
const licensedCombos=[["브랜드",["지옥의 전도체"],["god"],"https://arammayhem.com/combo/brand-infernal-conduit/"],["쉬바나",["마법 명사수"],["trap"],"https://arammayhem.com/combo/shyvana-marksmage/"],["다리우스",["태풍"],["blackTech"],"https://arammayhem.com/combo/darius-typhoon/"],["브랜드",["마법 미사일"],["god"],"https://arammayhem.com/combo/brand-magic-missile/"],["벨베스",["신비한 주먹"],[],"https://arammayhem.com/combo/belveth-mystic-punch/"],["베인",["환영 무기"],["blackTech"],"https://arammayhem.com/combo/vayne-ethereal-weapon/"],["라이즈",["적응형 능력치"],["god"],"https://arammayhem.com/combo/ryze-adapt/"],["라이즈",["정신 변환"],["god"],"https://arammayhem.com/combo/ryze-mind-to-matter/"],["라이즈",["우글렛의 마녀 모자"],[],"https://arammayhem.com/combo/ryze-quest-wooglets-witchcap/"],["라이즈",["궁극기 대변혁"],["entertainment"],"https://arammayhem.com/combo/ryze-ultimate-revolution/"],["그레이브즈",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/graves-back-to-basics/"],["모르가나",["노련한 저격수"],["strong"],"https://arammayhem.com/combo/morgana-skilled-sniper/"],["아우렐리온 솔",["차가운 냉기"],["god"],"https://arammayhem.com/combo/aurelionsol-ice-cold/"],["렐",["잔혹 행위"],["god"],"https://arammayhem.com/combo/rell-cruelty/"],["렐",["거석상의 용기"],["god"],"https://arammayhem.com/combo/rell-courage-of-the-colossus/"],["탐 켄치",["환영 무기"],["blackTech","entertainment"],"https://arammayhem.com/combo/tahmkench-ethereal-weapon/"],["피즈",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/fizz-infernal-conduit/"],["릴리아",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/lillia-infernal-conduit/"],["릴리아",["승리를 위한 회전"],["god"],"https://arammayhem.com/combo/lillia-spin-to-win/"],["케일",["환영 무기"],["god"],"https://arammayhem.com/combo/kayle-ethereal-weapon/"],["케일",["지옥의 전도체"],["blackTech"],"https://arammayhem.com/combo/kayle-infernal-conduit/"],["베이가",["유레카"],["strong"],"https://arammayhem.com/combo/veigar-eureka/"],["스몰더",["보석 건틀릿"],["god"],"https://arammayhem.com/combo/smolder-jeweled-gauntlet/"],["스몰더",["최상급 조준경 부착"],["strong"],"https://arammayhem.com/combo/smolder-scopiest-weapons/"],["스몰더",["상급 조준경 부착"],["strong"],"https://arammayhem.com/combo/smolder-scopier-weapons/"],["스몰더",["조준경 부착"],["strong"],"https://arammayhem.com/combo/smolder-scoped-weapons/"],["스몰더",["검을 뽑아라"],["trap"],"https://arammayhem.com/combo/smolder-draw-your-sword/"],["마스터 이",["죽음의 순환"],["entertainment"],"https://arammayhem.com/combo/masteryi-circle-of-death/"],["케인",["돌진"],["god"],"https://arammayhem.com/combo/kayn-dashing/"],["트리스타나",["검을 뽑아라"],["god"],"https://arammayhem.com/combo/tristana-draw-your-sword/"],["제드",["환영 무기"],["blackTech"],"https://arammayhem.com/combo/zed-ethereal-weapon/"],["루시안",["취약"],["strong"],"https://arammayhem.com/combo/lucian-vulnerability/"],["멜",["지옥의 전도체"],["trap"],"https://arammayhem.com/combo/mel-infernal-conduit/"],["오른",["요정 마법"],["strong"],"https://arammayhem.com/combo/ornn-fey-magic/"],["오로라",["환영 무기"],["god"],"https://arammayhem.com/combo/aurora-ethereal-weapon/"],["오로라",["돌진"],["god"],"https://arammayhem.com/combo/aurora-dashing/"],["말자하",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/malzahar-infernal-conduit/"],["트위스티드 페이트",["환영 무기"],["trap"],"https://arammayhem.com/combo/twistedfate-ethereal-weapon/"],["잭스",["광휘의 검 업그레이드"],["strong"],"https://arammayhem.com/combo/jax-upgrade-sheen/"],["카이사",["환영 무기"],["strong","blackTech"],"https://arammayhem.com/combo/kaisa-ethereal-weapon/"],["신지드",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/singed-infernal-conduit/"],["미스 포츈",["노련한 저격수"],["strong"],"https://arammayhem.com/combo/missfortune-skilled-sniper/"],["에코",["환영 무기"],["god"],"https://arammayhem.com/combo/ekko-ethereal-weapon/"],["코르키",["취약"],["strong"],"https://arammayhem.com/combo/corki-vulnerability/"],["가렌",["검무"],["strong"],"https://arammayhem.com/combo/garen-blade-waltz/"],["가렌",["능수능란"],["trap"],"https://arammayhem.com/combo/garen-deft/"],["야스오",["그림자 질주"],["entertainment"],"https://arammayhem.com/combo/yasuo-shadow-runner/"],["갱플랭크",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/gangplank-back-to-basics/"],["갱플랭크",["속전속결"],["god"],"https://arammayhem.com/combo/gangplank-dont-blink/"],["흐웨이",["잔혹 행위"],["strong"],"https://arammayhem.com/combo/hwei-cruelty/"],["칼리스타",["돌진"],["strong"],"https://arammayhem.com/combo/kalista-dashing/"],["유나라",["결투의 대가"],["god"],"https://arammayhem.com/combo/yunara-master-of-duality/"],["유나라",["탭 댄서"],["god"],"https://arammayhem.com/combo/yunara-tap-dancer/"],["럼블",["환영 무기"],["strong"],"https://arammayhem.com/combo/rumble-ethereal-weapon/"],["다리우스",["검무"],["trap"],"https://arammayhem.com/combo/darius-blade-waltz/"],["헤카림",["궁극의 각성"],["strong"],"https://arammayhem.com/combo/hecarim-ultimate-awakening/"],["사일러스",["돌진"],["strong"],"https://arammayhem.com/combo/sylas-dashing/"],["사일러스",["마법 명사수"],["god"],"https://arammayhem.com/combo/sylas-marksmage/"],["사일러스",["최종 형태"],["strong"],"https://arammayhem.com/combo/sylas-final-form/"],["사일러스",["궁극의 각성"],["strong"],"https://arammayhem.com/combo/sylas-ultimate-awakening/"],["세라핀",["우당탕탕"],["strong"],"https://arammayhem.com/combo/seraphine-slap-around/"],["세라핀",["대지의 영혼"],["entertainment"],"https://arammayhem.com/combo/seraphine-mountainsoul/"],["아펠리오스",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/aphelios-back-to-basics/"],["진",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/jhin-back-to-basics/"],["빅토르",["환영 무기"],["trap"],"https://arammayhem.com/combo/viktor-ethereal-weapon/"],["판테온",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/pantheon-back-to-basics/"],["암베사",["기본으로 돌아가기"],["god"],"https://arammayhem.com/combo/ambessa-back-to-basics/"],["암베사",["환영 무기"],["trap"],"https://arammayhem.com/combo/ambessa-ethereal-weapon/"],["암베사",["돌진"],["trap"],"https://arammayhem.com/combo/ambessa-dashing/"],["세나",["양손잡이"],["strong"],"https://arammayhem.com/combo/senna-dual-wield/"],["트위치",["지옥의 전도체"],["trap"],"https://arammayhem.com/combo/twitch-infernal-conduit/"],["트위치",["환영 무기"],["trap"],"https://arammayhem.com/combo/twitch-ethereal-weapon/"],["모데카이저",["프로틴 음료"],["strong"],"https://arammayhem.com/combo/mordekaiser-protein-shake/"],["럭스",["환영 무기"],["strong"],"https://arammayhem.com/combo/lux-ethereal-weapon/"],["마오카이",["죽음의 순환"],["god"],"https://arammayhem.com/combo/maokai-circle-of-death/"],["시비르",["취약"],["trap"],"https://arammayhem.com/combo/sivir-vulnerability/"],["킨드레드",["기본으로 돌아가기"],["strong"],"https://arammayhem.com/combo/kindred-back-to-basics/"],["킨드레드",["다단 중첩"],["strong"],"https://arammayhem.com/combo/kindred-stackosaurusrex/"],["렝가",["최상급 조준경 부착"],["strong"],"https://arammayhem.com/combo/rengar-scopiest-weapons/"],["렝가",["상급 조준경 부착"],["strong"],"https://arammayhem.com/combo/rengar-scopier-weapons/"],["렝가",["조준경 부착"],["strong"],"https://arammayhem.com/combo/rengar-scoped-weapons/"],["리븐",["환영 무기"],["trap"],"https://arammayhem.com/combo/riven-ethereal-weapon/"],["파이크",["돌진"],["trap"],"https://arammayhem.com/combo/pyke-dashing/"],["탈론",["환영 무기"],["strong"],"https://arammayhem.com/combo/talon-ethereal-weapon/"],["이즈리얼",["환영 무기"],["strong"],"https://arammayhem.com/combo/ezreal-ethereal-weapon/"],["피오라",["검무"],["entertainment"],"https://arammayhem.com/combo/fiora-blade-waltz/"],["하이머딩거",["처형 시간"],["trap"],"https://arammayhem.com/combo/heimerdinger-its-killing-time/"],["비에고",["보석 건틀릿"],["strong"],"https://arammayhem.com/combo/viego-jeweled-gauntlet/"],["우르곳",["검무"],["strong"],"https://arammayhem.com/combo/urgot-blade-waltz/"],["스웨인",["우당탕탕"],["strong"],"https://arammayhem.com/combo/swain-slap-around/"],["스웨인",["잔혹 행위"],["strong"],"https://arammayhem.com/combo/swain-cruelty/"],["아트록스",["우당탕탕"],["strong"],"https://arammayhem.com/combo/aatrox-slap-around/"],["피들스틱",["광대 대학"],["strong","blackTech"],"https://arammayhem.com/combo/fiddlesticks-clown-college/"],["피들스틱",["불을 밝혀"],["trap"],"https://arammayhem.com/combo/fiddlesticks-light-em-up-121/"],["카타리나",["결투의 대가"],["strong"],"https://arammayhem.com/combo/katarina-master-of-duality/"],["카타리나",["취약"],["strong"],"https://arammayhem.com/combo/katarina-vulnerability/"],["카타리나",["능수능란"],[],"https://arammayhem.com/combo/katarina-deft/"],["샤코",["소환술사"],[],"https://arammayhem.com/combo/shaco-minionmancer/"],["우디르",["환영 무기"],["strong"],"https://arammayhem.com/combo/udyr-ethereal-weapon/"],["브라이어",["돌진"],["strong"],"https://arammayhem.com/combo/briar-dashing/"],["쓰레쉬",["잔혹 행위"],["trap"],"https://arammayhem.com/combo/thresh-cruelty/"],["블리츠크랭크",["환영 무기"],["entertainment"],"https://arammayhem.com/combo/blitzcrank-ethereal-weapon/"],["브라움",["태풍"],["blackTech"],"https://arammayhem.com/combo/braum-typhoon/"],["사미라",["검무"],["strong"],"https://arammayhem.com/combo/samira-blade-waltz/"],["일라오이",["환영 무기"],["strong"],"https://arammayhem.com/combo/illaoi-ethereal-weapon/"],["일라오이",["유리 대포"],["strong"],"https://arammayhem.com/combo/illaoi-glass-cannon/"],["나피리",["지옥의 전도체"],["god"],"https://arammayhem.com/combo/naafiri-infernal-conduit/"],["나피리",["환영 무기"],["god"],"https://arammayhem.com/combo/naafiri-ethereal-weapon/"],["드레이븐",["승리를 위한 회전"],["god"],"https://arammayhem.com/combo/draven-spin-to-win/"],["다이애나",["환영 무기"],["entertainment"],"https://arammayhem.com/combo/diana-ethereal-weapon/"],["니코",["탭 댄서"],["entertainment"],"https://arammayhem.com/combo/neeko-tap-dancer/"],["니코",["결투의 대가"],["entertainment"],"https://arammayhem.com/combo/neeko-master-of-duality/"],["그라가스",["환영 무기"],["strong"],"https://arammayhem.com/combo/gragas-ethereal-weapon/"],["자크",["죽음의 순환"],["god"],"https://arammayhem.com/combo/zac-circle-of-death/"],["아크샨",["양손잡이"],["god"],"https://arammayhem.com/combo/akshan-dual-wield/"],["트런들",["노련한 저격수"],["entertainment"],"https://arammayhem.com/combo/trundle-skilled-sniper/"],["케넨",["광대 대학"],["strong"],"https://arammayhem.com/combo/kennen-clown-college/"],["요릭",["환영 무기"],["strong"],"https://arammayhem.com/combo/yorick-ethereal-weapon/"],["리산드라",["속전속결"],["strong"],"https://arammayhem.com/combo/lissandra-dont-blink/"],["렉사이",["최상급 조준경 부착"],["entertainment"],"https://arammayhem.com/combo/reksai-scopiest-weapons/"],["렉사이",["상급 조준경 부착"],["entertainment"],"https://arammayhem.com/combo/reksai-scopier-weapons/"],["렉사이",["조준경 부착"],["entertainment"],"https://arammayhem.com/combo/reksai-scoped-weapons/"],["조이",["데굴데굴 눈덩이!"],["blackTech","entertainment"],"https://arammayhem.com/combo/zoe-biggest-snowball-ever/"],["람머스",["환영 무기"],["strong","blackTech"],"https://arammayhem.com/combo/rammus-ethereal-weapon/"],["제리",["요정 마법"],["strong","blackTech"],"https://arammayhem.com/combo/zeri-fey-magic/"],["애니",["처형 시간"],["blackTech"],"https://arammayhem.com/combo/annie-its-killing-time/"],["르블랑",["돌진"],["strong"],"https://arammayhem.com/combo/leblanc-dashing/"],["누누와 윌럼프",["죽음의 순환"],["strong"],"https://arammayhem.com/combo/nunu-circle-of-death/"],["누누와 윌럼프",["범람"],["trap"],"https://arammayhem.com/combo/nunu-overflow/"],["유미",["죽음의 순환"],["strong","blackTech"],"https://arammayhem.com/combo/yuumi-circle-of-death/"],["아지르",["마법 미사일"],["god"],"https://arammayhem.com/combo/azir-magic-missile/"],["아지르",["소환술사"],["trap"],"https://arammayhem.com/combo/azir-minionmancer/"],["아지르",["최상급 조준경 부착"],["trap"],"https://arammayhem.com/combo/azir-scopiest-weapons/"],["크산테",["요정 마법"],["blackTech"],"https://arammayhem.com/combo/ksante-fey-magic/"],["스카너",["검무"],["entertainment"],"https://arammayhem.com/combo/skarner-blade-waltz/"],["아칼리",["최상급 조준경 부착"],["entertainment"],"https://arammayhem.com/combo/akali-scopiest-weapons/"],["바드",["환영 무기"],["trap"],"https://arammayhem.com/combo/bard-ethereal-weapon/"],["그레이브즈",["검을 뽑아라"],["god"],"https://arammayhem.com/combo/graves-draw-your-sword/"],["시비르",["노련한 저격수"],["strong"],"https://arammayhem.com/combo/sivir-skilled-sniper/"],["칼리스타",["그림자 질주"],["strong"],"https://arammayhem.com/combo/kalista-shadow-runner/"],["세나",["환영 무기"],["strong"],"https://arammayhem.com/combo/senna-ethereal-weapon/"],["브라움",["검무"],["blackTech","strong"],"https://arammayhem.com/combo/braum-blade-waltz/"],["케일",["검을 뽑아라"],["trap"],"https://arammayhem.com/combo/kayle-draw-your-sword/"],["베인",["양손잡이"],["god"],"https://arammayhem.com/combo/vayne-dual-wield/"],["라이즈",["범람"],["god"],"https://arammayhem.com/combo/ryze-overflow/"],["아우렐리온 솔",["다단 중첩"],["god"],"https://arammayhem.com/combo/aurelionsol-stackosaurusrex/"],["피즈",["돌진"],["strong"],"https://arammayhem.com/combo/fizz-dashing/"],["갱플랭크",["환영 무기"],["strong"],"https://arammayhem.com/combo/gangplank-ethereal-weapon/"],["제리",["무한의 대검 업그레이드"],["strong"],"https://arammayhem.com/combo/zeri-upgrade-infinity-edge/"],["코르키",["보석 건틀릿"],["god"],"https://arammayhem.com/combo/corki-jeweled-gauntlet/"],["말자하",["환영 무기"],["blackTech"],"https://arammayhem.com/combo/malzahar-ethereal-weapon/"],["오공",["검무"],["strong","blackTech"],"https://arammayhem.com/combo/monkeyking-blade-waltz/"],["레나타 글라스크",["우당탕탕"],["god"],"https://arammayhem.com/combo/renata-slap-around/"],["레나타 글라스크",["잔혹 행위"],["god"],"https://arammayhem.com/combo/renata-cruelty/"],["카타리나",["환영 무기"],["strong"],"https://arammayhem.com/combo/katarina-ethereal-weapon/"],["피들스틱",["검무"],["strong"],"https://arammayhem.com/combo/fiddlesticks-blade-waltz/"],["사미라",["광대 대학"],["strong"],"https://arammayhem.com/combo/samira-clown-college/"],["사미라",["검을 뽑아라"],["god"],"https://arammayhem.com/combo/samira-draw-your-sword/"],["신 짜오",["결투의 대가"],["strong"],"https://arammayhem.com/combo/xinzhao-master-of-duality/"],["트린다미어",["결투의 대가"],["blackTech"],"https://arammayhem.com/combo/tryndamere-master-of-duality/"],["피들스틱",["존야 업그레이드"],["strong","blackTech"],"https://arammayhem.com/combo/fiddlesticks-upgrade-zhonyas/"],["레오나",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/leona-infernal-conduit/"],["노틸러스",["거석상의 용기"],["strong"],"https://arammayhem.com/combo/nautilus-courage-of-the-colossus/"],["헤카림",["환영 무기"],["god"],"https://arammayhem.com/combo/hecarim-ethereal-weapon/"],["말파이트",["궁극기 대변혁"],["strong"],"https://arammayhem.com/combo/malphite-ultimate-revolution/"],["사미라",["취약"],["trap"],"https://arammayhem.com/combo/samira-vulnerability/"],["세트",["광대 대학"],["strong"],"https://arammayhem.com/combo/sett-clown-college/"],["일라오이",["검무"],["strong","blackTech"],"https://arammayhem.com/combo/illaoi-blade-waltz/"],["그웬",["환영 무기"],["god"],"https://arammayhem.com/combo/gwen-ethereal-weapon/"],["판테온",["강철 같은 심장"],["blackTech","entertainment"],"https://arammayhem.com/combo/pantheon-quest-steel-your-heart/"],["마스터 이",["신비한 주먹"],["god"],"https://arammayhem.com/combo/masteryi-mystic-punch/"],["루시안",["보석 건틀릿"],["god"],"https://arammayhem.com/combo/lucian-jeweled-gauntlet/"],["세트",["보석 건틀릿"],["strong"],"https://arammayhem.com/combo/sett-jeweled-gauntlet/"],["야스오",["빠르고 안전하게"],["strong"],"https://arammayhem.com/combo/yasuo-swift-and-safe/"],["신드라",["잔혹 행위"],["strong"],"https://arammayhem.com/combo/syndra-cruelty/"],["우디르",["최상급 조준경 부착"],["strong"],"https://arammayhem.com/combo/udyr-scopiest-weapons/"],["니코",["시작부터 끝까지"],["trap"],"https://arammayhem.com/combo/neeko-from-beginning-to-end/"],["다이애나",["치명적 치유"],["strong"],"https://arammayhem.com/combo/diana-critical-healing/"],["자헨",["검무"],["strong"],"https://arammayhem.com/combo/zaahen-blade-waltz/"],["세트",["기본으로 돌아가기"],["strong"],"https://arammayhem.com/combo/sett-back-to-basics/"],["트위치",["요정 마법"],["god"],"https://arammayhem.com/combo/twitch-fey-magic/"],["우디르",["보석 건틀릿"],["god"],"https://arammayhem.com/combo/udyr-jeweled-gauntlet/"],["아지르",["마법 명사수"],["god"],"https://arammayhem.com/combo/azir-marksmage/"],["샤코",["기본으로 돌아가기"],["strong"],"https://arammayhem.com/combo/shaco-back-to-basics/"],["샤코",["광대 대학"],["god"],"https://arammayhem.com/combo/shaco-clown-college/"],["샤코",["속전속결"],["strong"],"https://arammayhem.com/combo/shaco-dont-blink/"],["자르반 4세",["폭격기"],["god"],"https://arammayhem.com/combo/jarvaniv-dive-bomber/"],["모르가나",["지옥의 전도체"],["strong"],"https://arammayhem.com/combo/morgana-infernal-conduit/"],["멜",["노련한 저격수"],["god"],"https://arammayhem.com/combo/mel-skilled-sniper/"],["가렌",["보석 건틀릿"],["trap"],"https://arammayhem.com/combo/garen-jeweled-gauntlet/"],["요네",["치명적 치유"],["god"],"https://arammayhem.com/combo/yone-critical-healing/"],["블라디미르",["지옥의 전도체"],["god"],"https://arammayhem.com/combo/vladimir-infernal-conduit/"],["블라디미르",["빵과 잼"],["entertainment"],"https://arammayhem.com/combo/vladimir-bread-and-jam/"],["블라디미르",["되풀이"],["entertainment"],"https://arammayhem.com/combo/vladimir-recursion/"],["카서스",["광대 대학"],["god"],"https://arammayhem.com/combo/karthus-clown-college/"],["케일",["마법 미사일"],["blackTech"],"https://arammayhem.com/combo/kayle-magic-missile/"],["시비르",["환영 무기"],["trap"],"https://arammayhem.com/combo/sivir-ethereal-weapon/"],["럼블",["취약"],["god"],"https://arammayhem.com/combo/rumble-vulnerability/"],["문도 박사",["프로틴 음료"],["trap"],"https://arammayhem.com/combo/drmundo-protein-shake/"],["잔나",["노련한 저격수"],["strong"],"https://arammayhem.com/combo/janna-skilled-sniper/"],["문도 박사",["강타자"],["strong"],"https://arammayhem.com/combo/drmundo-heavy-hitter/"],["세나",["검을 뽑아라"],["strong"],"https://arammayhem.com/combo/senna-draw-your-sword/"],["세나",["다단 중첩"],["god"],"https://arammayhem.com/combo/senna-stackosaurusrex/"],["사미라",["환영 무기"],["god"],"https://arammayhem.com/combo/samira-ethereal-weapon/"],["아무무",["환영 무기"],["blackTech"],"https://arammayhem.com/combo/amumu-ethereal-weapon/"],["바이",["검무"],["blackTech"],"https://arammayhem.com/combo/vi-blade-waltz/"],["제이스",["순수주의자 - 마법사"],["god"],"https://arammayhem.com/combo/jayce-purist-caster-574/"],["이블린",["빵과 버터"],["god","entertainment"],"https://arammayhem.com/combo/evelynn-bread-and-butter/"],["카서스",["궁극기 대변혁"],["god"],"https://arammayhem.com/combo/karthus-ultimate-revolution/"],["카서스",["무한 반복"],["god"],"https://arammayhem.com/combo/karthus-infinite-recursion/"],["카서스",["유레카"],["strong"],"https://arammayhem.com/combo/karthus-eureka/"],["미스 포츈",["우글렛의 마녀 모자"],["strong"],"https://arammayhem.com/combo/missfortune-quest-wooglets-witchcap/"],["케일",["마법 명사수"],["strong"],"https://arammayhem.com/combo/kayle-marksmage/"],["티모",["마법 명사수"],["strong"],"https://arammayhem.com/combo/teemo-marksmage/"],["트위치",["마법 명사수"],["strong"],"https://arammayhem.com/combo/twitch-marksmage/"],["자이라",["환영 무기"],["strong"],"https://arammayhem.com/combo/zyra-ethereal-weapon/"],["니코",["잔혹 행위"],[],"https://arammayhem.com/combo/neeko-cruelty-589/"],["판테온",["강철 같은 심장","탱크 엔진","거인"],[],"https://arammayhem.com/combo/pantheon-quest-steel-your-heart-591/"],["볼리베어",["결투의 대가","적응형 능력치"],[],"https://arammayhem.com/combo/volibear-master-of-duality-594/"],["볼리베어",["신비한 주먹","강철 같은 심장","탱크 엔진"],[],"https://arammayhem.com/combo/volibear-mystic-punch-595/"],["유나라",["결투의 대가","마법 명사수","광신자","양손잡이"],[],"https://arammayhem.com/combo/yunara-master-of-duality-596/"],["카타리나",["보석 건틀릿","취약"],[],"https://arammayhem.com/combo/katarina-jeweled-gauntlet-598/"],["카타리나",["지옥불 난사 발동"],[],"https://arammayhem.com/combo/katarina-triggered-inferno-599/"],["카타리나",["신비한 주먹"],[],"https://arammayhem.com/combo/katarina-mystic-punch-601/"],["자헨",["궁극기 대변혁"],[],"https://arammayhem.com/combo/zaahen-ultimate-revolution-608/"],["사이온",["기본으로 돌아가기","보석 건틀릿","축소 엔진","거인 학살자"],[],"https://arammayhem.com/combo/sion-back-to-basics-612/"],["사이온",["궁극기 대변혁"],[],"https://arammayhem.com/combo/sion-ultimate-revolution-616/"],["소라카",["프로틴 음료","너만을 위해","치명적 치유"],[],"https://arammayhem.com/combo/soraka-protein-shake-619/"],["렝가",["죽음의 순환"],[],"https://arammayhem.com/combo/rengar-circle-of-death-620/"],["키아나",["도취","바다의 영혼","돌진","축소 엔진"],[],"https://arammayhem.com/combo/qiyana-juiced-622/"],["럭스",["환영 무기","보석 건틀릿","마법 미사일","유레카","시작부터 끝까지"],[],"https://arammayhem.com/combo/lux-ethereal-weapon-624/"],["럭스",["우당탕탕","무한 반복","극악무도","영혼의 포식자","유레카","축소 엔진","마법 미사일"],[],"https://arammayhem.com/combo/lux-slap-around-625/"],["우디르",["환영 무기","보석 건틀릿","취약","광대 대학","차가운 냉기","무한의 대검 업그레이드","유리 대포","마법 명사수"],[],"https://arammayhem.com/combo/udyr-ethereal-weapon-626/"],["우디르",["강철 같은 심장","탱크 엔진","거인"],[],"https://arammayhem.com/combo/udyr-quest-steel-your-heart-628/"],["애니비아",["노련한 저격수","무한 반복","유레카","되풀이","극악무도"],[],"https://arammayhem.com/combo/anivia-skilled-sniper-630/"],["이렐리아",["신비한 주먹","환영 무기","돌진","되풀이"],[],"https://arammayhem.com/combo/irelia-mystic-punch-634/"],["오로라",["환영 무기","유레카","기본으로 돌아가기","민병대","그림자 질주","돌진"],[],"https://arammayhem.com/combo/aurora-ethereal-weapon-639/"],["릴리아",["속전속결","차가운 냉기"],[],"https://arammayhem.com/combo/lillia-dont-blink-641/"],["릴리아",["환영 무기"],[],"https://arammayhem.com/combo/lillia-ethereal-weapon-643/"],["릴리아",["적응형 능력치"],[],"https://arammayhem.com/combo/lillia-adapt-644/"],["나미",["잔혹 행위","우당탕탕","축소 엔진"],[],"https://arammayhem.com/combo/nami-cruelty-646/"],["루시안",["신비한 주먹","양손잡이","돌진","되풀이"],[],"https://arammayhem.com/combo/lucian-mystic-punch-647/"],["루시안",["보석 건틀릿","취약","무한의 대검 업그레이드","거인 학살자"],[],"https://arammayhem.com/combo/lucian-jeweled-gauntlet-648/"],["루시안",["빵과 잼","마법 미사일","우글렛의 마녀 모자","마법 명사수"],[],"https://arammayhem.com/combo/lucian-bread-and-jam-649/"],["모르가나",["차가운 냉기","부식"],[],"https://arammayhem.com/combo/morgana-ice-cold-651/"],["브랜드",["보석 건틀릿","취약","마법 미사일"],[],"https://arammayhem.com/combo/brand-jeweled-gauntlet-658/"],["카르마",["보석 건틀릿","유레카","우글렛의 마녀 모자","시작부터 끝까지","처형 시간"],[],"https://arammayhem.com/combo/karma-jeweled-gauntlet-662/"],["애쉬",["보석 건틀릿","시작부터 끝까지","축소 엔진","무한 반복","되풀이","궁극기 대변혁","순수주의자 - 마법사"],[],"https://arammayhem.com/combo/ashe-jeweled-gauntlet-666/"],["애쉬",["무한 반복","축소 엔진","순수주의자 - 마법사"],[],"https://arammayhem.com/combo/ashe-infinite-recursion-667/"],["요네",["치명적 치유","능수능란","강력한 방패","강철 같은 심장"],[],"https://arammayhem.com/combo/yone-critical-healing-670/"],["오른",["요정 마법","무한 반복","축소 엔진"],[],"https://arammayhem.com/combo/ornn-fey-magic-671/"],["트런들",["우당탕탕","처형 시간","무한 반복","남작의 도움","미친 과학자","유레카","축소 엔진","순수주의자 - 마법사"],[],"https://arammayhem.com/combo/trundle-slap-around-673/"],["트런들",["무한 반복","축소 엔진","순수주의자 - 마법사","노련한 저격수","되풀이","영혼의 포식자","우당탕탕"],[],"https://arammayhem.com/combo/trundle-infinite-recursion-675/"],["라칸",["잔혹 행위"],[],"https://arammayhem.com/combo/rakan-cruelty-676/"],["흐웨이",["잔혹 행위","극악무도","축소 엔진","거인 학살자"],[],"https://arammayhem.com/combo/hwei-cruelty-678/"],["신 짜오",["결투의 대가","프로틴 음료","광신자","거인","탭 댄서"],[],"https://arammayhem.com/combo/xinzhao-master-of-duality-693/"],["바루스",["환영 무기","극악무도","축소 엔진","무한 반복"],[],"https://arammayhem.com/combo/varus-ethereal-weapon-698/"],["헤카림",["지옥불 난사 발동"],[],"https://arammayhem.com/combo/hecarim-triggered-inferno-704/"],["헤카림",["환영 무기","신비한 주먹","궁극의 각성"],[],"https://arammayhem.com/combo/hecarim-ethereal-weapon-706/"],["시비르",["부식","화염 낙인"],[],"https://arammayhem.com/combo/sivir-erosion-707/"],["마오카이",["거석상의 용기","프로틴 음료","응급처치 키트"],[],"https://arammayhem.com/combo/maokai-courage-of-the-colossus-708/"],["마오카이",["프로틴 음료","죽음의 순환","응급처치 키트","탱크 엔진"],[],"https://arammayhem.com/combo/maokai-protein-shake-711/"],["이즈리얼",["도취","보석 건틀릿","무한의 대검 업그레이드"],[],"https://arammayhem.com/combo/ezreal-juiced-713/"],["이즈리얼",["순수주의자 - 마법사","신비한 주먹","되풀이","무한 반복"],[],"https://arammayhem.com/combo/ezreal-purist-caster-714/"],["피오라",["강철 같은 심장","탱크 엔진","거인","미친 과학자","남작의 도움"],[],"https://arammayhem.com/combo/fiora-quest-steel-your-heart-718/"],["마스터 이",["신비한 주먹","돌진","되풀이","빵과 버터"],[],"https://arammayhem.com/combo/masteryi-mystic-punch-721/"],["우르곳",["검을 뽑아라","보석 건틀릿","검무"],[],"https://arammayhem.com/combo/urgot-draw-your-sword-723/"],["질리언",["궁극기 대변혁"],[],"https://arammayhem.com/combo/zilean-ultimate-revolution-725/"],["에코",["환영 무기","마법 명사수","거인 학살자","순수주의자 - 마법사"],[],"https://arammayhem.com/combo/ekko-ethereal-weapon-727/"],["에코",["유레카","무한 반복","극악무도","축소 엔진"],[],"https://arammayhem.com/combo/ekko-eureka-730/"],["베인",["확률적 방어","무한의 대검 업그레이드","영혼 흡수"],[],"https://arammayhem.com/combo/vayne-tank-it-or-leave-it-739/"],["아트록스",["프로틴 음료","치명적 치유"],[],"https://arammayhem.com/combo/aatrox-protein-shake-742/"],["신드라",["보석 건틀릿","취약","마법 미사일","적응형 능력치"],[],"https://arammayhem.com/combo/syndra-jeweled-gauntlet-744/"],["신드라",["우당탕탕","영혼의 포식자","무한 반복","축소 엔진","유레카","되풀이"],[],"https://arammayhem.com/combo/syndra-slap-around-745/"],["클레드",["강타자","거인","탱크 엔진","강철 같은 심장"],[],"https://arammayhem.com/combo/kled-heavy-hitter-751/"],["럼블",["보석 건틀릿","취약","거인 학살자","기본으로 돌아가기"],[],"https://arammayhem.com/combo/rumble-jeweled-gauntlet-760/"],["케일",["결투의 대가","마법 명사수","광신자","양손잡이","극악무도"],[],"https://arammayhem.com/combo/kayle-master-of-duality-763/"],["갈리오",["영혼의 포식자","우당탕탕","무한 반복","거인","탱크 엔진","강철 같은 심장"],[],"https://arammayhem.com/combo/galio-soul-eater-765/"],["잭스",["영혼의 포식자","무한 반복","우당탕탕","탱크 엔진"],[],"https://arammayhem.com/combo/jax-soul-eater-766/"],["잭스",["광휘의 검 업그레이드","적응형 능력치","신비한 주먹"],[],"https://arammayhem.com/combo/jax-upgrade-sheen-767/"],["잭스",["신비한 주먹"],[],"https://arammayhem.com/combo/jax-mystic-punch-768/"],["카서스",["정신 변환","바다의 영혼"],[],"https://arammayhem.com/combo/karthus-mind-to-matter-770/"],["탐 켄치",["강철 같은 심장","탱크 엔진"],[],"https://arammayhem.com/combo/tahmkench-quest-steel-your-heart-786/"],["멜",["취약","보석 건틀릿","거인 학살자","미친 과학자","적응형 능력치"],[],"https://arammayhem.com/combo/mel-vulnerability-792/"],["일라오이",["환영 무기","강철 같은 심장","검무"],[],"https://arammayhem.com/combo/illaoi-ethereal-weapon-793/"],["갱플랭크",["신비한 주먹","광휘의 검 업그레이드","빵과 버터","무한의 대검 업그레이드","징수의 총 업그레이드","기본으로 돌아가기","범람","영혼 흡수","거인 학살자"],[],"https://arammayhem.com/combo/gangplank-mystic-punch-796/"],["갱플랭크",["속전속결","무한의 대검 업그레이드","기본으로 돌아가기","범람","영혼 흡수","민병대","차가운 냉기","거인 학살자","육중한 힘","징수의 총 업그레이드"],[],"https://arammayhem.com/combo/gangplank-dont-blink-797/"],["갱플랭크",["기본으로 돌아가기","무한의 대검 업그레이드","범람","속전속결","영혼 흡수","거인 학살자","육중한 힘","징수의 총 업그레이드"],[],"https://arammayhem.com/combo/gangplank-back-to-basics-798/"],["세나",["조준경 부착","상급 조준경 부착","최상급 조준경 부착","민병대"],[],"https://arammayhem.com/combo/senna-scoped-weapons-799/"],["세나",["결투의 대가"],[],"https://arammayhem.com/combo/senna-master-of-duality-800/"],["피즈",["무한 반복","되풀이","유레카","빵과 버터"],[],"https://arammayhem.com/combo/fizz-infinite-recursion-804/"],["피즈",["속전속결","차가운 냉기"],[],"https://arammayhem.com/combo/fizz-dont-blink-806/"],["피즈",["강철 같은 심장","거인","강타자","탱크 엔진"],[],"https://arammayhem.com/combo/fizz-quest-steel-your-heart-808/"],["신지드",["환영 무기","탭 댄서"],[],"https://arammayhem.com/combo/singed-ethereal-weapon-812/"],["레나타 글라스크",["우글렛의 마녀 모자","미친 과학자","남작의 도움","거인","광신자"],[],"https://arammayhem.com/combo/renata-quest-wooglets-witchcap-813/"],["스몰더",["보석 건틀릿","무한의 대검 업그레이드","상급 조준경 부착"],[],"https://arammayhem.com/combo/smolder-jeweled-gauntlet-814/"],["스몰더",["신비한 주먹","상급 조준경 부착","미친 과학자","기본으로 돌아가기"],[],"https://arammayhem.com/combo/smolder-mystic-punch-815/"],["알리스타",["무한 반복","정신 변환","바다의 영혼","축소 엔진"],[],"https://arammayhem.com/combo/alistar-infinite-recursion-819/"],["알리스타",["거석상의 용기","프로틴 음료","탱크 엔진","강철 같은 심장","거인"],[],"https://arammayhem.com/combo/alistar-courage-of-the-colossus-821/"],["케넨",["적응형 능력치"],[],"https://arammayhem.com/combo/kennen-adapt-827/"],["블라디미르",["지옥의 전도체","되풀이","유레카","빵과 잼"],[],"https://arammayhem.com/combo/vladimir-infernal-conduit-831/"],["블라디미르",["죽음의 순환","거인"],[],"https://arammayhem.com/combo/vladimir-circle-of-death-832/"],["소나",["보석 건틀릿","적응형 능력치"],[],"https://arammayhem.com/combo/sona-jeweled-gauntlet-833/"],["자크",["죽음의 순환","프로틴 음료","응급처치 키트","탱크 엔진"],[],"https://arammayhem.com/combo/zac-circle-of-death-836/"],["자크",["프로틴 음료","치명적 치유"],[],"https://arammayhem.com/combo/zac-protein-shake-837/"],["야스오",["치명적 치유","프로틴 음료","능수능란","강력한 방패","강철 같은 심장","확률적 방어"],[],"https://arammayhem.com/combo/yasuo-critical-healing-839/"],["트위치",["마법 미사일","빵과 잼","유레카"],[],"https://arammayhem.com/combo/twitch-magic-missile-841/"],["다이애나",["순수주의자 - 마법사"],[],"https://arammayhem.com/combo/diana-purist-caster-845/"],["케이틀린",["상급 조준경 부착","최상급 조준경 부착","조준경 부착"],[],"https://arammayhem.com/combo/caitlyn-scopier-weapons-848/"],["워윅",["죽음의 순환","치명적 치유","응급처치 키트","광신자"],[],"https://arammayhem.com/combo/warwick-circle-of-death-856/"],["라이즈",["적응형 능력치","정신 변환","거인","우글렛의 마녀 모자"],[],"https://arammayhem.com/combo/ryze-adapt-865/"],["라이즈",["정신 변환","범람","무한 반복","유레카"],[],"https://arammayhem.com/combo/ryze-mind-to-matter-866/"],["크산테",["돌진","무법자의 투지","탱크 엔진","강철 같은 심장"],[],"https://arammayhem.com/combo/ksante-dashing-867/"],["크산테",["프로틴 음료","응급처치 키트","무법자의 투지","기본으로 돌아가기","치명적 치유"],[],"https://arammayhem.com/combo/ksante-protein-shake-868/"],["아이번",["프로틴 음료","너만을 위해","응급처치 키트"],[],"https://arammayhem.com/combo/ivern-protein-shake-869/"],["코르키",["보석 건틀릿","취약"],[],"https://arammayhem.com/combo/corki-jeweled-gauntlet-874/"],["코르키",["지옥불 난사 발동"],[],"https://arammayhem.com/combo/corki-triggered-inferno-875/"],["드레이븐",["보석 건틀릿","거인 학살자","검을 뽑아라","육중한 힘","승리를 위한 회전"],[],"https://arammayhem.com/combo/draven-jeweled-gauntlet-882/"],["블리츠크랭크",["환영 무기","쌍둥이 불꽃","화염 낙인"],[],"https://arammayhem.com/combo/blitzcrank-ethereal-weapon-886/"],["블리츠크랭크",["광대 대학","처형 시간","보석 건틀릿"],[],"https://arammayhem.com/combo/blitzcrank-clown-college-887/"],["카이사",["신비한 주먹"],[],"https://arammayhem.com/combo/kaisa-mystic-punch-889/"],["벨베스",["탭 댄서","축소 엔진","강철 같은 심장","결투의 대가"],[],"https://arammayhem.com/combo/belveth-tap-dancer-896/"],["초가스",["강철 같은 심장","적응형 능력치","탱크 엔진","거인"],[],"https://arammayhem.com/combo/chogath-quest-steel-your-heart-899/"],["초가스",["축소 엔진","영혼의 포식자","무한 반복"],[],"https://arammayhem.com/combo/chogath-shrink-engine-901/"],["카사딘",["속전속결","차가운 냉기","정신 변환"],[],"https://arammayhem.com/combo/kassadin-dont-blink-906/"],["트린다미어",["상급 조준경 부착","신난다!","신비한 주먹","무한의 대검 업그레이드","한 발에 두 놈","치명적 리듬"],[],"https://arammayhem.com/combo/tryndamere-scopier-weapons-910/"],["엘리스",["보석 건틀릿","극악무도"],[],"https://arammayhem.com/combo/elise-jeweled-gauntlet-913/"],["파이크",["거인","미친 과학자"],[],"https://arammayhem.com/combo/pyke-goliath-914/"],["사일러스",["도취"],[],"https://arammayhem.com/combo/sylas-juiced-916/"],["사일러스",["순수주의자 - 마법사"],[],"https://arammayhem.com/combo/sylas-purist-caster-917/"],["다리우스",["보석 건틀릿","무한의 대검 업그레이드","마법사 (물리)","신난다!"],[],"https://arammayhem.com/combo/darius-jeweled-gauntlet-919/"],["다리우스",["기본으로 돌아가기","신난다!","상급 조준경 부착"],[],"https://arammayhem.com/combo/darius-back-to-basics-920/"],["미스 포츈",["정신 변환","바다의 영혼","유레카","무한 반복","축소 엔진","차가운 냉기"],[],"https://arammayhem.com/combo/missfortune-mind-to-matter-925/"],["미스 포츈",["유레카","차가운 냉기","마법 미사일","빵과 치즈"],[],"https://arammayhem.com/combo/missfortune-eureka-926/"],["티모",["신비한 주먹","양손잡이","능수능란"],[],"https://arammayhem.com/combo/teemo-mystic-punch-927/"],["티모",["유레카","축소 엔진","미친 과학자","무한 반복","처형 시간"],[],"https://arammayhem.com/combo/teemo-eureka-929/"],["피들스틱",["적응형 능력치","시작부터 끝까지","미친 과학자","거인"],[],"https://arammayhem.com/combo/fiddlesticks-adapt-932/"],["베이가",["마법 명사수","바늘에 실 끼우기","광휘의 검 업그레이드","광신자"],[],"https://arammayhem.com/combo/veigar-marksmage-937/"],["베이가",["무한 반복","되풀이","축소 엔진","유레카"],[],"https://arammayhem.com/combo/veigar-infinite-recursion-938/"],["베이가",["극악무도","범람","우당탕탕","보석 건틀릿"],[],"https://arammayhem.com/combo/veigar-phenomenal-evil-939/"],["그라가스",["적응형 능력치","거인","미친 과학자","우당탕탕","극악무도"],[],"https://arammayhem.com/combo/gragas-adapt-940/"],["아우렐리온 솔",["축소 엔진","극악무도","무한 반복","되풀이"],[],"https://arammayhem.com/combo/aurelionsol-shrink-engine-946/"],["아우렐리온 솔",["정신 변환","바다의 영혼"],[],"https://arammayhem.com/combo/aurelionsol-mind-to-matter-947/"],["렐",["잔혹 행위","탱크 엔진","강철 같은 심장","거인"],[],"https://arammayhem.com/combo/rell-cruelty-951/"],["누누와 윌럼프",["죽음의 순환","치명적 치유","강타자","거인","탱크 엔진","정신 변환","강철 같은 심장"],[],"https://arammayhem.com/combo/nunu-circle-of-death-953/"],["잔나",["죽음의 순환","범람","궁극기 대변혁","응급처치 키트","우당탕탕"],[],"https://arammayhem.com/combo/janna-circle-of-death-957/"],["카시오페아",["잔혹 행위"],[],"https://arammayhem.com/combo/cassiopeia-cruelty-960/"],["애니",["처형 시간","유레카","무한 반복","극악무도"],[],"https://arammayhem.com/combo/annie-its-killing-time-962/"],["쉬바나",["궁극의 각성","빵과 치즈","마법 미사일","노련한 저격수"],[],"https://arammayhem.com/combo/shyvana-ultimate-awakening-966/"],["파이크",["축소 엔진","우당탕탕","거인","영혼의 포식자"],[],"https://arammayhem.com/combo/pyke-shrink-engine-968/"],["블라디미르",["적응형 능력치","강철 같은 심장","탱크 엔진","탭 댄서"],[],"https://arammayhem.com/combo/vladimir-adapt-969/"],["블리츠크랭크",["정신 변환","바다의 영혼","유레카"],[],"https://arammayhem.com/combo/blitzcrank-mind-to-matter-970/"],["탐 켄치",["거인","강철 같은 심장","탱크 엔진","적응형 능력치"],[],"https://arammayhem.com/combo/tahmkench-goliath-972/"],["루시안",["광대 대학"],[],"https://arammayhem.com/combo/lucian-clown-college-979/"],["블라디미르",["환영 무기","신비한 주먹"],[],"https://arammayhem.com/combo/vladimir-ethereal-weapon-982/"],["세나",["결투의 대가","능력치 더하기 능력치 더하기 능력치!","거인 학살자"],[],"https://arammayhem.com/combo/senna-master-of-duality-987/"],["신 짜오",["미친 과학자","기본으로 돌아가기","결투의 대가","양손잡이"],[],"https://arammayhem.com/combo/xinzhao-mad-scientist-988/"],["볼리베어",["능수능란","광신자","신비한 주먹","결투의 대가"],[],"https://arammayhem.com/combo/volibear-deft-990/"],["유미",["죽음의 순환","탱크 엔진"],[],"https://arammayhem.com/combo/yuumi-circle-of-death-991/"],["쓰레쉬",["강철 같은 심장","축소 엔진","영혼의 포식자"],[],"https://arammayhem.com/combo/thresh-quest-steel-your-heart-993/"],["신 짜오",["신비한 주먹","우글렛의 마녀 모자","치명적 치유","태풍"],[],"https://arammayhem.com/combo/xinzhao-mystic-punch-1004/"],["트위치",["탭 댄서","양손잡이","거인 학살자","최상급 조준경 부착"],[],"https://arammayhem.com/combo/twitch-tap-dancer-1009/"],["블리츠크랭크",["신비한 주먹","유레카","영혼의 포식자"],[],"https://arammayhem.com/combo/blitzcrank-mystic-punch-1012/"],["그레이브즈",["마법 명사수","적응형 능력치","광신자","기본으로 돌아가기"],[],"https://arammayhem.com/combo/graves-marksmage-1016/"],["세나",["프로틴 음료"],[],"https://arammayhem.com/combo/senna-protein-shake-1021/"],["아트록스",["보석 건틀릿","치명적 치유","영혼 흡수"],[],"https://arammayhem.com/combo/aatrox-jeweled-gauntlet-1028/"],["밀리오",["유레카","보석 건틀릿","잔혹 행위","기본으로 돌아가기"],[],"https://arammayhem.com/combo/milio-eureka-1029/"],["말파이트",["유레카","돌진","우글렛의 마녀 모자","궁극기 대변혁"],[],"https://arammayhem.com/combo/malphite-eureka-1030/"],["신지드",["우당탕탕","영혼의 포식자","탱크 엔진","무한 반복"],[],"https://arammayhem.com/combo/singed-slap-around-1031/"],["럭스",["유레카","보석 건틀릿","우글렛의 마녀 모자"],[],"https://arammayhem.com/combo/lux-eureka-1034/"],["자르반 4세",["탱크 엔진","강철 같은 심장","최첨단 발명가","강타자"],[],"https://arammayhem.com/combo/jarvaniv-tank-engine-1035/"],["바루스",["적응형 능력치","결투의 대가","마법 명사수","바늘에 실 끼우기"],[],"https://arammayhem.com/combo/varus-adapt-1036/"],["신지드",["축소 엔진","거석상의 용기"],[],"https://arammayhem.com/combo/singed-shrink-engine-1038/"],["카이사",["마법 명사수","광신자","결투의 대가","환영 무기"],[],"https://arammayhem.com/combo/kaisa-marksmage-1039/"],["애니비아",["요정 마법","마법 미사일","처형 시간"],[],"https://arammayhem.com/combo/anivia-fey-magic-1040/"],["샤코",["빵과 잼","유레카","지옥의 전도체","되풀이"],[],"https://arammayhem.com/combo/shaco-bread-and-jam-1041/"],["야스오",["거석상의 용기","치명적 치유"],[],"https://arammayhem.com/combo/yasuo-courage-of-the-colossus-1046/"],["판테온",["환영 무기","신비한 주먹"],[],"https://arammayhem.com/combo/pantheon-ethereal-weapon-1050/"],["베인",["한 발에 두 놈"],[],"https://arammayhem.com/combo/vayne-double-tap-1052/"],["라이즈",["거인","탱크 엔진","적응형 능력치","미친 과학자"],[],"https://arammayhem.com/combo/ryze-goliath-1054/"],["블라디미르",["거인","강철 같은 심장","적응형 능력치","탱크 엔진"],[],"https://arammayhem.com/combo/vladimir-goliath-1055/"],["블라디미르",["순수주의자 - 마법사"],[],"https://arammayhem.com/combo/vladimir-purist-caster-1058/"],["우르곳",["강철 같은 심장","검을 뽑아라","기본으로 돌아가기","우당탕탕"],[],"https://arammayhem.com/combo/urgot-quest-steel-your-heart-1067/"],["루시안",["신비한 주먹"],[],"https://arammayhem.com/combo/lucian-mystic-punch-1068/"],["에코",["검무"],[],"https://arammayhem.com/combo/ekko-blade-waltz-1071/"],["트런들",["우당탕탕","순수주의자 - 마법사","광신자","궁극의 각성"],[],"https://arammayhem.com/combo/trundle-slap-around-1074/"],["카사딘",["돌진","무법자의 투지","그림자 질주","난공불락"],[],"https://arammayhem.com/combo/kassadin-dashing-1079/"],["쉬바나",["한 발에 두 놈","마법사 (물리)","최종 형태"],[],"https://arammayhem.com/combo/shyvana-double-tap-1080/"],["이즈리얼",["시작부터 끝까지","검을 뽑아라","기본으로 돌아가기","광휘의 검 업그레이드"],[],"https://arammayhem.com/combo/ezreal-from-beginning-to-end-1089/"],["그웬",["마법 명사수","환영 무기","거인 학살자","신비한 주먹"],[],"https://arammayhem.com/combo/gwen-marksmage-1091/"],["라이즈",["적응형 능력치","정신 변환","탱크 엔진","유레카"],[],"https://arammayhem.com/combo/ryze-adapt-1093/"],["라이즈",["우글렛의 마녀 모자","정신 변환","적응형 능력치","탱크 엔진"],[],"https://arammayhem.com/combo/ryze-quest-wooglets-witchcap-1094/"],["이즈리얼",["검을 뽑아라","양손잡이","탭 댄서","거인 학살자"],[],"https://arammayhem.com/combo/ezreal-draw-your-sword-1100/"],["탈론",["전환: 혼돈","시작부터 끝까지","그림자 질주"],[],"https://arammayhem.com/combo/talon-transmute-chaos-1102/"],["우디르",["광대 대학","시작부터 끝까지","환영 무기","거인 학살자"],[],"https://arammayhem.com/combo/udyr-clown-college-1103/"],["피들스틱",["우글렛의 마녀 모자","거인 학살자","범람","극악무도"],[],"https://arammayhem.com/combo/fiddlesticks-quest-wooglets-witchcap-1104/"],["아무무",["극악무도","탱크 엔진","강철 같은 심장","결투의 대가"],[],"https://arammayhem.com/combo/amumu-phenomenal-evil-1107/"],["트린다미어",["양손잡이","광대 대학","궁극의 각성","무한 반복"],[],"https://arammayhem.com/combo/tryndamere-dual-wield-1109/"],["아무무",["거인","전환: 프리즘","능력치!"],[],"https://arammayhem.com/combo/amumu-goliath-1112/"],["케이틀린",["보석 건틀릿","유리 대포","무한의 대검 업그레이드","거인 학살자"],[],"https://arammayhem.com/combo/caitlyn-jeweled-gauntlet-1115/"],["아펠리오스",["검을 뽑아라"],[],"https://arammayhem.com/combo/aphelios-draw-your-sword-1116/"],["트런들",["최상급 조준경 부착","검을 뽑아라","상급 조준경 부착","능수능란"],[],"https://arammayhem.com/combo/trundle-scopiest-weapons-1119/"],["트런들",["상급 조준경 부착","능수능란","최상급 조준경 부착","속전속결"],[],"https://arammayhem.com/combo/trundle-scopier-weapons-1120/"],["소라카",["신념을 통한 강화","프로틴 음료"],[],"https://arammayhem.com/combo/soraka-empowered-by-the-faithful-1127/"],["쉬바나",["환영 무기"],[],"https://arammayhem.com/combo/shyvana-ethereal-weapon-1128/"],["트린다미어",["궁극기 대변혁","상급 조준경 부착","무한의 대검 업그레이드","확률적 방어"],[],"https://arammayhem.com/combo/tryndamere-ultimate-revolution-1149/"]];
const legendaryCatalog=[["3075","가시 갑옷",2450],["6610","갈라진 하늘",3100],["3084","강철심장",3000],["3190","강철의 솔라리 펜던트",2200],["3002","개척자",2400],["3748","거대한 히드라",3300],["3302","경계",3000],["3094","고속 연사포",2650],["3135","공허의 지팡이",3000],["6664","공허한 광휘",2800],["3107","구원",2300],["3124","구인수의 격노검",3000],["3074","굶주린 히드라",3300],["4633","균열 생성기",3100],["4645","그림자불꽃",3200],["3109","기사의 맹세",2300],["6701","기회",2700],["124011","꽃피는 새벽의 검",2350],["2517","끝없는 갈망",3000],["2502","끝없는 절망",2800],["6675","나보리 명멸검",2650],["3115","내셔의 이빨",2900],["4401","대자연의 힘",2800],["3003","대천사의 지팡이",2900],["3036","도미닉 경의 인사",3300],["6695","독사의 송곳니",2500],["3116","라일라이의 수정홀",2600],["3143","란두인의 예언",2700],["3085","루난의 허리케인",2650],["6655","루덴의 메아리",2750],["6653","리안드리의 고통",3000],["3100","리치베인",2900],["3004","마나무네",2900],["3152","마법공학 로켓 벨트",2650],["3146","마법공학 총검",3000],["2523","마법광학 장치 C44",2800],["3091","마법사의 최후",2800],["4004","망령 해적검",2800],["3742","망자의 갑옷",2900],["3156","맬모셔스의 아귀",3100],["3165","모렐로노미콘",2850],["3153","몰락한 왕의 검",3200],["3137","무덤꽃",3000],["3222","미카엘의 축복",2300],["6631","발걸음 분쇄기",3300],["3814","밤의 끝자락",3000],["2524","밴들파이프",2000],["3102","밴시의 장막",3000],["6699","벼락폭풍검",3000],["6698","불경한 히드라",2850],["6673","불멸의 철갑궁",3000],["3504","불타는 향로",2200],["3078","삼위일체",3333],["6621","새벽심장",2500],["4003","생명선",1600],["3181","선체파괴자",3000],["6694","세릴다의 원한",3000],["2526","속삭이는 머리띠",2250],["3161","쇼진의 창",3100],["2065","슈렐리아의 군가",2200],["3087","스태틱의 단검",2700],["3053","스테락의 도전",3200],["2522","실체화 장비",3100],["3073","실험적 마공학판",3000],["8020","심연의 가면",2650],["3039","아트마의 심판",2900],["2530","악곡의 왕관",2250],["2512","악마사냥꾼의 화살",2650],["3118","악의",2700],["2503","어둠불꽃 횃불",2800],["6662","얼어붙은 건틀릿",2900],["3110","얼어붙은 심장",2500],["6657","영겁의 지팡이",2600],["126697","오만",2950],["2520","요새파괴자",3200],["3142","요우무의 유령검",2800],["4629","우주의 추진력",3000],["3083","워모그의 갑옷",3100],["6696","원칙의 원형낫",2750],["2525","원형질 안전벨트",2500],["6617","월석 재생기",2200],["6692","월식",2900],["3046","유령 무희",2650],["3032","윤 탈 야생화살",3100],["3065","정령의 형상",2700],["3508","정수 약탈자",2900],["4005","제국의 명령",2250],["3157","존야의 모래시계",3250],["3121","종말의 겨울",2400],["6333","죽음의 무도",3300],["2501","지배자의 피갑옷",3300],["3050","지크의 융합",2200],["4628","지평선의 초점",2700],["6676","징수의 총",3000],["3071","칠흑의 양날 도끼",3000],["2504","케이닉 루컨",2900],["6672","크라켄 학살자",3000],["3068","태양불꽃 방패",2700],["123430","파멸의식 고서",3000],["4646","폭풍 쇄도",2800],["3097","폭풍갈퀴",3200],["3072","피바라기",3400],["3033","필멸자의 운명",3000],["8010","핏빛 저주",2900],["6665","해신 작쇼",3200],["3139","헤르메스의 시미터",3200],["6620","헬리아의 메아리",2200],["3119","혹한의 손길",2400],["6609","화공 펑크 사슬검",3100],["2510","황혼과 새벽",3100],["6616","흐르는 물의 지팡이",2250]];
const funGuideUrl="https://jeungba.gg/augments/fun/";
const augmentCatalog={"2":["최첨단 발명가","gold",false,[2,0]],"4":["기본으로 돌아가기","prismatic",false,[4,0]],"6":["검무","prismatic",false,[7,0]],"7":["육중한 힘","silver",false,[8,0]],"11":["난공불락","prismatic",false,[10,0]],"13":["천상의 신체","gold",false,[11,0]],"15":["죽음의 순환","prismatic",false,[12,0]],"19":["돌진","prismatic",false,[1,1]],"20":["빛의 인도자 결의","gold",false,[2,1]],"22":["능수능란","silver",false,[3,1]],"25":["폭격기","silver",false,[4,1]],"28":["부식","silver",false,[12,1]],"29":["환영 무기","gold",false,[13,1]],"30":["유레카","prismatic",false,[3,0]],"36":["화염 낙인","gold",false,[15,1]],"37":["응급처치 키트","silver",false,[1,2]],"38":["시작부터 끝까지","gold",false,[4,2]],"41":["거인","prismatic",false,[7,2]],"44":["차가운 냉기","silver",false,[12,2]],"45":["지옥의 전도체","prismatic",false,[15,2]],"46":["지옥불 영혼","silver",false,[0,3]],"48":["보석 건틀릿","prismatic",false,[4,3]],"53":["미친 과학자","prismatic",false,[1,3]],"54":["결투의 대가","prismatic",false,[10,3]],"56":["정신 변환","silver",false,[11,3]],"58":["신비한 주먹","prismatic",false,[15,3]],"60":["바다의 영혼","silver",false,[0,4]],"61":["부메랑 투척","gold",false,[1,4]],"62":["전능의 영혼","prismatic",false,[2,4]],"63":["무법자의 투지","gold",false,[3,4]],"65":["극악무도","gold",false,[7,12]],"68":["되풀이","gold",false,[14,4]],"71":["상급 조준경 부착","gold",false,[0,5]],"73":["그림자 질주","silver",false,[3,5]],"74":["감쇠 광선","gold",false,[4,5]],"76":["음속 폭발","silver",false,[9,5]],"77":["영혼 흡수","gold",false,[10,5]],"79":["전장의 교향곡","prismatic",false,[3,6]],"81":["탭 댄서","prismatic",false,[6,6]],"84":["바늘에 실 끼우기","gold",false,[8,6]],"87":["태풍","silver",false,[12,6]],"88":["궁극기 대변혁","prismatic",false,[13,6]],"92":["취약","gold",false,[4,7]],"97":["사악한 정신","silver",false,[7,7]],"103":["빵과 버터","gold",false,[3,12]],"104":["소환술사","gold",false,[12,3]],"105":["민병대","silver",false,[11,2]],"112":["궁극의 저지 불가","silver",false,[14,6]],"113":["노련한 저격수","gold",false,[5,5]],"115":["최상급 조준경 부착","prismatic",false,[1,5]],"116":["점멸 난사","gold",false,[3,2]],"129":["마법 명사수","gold",false,[9,3]],"133":["마법 미사일","gold",false,[6,12]],"134":["검을 뽑아라","prismatic",false,[9,1]],"136":["우당탕탕","silver",false,[6,5]],"138":["선혈포식","silver",false,[8,2]],"141":["너만을 위해","gold",false,[1,0]],"149":["넘을 수 없는 벽","gold",false,[14,2]],"150":["빵과 잼","gold",false,[5,12]],"151":["빵과 치즈","gold",false,[4,12]],"152":["퀘스트: 강철 같은 심장","gold",false,[9,4]],"154":["퀘스트: 우르프의 챔피언","gold",false,[8,12]],"156":["퀘스트: 우글렛의 마녀 모자","prismatic",false,[12,4]],"170":["조준경 부착","silver",false,[15,4]],"180":["전술적 대비","gold",false,[6,0]],"181":["강타자","silver",false,[9,2]],"187":["점멸탄","silver",false,[2,2]],"194":["요정 마법","prismatic",false,[14,1]],"195":["거인 학살자","prismatic",false,[6,2]],"205":["적응형 능력치","silver",false,[0,0]],"206":["마법사 (물리)","silver",false,[10,7]],"211":["처형 시간","gold",false,[3,3]],"214":["승리를 위한 회전","silver",false,[11,5]],"225":["양손잡이","prismatic",false,[8,1]],"226":["능력치!","silver",false,[14,5]],"227":["능력치 더하기 능력치!","gold",false,[15,5]],"232":["점액 천지","silver",false,[7,5]],"237":["전환: 골드","silver",false,[10,6]],"238":["전환: 프리즘","gold",false,[11,6]],"243":["전환: 혼돈","prismatic",false,[9,6]],"301":["신성한 중재","gold",false,[6,1]],"305":["하체 운동의 날","silver",false,[6,3]],"308":["불여우","silver",false,[0,2]],"310":["광대 대학","prismatic",false,[13,0]],"311":["범람","gold",false,[4,4]],"313":["탱크 엔진","gold",false,[4,6]],"317":["판도라의 상자","prismatic",false,[5,4]],"1001":["거인의 결의","prismatic",true,[13,2]],"1002":["최첨단 발명가","gold",true,[2,0]],"1004":["기본으로 돌아가기","prismatic",true,[4,0]],"1005":["삐뽀삐뽀","gold",true,[5,7]],"1006":["검무","prismatic",true,[7,0]],"1007":["육중한 힘","silver",true,[8,0]],"1011":["난공불락","prismatic",true,[10,0]],"1013":["천상의 신체","gold",true,[11,0]],"1015":["죽음의 순환","prismatic",true,[12,0]],"1018":["거석상의 용기","prismatic",true,[14,0]],"1019":["돌진","prismatic",true,[1,1]],"1020":["빛의 인도자 결의","gold",true,[2,1]],"1022":["능수능란","silver",true,[3,1]],"1025":["폭격기","silver",true,[4,1]],"1026":["속전속결","silver",true,[7,1]],"1027":["대지의 각성","prismatic",true,[10,1]],"1028":["부식","silver",true,[12,1]],"1029":["환영 무기","gold",true,[13,1]],"1030":["유레카","prismatic",true,[3,0]],"1034":["감시의 장막","silver",true,[8,10]],"1036":["화염 낙인","gold",true,[15,1]],"1037":["응급처치 키트","silver",true,[1,2]],"1038":["시작부터 끝까지","gold",true,[4,2]],"1041":["거인","prismatic",true,[7,2]],"1044":["차가운 냉기","silver",true,[12,2]],"1045":["지옥의 전도체","prismatic",true,[15,2]],"1046":["지옥불 영혼","silver",true,[0,3]],"1047":["치명적인 공격","gold",true,[2,3]],"1048":["보석 건틀릿","prismatic",true,[4,3]],"1051":["불을 밝혀","silver",true,[7,3]],"1053":["미친 과학자","prismatic",true,[1,3]],"1054":["결투의 대가","prismatic",true,[10,3]],"1056":["정신 변환","silver",true,[11,3]],"1057":["대지의 영혼","silver",true,[13,3]],"1058":["신비한 주먹","prismatic",true,[15,3]],"1060":["바다의 영혼","silver",true,[0,4]],"1061":["부메랑 투척","gold",true,[1,4]],"1062":["전능의 영혼","prismatic",true,[2,4]],"1063":["무법자의 투지","gold",true,[3,4]],"1067":["원기 회복","gold",true,[13,4]],"1068":["되풀이","gold",true,[14,4]],"1071":["상급 조준경 부착","gold",true,[0,5]],"1072":["타오르는 새벽","gold",true,[2,5]],"1073":["그림자 질주","silver",true,[3,5]],"1074":["감쇠 광선","gold",true,[4,5]],"1076":["음속 폭발","silver",true,[9,5]],"1077":["영혼 흡수","gold",true,[10,5]],"1079":["전장의 교향곡","prismatic",true,[3,6]],"1080":["확률적 방어","silver",true,[5,6]],"1081":["탭 댄서","prismatic",true,[6,6]],"1084":["바늘에 실 끼우기","gold",true,[8,6]],"1087":["태풍","silver",true,[12,6]],"1088":["궁극기 대변혁","prismatic",true,[13,6]],"1092":["취약","gold",true,[4,7]],"1095":["바람전달자의 축복","prismatic",true,[6,7]],"1097":["사악한 정신","silver",true,[7,7]],"1098":["속행","gold",true,[8,7]],"1103":["빵과 버터","gold",true,[9,0]],"1104":["소환술사","gold",true,[12,3]],"1105":["민병대","silver",true,[11,2]],"1112":["궁극의 저지 불가","silver",true,[14,6]],"1113":["노련한 저격수","gold",true,[5,5]],"1115":["최상급 조준경 부착","prismatic",true,[1,5]],"1116":["점멸 난사","gold",true,[3,2]],"1118":["치명적 치유","gold",true,[15,0]],"1129":["마법 명사수","gold",true,[9,3]],"1133":["마법 미사일","gold",true,[8,3]],"1134":["검을 뽑아라","prismatic",true,[9,1]],"1136":["우당탕탕","silver",true,[6,5]],"1138":["선혈포식","silver",true,[8,2]],"1141":["너만을 위해","gold",true,[1,0]],"1149":["넘을 수 없는 벽","gold",true,[14,2]],"1150":["빵과 잼","gold",true,[9,0]],"1151":["빵과 치즈","gold",true,[9,0]],"1152":["강철 같은 심장","gold",true,[9,4]],"1154":["우르프의 챔피언","prismatic",true,[10,4]],"1156":["우글렛의 마녀 모자","prismatic",true,[12,4]],"1170":["조준경 부착","silver",true,[15,4]],"1180":["전술적 대비","gold",true,[6,0]],"1181":["강타자","silver",true,[9,2]],"1187":["점멸탄","silver",true,[2,2]],"1194":["요정 마법","prismatic",true,[14,1]],"1195":["거인 학살자","prismatic",true,[6,2]],"1204":["다단 중첩","silver",true,[13,5]],"1205":["적응형 능력치","silver",true,[0,0]],"1206":["마법사 (물리)","silver",true,[10,7]],"1211":["처형 시간","gold",true,[3,3]],"1214":["승리를 위한 회전","silver",true,[11,5]],"1225":["양손잡이","prismatic",true,[8,1]],"1237":["전환: 골드","silver",true,[10,6]],"1238":["전환: 프리즘","gold",true,[11,6]],"1243":["전환: 혼돈","prismatic",true,[9,6]],"1301":["신성한 중재","gold",true,[6,1]],"1305":["하체 운동의 날","silver",true,[6,3]],"1308":["불여우","silver",true,[0,2]],"1310":["광대 대학","prismatic",true,[13,0]],"1311":["범람","gold",true,[4,4]],"1314":["강력한 방패","silver",true,[0,10]],"1315":["빠르고 안전하게","silver",true,[4,11]],"1318":["존야 업그레이드","silver",true,[3,7]],"1319":["불사르기 업그레이드","silver",true,[1,7]],"1320":["징수의 총 업그레이드","silver",true,[15,6]],"1322":["신난다!","gold",true,[5,2]],"1323":["잔혹 행위","prismatic",true,[0,1]],"1324":["프로틴 음료","prismatic",true,[7,4]],"1325":["유리 대포","prismatic",true,[5,1]],"1326":["밤의 추적","gold",true,[3,10]],"1328":["치명적 리듬","gold",true,[5,8]],"1329":["데굴데굴 눈덩이!","prismatic",true,[15,7]],"1331":["창공의 서약","prismatic",true,[9,8]],"1332":["불길한 서약","prismatic",true,[5,10]],"1333":["도주 계획","silver",true,[12,8]],"1335":["골드 강탈","prismatic",true,[6,9]],"1336":["무한의 대검 업그레이드","gold",true,[0,7]],"1337":["나는 왕이다","prismatic",true,[2,8]],"1343":["신발 수집가","prismatic",true,[11,10]],"1344":["최종 형태","prismatic",true,[13,8]],"1347":["폴터가이스트","silver",true,[8,10]],"1348":["점멸 2","silver",true,[15,8]],"1349":["궁극의 각성","prismatic",true,[13,10]],"1353":["탱크 엔진","gold",true,[4,6]],"1358":["핀볼","gold",true,[7,10]],"1361":["이케시아의 몰락","prismatic",true,[11,4]],"1373":["축소 엔진","gold",true,[0,11]],"1375":["영혼의 포식자","gold",true,[3,11]],"1379":["꽃피는 새벽의 검 업그레이드","prismatic",true,[15,11]],"1384":["후원","gold",true,[7,8]],"1386":["빙글빙글","silver",true,[2,12]],"1388":["무한 반복","prismatic",true,[11,9]],"1389":["남작의 도움","prismatic",true,[9,9]],"1390":["극악무도","gold",true,[6,4]],"1392":["신성한 눈덩이","prismatic",true,[5,9]],"1401":["급속 성장","gold",true,[7,9]],"1402":["능력치 더하기 능력치 더하기 능력치!","prismatic",true,[0,6]],"1403":["능력치 더하기 능력치!","gold",true,[15,5]],"1404":["능력치!","silver",true,[14,5]],"1413":["도망갈 수 없어","prismatic",true,[1,6]],"1415":["쌍둥이 불꽃","silver",true,[13,11]],"1416":["마법공학의 영혼","silver",true,[0,3]],"1420":["소나타","gold",true,[2,11]],"1421":["퀸카","prismatic",true,[10,10]],"1996":["광휘의 검 업그레이드","gold",true,[2,7]],"2004":["신념을 통한 강화","prismatic",true,[11,1]],"2005":["지옥불 난사 발동","prismatic",true,[1,3]],"2009":["광신자","silver",true,[9,7]],"2010":["한 발에 두 놈","prismatic",true,[8,1]],"2016":["도취","silver",true,[5,3]],"2018":["순수주의자 - 마법사","silver",true,[8,4]],"2026":["확보된 킬","silver",true,[13,9]],"2032":["상어 미끼","gold",true,[14,8]],"2043":["자연의 회복","gold",true,[2,10]],"2054":["3연발","prismatic",true,[14,3]],"2055":["다중 공격","prismatic",true,[14,3]],"2062":["메아리 시전","prismatic",true,[14,3]],"2064":["날쌘걸음","gold",true,[9,0]],"2065":["공포","gold",true,[7,6]],"2072":["주문 분산","prismatic",true,[14,3]],"2073":["흡수","silver",true,[2,6]],"2076":["확고한 의지로","silver",true,[2,6]],"2077":["굶주린 속박","gold",true,[6,8]],"2078":["연쇄 반응","gold",true,[9,0]],"2080":["눈 폭발","gold",true,[1,11]],"2083":["이빨 요정","gold",true,[4,8]],"2087":["대마법사","prismatic",true,[3,0]],"2088":["눈 오는 날","silver",true,[8,5]],"2091":["끝없는 학살","gold",true,[11,8]],"2096":["작은 도움","gold",true,[9,0]],"2098":["앙파상","prismatic",true,[1,1]],"2099":["초월 의식","prismatic",true,[5,1]],"2100":["가속 추구","gold",true,[9,0]],"2102":["압력솥","gold",true,[9,10]],"2103":["초장거리 저격","gold",true,[5,0]],"2104":["영혼 폭탄","prismatic",true,[12,5]],"2107":["열의","prismatic",true,[10,2]],"2109":["원상복구","gold",true,[9,0]],"2111":["꽁!","gold",true,[1,8]],"2115":["말랑 찰싹 손","prismatic",true,[5,11]],"2116":["위력 추구","gold",true,[9,3]],"2119":["무리한 진입","gold",true,[3,9]],"2123":["과충전","prismatic",true,[14,3]],"2125":["출발할 시간","silver",true,[2,6]],"2126":["재장전","gold",true,[12,9]],"2127":["장인의 솜씨","silver",true,[0,9]],"2129":["지형 생성됨","gold",true,[12,9]],"2131":["채널 고정","silver",true,[8,8]],"2132":["마도사의 주스 상자","gold",true,[0,12]],"2133":["자비의 일격","gold",true,[9,0]],"2135":["바늘꽂이","prismatic",true,[3,6]],"2136":["믿음직한 무기","silver",true,[2,6]],"2138":["적응형 와드","silver",true,[2,6]],"2139":["고슴도치","gold",true,[6,10]],"2140":["굶주린 히드라 업그레이드","gold",true,[2,7]],"2141":["궁극의 히드라","prismatic",true,[12,10]],"2143":["갈라진 하늘 업그레이드","gold",true,[0,7]],"2144":["보강","silver",true,[2,6]],"2157":["죽음의 무도 업그레이드","silver",true,[14,11]],"3004":["떴다, 징크스","gold",true,[3,9]],"3016":["해악의 숫자 3","prismatic",true,[10,11]],"3018":["묵직한 한 방","prismatic",true,[14,7]],"3025":["음속 장벽","silver",true,[4,11]],"3036":["더블 타임","gold",true,[6,4]],"3039":["구원","gold",true,[14,10]],"3048":["튕기는 꿀벌","prismatic",true,[2,8]],"3049":["장갑 충격","gold",true,[12,7]],"3051":["푸른 방어막","silver",true,[0,8]],"3052":["아티스트 보호","silver",true,[1,8]],"3053":["모시핏 괴물","prismatic",true,[14,3]],"3055":["궁극의 반복","silver",true,[9,7]],"3058":["간지럼 괴물","gold",true,[11,11]],"3059":["마나 없음, 상관없음","silver",true,[4,10]],"3060":["원 히트 원더","gold",true,[9,0]],"3063":["가라앉은 자의 축복","silver",true,[4,9]],"3071":["트럼펫 폭발","gold",true,[3,8]],"3075":["고반동","gold",true,[9,0]],"3078":["붐 앤 베이스","gold",true,[9,11]],"3079":["죽음의 춤","prismatic",true,[12,11]],"3081":["운명의 무기","gold",true,[1,12]],"3085":["영혼의 흐름","silver",true,[9,0]],"3086":["벌이다!!!","gold",true,[13,7]],"3088":["핏빛 코발트","gold",true,[9,0]],"3094":["리치 두뇌","silver",true,[14,9]],"3116":["전부 다 무너뜨려","gold",true,[8,11]],"3118":["비전 원칙","gold",true,[11,7]],"3121":["과일화","silver",true,[2,9]],"3123":["보석 팔찌","gold",true,[9,0]],"3129":["마법 흡수","gold",true,[15,10]],"3131":["죽지 않아","gold",true,[7,11]],"3132":["왕관의 무게","gold",true,[10,9]],"3134":["고독한 전사","silver",true,[15,9]],"3149":["단체 포옹","prismatic",true,[9,8]],"3150":["폭풍 쇄도 업그레이드","gold",true,[6,8]],"3159":["RISE","prismatic",true,[13,10]],"3163":["황홀한 나비","gold",true,[10,8]],"3170":["헤비","gold",false,[8,9]],"3171":["파워","gold",false,[8,9]],"3172":["스래시","gold",false,[8,9]],"3173":["둠","gold",false,[8,9]],"3176":["   ","gold",false,[8,9]],"3262":["점액 천지","silver",true,[7,5]],"3263":["더욱 굳건한 태세","gold",true,[6,11]],"3264":["신비한 방호","silver",true,[1,10]],"3265":["요새화","silver",true,[1,9]],"12317":["판도라의 상자","prismatic",true,[5,4]]};
const augmentAliases={"적응형 능력치":1205,"너만을 위해":1141,"최첨단 발명가":1002,"대마법사":2087,"기본으로 돌아가기":1004,"초장거리 저격":2103,"전술적 대비":1180,"검무":1006,"육중한 힘":1007,"빵과 버터":1103,"빵과 치즈":1151,"빵과 잼":1150,"난공불락":1011,"천상의 신체":1013,"죽음의 순환":1015,"광대 대학":1310,"거석상의 용기":1018,"치명적 치유":1118,"잔혹 행위":1323,"돌진":1019,"빛의 인도자 결의":1020,"능수능란":1022,"폭격기":1025,"초월 의식":2099,"신성한 중재":1301,"속전속결":1026,"한 발에 두 놈":2010,"검을 뽑아라":1134,"양손잡이":1225,"대지의 각성":1027,"신념을 통한 강화":2004,"앙파상":2098,"부식":1028,"환영 무기":1029,"유레카":1030,"요정 마법":1194,"화염 낙인":1036,"불여우":1308,"응급처치 키트":1037,"점멸탄":1187,"점멸 난사":1116,"시작부터 끝까지":1038,"신난다!":1322,"거인 학살자":1195,"거인":1041,"선혈포식":1138,"강타자":1181,"열의":2107,"민병대":1105,"차가운 냉기":1044,"거인의 결의":1001,"넘을 수 없는 벽":1149,"지옥의 전도체":1045,"지옥불 영혼":1046,"지옥불 난사 발동":2005,"치명적인 공격":1047,"처형 시간":1211,"보석 건틀릿":1048,"도취":2016,"하체 운동의 날":1305,"불을 밝혀":1051,"미친 과학자":1053,"마법 미사일":1133,"마법 명사수":1129,"결투의 대가":1054,"정신 변환":1056,"소환술사":1104,"대지의 영혼":1057,"다중 공격":2055,"신비한 주먹":1058,"바다의 영혼":1060,"부메랑 투척":1061,"전능의 영혼":1062,"무법자의 투지":1063,"범람":1311,"판도라의 상자":12317,"극악무도":1390,"프로틴 음료":1324,"순수주의자 - 마법사":2018,"강철 같은 심장":1152,"우르프의 챔피언":1154,"이케시아의 몰락":1361,"우글렛의 마녀 모자":1156,"날쌘걸음":2064,"원기 회복":1067,"되풀이":1068,"조준경 부착":1170,"상급 조준경 부착":1071,"최상급 조준경 부착":1115,"타오르는 새벽":1072,"그림자 질주":1073,"감쇠 광선":1074,"노련한 저격수":1113,"우당탕탕":1136,"점액 천지":3262,"눈 오는 날":2088,"음속 폭발":1076,"영혼 흡수":1077,"가속 추구":2100,"승리를 위한 회전":1214,"영혼 폭탄":2104,"다단 중첩":1204,"능력치!":1404,"능력치 더하기 능력치!":1403,"능력치 더하기 능력치 더하기 능력치!":1402,"도망갈 수 없어":1413,"흡수":2073,"전장의 교향곡":1079,"탱크 엔진":1353,"확률적 방어":1080,"탭 댄서":1081,"공포":2065,"바늘에 실 끼우기":1084,"전환: 혼돈":1243,"혼돈":1243,"전환: 골드":1237,"골드":1237,"전환: 프리즘":1238,"프리즘":1238,"태풍":1087,"궁극기 대변혁":1088,"궁극의 저지 불가":1112,"징수의 총 업그레이드":1320,"무한의 대검 업그레이드":1336,"불사르기 업그레이드":1319,"광휘의 검 업그레이드":1996,"존야 업그레이드":1318,"취약":1092,"삐뽀삐뽀":1005,"바람전달자의 축복":1095,"사악한 정신":1097,"속행":1098,"광신자":2009,"마법사 (물리)":1206,"메아리 시전":2062,"비전 원칙":3118,"장갑 충격":3049,"벌이다!!!":3086,"묵직한 한 방":3018,"데굴데굴 눈덩이!":1329,"푸른 방어막":3051,"꽁!":2111,"튕기는 꿀벌":3048,"트럼펫 폭발":3071,"이빨 요정":2083,"연쇄 반응":2078,"핏빛 코발트":3088,"치명적 리듬":1328,"굶주린 속박":2077,"후원":1384,"채널 고정":2131,"보강":2144,"더블 타임":3036,"창공의 서약":1331,"황홀한 나비":3163,"끝없는 학살":2091,"도주 계획":1333,"최종 형태":1344,"상어 미끼":2032,"점멸 2":1348,"영혼의 흐름":3085,"장인의 솜씨":2127,"요새화":3265,"과일화":3121,"떴다, 징크스":3004,"가라앉은 자의 축복":3063,"유리 대포":1325,"신성한 눈덩이":1392,"골드 강탈":1335,"단체 포옹":3149,"급속 성장":1401,"스래시":3172,"   ":3176,"헤비":3170,"둠":3173,"파워":3171,"남작의 도움":1389,"아티스트 보호":3052,"왕관의 무게":3132,"마법공학의 영혼":1416,"무한 반복":1388,"출발할 시간":2125,"보석 팔찌":3123,"재장전":2126,"확보된 킬":2026,"나는 왕이다":1337,"리치 두뇌":3094,"작은 도움":2096,"고독한 전사":3134,"자비의 일격":2133,"강력한 방패":1314,"주문 분산":2072,"모시핏 괴물":3053,"신비한 방호":3264,"자연의 회복":2043,"밤의 추적":1326,"마나 없음, 상관없음":3059,"불길한 서약":1332,"원 히트 원더":3060,"무리한 진입":2119,"바늘꽂이":2135,"과충전":2123,"고슴도치":2139,"핀볼":1358,"폴터가이스트":1347,"압력솥":2102,"퀸카":1421,"신발 수집가":1343,"궁극의 히드라":2141,"RISE":3159,"고반동":3075,"구원":3039,"마법 흡수":3129,"축소 엔진":1373,"원상복구":2109,"눈 폭발":2080,"소나타":1420,"영혼의 포식자":1375,"음속 장벽":3025,"위력 추구":2116,"3연발":2054,"말랑 찰싹 손":2115,"더욱 굳건한 태세":3263,"죽지 않아":3131,"빠르고 안전하게":1315,"전부 다 무너뜨려":3116,"지형 생성됨":2129,"붐 앤 베이스":3078,"해악의 숫자 3":3016,"간지럼 괴물":3058,"확고한 의지로":2076,"죽음의 춤":3079,"믿음직한 무기":2136,"쌍둥이 불꽃":1415,"궁극의 각성":1349,"궁극의 반복":3055,"죽음의 무도 업그레이드":2157,"굶주린 히드라 업그레이드":2140,"폭풍 쇄도 업그레이드":3150,"갈라진 하늘 업그레이드":2143,"꽃피는 새벽의 검 업그레이드":1379,"감시의 장막":1034,"적응형 와드":2138,"마도사의 주스 상자":2132,"운명의 무기":3081,"빙글빙글":1386,"퀘스트: 강철 같은 심장":1152,"퀘스트: 우르프의 챔피언":1154,"퀘스트: 우글렛의 마녀 모자":1156,"로켓 배송":2103,"2연속 방어":2144};
const augmentTags={"2":["속도","보조"],"4":["일반"],"6":["피해","보조"],"7":["피해"],"11":[],"13":[],"15":["피해"],"19":["속도"],"20":[],"22":["속도"],"25":["피해"],"28":["보조","피해"],"29":["피해","보조"],"30":["속도"],"36":["피해"],"37":["보조"],"38":["피해","골드"],"41":["피해"],"44":["보조"],"45":["피해","속도"],"46":["피해"],"48":["피해"],"53":["일반"],"54":["피해"],"56":[],"58":["속도"],"60":[],"61":["피해"],"62":["일반"],"63":[],"65":["피해"],"68":["속도"],"71":["일반"],"73":["속도"],"74":["보조"],"76":["보조"],"77":["피해"],"79":["피해","속도"],"81":["속도"],"84":["피해"],"87":["피해"],"88":["속도"],"92":["피해"],"97":["피해","일반"],"103":["일반"],"104":["일반"],"105":["속도"],"112":[],"113":["피해"],"115":["일반"],"116":["속도"],"129":["피해"],"133":["피해"],"134":["피해"],"136":["피해"],"138":[],"141":[],"149":["보조"],"150":["일반"],"151":["일반"],"152":[],"154":["일반","피해"],"156":["피해","보조"],"170":["일반"],"180":[],"181":["피해"],"187":["속도","피해"],"194":["보조"],"195":["속도","피해"],"205":["일반"],"206":["일반"],"211":["피해"],"214":["피해"],"225":["피해"],"226":["일반"],"227":["일반"],"232":["피해"],"237":["보조"],"238":["보조"],"243":["보조"],"301":[],"305":["속도"],"308":["속도"],"310":["보조"],"311":["피해"],"313":[],"317":["보조"],"1001":["피해"],"1002":["속도","보조"],"1004":["일반"],"1005":[],"1006":["피해","보조"],"1007":["피해"],"1011":[],"1013":[],"1015":["피해"],"1018":[],"1019":["속도"],"1020":[],"1022":["속도"],"1025":["피해"],"1026":["피해"],"1027":["피해"],"1028":["보조","피해"],"1029":["피해","보조"],"1030":["속도"],"1034":["보조"],"1036":["피해"],"1037":["보조"],"1038":["피해","보조"],"1041":["피해"],"1044":["보조"],"1045":["피해","속도"],"1046":["피해"],"1047":["피해"],"1048":["피해"],"1051":["피해"],"1053":["일반"],"1054":["피해"],"1056":[],"1057":[],"1058":["속도"],"1060":[],"1061":["피해"],"1062":["일반"],"1063":[],"1067":[],"1068":["속도"],"1071":["일반"],"1072":["피해"],"1073":["속도"],"1074":["보조"],"1076":["보조"],"1077":["피해"],"1079":["피해","속도"],"1080":[],"1081":["속도"],"1084":["피해"],"1087":["피해"],"1088":["속도"],"1092":["피해"],"1095":["보조"],"1097":["피해","일반"],"1098":["속도"],"1103":["일반"],"1104":["일반"],"1105":["속도"],"1112":[],"1113":["피해"],"1115":["일반"],"1116":["속도"],"1118":[],"1129":["피해"],"1133":["피해"],"1134":["피해"],"1136":["피해"],"1138":[],"1141":[],"1149":["보조"],"1150":["일반"],"1151":["일반"],"1152":[],"1154":["일반","피해"],"1156":["피해","보조"],"1170":["일반"],"1180":[],"1181":["피해"],"1187":["속도","피해"],"1194":["보조"],"1195":["속도","피해"],"1204":["보조"],"1205":["일반"],"1206":["일반"],"1211":["피해"],"1214":["피해"],"1225":["피해"],"1237":["보조"],"1238":["보조"],"1243":["보조"],"1301":[],"1305":["속도"],"1308":["속도","피해"],"1310":["보조"],"1311":["피해"],"1314":["피해"],"1315":[],"1318":["보조"],"1319":["피해"],"1320":["피해"],"1322":["피해"],"1323":["피해"],"1324":["보조"],"1325":["피해"],"1326":["보조"],"1328":["피해"],"1329":["보조"],"1331":["보조"],"1332":["일반"],"1333":["속도"],"1335":["보조"],"1336":["피해"],"1337":["보조"],"1343":["속도"],"1344":["피해"],"1347":[],"1348":["일반"],"1349":["보조"],"1353":[],"1358":["보조"],"1361":["피해"],"1373":["보조","속도"],"1375":[],"1379":["보조"],"1384":["보조"],"1386":["일반"],"1388":["보조"],"1389":["보조"],"1390":["피해"],"1392":[],"1401":["보조"],"1402":["일반"],"1403":["일반"],"1404":["일반"],"1413":["보조"],"1415":["피해"],"1416":["피해"],"1420":["보조"],"1421":[],"1996":["피해"],"2004":["일반"],"2005":["피해"],"2009":["일반"],"2010":["피해"],"2016":["일반"],"2018":["일반"],"2026":["속도"],"2032":["피해"],"2043":[],"2054":["피해"],"2055":["피해"],"2062":["피해"],"2064":["일반"],"2065":["일반"],"2072":["피해"],"2073":[],"2076":["피해"],"2077":["보조"],"2078":["피해"],"2080":["보조"],"2083":["피해"],"2087":["보조"],"2088":["보조"],"2091":["피해"],"2096":["피해"],"2098":["보조"],"2099":["피해","보조"],"2100":["보조"],"2102":["피해"],"2103":["피해"],"2104":[],"2107":["피해"],"2109":["피해","보조"],"2111":["피해"],"2115":[],"2116":["피해"],"2119":["보조"],"2123":["보조"],"2125":["속도"],"2126":["보조"],"2127":["보조"],"2129":[],"2131":[],"2132":[],"2133":["피해"],"2135":["피해","속도"],"2136":["피해"],"2138":[],"2139":["피해"],"2140":["피해"],"2141":["피해"],"2143":["피해"],"2144":[],"2157":["보조"],"3004":["피해"],"3016":["피해"],"3018":["피해"],"3025":["속도"],"3036":["피해"],"3039":["보조"],"3048":["피해"],"3049":["피해"],"3051":[],"3052":["피해"],"3053":["보조"],"3055":["보조"],"3058":["속도"],"3059":["피해"],"3060":[],"3063":["피해"],"3071":["보조","피해"],"3075":["피해","보조"],"3078":["피해","보조"],"3079":["보조"],"3081":["일반"],"3085":["피해"],"3086":["보조","피해"],"3088":["피해"],"3094":["피해"],"3116":["피해"],"3118":["보조"],"3121":["보조"],"3123":["피해"],"3129":["피해"],"3131":[],"3132":["일반"],"3134":[],"3149":[],"3150":["피해"],"3159":[],"3163":["피해"],"3170":[],"3171":[],"3172":[],"3173":[],"3176":[],"3262":["피해"],"3263":[],"3264":[],"3265":[],"12317":["보조"]};
const publicAugmentRates={"1001":20.46,"1002":9.91,"1004":31.48,"1005":2.53,"1006":11.42,"1007":48.05,"1011":12.81,"1013":18.42,"1015":9.55,"1018":9.5,"1019":16.92,"1020":11.01,"1022":27.26,"1025":19.84,"1026":6.56,"1028":18.56,"1029":39.58,"1030":45.48,"1036":9.73,"1037":5.08,"1038":26.64,"1041":36.27,"1044":19.54,"1045":21.93,"1046":13.34,"1047":12.86,"1048":59.84,"1051":6.7,"1053":36.84,"1054":11.57,"1056":15.72,"1057":3.13,"1058":32.29,"1060":14.42,"1061":2.41,"1062":9.03,"1063":7.37,"1067":2.5,"1068":53.66,"1071":26.91,"1072":3.08,"1073":22.38,"1074":8.53,"1076":4.17,"1077":29.95,"1079":12.8,"1080":18.04,"1081":11.34,"1084":23.2,"1087":14.35,"1088":21.2,"1092":25.81,"1095":2.18,"1097":27.53,"1098":15.41,"1103":24.94,"1104":5.66,"1105":25.19,"1112":17.21,"1113":22.78,"1115":20.17,"1118":2.96,"1129":17.84,"1133":21.89,"1134":16.3,"1136":12.59,"1138":34.01,"1141":3.15,"1149":4.07,"1150":15.27,"1151":18.4,"1152":24.64,"1154":15.21,"1156":19.64,"1170":19.56,"1180":8.53,"1181":24.98,"1187":0.41,"1194":12.24,"1195":28.48,"1204":6.28,"1205":37.59,"1206":21.33,"1211":18.15,"1214":15.76,"1225":25.96,"1238":57.39,"1243":29.9,"1301":7.48,"1305":21.73,"1308":8.48,"1310":27.72,"1311":9.58,"1314":2.82,"1315":11.11,"1318":19.23,"1319":12.59,"1320":29.45,"1322":14.63,"1323":9.29,"1324":3.39,"1325":4.65,"1326":13.6,"1328":19.35,"1329":26.68,"1331":1.5,"1332":8.92,"1333":31.3,"1335":7.15,"1336":32.5,"1337":3.88,"1344":22,"1347":2.58,"1348":0.38,"1349":22.9,"1353":33.86,"1358":8.73,"1361":9.18,"1373":49.46,"1375":7.63,"1384":21.83,"1386":2.18,"1388":35.95,"1389":4.76,"1390":26.28,"1392":7.45,"1401":11.59,"1402":7.54,"1403":13.12,"1404":7.53,"1413":5.63,"1415":31.36,"1416":14.88,"1420":3.59,"1421":2.54,"1996":12.07,"2004":3.27,"2005":15.31,"2009":29.67,"2010":13.02,"2016":12.53,"2018":40.18,"2026":8.21,"2032":4.32,"2043":5.19,"2054":5.11,"2055":6.89,"2062":8.33,"2064":6.42,"2065":1.71,"2072":9.33,"2073":14.38,"2076":7.59,"2077":16.9,"2078":6.05,"2083":40.93,"2087":39.82,"2088":9.02,"2091":16.74,"2096":12.05,"2098":6.87,"2099":13.6,"2100":21.58,"2102":11.89,"2103":13.58,"2104":4.36,"2107":5.43,"2111":7.87,"2115":4.45,"2116":19.88,"2119":2.45,"2123":15.66,"2125":6.74,"2127":30.34,"2129":3.93,"2131":5.56,"2132":35.99,"2133":2.11,"2135":4.96,"2136":6.93,"2138":4.05,"2139":5.79,"2141":17.51,"2144":6.47,"2157":23.8,"3004":16.76,"3016":8.08,"3018":27.15,"3025":2.15,"3036":8.6,"3039":12.85,"3048":12.62,"3049":18.72,"3051":11.43,"3052":8,"3053":2.46,"3055":43.13,"3058":8.24,"3059":17.68,"3060":25.2,"3063":9.98,"3071":6.29,"3075":9.09,"3078":46.05,"3079":5.2,"3081":52.1,"3085":14.52,"3086":55.4,"3088":22.39,"3094":20.04,"3116":34.46,"3118":30.77,"3121":7.22,"3123":30.2,"3129":15.43,"3131":37.42,"3132":14.65,"3134":17.07,"3149":1.73,"3150":30.4,"3159":11.01,"3163":7.09,"3262":9.92,"3263":23.96,"3264":12.99,"3265":16.92,"12317":20.17};
const augmentDescriptions={"보석 건틀릿":"스킬 피해에도 치명타가 적용되어 스킬 위주의 빌드에서 치명타를 활용할 수 있습니다.","신비한 주먹":"기본 공격의 적중 효과로 스킬 재사용 대기시간을 줄입니다.","환영 무기":"피해를 주는 스킬에 적중 효과를 연결합니다. 대상별 발동 제한이 있습니다.","노련한 저격수":"멀리서 적 챔피언에게 적중한 스킬을 더 자주 사용할 수 있게 합니다.","탱크 엔진":"처치 관여로 체력과 크기 중첩을 쌓습니다. 사망하면 중첩 일부를 잃습니다.","거인":"체력과 챔피언 크기를 키웁니다.","유레카":"주문력이 높을수록 스킬 가속을 더 얻습니다.","전환: 골드":"무작위 골드 등급 증강을 추가로 얻습니다.","전환: 프리즘":"무작위 프리즘 등급 증강을 추가로 얻습니다."};
const championSlugs={"애쉬":"ashe","티모":"teemo","케이틀린":"caitlyn","탐 켄치":"tahmkench","루시안":"lucian","이즈리얼":"ezreal","미스 포츈":"missfortune","카이사":"kaisa","진":"jhin","트위스티드 페이트":"twistedfate","스몰더":"smolder","야스오":"yasuo","카서스":"karthus","그레이브즈":"graves","브랜드":"brand","아우렐리온 솔":"aurelionsol","마스터 이":"masteryi","갱플랭크":"gangplank","세트":"sett","모르가나":"morgana","라이즈":"ryze","말파이트":"malphite","샤코":"shaco","제이스":"jayce","요네":"yone","베인":"vayne","신 짜오":"xinzhao","트런들":"trundle","스웨인":"swain","징크스":"jinx","에코":"ekko","헤카림":"hecarim","드레이븐":"draven","바루스":"varus","자르반 4세":"jarvaniv","문도 박사":"drmundo","사일러스":"sylas","코르키":"corki","제드":"zed","피즈":"fizz","세나":"senna","트위치":"twitch","릴리아":"lillia","카타리나":"katarina","케인":"kayn","피오라":"fiora","마오카이":"maokai","트린다미어":"tryndamere","쓰레쉬":"thresh","세라핀":"seraphine","니달리":"nidalee","리 신":"leesin","초가스":"chogath","다리우스":"darius","블리츠크랭크":"blitzcrank","블라디미르":"vladimir","볼리베어":"volibear","제라스":"xerath","베이가":"veigar","모데카이저":"mordekaiser","신지드":"singed","트리스타나":"tristana","케일":"kayle","럭스":"lux","멜":"mel","아트록스":"aatrox","가렌":"garen","판테온":"pantheon","오로라":"aurora","아리":"ahri","직스":"ziggs","카직스":"khazix","신드라":"syndra","렝가":"rengar","알리스타":"alistar","잭스":"jax","유나라":"yunara","빅토르":"viktor","럼블":"rumble","말자하":"malzahar","오공":"monkeyking","갈리오":"galio","파이크":"pyke","노틸러스":"nautilus","그라가스":"gragas","비에고":"viego","나서스":"nasus","벨코즈":"velkoz","시비르":"sivir","탈론":"talon","그웬":"gwen","소나":"sona","벨베스":"belveth","암베사":"ambessa","우디르":"udyr","사이온":"sion","질리언":"zilean","자이라":"zyra","흐웨이":"hwei","사미라":"samira","레오나":"leona","로크":"locke","자야":"xayah","코그모":"kogmaw","아펠리오스":"aphelios","쉔":"shen","아무무":"amumu","레넥톤":"renekton","쉬바나":"shyvana","오른":"ornn","이렐리아":"irelia","오리아나":"orianna","나르":"gnar","아칼리":"akali","피들스틱":"fiddlesticks","녹턴":"nocturne","자헨":"zaahen","나피리":"naafiri","소라카":"soraka","킨드레드":"kindred","카르마":"karma","바이":"vi","일라오이":"illaoi","키아나":"qiyana","다이애나":"diana","뽀삐":"poppy","렐":"rell","하이머딩거":"heimerdinger","카사딘":"kassadin","르블랑":"leblanc","유미":"yuumi","탈리야":"taliyah","우르곳":"urgot","리븐":"riven","아크샨":"akshan","세주아니":"sejuani","조이":"zoe","아지르":"azir","리산드라":"lissandra","니코":"neeko","카밀":"camille","브라이어":"briar","누누와 윌럼프":"nunu","스카너":"skarner","칼리스타":"kalista","애니":"annie","잔나":"janna","워윅":"warwick","벡스":"vex","애니비아":"anivia","밀리오":"milio","케넨":"kennen","크산테":"ksante","카시오페아":"cassiopeia","브라움":"braum","퀸":"quinn","제리":"zeri","올라프":"olaf","레나타 글라스크":"renata","나미":"nami","람머스":"rammus","자크":"zac","룰루":"lulu","엘리스":"elise","닐라":"nilah","이블린":"evelynn","라칸":"rakan","타릭":"taric","바드":"bard","클레드":"kled","렉사이":"reksai","아이번":"ivern","요릭":"yorick"};
function sourceCredit(label,url){
  if(!url)return element('span',label,'source-credit');
  const link=element('a',label,'source-credit');link.href=url;link.target='_blank';link.rel='noopener noreferrer';return link;
}
function renderSources(championId){
  const links=byId('source-links');
  links.replaceChildren(
    sourceCredit('공개 선택률: ARAM Mayhem · CC BY 4.0','https://arammayhem.com/data/'),
    sourceCredit('참고 자료: 증바GG 예능 증강','https://jeungba.gg/augments/fun/'),
    sourceCredit('증바GG 증강 시너지','https://jeungba.gg/combos/'),
    sourceCredit('ARAM Mayhem 콤보','https://arammayhem.com/ko-kr/combo/'),
    sourceCredit('라이엇 26.23 패치 노트','https://www.leagueoflegends.com/ko-kr/news/game-updates/league-of-legends-patch-26-23-notes/')
  );
  const slug=championSlugs[byId('champion-filter').value];
  if(slug)links.append(sourceCredit('증바GG 챔피언 등급별 순위','https://jeungba.gg/champions/'+slug+'/'));
  links.append(sourceCredit('증강 아이콘·등급: CommunityDragon'));
  if(championId)links.append(sourceCredit('ARAMGG 챔피언 통계','https://aramgg.com/ko/champion-stats/'+encodeURIComponent(championId)));
}
function augmentIcon(name,key=augmentAliases[name]){
  const position=augmentCatalog[key]?.[3];
  if(!position)return null;
  const icon=element('span','','augment-icon');
  icon.setAttribute('aria-hidden','true');
  icon.style.setProperty('--icon-x',String(-position[0]));
  icon.style.setProperty('--icon-y',String(-position[1]));
  return icon;
}
function augmentChip(name,id=augmentAliases[name]){
  const entry=augmentCatalog[id];
  const chip=element(entry?'button':'span','','combo-chip');
  const icon=augmentIcon(name,id);
  if(icon){chip.className+=' has-icon';chip.append(icon);}
  chip.append(element('span',name,'chip-label'));
  if(Array.from(String(name)).length>=12)chip.classList.add('chip-long');
  if(entry){
    chip.type='button';
    chip.className+=' augment-trigger';
    chip.onclick=()=>showAugment(id);
  }
  return chip;
}
function showAugment(id){
  const entry=augmentCatalog[id];
  if(!entry)return;
  const [name,rarity]=entry;
  const dialog=byId('augment-detail');
  const head=byId('augment-head');
  const body=byId('augment-body');
  const icon=augmentIcon(name,id);
  const title=element('h2',name);
  title.id='augment-title';
  head.replaceChildren();
  if(icon)head.append(icon);
  head.append(title);
  const rarityNames={silver:'실버',gold:'골드',prismatic:'프리즘'};
  body.replaceChildren(element('p',[rarityNames[rarity],...(augmentTags[id]||[])].join(' · '),'detail-meta'));
  if(augmentDescriptions[name])body.append(element('p',augmentDescriptions[name]));
  if(publicAugmentRates[id]!==undefined)body.append(element('p','26.23 커뮤니티 전체 표본 선택률 '+publicAugmentRates[id].toFixed(1)+'%'));
  const accountGames=games.filter(game=>publicModes.has(byId('mode').value)||!player||game.player===player);
  const chosen=accountGames.filter(game=>game.augments.some(name=>String(augmentAliases[name])===String(id)));
  const champions=new Map();
  for(const game of chosen)champions.set(game.champion,(champions.get(game.champion)||0)+1);
  const most=[...champions].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko')).slice(0,5);
  body.append(element('h3','등록 전적 · '+chosen.length+' / '+accountGames.length+'경기'),element('p',chosen.length?winLine(chosen.filter(g=>g.win).length,chosen.length):'관측 없음'));
  if(most.length){
    const picks=element('div','','combo-parts');
    for(const [champion,count] of most){
      const chip=element('span','','combo-chip has-icon');
      const portrait=gameIcon('c'+championIds[champion]);
      if(portrait)chip.append(portrait);
      chip.append(champion+' '+count+'회');
      picks.append(chip);
    }
    body.append(picks);
  }
  const co=new Map();for(const g of chosen)for(const n of new Set(g.augments)){if(String(augmentAliases[n])===String(id))continue;co.set(n,(co.get(n)||0)+1);}
  if(co.size){body.append(element('h3','함께 관측된 증강'));const chips=element('div','','combo-parts');for(const [n,count] of [...co].sort((a,b)=>b[1]-a[1]).slice(0,8))chips.append(element('span',n+' '+count+'회','combo-chip'));body.append(chips);}
  const itemCounts=new Map();for(const g of chosen){const unique=new Map(g.items);for(const [key,n] of unique)itemCounts.set(key,{name:n,count:(itemCounts.get(key)?.count||0)+1});}
  if(itemCounts.size){body.append(element('h3','함께 장착한 최종 아이템 (관측)'));const itemRows=element('div','','feature-list');for(const [key,x] of [...itemCounts].sort((a,b)=>b[1].count-a[1].count).slice(0,6)){const row=element('div','','feature-row'),label=element('span',x.name);const icon=gameIcon('i'+key);if(icon)row.append(icon);row.append(label,element('span',x.count+'회'));itemRows.append(row);}body.append(itemRows);}
  body.append(sourceCredit('랭킹 데이터 출처','https://arammayhem.com/data/'));
  dialog.showModal();
}
function renderTiers(records,search,catalogMode=false){
  const guide=byId('guide');
  guide.replaceChildren();
  byId('note').textContent=catalogMode?'26.23 전체 증강 · ARAM Mayhem 공개 표본의 선택률순입니다. 아이콘이나 이름을 눌러 상세를 열 수 있습니다.':records.length?'선택 원판 전적 기준 · 선택 횟수순 · 0회는 이 표본에서 고르지 않은 증강입니다.':'이 챔피언의 선택 원판 전적이 없어 선택 순위를 집계할 수 없습니다. 26.23 증강 목록과 아이콘을 표시합니다.';
  const counts=new Map();
  for(const game of records){
    for(const id of new Set(game.augments.filter(isCurrentAugment).map(name=>augmentAliases[name])))counts.set(id,(counts.get(id)||0)+1);
  }
  const seen=new Set();
  const score=id=>catalogMode?(publicAugmentRates[id]??-1):(counts.get(Number(id))||0);
  const entries=Object.entries(augmentCatalog).sort(([a],[b])=>score(b)-score(a));
  for(const [rarity,label] of [['silver','실버'],['gold','골드'],['prismatic','프리즘']]){
    const card=element('article','','guide-card tier-card tier-'+rarity);
    const matching=entries.filter(([id,[name,grade,active]])=>{
      if(grade!==rarity||!active||seen.has(rarity+name))return false;
      seen.add(rarity+name);
      return lookupText(name,search);
    }).sort(([a,[an]],[b,[bn]])=>score(b)-score(a)||an.localeCompare(bn,'ko'));
    card.append(element('h4',label+' · '+matching.length+'개'));
    const show=(items,start)=>{
      const list=element('ol','','tier-list');
      for(const [index,[id,[name]]] of items.entries()){
        const count=counts.get(Number(id))||0;
        const row=element('li');
        const rank=score(id)>0?String(start+index+1):'–';
        const value=catalogMode?(publicAugmentRates[id]===undefined?'—':publicAugmentRates[id].toFixed(1)+'%'):records.length?count+'회':'—';
        row.append(element('span',rank,'tier-rank'),augmentChip(name,id),element('span',value,'tier-picks'));
        list.append(row);
      }
      return list;
    };
    if(matching.length)card.append(show(matching.slice(0,8),0));
    else card.append(element('p','검색 결과가 없습니다.'));
    if(matching.length>8){
      const all=element('details');
      all.append(element('summary','나머지 '+(matching.length-8)+'개 보기'),show(matching.slice(8),8));
      card.append(all);
    }
    guide.append(card);
  }
}
function renderIdeas(records,search){
  const panel=byId('guide');
  panel.replaceChildren();
  const directory=element('article','','guide-card guide-card--wide fun-index');
  directory.append(element('h4','증강으로 도파민 조합 찾기'));
  const categoryLinks=element('div','','fun-categories');
  for(const name of ['장갑 충격','벌이다!!!','신비한 주먹','환영 무기','붐 앤 베이스','검을 뽑아라','보석 건틀릿','운명의 무기']){
    const button=element('button',name);
    button.type='button';
    button.onclick=()=>{byId('query').value=name;ideaPage=1;resetPage();};
    categoryLinks.append(button);
  }
  const clear=element('button','전체 조합');
  clear.type='button';
  clear.onclick=()=>{byId('query').value='';ideaPage=1;resetPage();};
  categoryLinks.append(clear);
  directory.append(categoryLinks);
  panel.append(directory);
  byId('note').textContent='26.23 출처에서 확인한 '+comboIdeas.length+'개 예시입니다. 선택 원판 전적의 관측 횟수를 함께 표시합니다.';
  const ideas=comboIdeas.filter(idea=>[idea.champion,idea.name,...idea.augments].some(value=>searchKey(value).includes(search)));
  if(!ideas.length)panel.append(element('p','일치하는 조합이 없습니다.'));
  for(const idea of ideas){
    const card=element('article','','guide-card');
    card.append(element('h4',idea.champion+' · '+idea.name));
    const chips=element('div','','combo-parts');
    for(const augment of idea.augments)chips.append(augmentChip(augment));
    const sample=records.filter(game=>game.champion===idea.champion);
    const observed=sample.filter(game=>idea.augments.every(name=>game.augments.includes(name)));
    card.append(chips);
    if(idea.play)card.append(element('p',idea.play));
    card.append(element('p',sample.length?'선택 원판 전적 '+observed.length+' / '+sample.length+'경기':'선택 원판 전적에 해당 챔피언 경기 없음'),sourceCredit(idea.source,idea.url));
    panel.append(card);
  }
  renderLicensedIdeas(records,search);
}
function renderGuide(records,search){
  const guide=byId('guide');
  guide.replaceChildren();
  const note=byId('note');
  if(!records.length){
    note.textContent='선택한 챔피언의 등록 경기가 없습니다. 공개 공략과 역할별 첫템 기준을 아래에서 볼 수 있습니다.';
    return;
  }
  const wins=records.filter(game=>game.win).length;
  note.textContent='선택 원판 전적 · '+records.length+'경기 · '+wins+'승 '+(records.length-wins)+'패. 같은 경기에서 고른 조합을 사용 횟수순으로 표시합니다.'+(records.length<10?' 표본이 10경기 미만입니다.':'');
  for(const [title,mode,limit,size] of [
    ['자주 고른 증강','augment',4,2],
    ['자주 장착한 아이템','item',4,2],
    ['함께 고른 증강 2개','set',3,2],
    ['함께 고른 증강 3개','set',3,3],
    ['함께 고른 증강 4개','set',3,4],
    ['함께 장착한 아이템 2개','item-pairs',3,2],
    ['함께 나온 증강 × 아이템','mixed',3,2],
    ['전체 증강 × 최종 빌드','full-mixed',2,2]
  ]){
    const card=element('article','','guide-card');
    if(mode==='full-mixed')card.classList.add('guide-card--wide');
    card.append(element('h4',title));
    const ranked=rankedEntries(records,mode,true,[size]);
    const entries=ranked.filter(entry=>entry.parts.some(part=>searchKey(part).includes(search)||(search&&championInitials(part).normalize('NFKC').includes(search.normalize('NFKC'))))).slice(0,limit);
    if(!entries.length)card.append(element('p','표시할 결과가 없습니다.'));
    const list=element('ol');
    for(const entry of entries){
      const li=element('li');
      const value=element('span','','guide-value');
      if(entry.recipeId){
        const icon=gameIcon('i'+entry.recipeId);
        if(icon)value.append(icon);
      }
      const parts=['item','item-pairs','mixed','full-mixed'].includes(mode)?entry.parts.slice(1):entry.parts;
      for(const [index,part] of parts.entries()){
        const id=entry.itemIds?.[index];
        const icon=id&&mode!=='item'?gameIcon('i'+id):mode!=='item'?augmentIcon(part):null;
        const chip=!id&&augmentAliases[part]?augmentChip(part):element('span',part,'combo-chip');
        if(icon){
          chip.className+=' has-icon';
          chip.replaceChildren(icon,part);
        }
        value.append(chip);
      }
      const share=100*entry.count/records.length;
      const usage=element('div','','guide-usage');
      const meter=element('span','','guide-meter');
      const fill=element('span');
      fill.style.width=share+'%';
      meter.append(fill);
      meter.setAttribute('aria-hidden','true');
      usage.append(element('span',entry.count+' / '+records.length+'경기 · '+Math.round(share)+'%','guide-count'),meter);
      li.append(value,usage);
      list.append(li);
    }
    if(entries.length)card.append(list);
    if(['item-pairs','mixed','full-mixed'].includes(mode)){
      const open=element('button','전체 보기','open-combos');
      open.type='button';
      open.onclick=()=>{byId('mode').value=mode;resetPage();};
      card.append(open);
    }
    guide.append(card);
  }
}

const byChampionCombos=new Map();
for(const row of licensedCombos){
  if(!byChampionCombos.has(row[0]))byChampionCombos.set(row[0],[]);
  byChampionCombos.get(row[0]).push(row);
}
const comboTypes={god:'고점',strong:'실전',entertainment:'예능',blackTech:'특수 빌드',trap:'주의',bug:'버그 사례'};
const roleOptions={
 Mage:['주문력·마법 관통',[['그림자불꽃','적의 마법 저항력이 낮고 폭딜을 노릴 때'],['공허의 지팡이','마법 저항력을 쌓는 적을 상대할 때'],['라바돈의 죽음모자','마나 문제가 없고 주문력 계수를 크게 쓰는 빌드']]],
 Marksman:['치명타·적중 효과',[['무한의 대검','치명타 피해가 핵심일 때'],['도미닉 경의 인사','방어력을 쌓는 적이 많을 때'],['몰락한 왕의 검','평타 적중 효과와 체력이 높은 적을 상대할 때'],['경계','적중 효과와 공격 속도가 중요한 빌드']]],
 Assassin:['물리 폭딜',[['독사의 송곳니','보호막을 자주 얻는 적이 많을 때'],['징수의 총','치명타와 물리 관통을 함께 활용할 때']]],
 Tank:['전방 생존',[['해신 작쇼','물리와 마법 피해를 모두 버텨야 할 때'],['강철심장','체력 계수가 있고 근접에서 발동 기회를 잡을 수 있을 때']]],
 Fighter:['지속 교전',[['끝없는 갈망','피해를 주며 버티는 교전에 집중할 때'],['거대한 히드라','체력과 기본 공격을 함께 활용할 때']]],
 Support:['회복·보호막',[['새벽심장','회복과 보호막을 반복해서 줄 때'],['악곡의 왕관','아군을 지원하면서 마나와 생존이 필요할 때']]]
};
function championInitials(value){
  const initials='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  return Array.from(searchKey(value),c=>{
    const n=c.charCodeAt(0)-0xAC00;
    return n>=0&&n<11172?initials[Math.floor(n/588)]:c;
  }).join('');
}
function setupChampionSearch(inputId,listId,names,choose){
  const input=byId(inputId);
  const list=byId(listId);
  let suggestions=[];
  let selected=-1;
  function close(){
    list.hidden=true;
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
    selected=-1;
  }
  function chooseAt(index){
    const name=suggestions[index];
    if(!name)return;
    input.value=name;
    close();
    choose(name);
    if(inputId==='global-champion')byId('champion-context').scrollIntoView({block:'nearest'});
  }
  function move(index){
    selected=Math.max(0,Math.min(index,suggestions.length-1));
    for(const [i,row] of [...list.children].entries())row.setAttribute('aria-selected',String(i===selected));
    const row=list.children[selected];
    if(!row)return;
    input.setAttribute('aria-activedescendant',row.id);
    row.scrollIntoView({block:'nearest'});
  }
  function show(){
    const key=searchKey(input.value);
    const ranked=names().map((name,index)=>{
      const native=searchKey(name);
      const english=searchKey(allChampionData[name]?.[1]||'');
      const initial=championInitials(name);
      const q=key.normalize('NFKC');
      const partial=key.normalize('NFKD');
      const isInitial=/^[ㄱ-ㅎᄀ-ᄒ]+$/.test(key);
      const ic=initial.normalize('NFKC');
      return {name,index,score:!key?0:native===key||english===key||(isInitial&&ic===q)?0:native.normalize('NFKD').startsWith(partial)||english.startsWith(key)||(isInitial&&ic.startsWith(q))?1:native.includes(key)||english.includes(key)||(isInitial&&ic.includes(q))?2:3};
    }).filter(item=>item.score<3).sort((a,b)=>a.score-b.score||a.index-b.index);
    suggestions=ranked.slice(0,9).map(item=>item.name);
    selected=-1;
    input.removeAttribute('aria-activedescendant');
    list.replaceChildren();
    if(!suggestions.length){
      const empty=element('li','일치하는 챔피언이 없습니다.','champion-empty');
      empty.setAttribute('role','option');
      empty.setAttribute('aria-disabled','true');
      list.append(empty);
    }
    suggestions.forEach((name,index)=>{
      const item=element('li','','champion-result');
      item.id=listId+'-'+index;
      item.setAttribute('role','option');
      item.setAttribute('aria-selected','false');
      const icon=gameIcon('c'+allChampionData[name]?.[0]);
      if(icon)item.append(icon);
      item.append(element('span',name));
      item.onpointerdown=event=>{if(event.pointerType==='mouse')event.preventDefault();};
      item.onclick=()=>chooseAt(index);
      list.append(item);
    });
    list.hidden=false;
    input.setAttribute('aria-expanded','true');
  }
  input.onfocus=show;
  input.oninput=show;
  input.oncompositionend=show;
  input.onblur=()=>setTimeout(()=>{if(document.activeElement!==input)close();},160);
  input.onkeydown=event=>{
    if(event.isComposing||event.keyCode===229)return;
    if(event.key==='Escape'&&!list.hidden){event.preventDefault();close();}
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){
      event.preventDefault();
      if(list.hidden)show();
      if(suggestions.length)move(selected<0?(event.key==='ArrowDown'?0:suggestions.length-1):selected+(event.key==='ArrowDown'?1:-1));
    }
    if(event.key==='Enter'&&!list.hidden){
      const exact=indexedChampion(input.value);
      const index=selected>=0?selected:exact&&suggestions.includes(exact)?suggestions.indexOf(exact):suggestions.length===1?0:-1;
      if(index>=0){event.preventDefault();chooseAt(index);}
    }
  };
}
function indexedChampion(name){
  const key=searchKey(name);
  const choices=Object.keys(allChampionData);
  const exact=choices.find(value=>searchKey(value)===key||searchKey(allChampionData[value][1])===key);
  if(exact)return exact;
  if(!/^[ㄱ-ㅎᄀ-ᄒ]+$/.test(key))return;
  const matches=choices.filter(value=>championInitials(value).normalize('NFKC')===key.normalize('NFKC'));
  return matches.length===1?matches[0]:undefined;
}
function openChampion(name,mode='guide'){
  gotoAnalysis(mode);
  byId('query').value='';
  resetPage();
  byId('champion-filter').value=name;
  resetPage();
  navigateTab('guide');
}
// Both single and batch guide collection use exactly the same verified parser.
async function collectChampionGuide(name){
  if(!adminUnlocked)throw Error('관리자 전용 수집입니다.');
  const slug=championSlugs[name];if(!slug)throw Error('챔피언 주소 없음');
  const response=await GuideRank.request(slug);
  const parsed=GuideRank.parseSource(response.html,name,augmentAliases,augmentCatalog);
  const data={source:parsed.source,patch:parsed.patch,champions:{[name]:parsed.rows},fetchedAt:response.fetchedAt||new Date().toISOString(),complete:parsed.complete,items:ItemGuide.parse(response.html)};
  if(!GuideRank.forChampion(data,name,allChampionData[name][0],augmentAliases,augmentCatalog).size)throw Error('일치하는 증강 없음');
  if(!adminUnlocked)throw Error('관리자 세션 종료');
  return {data,changed:GuideRank.remember(name,data,parsed.complete),complete:parsed.complete&&ItemGuide.has(data)};
}
// Public guide: distinguish observed records, catalogue popularity, and editorial builds.
function renderLicensedGuide(name,search=''){
  const root=byId('guide'), data=allChampionData[name]; if(!data)return;
  const local=games.filter(g=>g.champion===name), obs=statsOf(local);
  const slug=championSlugs[name];
  const header=panel(name+' · 챔피언 증강 공략','챔피언별 추천 증강 및 등급을 확인합니다.');
  const links=element('div','','guide-source-actions');
  if(slug)links.append(publicLink('원본 순위','https://jeungba.gg/champions/'+slug+'/'));
  links.append(publicLink('공개 조합 데이터 (CC BY 4.0)','https://arammayhem.com/data/'));
  const credit=element('details','','guide-credit');credit.append(element('summary','공략 정보 및 출처'),links);header.append(credit);root.append(header);
  const tally=new Map();
  for(const g of local){const seen=new Set();for(const n of g.augments){const id=String(augmentAliases[n]??n);if(seen.has(id))continue;seen.add(id);const a=tally.get(id)||{n:0,w:0};a.n++;a.w+=g.win?1:0;tally.set(id,a);}}
  const builds=byChampionCombos.get(name)||[];
  const recommendations=new Map();
  const guide=panel('등급별 추천 증강','추천 등급 S~D · 증강 자체 등급은 프리즘·골드·실버입니다.');guide.classList.add('color-guide');
  const status=element('p','원본 등급 확인 중…','guide-rank-status');guide.append(status);const topPanel=element('section','','guide-top-panel');guide.append(topPanel);
  const filter=selectField([['rank','랭크순 · 선택률 높은 순'],['public','챔피언 선택률 높은 순'],['source','원본 추천 순위'],['name','증강 이름순']],'증강 정렬');
  const scope=selectField([['recommend','원본 등급 전체'],['all','전체 현행 증강'],['local','등록 원판 실전 기록']],'표시 범위');
  const controls=element('div','','controls');controls.append(filter,scope);guide.append(controls);
  const grid=element('div','','guide-rarity-grid');guide.append(grid);root.append(guide);
  let external=null,source=null,sourceState='원본 등급 확인 중…',sourceDetail='';const refreshSource=makeButton('공략 재시도',()=>loadLive(true));refreshSource.hidden=true;controls.prepend(refreshSource);
  function draw(){grid.replaceChildren();controls.hidden=!external&&!adminUnlocked;grid.hidden=!external&&scope.value==='recommend';
    const ranked=external||recommendations;
    status.textContent=external?ranked.size+'개 추천 증강'+sourceDetail:sourceState;topPanel.replaceChildren();if(!external&&scope.value==='recommend')return;const top=[...ranked].filter(([id,r])=>r.top).sort((a,b)=>a[1].top-b[1].top);if(top.length&&scope.value!=='local'){topPanel.append(element('h4',name+' 추천 증강 TOP '+top.length));const topList=element('div','','guide-top-list');for(const [id,r] of top){const n=augmentCatalog[id][0];if(!lookupText(n,search))continue;const row=element('div','','guide-top-row');row.append(element('span',String(r.top),'guide-top-number'),augmentChip(n,id),element('span',r.rank+'랭크','guide-rank-badge rank-'+r.rank));topList.append(row);}topPanel.append(topList);}
    for(const [rarity,label] of [['prismatic','프리즘'],['gold','골드'],['silver','실버']]){
      const card=element('section','','guide-rarity');card.dataset.rarity=rarity;
      const entries=Object.entries(augmentCatalog).filter(([id,[n,r,active]])=>active&&r===rarity&&lookupText(n,search)&&(scope.value==='all'||(scope.value==='local'?tally.has(id):ranked.has(id))));
      entries.sort(([a,[an]],[b,[bn]])=>GuideRank.compare(ranked.get(a),ranked.get(b),filter.value)||an.localeCompare(bn,'ko'));
      card.append(element('h4',label+' · '+entries.length+'개'));const rows=element('div','','guide-augment-rows');
      for(const [index,[id,[n]]] of entries.entries()){const count=tally.get(id),rec=ranked.get(id),r=element('div','','guide-augment-row'),left=element('div','','guide-augment-name'),right=element('div','','guide-augment-metrics');left.append(augmentChip(n,id));
        if(scope.value==='local'){right.append(element('span',count.n+'회 · '+(100*count.n/obs.n).toFixed(1)+'%'),element('small',count.n>=10?'등록 승률 '+(100*count.w/count.n).toFixed(1)+'%':'승률 표본 부족'));}
        else {if(rec){const pos=element('small',(index+1)+'위','guide-source-position');if(rec.position)pos.title='원본 추천 순위 '+rec.position+'위';left.prepend(pos);const badge=element('span',rec.rank==='conditional'?'조건부':rec.rank==='warning'?'주의':rec.rank+'랭크','guide-rank-badge rank-'+rec.rank);right.append(badge);if(rec.note)left.append(element('small',rec.note));if(external){if(rec.pickRate!=null)right.append(element('small','챔피언 선택률 '+rec.pickRate.toFixed(1)+'%'));if(rec.winRate!=null)right.append(element('small','챔피언 승률 '+rec.winRate.toFixed(1)+'%'));if(rec.games!=null)right.append(element('small','표본 '+rec.games.toLocaleString('ko-KR')+'건'));}}else right.append(element('small','추천 등급 미제공'));}
        r.append(left,right);rows.append(r);}
      if(!entries.length)rows.append(element('p',scope.value==='recommend'?'확인된 추천 등급 없음':'해당 증강 없음'));card.append(rows);grid.append(card);
    }
  }
  filter.onchange=scope.onchange=draw;draw();
  function useData(data){const found=GuideRank.forChampion(data,name,allChampionData[name][0],augmentAliases,augmentCatalog);if(found.size){external=found;source=data.source+' · 패치 '+data.patch;sourceDetail=' · 패치 '+data.patch+(data.complete===false?' · 일부 순위 확인':'');draw();}return found.size;}
  async function loadLive(manual=false){
    if(!adminUnlocked||activeMainTab!=='guide'||!slug||!guide.isConnected||globalThis.MayhemLocalAdmin?.isGuideRunning()||globalThis.MayhemLocalAdmin?.isPublishing()||batch)return;
    guideSinglePending++;
    refreshSource.disabled=true;refreshSource.hidden=true;if(!external){sourceState='추천 증강 확인 중…';draw();}
    try{const result=await collectChampionGuide(name);if(result.changed&&adminUnlocked){globalThis.MayhemLocalAdmin?.saveRecords();globalThis.MayhemLocalAdmin?.scheduleGuidePublish();}if(!guide.isConnected)return;useData(GuideRank.cached(name)||result.data);}
    catch(error){if(!guide.isConnected)return;if(!external){sourceState='공략 수집 실패 · '+String(error.message).slice(0,120);draw();refreshSource.hidden=!adminUnlocked;}}
    finally{guideSinglePending--;if(guide.isConnected)refreshSource.disabled=false;}
  }
  const cached=GuideRank.cached(name);if(cached)useData(cached);
  GuideRank.load().then(data=>{if(!guide.isConnected)return;if(!external)useData(data);if(adminUnlocked&&activeMainTab==='guide'&&(!external||GuideRank.stale(name)||!ItemGuide.has(GuideRank.cached(name))))loadLive();else if(!external){sourceState='아직 공개된 추천 증강이 없습니다. 수집·게시 완료 후 자동 표시됩니다.';draw();}}).catch(()=>{if(guide.isConnected&&!external){sourceState='공개 공략 확인 중 · 아직 게시되지 않았습니다.';draw();}});
  const matches=builds.filter(([,a,t])=>!search||a.some(n=>lookupText(n,search))||t.some(n=>lookupText(comboTypes[n]||n,search)));
  const combo=panel('공개 조합 사례 · '+matches.length+'개','ARAM Mayhem 제보 기반이며 승률 순위나 확정 추천이 아닙니다.');
  if(matches.length){const list=element('div','','licensed-grid');for(const row of matches)list.append(licensedCard(row,local));combo.append(list);}else combo.append(element('p',builds.length?'검색 조건에 맞는 조합 없음':'내장 공개 조합 없음 · 증바GG 원본 공략에서 확인하세요.'));
  combo.append(sourceCredit('데이터 출처: arammayhem.com (CC BY 4.0)','https://arammayhem.com/data/'));root.append(combo);
}
function renderItemGuide(name,search,full){
 const root=byId('guide'),card=panel(name+' · 아이템 공략','공개 패치 통계와 등록 원판의 최종 장착 기록을 구분합니다.');card.classList.add('item-guide-panel');root.append(card);
 const content=element('div','','item-guide-content');card.append(content);
 const slug=championSlugs[name];if(slug)card.append(publicLink('전체 원본 아이템 공략 확인','https://jeungba.gg/champions/'+slug+'/'));
 const button=makeButton('아이템 공략 자세히',()=>openChampion(name,'item-guide'));if(!full)card.append(button);
 const iconIds=new Map(games.flatMap(g=>g.items||[]).map(([id,n])=>[n,id]));
 function item(n){const chip=element('span','','combo-chip');const id=iconIds.get(n),icon=id&&gameIcon('i'+id);if(icon)chip.append(icon);chip.append(element('span',n,'chip-label'));return chip;}
 function draw(){content.replaceChildren();const data=GuideRank.cached(name),rows=ItemGuide.has(data)?data.items:[];
  if(rows.length){content.append(element('p','공개 통계 · 패치 '+data.patch+' · '+rows.length+'개 항목'));
   for(const [kind,label] of Object.entries(ItemGuide.kinds)){const list=rows.filter(r=>r.kind===kind&&(!full||r.names.some(n=>lookupText(n,search))));if(!list.length||!full&&!['path','boots'].includes(kind))continue;const section=element('section','','item-guide-section');section.append(element('h4',label));const sorted=[...list].sort((a,b)=>b.rate-a.rate);for(const r of full?sorted:sorted.slice(0,3)){const row=element('div','','item-guide-row'),chips=element('div','','combo-parts');r.names.forEach((n,i)=>{if(i&&kind==='path')chips.append(element('span','›'));chips.append(item(n));});row.append(chips);const metrics=element('div','','item-guide-metrics');if(r.rank)metrics.append(element('span',r.rank+'랭크','guide-rank-badge rank-'+r.rank));metrics.append(element('span',r.rate.toFixed(1)+'%'));row.append(metrics);section.append(row);}content.append(section);}
  }else content.append(element('p','공개 아이템 통계 미게시 · 관리자 공략 갱신 후 표시됩니다.'));
  if(full){const local=games.filter(g=>g.champion===name&&g.items?.length),counts=new Map();for(const g of local)for(const [id,n] of new Map(g.items)){const e=counts.get(id)||{n,count:0,w:0};e.count++;e.w+=g.win?1:0;counts.set(id,e);}const section=element('section','','item-guide-section');section.append(element('h4','등록 전적 · 최종 장착 아이템'),element('p',local.length+'경기 · 구매 순서 아님'));for(const e of [...counts.values()].filter(x=>lookupText(x.n,search)).sort((a,b)=>b.count-a.count)){const row=element('div','','item-guide-row');row.append(item(e.n),element('span',e.count+'회 · '+percent(100*e.count/local.length)));section.append(row);}content.append(section);}
 }
 card.addEventListener('itemupdate',draw);draw();
 if(full&&adminUnlocked){const b=makeButton('현재 챔피언 공략 갱신',async()=>{if(batch||guideSinglePending||MayhemLocalAdmin.isGuideRunning()||MayhemLocalAdmin.isPublishing())return;b.disabled=true;guideSinglePending++;try{await collectChampionGuide(name);MayhemLocalAdmin.saveRecords();MayhemLocalAdmin.scheduleGuidePublish();draw();}catch(e){content.prepend(element('p','수집 실패 · '+e.message));}finally{guideSinglePending--;b.disabled=false;}});card.append(b);}
}
function licensedCard([name,augments,types,url],records=[]){
  const card=element('article','','guide-card licensed-card');
  const heading=element('h4',name);
  const championIcon=gameIcon('c'+allChampionData[name]?.[0]);
  if(championIcon)heading.prepend(championIcon);
  const chips=element('div','','combo-parts');
  for(const augment of augments)chips.append(augmentChip(augment));
  const labels=types.map(type=>comboTypes[type]).filter(Boolean);
  card.append(heading,chips,element('p',labels.join(' · ')||'26.23 조합 사례','build-type'));
  if(records.length){
    const sample=records.filter(game=>game.champion===name);
    if(sample.length){
      const observed=sample.filter(game=>augments.every(augment=>game.augments.some(pick=>pick===augment||(augmentAliases[augment]&&augmentAliases[pick]===augmentAliases[augment])))).length;
      card.append(element('p','등록 전적 '+observed+' / '+sample.length+'경기'));
    }
  }
  card.append(sourceCredit('제보 출처: ARAM Mayhem',url));
  return card;
}
function renderDestiny(records,search){
  const panel=byId('guide');
  panel.replaceChildren();
  const name=byId('champion-filter').value;
  const tags=allChampionData[name]?.[2]||[];
  const allRoles=Object.keys(roleOptions);
  const roles=[...new Set([...tags,...allRoles])].filter(role=>roleOptions[role]);
  const weapon=element('article','','guide-card guide-card--wide');
  weapon.append(element('h4','운명의 무기 · 첫 전설 선택'),augmentChip('운명의 무기'),
    element('p','첫 전설 아이템이 성장 대상으로 고정됩니다. 피해를 입힌 적이 3초 이내에 쓰러지면 성장하므로, 오래 쓸 핵심 아이템을 첫 전설로 고르세요.'),
    element('p','아래의 선택지는 챔피언 역할과 상대 조합에 따른 공략 예시입니다. 등록 경기의 장비 목록은 실제 구매 순서나 강화 대상을 보여주지 않습니다.'));
  panel.append(weapon);
  byId('note').textContent=(name?name+' · ':'')+'챔피언 역할이 맞는 선택지를 먼저 표시합니다.';
  for(const role of roles){
    const [title,recommendations]=roleOptions[role];
    const filtered=recommendations.filter(([item,why])=>!search||searchKey(item+why).includes(search));
    if(!filtered.length)continue;
    const card=element('article','','guide-card');
    card.append(element('h4',title+(tags.includes(role)?' · 챔피언 역할':'')));
    for(const [item,why] of filtered){
      const match=legendaryCatalog.find(([,label])=>label===item);
      const icon=match?gameIcon('i'+match[0]):null;
      const label=element('div','','guide-value');
      if(icon)label.append(icon);
      label.append(item);
      card.append(label,element('p',why,'guide-count'));
    }
    panel.append(card);
  }
  const catalog=element('details','','guide-card guide-card--wide');
  const matched=legendaryCatalog.filter(([,label])=>searchKey(label).includes(search));
  catalog.open=Boolean(search);
  const grid=element('div','','legendary-grid');
  for(const [id,label,cost] of matched){
    const chip=element('span','','combo-chip has-icon');
    const icon=gameIcon('i'+id);
    if(icon)chip.append(icon);
    chip.append(label+(cost?' · '+cost+'골드':''));
    grid.append(chip);
  }
  catalog.append(element('summary','참고 전설 아이템 목록 · '+matched.length+'개'),grid);
  panel.append(catalog);
  const sources=element('article','','guide-card guide-card--wide');
  sources.append(sourceCredit('증바GG 운명의 무기','https://jeungba.gg/augments/weapon-of-destiny/'),element('br'),sourceCredit('역할별 성장 기준 · ARAMGG','https://dtodo.cn/ko/blog/weapon-of-destiny-first-item-guide'));
  panel.append(sources);
}
let ideaPage=1;
const ideasPageSize=18;
function renderLicensedIdeas(records,search){
  const panel=byId('guide');
  const rows=licensedCombos.filter(([name,augments,types])=>[name,...augments,...types.map(type=>comboTypes[type]||type)].some(value=>searchKey(value).includes(search)));
  const total=Math.max(1,Math.ceil(rows.length/ideasPageSize));
  ideaPage=Math.min(ideaPage,total);
  const heading=element('div','','guide-card guide-card--wide');
  heading.append(element('h4','공개 조합 '+rows.length+'개'),element('p','26.23 증강 풀로 확인한 예능·실전 조합'));
  panel.append(heading);
  for(const row of rows.slice((ideaPage-1)*ideasPageSize,ideaPage*ideasPageSize))panel.append(licensedCard(row,records));
  if(total>1){
    const nav=element('div','','sort-switch guide-card--wide');
    for(const [label,step] of [['이전',-1],['다음',1]]){
      const button=element('button',label);
      button.type='button';
      button.disabled=step<0?ideaPage===1:ideaPage===total;
      button.onclick=()=>{ideaPage+=step;render();};
      nav.append(button);
    }
    nav.append(element('span',ideaPage+' / '+total+' 페이지'));
    panel.append(nav);
  }
}
const rankings=new Map();
function rankedEntries(records,mode,pool,sizes=[...selectedSizes]){
  const key=JSON.stringify([mode,pool,mode==='set'?[...sizes].sort():[],records.map(game=>[game.player,game.id])]);
  if(!rankings.has(key)){
    if(rankings.size>=36)rankings.clear();
    rankings.set(key,summarize(records,mode,{sizes,pool}));
  }
  return rankings.get(key);
}
let matchOutcome="all";
function matchEntries(records){
  const partyIndex=MayhemParty.build(profiles,GymRPG.dump().members);
  const detailIndex=MayhemMatch.index(profiles);
  return [...records].sort((a,b)=>Number(b.id)-Number(a.id)).map(game=>({
    player:game.player,win:game.win,game,party:MayhemParty.describe(partyIndex,game),detail:MayhemMatch.resolve(detailIndex,game),
    parts:[game.champion,...game.augments,...game.items.map(item=>item[1])],
    gameItemIds:[null,...game.augments.map(()=>null),...game.items.map(item=>item[0])]
  }));
}
const labParam=new URLSearchParams(location.search).get('lab');
let labSelected=new Set((labParam||'').split('|').filter(n=>Object.values(augmentCatalog).some(a=>a[2]&&a[0]===n)).slice(0,5)),labChampion='',labAccount='';
function renderLab(){
  const root=byId('guide');root.replaceChildren();
  byId('note').textContent='조합 실험실 · 최대 5개 증강을 선택하여 등록 전적에서 실제로 함께 나온 경기와 승률을 확인합니다. 전체 서버 통계 또는 시너지 예측이 아닙니다.';
  const panel=element('section','','lab-panel');
  const controls=element('div','','lab-select');
  const champ=element('select'),account=element('select'),query=element('input');
  champ.setAttribute('aria-label','챔피언 범위');account.setAttribute('aria-label','원판 범위');
  const addOption=(select,value,label)=>{const o=element('option',label);o.value=value;select.append(o);};
  addOption(champ,'','전체 챔피언');addOption(account,'','전체 원판');
  [...new Set(games.map(g=>g.champion))].sort((a,b)=>a.localeCompare(b,'ko')).forEach(n=>addOption(champ,n,n));
  profiles.forEach(p=>addOption(account,p.player,p.player));
  champ.value=labChampion;account.value=labAccount;
  query.type='search';query.placeholder='증강 이름 또는 초성 검색';query.setAttribute('aria-label','증강 이름 또는 초성 검색');
  const rarity=selectField([['','모든 등급'],['silver','실버'],['gold','골드'],['prismatic','프리즘']],'증강 등급');
  const selected=element('div','','lab-choice'),choices=element('div','','lab-choice'),result=element('div','','lab-panel');
  const names=[...new Set(Object.values(augmentCatalog).filter(a=>a[2]).map(a=>a[0]))].sort((a,b)=>a.localeCompare(b,'ko'));
  function update(){
    selected.replaceChildren();choices.replaceChildren();result.replaceChildren();
    for(const name of labSelected){const btn=element('button',name+' ×');btn.type='button';btn.onclick=()=>{labSelected.delete(name);update();};selected.append(btn);}
    if(!labSelected.size)selected.append(element('small','아직 선택하지 않았습니다. (최대 5개)'));
    const term=searchKey(query.value);
    const matches=names.filter(n=>(!rarity.value||augmentCatalog[augmentAliases[n]]?.[1]===rarity.value)&&(searchKey(n).includes(term)||championInitials(n).normalize('NFKC').includes(term.normalize('NFKC'))));
    for(const n of matches.slice(0,40)){
      const btn=element('button',n);btn.type='button';btn.setAttribute('aria-pressed',String(labSelected.has(n)));
      btn.disabled=labSelected.size>=5&&!labSelected.has(n);
      btn.onclick=()=>{if(labSelected.has(n))labSelected.delete(n);else if(labSelected.size<5)labSelected.add(n);update();};choices.append(btn);
    }
    if(matches.length>40)choices.append(element('small','검색으로 나머지 '+(matches.length-40)+'개 증강 찾기'));
    if(!matches.length)choices.append(element('small','일치하는 증강 없음'));
    const base=games.filter(g=>(!labChampion||g.champion===labChampion)&&(!labAccount||g.player===labAccount));
    if(!labSelected.size){result.append(element('h3','분석 대상 '+base.length+'건'),element('p','증강을 선택하세요.'));return;}
    const sample=base.filter(g=>[...labSelected].every(n=>g.augments.includes(n)||g.augments.some(a=>augmentAliases[a]&&augmentAliases[a]===augmentAliases[n])));
    const wins=sample.filter(g=>g.win).length;
    result.append(element('h3','관측 '+sample.length+' / '+base.length+'건'),element('p',sample.length?winLine(wins,sample.length):'등록 표본에서 관측되지 않았습니다. 조합이 불가능하다는 의미는 아닙니다.'),element('small',sample.length<20?'표본 20건 미만 · 승률 해석에 주의하세요.':'등록 원판 표본 기준 · 선택 순서 및 인과관계는 확인하지 않습니다.'));
    // use separate field names to avoid overwriting augment label with count
    const next=names.filter(n=>!labSelected.has(n)).map(name=>({name,...statsOf(sample.filter(g=>g.augments.some(a=>a===name||augmentAliases[a]&&augmentAliases[a]===augmentAliases[name])))})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,10);
    if(next.length){result.append(element('h4','같이 고른 다음 증강 (관측)'));for(const x of next){const row=element('div','','feature-row');row.append(augmentChip(x.name),element('span',x.n+'경기 · '+percent(x.rate)));result.append(row);}}
    for(const game of trainingOrder(sample).slice(0,8))result.append(element('p',game.player+' · '+game.champion+' · '+(game.win?'승리':'패배')+' · 경기 '+game.id));
  }
  champ.onchange=()=>{labChampion=champ.value;update();};account.onchange=()=>{labAccount=account.value;update();};query.oninput=update;
  const clear=element('button','선택 초기화');clear.type='button';clear.onclick=()=>{labSelected.clear();query.value='';update();};
  rarity.onchange=update;
  function randomObserved(size){const base=games.filter(g=>(!labChampion||g.champion===labChampion)&&(!labAccount||g.player===labAccount));const candidates=base.map(g=>[...new Set(g.augments.filter(n=>names.includes(n)))]).filter(a=>a.length>=size);if(!candidates.length){result.replaceChildren(element('p','현재 범위에 '+size+'개 동시 선택 기록이 없습니다.'));return;}const a=candidates[Math.floor(Math.random()*candidates.length)];labSelected=new Set(a.slice(0,size));query.value='';update();}
  const share=makeButton('조합 링크 복사',async()=>{if(!labSelected.size)return;const url=new URL(location.href);url.searchParams.set('lab',[...labSelected].join('|'));url.hash='explore';try{await navigator.clipboard.writeText(url.href);share.textContent='복사 완료';}catch{const link=element('input');link.value=url.href;link.readOnly=true;link.setAttribute('aria-label','공유 링크');result.prepend(link);link.select();}});
  controls.append(champ,account,query,rarity,clear,share,makeButton('랜덤 2개',()=>randomObserved(2)),makeButton('관측 4개',()=>randomObserved(4)),makeButton('관측 5개',()=>randomObserved(5)));
  panel.append(element('h3','증강 조합 테스트 벤치'),controls,selected,choices,result);root.append(panel);update();
}
function gymStatCompare(a,b,mode){
  const pick=b[1].n-a[1].n,win=b[1].w/b[1].n-a[1].w/a[1].n;
  return (mode==='pick'?pick||win:mode==='low'?-win||pick:win||pick)||a[0].localeCompare(b[0],'ko');
}
const gymStatSort={popular:'pick',high:'win',low:'low'};
function renderGymRank(){
  const root=byId('guide');root.replaceChildren();
  byId('note').textContent='등록 원판 전적 기준 · 픽률은 해당 증강을 선택한 경기 / 전체 등록 경기입니다. 동일 경기 내 중복 증강은 한 번만 집계합니다.';
  const stats=new Map();
  for(const game of games)for(const name of new Set(game.augments.map(n=>augmentCatalog[augmentAliases[n]]?.[0]||n))){
    const a=stats.get(name)||{n:0,w:0};a.n++;a.w+=Number(game.win);stats.set(name,a);
  }
  const entries=[...stats],eligible=entries.filter(([,a])=>a.n>=10);
  for(const [key,title,base,defaultMode] of [
    ['popular','실전 인기 증강 TOP 15',entries,'pick'],
    ['high','승률 상위 증강 · 10건 이상',eligible,'win'],
    ['low','중량 주의 증강 · 10건 이상',eligible,'low']
  ]){
    const items=[...base].sort((a,b)=>gymStatCompare(a,b,defaultMode)).slice(0,15);
    const card=element('article','','guide-card');card.append(element('h3',title));
    const sort=selectField([['pick','픽률 높은 순'],['win','승률 높은 순'],['low','승률 낮은 순']],'정렬 · '+title);sort.value=gymStatSort[key];
    sort.style.maxWidth='100%';sort.style.width='100%';
    const list=element('ol','','lab-rank');
    function draw(){list.replaceChildren();for(const [name,a] of [...items].sort((a,b)=>gymStatCompare(a,b,sort.value))){const li=element('li');li.append(augmentChip(name),element('p','픽률 '+percent(games.length?100*a.n/games.length:null)+' · 승률 '+percent(100*a.w/a.n)),element('small',a.w+'승 '+(a.n-a.w)+'패 · '+a.n+'건'));list.append(li);}}
    sort.onchange=()=>{gymStatSort[key]=sort.value;draw();};
    card.append(sort,element('small','선정된 TOP 15 내 정렬'));if(!items.length)card.append(element('p','표본 부족'));
    card.append(list);root.append(card);draw();
  }
}
const newModes=['champ-rank','best','combos','patch','handbook'];
const externalPages={champRank:'https://jeungba.gg/champions/',best:'https://jeungba.gg/augments/best/',combos:'https://jeungba.gg/combos/',lab:'https://jeungba.gg/augments/lab/',patch:'https://jeungba.gg/patch/',handbook:'https://jeungba.gg/guides/',news:'https://jeungba.gg/news/'};
function publicLink(text,url){const a=element('a',text,'resource-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function panel(title,desc){const card=element('article','','guide-card guide-card--wide feature-panel');card.append(element('h3',title));if(desc)card.append(element('p',desc));return card;}
function lookupText(name,q){return !q||searchKey(name).includes(q)||championInitials(name).normalize('NFKC').includes(q.normalize('NFKC'));}
function statsOf(records){return {n:records.length,w:records.filter(g=>g.win).length,rate:records.length?100*records.filter(g=>g.win).length/records.length:null};}
function percent(v){return v===null?'—':v.toFixed(1)+'%';}
function selectField(values,label){const x=element('select');x.setAttribute('aria-label',label);for(const [v,t] of values){const o=element('option',t);o.value=v;x.append(o);}return x;}
function makeButton(t,fn){const b=element('button',t);b.type='button';b.onclick=fn;return b;}
function championButton(name){const b=makeButton(name,()=>openChampion(name));b.className='combo-chip has-icon';const icon=gameIcon('c'+championIds[name]);if(icon)b.prepend(icon);return b;}
function renderChampionRank(search){
 const root=byId('guide'),card=panel('챔피언 원판 티어','등록 원판 전적 기준이며 전체 한국 서버 티어와는 다릅니다. 5경기 미만은 표본 부족으로 표시합니다.');
 const roles={Fighter:'전사',Mage:'마법사',Assassin:'암살자',Marksman:'원거리 딜러',Tank:'탱커',Support:'서포터'};
 const role=selectField([['','모든 역할'],...Object.entries(roles)],'역할군'),sort=selectField([['rate','승률순'],['n','플레이 횟수순'],['name','이름순']],'정렬'),out=element('div','','feature-list');
 const controls=element('div','','controls');controls.append(role,sort);card.append(controls,out,publicLink('전체 서버 챔피언 티어 원본 보기',externalPages.champRank));root.append(card);
 function update(){const names=Object.keys(allChampionData).filter(n=>(!role.value||allChampionData[n][2].includes(role.value))&&lookupText(n,search));
 const rows=names.map(name=>({name,...statsOf(games.filter(g=>g.champion===name))}));
 rows.sort((a,b)=>sort.value==='n'?b.n-a.n:sort.value==='name'?a.name.localeCompare(b.name,'ko'):(b.n>=5)-(a.n>=5)||(b.n>=5?b.rate-a.rate:0)||b.n-a.n);
 out.replaceChildren();for(const x of rows){const row=element('div','','feature-row');const tier=x.n<5?'미집계':x.rate>=65?'S':x.rate>=55?'A':x.rate>=45?'B':'C';row.append(element('b',tier,'tier-label'),championButton(x.name),element('span',x.n+'경기 · '+percent(x.rate)));out.append(row);}
 if(!rows.length)out.append(element('p','검색 결과 없음'));}
 role.onchange=sort.onchange=update;update();
}
function renderBest(search){
 const root=byId('guide'),card=panel('추천 · 주의 증강','ARAM Mayhem 공개 제보 분류를 집계한 수치입니다. 전체 서버의 승률 티어가 아닙니다.');
 const filter=selectField([['god','고점 추천'],['strong','실전 추천'],['trap','주의 사례']],'추천 분류'),out=element('div','','feature-list');card.append(filter,out,publicLink('전체 서버 사기 증강 원본 보기',externalPages.best));root.append(card);
 function update(){const counts=new Map();for(const [champ,augments,types] of licensedCombos){if(!types.includes(filter.value))continue;for(const n of augments){if(!counts.has(n))counts.set(n,new Set());counts.get(n).add(champ);}}
 out.replaceChildren();for(const [n,set] of [...counts].filter(([n])=>lookupText(n,search)).sort((a,b)=>b[1].size-a[1].size||a[0].localeCompare(b[0],'ko'))){const row=element('div','','feature-row');const cs=element('div','','combo-parts');[...set].slice(0,5).forEach(c=>cs.append(championButton(c)));row.append(augmentChip(n),element('span',set.size+'챔피언 제보'),cs);out.append(row);}if(!out.children.length)out.append(element('p','해당 자료 없음'));}
 filter.onchange=update;update();
}
function renderComboAtlas(search){
 const root=byId('guide'),card=panel('실전 증강 조합','등록 전적에서 함께 선택한 증강 3개 이상를 기준으로 집계합니다. 적은 표본은 강력한 시너지의 근거가 아닙니다.');
 const map=new Map();for(const g of games){const names=[...new Set(g.augments.map(n=>augmentCatalog[augmentAliases[n]]?.[0]||n))].sort();for(let size=3;size<=names.length;size++)for(const pair of augmentSets(names,size)){const id=JSON.stringify(pair);const e=map.get(id)||{pair,records:[]};e.records.push(g);map.set(id,e);}}
 const rows=[...map.values()].filter(x=>x.pair.some(n=>lookupText(n,search))).map(x=>({...x,...statsOf(x.records)})).sort((a,b)=>b.n-a.n||b.rate-a.rate);
 const out=element('div','','feature-list');for(const x of rows.slice(0,60)){const row=element('div','','feature-row');const chips=element('div','','combo-parts');x.pair.forEach(n=>chips.append(augmentChip(n)));row.append(chips,element('span',x.n+'경기 · '+percent(x.rate)));out.append(row);}card.append(out,publicLink('공개 시너지 조합 원본 보기',externalPages.combos));root.append(card);
 const examples=panel('공개 추천 조합','허용된 기존 ARAM Mayhem 제보 사례 · 챔피언별 공략에서 전체 확인');
 const picks=licensedCombos.filter(x=>x[1].length>=3&&x[2].some(t=>t==='god'||t==='strong')&&(lookupText(x[0],search)||x[1].some(n=>lookupText(n,search))));const grid=element('div','','licensed-grid');
 picks.slice(0,24).forEach(r=>grid.append(licensedCard(r,games)));examples.append(grid,element('p',picks.length+'개 사례 중 최대 24개 표시'));root.append(examples);
}
const officialPatch='https://www.leagueoflegends.com/ko-kr/news/game-updates/';
function renderPatch(){const root=byId('guide');const card=panel('26.23 패치 · 아수라장','라이엇 공식 패치 노트 기반 요약 · 현재 내장 데이터 기준');
 for(const [n,d] of [['요새화','방어력 강화'],['신비한 방호','마법 저항력 강화'],['점액 천지','주변 마법 피해와 회복 방울'],['더욱 굳건한 태세','낮은 체력에서 방어 효과 강화']]){const row=element('div','','feature-row');row.append(augmentChip(n),element('span',d));card.append(row);}
 card.append(element('p','신규 헤드라이너: 아케이드, 연미복, 망자의 환영, 마에스트로. 포탑 방패 추가 및 증강 밸런스 변경.'),publicLink('라이엇 26.23 원문',officialPatch+'league-of-legends-patch-26-23-notes/'));root.append(card);
 const archive=panel('이전 패치','패치별 전체 내용은 공식 원문 참조');for(const p of ['26-22','26-21','26-20','26-19','26-18'])archive.append(publicLink(p.replace('-','.')+' 공식 패치',officialPatch+'league-of-legends-patch-'+p+'-notes/'));archive.append(publicLink('증바GG 패치 목록',externalPages.patch));root.append(archive);}
function renderHandbook(){const root=byId('guide');const card=panel('원판 경량화 공략','증강과 챔피언 선택 시 사용할 간단한 체크리스트');
 for(const [t,d] of [['챔피언 선택','현재 팀의 딜·탱킹·보조 역할을 살펴보고 익숙한 챔피언을 선택하세요.'],['증강 선택','증강의 실제 발동 조건과 챔피언 스킬이 맞는지 확인하세요.'],['조합 검증','증강 실험실에서 함께 선택된 실제 경기와 표본 수를 확인하세요.'],['아이템','최종 빌드와 증강의 발동 조건을 같이 비교하세요.'],['경기 복기','최근 전적과 직전 전적의 변화, 자주 쓰는 증강을 복기하세요.']]){const dnode=element('details','','feature-details');dnode.append(element('summary',t),element('p',d));card.append(dnode);}card.append(publicLink('원본 가이드 전체',externalPages.handbook));root.append(card);}
function renderExtra(mode,search){const root=byId('guide');root.replaceChildren();byId('note').textContent='증바람 헬스 자체 기능 · 등록 표본과 공개 자료를 구분하여 표시합니다.';
 ({'champ-rank':()=>renderChampionRank(search),best:()=>renderBest(search),combos:()=>renderComboAtlas(search),patch:renderPatch,handbook:renderHandbook})[mode]();}

const excludedGuideModes=new Set(['champ-rank','best','codex','destiny']);
const publicModes=new Set(['item-guide','guide','ideas','lab','gym-rank','combos','patch','handbook']);
// Keep data-backed tools visible only while a usable dataset exists.
function guideModeAvailable(mode){
  if(excludedGuideModes.has(mode))return false;
  if(mode==='ideas')return comboIdeas.length>0||licensedCombos.length>0;
  if(mode==='combos')return games.some(g=>new Set(g.augments||[]).size>=3)||licensedCombos.some(r=>r[1].length>=3&&r[2].some(t=>t==='god'||t==='strong'));
  if(mode==='lab'||mode==='gym-rank')return games.some(g=>Array.isArray(g.augments)&&g.augments.length>0);
  return true;
}
function supportedMode(mode){return guideModeAvailable(mode)&&[...byId('mode').options].some(o=>o.value===mode)?mode:'guide';}
let activeMainTab='home';
let publicMode='guide';
let accountMode='games';
let championChoices=[];
function showMainTab(tab){
  activeMainTab=tab;
  const analysis=tab==='account'||tab==='guide';
  for(const [id,visible] of [['home-page',tab==='home'],['analysis-hero',tab==='home'],['account-dock',tab==='account'],['explore',analysis],['collection-nav',tab==='summary'||tab==='training'],['summary',tab==='summary'],['rpg-zone',tab==='training'],['notices',tab==='notices'],['admin-page',tab==='admin']])byId(id).hidden=!visible;
  if(tab==='training')GymRPGUI.syncDay();
  if(tab==='admin'&&!adminUnlocked)byId('admin-gate').hidden=false;
  for(const [id,value] of [['tab-home','home'],['scope-account','account'],['scope-public','guide'],['tab-summary','summary'],['tab-notices','notices'],['admin-open','admin'],['collection-summary','summary'],['collection-training','training']])byId(id).setAttribute('aria-pressed',String(tab===value||(id==='tab-summary'&&tab==='training')));
  byId('explore-heading').textContent=tab==='guide'?'챔피언 공략':'전적 검색';
  document.body.dataset.page=tab;
}
const mainRoutes={home:'home',account:'account',guide:'guide',summary:'summary',training:'training',notices:'notices',admin:'admin'};
function navigateTab(tab,replace=false){
  const hash='#'+mainRoutes[tab];if(location.hash!==hash){try{history[replace?'replaceState':'pushState'](null,'',hash);}catch{location.hash=hash;}}
  window.scrollTo({top:0,behavior:'auto'});
}
function routeMain(){const raw=location.hash.slice(1);const tab=raw==='explore'?'guide':Object.hasOwn(mainRoutes,raw)?raw:'home';if(tab==='guide'||tab==='account'){gotoAnalysis(tab==='guide'?(raw==='explore'&&labSelected.size?'lab':'guide'):accountMode);resetPage();}else showMainTab(tab);}
window.addEventListener('popstate',routeMain);window.addEventListener('hashchange',routeMain);
function gotoAnalysis(mode){
  mode=supportedMode(mode);chooseMode(mode);showMainTab(publicModes.has(mode)?'guide':'account');
}
function render(){
  const mode=supportedMode(byId('mode').value);
  if(byId('mode').value!==mode)chooseMode(mode);
  const isPublic=publicModes.has(mode);
  if(isPublic)publicMode=mode;
  else accountMode=mode;
  if(activeMainTab==='account'||activeMainTab==='guide')showMainTab(isPublic?'guide':'account');
  byId('players').hidden=false;
  byId('record-account').value=player;
  for(const option of byId('mode').options){
    const hide=publicModes.has(option.value)!==isPublic||!guideModeAvailable(option.value);
    option.hidden=hide;
    option.disabled=hide;
  }
  for(const [name,button] of tabs)button.setAttribute('aria-pressed',String(name===player));
  const playerRecords=isPublic?[]:games.filter(game=>!player||game.player===player);
  const ideasMode=mode==='ideas';
  const destinyMode=mode==='destiny';
  const catalogMode=mode==='codex';
  const tiersMode=mode==='tiers'||catalogMode;
  const labMode=mode==='lab';
  const gymRankMode=mode==='gym-rank';
  const extraMode=newModes.includes(mode);
  const guideMode=extraMode||labMode||gymRankMode||mode==='item-guide'||mode==='guide'||mode==='profile-guide'||ideasMode||destinyMode||tiersMode;
  const championMode=['item-guide','destiny','tiers','guide','profile-guide','pair','item','items','item-pairs','mixed','full-mixed'].includes(mode);
  const topAugments=mode==='pair';
  const weightView=mode==='champion';
  byId('weight-control').hidden=!weightView;
  const matchView=mode==='games';
  byId('results-table').classList.toggle('match-table',matchView);
  byId('match-augment-label').hidden=!matchView;
  byId('match-item-label').hidden=!matchView;
  byId('query').hidden=labMode||gymRankMode||(extraMode&&!['champ-rank','best','combos'].includes(mode));
  byId('rank-label').textContent=matchView?'번호':'순위';
  byId('champion-control').hidden=!championMode;
  byId('champion-search-control').hidden=!championMode;
  const query=byId('query');
  query.placeholder=championMode?'증강·아이템 필터 (선택)':'챔피언·증강·아이템 검색';
  query.setAttribute('aria-label',query.placeholder);
  query.classList.toggle('secondary-filter',championMode);
  if(!championMode){
    byId('champion-options').hidden=true;
    byId('champion-search').setAttribute('aria-expanded','false');
  }
  let records=playerRecords;
  const context=byId('champion-context');
  context.hidden=true;
  context.replaceChildren();
  if(championMode){
    const select=byId('champion-filter');
    const champions=new Map();
    for(const game of playerRecords)champions.set(game.champion,(champions.get(game.champion)||0)+1);
    if(isPublic||tiersMode)for(const name of Object.keys(allChampionData))if(!champions.has(name))champions.set(name,0);
    const options=[...champions].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko'));
    const selected=champions.has(select.value)?select.value:options[0]?.[0]||'';
    select.replaceChildren(...options.map(([name,count])=>{
      const option=element('option',isPublic?name:name+' · '+(count?count+'경기':'기록 없음'));
      option.value=name;
      return option;
    }));
    select.value=selected;
    championChoices=options.map(([name])=>name);
    if(document.activeElement!==byId('champion-search'))byId('champion-search').value='';

    records=playerRecords.filter(game=>game.champion===selected);
    if(selected){
      const copy=element('div');
      const view={'item-guide':'아이템 공략',destiny:'운명의 무기 첫 전설 아이템',tiers:'등급별 증강 순위',guide:'공개 공략','profile-guide':'선택 원판 전적 공략',pair:'증강 TOP 4',item:'아이템 사용 순위',items:'최종 아이템 빌드','item-pairs':'아이템 2개 조합',mixed:'증강 × 아이템','full-mixed':'전체 증강 × 최종 빌드'}[mode];
      copy.append(element('h3',selected+' · '+view));
      if(!isPublic)copy.append(element('p',records.length+'경기 기준'));
      if(records.length){
        const wins=records.filter(game=>game.win).length;
        copy.append(weightBadge(wins,records.length),element('p',weightMessage(wins,records.length),'load-copy'));
      }
      const icon=gameIcon('c'+championIds[selected]);
      if(icon)context.append(icon);
      context.append(copy);
      context.hidden=false;
    }
  }
  byId('count-label').textContent=matchView?'결과':weightView?'승률 · 무게':topAugments?'선택 경기 / 전체 경기':mode==='item'?'장착 경기 / 전체 경기':'경기 수';
  const topic=extraMode?mode:labMode?'lab':gymRankMode?'gym-rank':destinyMode?'destiny':catalogMode?'codex':tiersMode?'tiers':ideasMode?'ideas':mode==='profile-guide'?'profile-guide':guideMode?'guide':matchView?'games':['items','item','item-frequency','item-pairs','mixed','full-mixed'].includes(mode)?'item':mode==='champion'?'champion':topAugments?'pair':'set';
  for(const button of byId('topics').querySelectorAll('button')){
    button.hidden=publicModes.has(button.dataset.topic)!==isPublic||!guideModeAvailable(button.dataset.topic);
    button.setAttribute('aria-pressed',String(button.dataset.topic===mode));
  }
  byId('more-public').hidden=!isPublic;
  byId('more-account').hidden=isPublic;
  if(byId('more-account').querySelector('button[data-topic="'+mode+'"]'))byId('more-account').open=true;
  if(['patch','handbook'].includes(mode))byId('more-public').open=true;
  byId('size-control').hidden=mode!=='set';
  byId('pool-control').hidden=Boolean(player)||matchView||guideMode;
  const search=searchKey(byId('query').value);
  updateSearchOptions(playerRecords,tiersMode?'tiers':ideasMode||matchView?mode:'');
  byId('guide').hidden=!guideMode;
  byId('source-links').hidden=!guideMode;
  byId('results-wrap').hidden=guideMode||matchView;
  byId('match-list-wrap').hidden=!matchView;
  if(guideMode){
    if(extraMode)renderExtra(mode,search);
    else if(labMode)renderLab();
    else if(gymRankMode)renderGymRank();
    else if(tiersMode)renderTiers(records,search,catalogMode);
    else if(ideasMode)renderIdeas(games,search);
    else if(destinyMode)renderDestiny(records,search);
    else if(isPublic){
      byId('guide').replaceChildren();
      byId('note').textContent='챔피언별 추천 증강 · 공개 조합 · 등록 전적을 구분하여 표시합니다.';
      if(mode==='item-guide')renderItemGuide(byId('champion-filter').value,search,true);else renderLicensedGuide(byId('champion-filter').value,search);
    }else renderGuide(records,search);
    if(extraMode||mode==='guide'||mode==='item-guide'){byId('source-links').replaceChildren();byId('source-links').hidden=true;}else renderSources(records[0]?.championId||championIds[byId('champion-filter').value]);
    byId('stats').textContent=labMode||gymRankMode?'등록 전적 '+games.length+'건 · 실전 표본':destinyMode?'26.23 첫 전설 아이템':catalogMode?'26.23 증강 도감':ideasMode?'26.23 공개 조합':isPublic?'26.23 아수라장':records.length+'경기 기준';
    byId('result-nav').hidden=true;
    return;
  }
  const pool=!player&&byId('pool').checked;
  const samples=new Map();
  if(mode==='item'||topAugments)for(const game of records){
    const group=pool?'전체 원판':game.player;
    samples.set(group,(samples.get(group)||0)+1);
  }
  const rankByAccount=new Map();
  const entries=matchView?matchEntries(records):rankedEntries(records,mode,pool);
  let results=entries
    .filter(entry=>{
      if(!topAugments)return true;
      const rank=(rankByAccount.get(entry.player)||0)+1;
      rankByAccount.set(entry.player,rank);
      entry.rank=rank;
      return rank<=4;
    })
    .filter(entry=>matchView||entry.parts.some(part=>searchKey(part).includes(search))||searchKey(entry.parts.join(' ')).includes(search));
  if(matchView){
    const matches=entry=>[entry.player,...entry.parts,entry.game.headliner||'',...(entry.game.headlinerUpgrades||[]),entry.party.label,...entry.party.allies,...entry.party.opponents,...entry.detail.teams.flatMap(t=>t.players.flatMap(p=>[p.name,p.champion]))].some(part=>lookupText(part,search));
    results=entries.filter(matches);
    const wins=results.filter(entry=>entry.win).length;
    MayhemMatchList.totals(results.length,wins,matchOutcome);
    results=results.filter(entry=>matchOutcome==='all'||entry.win===(matchOutcome==='win'));
  }
  if(topAugments&&!pool)results.sort((a,b)=>a.player.localeCompare(b.player,'ko')||a.rank-b.rank);
  const weightSort=byId('weight-sort').value;
  if(weightView&&weightSort!=='played'){
    const direction=weightSort==='light'?-1:1;
    results.sort((a,b)=>direction*(a.wins/a.count-b.wins/b.count)||b.count-a.count||a.parts[0].localeCompare(b.parts[0],'ko'));
  }
  byId('stats').textContent=(player&&!isPublic?weightBreakdown(playerRecords,player)+' · ':'')+'등록 경기 기록 '+records.length+'건 · 챔피언 '+new Set(records.map(game=>game.champion)).size+'종 · 증강 '+new Set(records.flatMap(game=>game.augments)).size+'종';
  byId('label').textContent={games:'챔피언',champion:'챔피언',augment:'증강',set:'증강 조합',pair:'증강','item-frequency':'아이템 · 조합 재료',item:'아이템 · 조합 재료',items:'최종 아이템 빌드','item-pairs':'아이템 2개 조합',mixed:'증강 × 아이템','full-mixed':'전체 증강 × 최종 빌드'}[mode]||'조합';
  const descriptions={
    set:'선택한 크기의 증강 조합을 집계합니다. 2~4개 크기를 여러 개 선택할 수 있습니다.',
    pair:'챔피언별 증강 선택 횟수 상위 4개입니다. 횟수가 같으면 이름순으로 표시합니다.',
    items:'슬롯 순서와 상관없이 같은 최종 장비를 묶어 집계합니다.',
    'item-pairs':'같은 경기의 최종 장비에서 함께 장착한 두 아이템입니다.',
    mixed:'같은 경기에서 고른 증강과 최종 장착한 아이템입니다.',
    'full-mixed':'한 경기에서 고른 증강 전체와 최종 장비 전체가 같은 빌드입니다.',
    'item-frequency':'아이템을 하나씩 표시합니다. 같은 경기에서 같은 아이템은 한 번으로 집계합니다.',
    item:'선택한 챔피언으로 플레이한 경기 중 이 아이템을 최종 장착한 횟수입니다.'
  };
  byId('note').textContent=!records.length?'이 원판의 전적이 없습니다. 관리자에게 전적 갱신을 요청하세요.':!results.length?'검색 조건에 맞는 결과가 없습니다.':matchView?results.length+'경기 · 최근 경기순 · 인큐는 등록 원판의 동일 경기·같은 팀 기록에 따른 추정 (실제 파티 여부 미확인)':weightView?results.length+'개 결과 · 승률이 낮을수록 무게가 증가합니다.':results.length+'개 결과 · 사용 횟수 내림차순. '+(descriptions[mode]||'');
  const totalPages=Math.max(1,Math.ceil(results.length/pageSize));
  currentPage=Math.min(currentPage,totalPages);
  const offset=(currentPage-1)*pageSize;
  byId('result-nav').hidden=totalPages<2;
  byId('prev-page').disabled=currentPage===1;
  byId('next-page').disabled=currentPage===totalPages;
  byId('page-count').textContent=currentPage+' / '+totalPages+' 페이지';
  if(matchView){
    globalThis.MayhemInsights?.account(playerRecords,player);
    MayhemMatchList.render(results.slice(offset,offset+pageSize),offset,{
      element,gameIcon,augmentIcon,augmentChip,
      championNames:new Map(Object.entries(championIds).map(([name,id])=>[String(id),name]))
    });
    return;
  }
  const fragment=document.createDocumentFragment();
  for(const [index,entry] of results.slice(offset,offset+pageSize).entries()){
    const row=document.createElement('tr');
    const person=document.createElement('td');
    person.textContent=entry.player;
    const combo=document.createElement('td');
    const chips=document.createElement('div');
    chips.className='combo-parts';
    for(const [index,part] of entry.parts.entries()){
      if((mode==='item'||topAugments)&&index===0)continue;
      const isChampion=index===0&&!['set','augment','item-frequency'].includes(mode);
      const itemId=entry.itemIds?.[mode==='item-frequency'?index:index-1];
      if(!isChampion&&!itemId&&augmentAliases[part]){chips.append(augmentChip(part));continue;}
      const chip=element('span','','combo-chip');
      const icon=isChampion?gameIcon('c'+championIds[part]):itemId?gameIcon('i'+itemId):null;
      if(icon){
        chip.className+=' has-icon';
        chip.append(icon);
      }
      chip.append(part);
      chips.append(chip);
    }
    combo.append(chips);
    const recipe=recipes[entry.recipeId];
    if(recipe?.from.length){
      const details=document.createElement('details');
      details.className='recipe';
      const summary=document.createElement('summary');
      summary.textContent='조합 재료';
      details.append(summary,recipeTree(recipe.from,[entry.recipeId]));
      combo.append(details);
    }
    const count=document.createElement('td');
    const sample=samples.get(entry.player);
    count.textContent=sample?entry.count+' / '+sample+'경기 · '+Math.round(100*entry.count/sample)+'%':entry.count+'회';
    if(weightView){
      count.replaceChildren(element('div',winLine(entry.wins,entry.count),'weight-ratio'),weightBadge(entry.wins,entry.count));
    }
    const rank=document.createElement('td');
    const position=entry.rank||offset+index+1;
    rank.className=position<=3?'rank rank-lead':'rank';
    rank.textContent=String(position);
    row.append(rank,person,combo,count);
    fragment.append(row);
  }
  byId('rows').replaceChildren(fragment);
}

function chooseMode(mode){
  mode=supportedMode(mode);
  const select=byId('mode');
  for(const option of select.options)if(option.value===mode){option.disabled=false;option.hidden=false;}
  select.value=mode;
}
function openTraining(name){
  selectPlayer(name);
  matchOutcome='all';
  byId('query').value='';
  gotoAnalysis('games');
  resetPage();navigateTab('account');
  const section=byId('explore');
  section.classList.remove('training-arrival');
  requestAnimationFrame(()=>{
    section.classList.add('training-arrival');
    byId('explore-heading').focus({preventScroll:true});
    section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  });
}
function openExactMatch(name,id){
  openTraining(name);
  const sorted=games.filter(g=>g.player===name).sort((a,b)=>Number(b.id)-Number(a.id));
  const index=sorted.findIndex(g=>String(g.id)===String(id));
  if(index<0)return;
  currentPage=Math.floor(index/pageSize)+1;
  MayhemMatchList.openMatch(name,id);render();
  requestAnimationFrame(()=>MayhemMatchList.focusMatch(name,id));
}
function resetPage(){
  currentPage=1;
  render();
}
for(const button of byId('match-list-wrap').querySelectorAll('[data-match-filter]')){
  button.onclick=()=>{matchOutcome=button.dataset.matchFilter;resetPage();};
}
byId('match-expand-all').onclick=()=>MayhemMatchList.setAll(true);
byId('match-collapse-all').onclick=()=>MayhemMatchList.setAll(false);
for(const id of ['mode','pool','champion-filter','weight-sort'])byId(id).onchange=resetPage;
byId('champion-filter').onchange=()=>{byId('champion-search').value=byId('champion-filter').value;byId('query').value='';resetPage();};
for(const button of byId('size-control').querySelectorAll('button')){
  button.onclick=()=>{
    const size=Number(button.dataset.size);
    if(selectedSizes.has(size)){
      if(selectedSizes.size===1)return;
      selectedSizes.delete(size);
    }else selectedSizes.add(size);
    button.setAttribute('aria-pressed',String(selectedSizes.has(size)));
    resetPage();
  };
}
byId('query').oninput=()=>{
  ideaPage=1;
  const chosen=byId('query').value;
  const select=byId('champion-filter');
  const champion=[...select.options].find(option=>searchKey(option.value)===searchKey(chosen));
  if(!byId('champion-control').hidden&&champion){
    select.value=champion.value;
    byId('query').value='';
  }
  resetPage();
};

for(const button of byId('topics').querySelectorAll('button')){
  button.onclick=()=>{chooseMode(button.dataset.topic);resetPage();};
}
function changePage(delta){
  currentPage+=delta;
  render();
  if(!byId('prev-page').disabled&&delta===1)byId('prev-page').focus();
  byId('note').scrollIntoView({block:'nearest'});
}
byId('prev-page').onclick=()=>changePage(-1);
byId('next-page').onclick=()=>changePage(1);


const extraPortraits={"2":[3,3],"3":[3,1],"4":[0,5],"6":[1,5],"8":[6,5],"9":[1,1],"10":[9,1],"11":[7,2],"12":[3,0],"14":[6,4],"18":[10,4],"23":[11,4],"30":[8,1],"31":[10,0],"33":[9,3],"44":[9,4],"45":[2,5],"50":[8,4],"51":[9,0],"56":[2,3],"58":[11,3],"72":[7,4],"75":[11,2],"78":[4,3],"82":[8,2],"83":[8,5],"84":[1,0],"86":[4,1],"89":[3,2],"92":[0,4],"98":[4,4],"102":[5,4],"111":[0,3],"112":[5,5],"113":[2,4],"114":[2,1],"119":[0,1],"121":[11,1],"122":[11,0],"127":[5,2],"133":[7,3],"141":[10,1],"154":[10,5],"166":[2,0],"200":[7,0],"203":[0,2],"233":[8,0],"234":[4,5],"235":[3,4],"240":[1,2],"246":[6,3],"266":[0,0],"267":[10,2],"360":[1,4],"420":[5,1],"421":[10,3],"427":[6,1],"429":[7,1],"497":[8,3],"523":[5,0],"555":[5,3],"711":[3,5],"777":[7,5],"799":[4,0],"805":[6,2],"876":[4,2],"893":[6,0],"895":[1,3],"897":[2,2],"904":[9,5],"950":[9,2]};
const iconAtlas={"c1":[0,0],"c101":[1,0],"c103":[2,0],"c104":[3,0],"c105":[4,0],"c106":[5,0],"c107":[6,0],"c110":[7,0],"c115":[8,0],"c117":[9,0],"c120":[10,0],"c126":[11,0],"c13":[12,0],"c131":[13,0],"c134":[14,0],"c136":[15,0],"c142":[0,1],"c143":[1,1],"c145":[2,1],"c147":[3,1],"c15":[4,1],"c150":[5,1],"c157":[6,1],"c16":[7,1],"c161":[8,1],"c163":[9,1],"c164":[10,1],"c17":[11,1],"c19":[12,1],"c20":[13,1],"c201":[14,1],"c202":[15,1],"c21":[0,2],"c22":[1,2],"c221":[2,2],"c222":[3,2],"c223":[4,2],"c236":[5,2],"c238":[6,2],"c24":[7,2],"c245":[8,2],"c25":[9,2],"c254":[10,2],"c26":[11,2],"c268":[12,2],"c27":[13,2],"c28":[14,2],"c29":[15,2],"c32":[0,3],"c34":[1,3],"c35":[2,3],"c350":[3,3],"c36":[4,3],"c37":[5,3],"c38":[6,3],"c39":[7,3],"c40":[8,3],"c41":[9,3],"c412":[10,3],"c42":[11,3],"c43":[12,3],"c432":[13,3],"c48":[14,3],"c498":[15,3],"c5":[0,4],"c516":[1,4],"c517":[2,4],"c518":[3,4],"c526":[4,4],"c53":[5,4],"c54":[6,4],"c55":[7,4],"c57":[8,4],"c59":[9,4],"c60":[10,4],"c61":[11,4],"c62":[12,4],"c63":[13,4],"c64":[14,4],"c67":[15,4],"c68":[0,5],"c69":[1,5],"c7":[2,5],"c74":[3,5],"c76":[4,5],"c77":[5,5],"c79":[6,5],"c80":[7,5],"c800":[8,5],"c804":[9,5],"c81":[10,5],"c85":[11,5],"c875":[12,5],"c887":[13,5],"c888":[14,5],"c90":[15,5],"c901":[0,6],"c902":[1,6],"c91":[2,6],"c910":[3,6],"c96":[4,6],"c99":[5,6],"i1001":[6,6],"i1004":[7,6],"i1006":[8,6],"i1011":[9,6],"i1018":[10,6],"i1026":[11,6],"i1027":[12,6],"i1028":[13,6],"i1029":[14,6],"i1031":[15,6],"i1033":[0,7],"i1036":[1,7],"i1037":[2,7],"i1038":[3,7],"i1042":[4,7],"i1043":[5,7],"i1052":[6,7],"i1053":[7,7],"i1057":[8,7],"i1058":[9,7],"i124011":[10,7],"i126697":[11,7],"i2003":[12,7],"i2019":[13,7],"i2020":[14,7],"i2021":[15,7],"i2022":[0,8],"i2031":[1,8],"i2051":[2,8],"i2065":[3,8],"i226668":[4,8],"i228002":[5,8],"i2420":[6,8],"i2421":[7,8],"i2501":[8,8],"i2502":[9,8],"i2503":[10,8],"i2504":[11,8],"i2508":[12,8],"i2510":[13,8],"i2512":[14,8],"i2517":[15,8],"i2522":[0,9],"i2523":[1,9],"i2526":[2,9],"i2530":[3,9],"i3003":[4,9],"i3006":[5,9],"i3008":[6,9],"i3009":[7,9],"i3020":[8,9],"i3024":[9,9],"i3031":[10,9],"i3032":[11,9],"i3033":[12,9],"i3035":[13,9],"i3036":[14,9],"i3040":[15,9],"i3042":[0,10],"i3044":[1,10],"i3046":[2,10],"i3047":[3,10],"i3051":[4,10],"i3053":[5,10],"i3057":[6,10],"i3065":[7,10],"i3066":[8,10],"i3067":[9,10],"i3068":[10,10],"i3070":[11,10],"i3071":[12,10],"i3072":[13,10],"i3074":[14,10],"i3075":[15,10],"i3076":[0,11],"i3077":[1,11],"i3078":[2,11],"i3082":[3,11],"i3083":[4,11],"i3084":[5,11],"i3085":[6,11],"i3086":[7,11],"i3087":[8,11],"i3089":[9,11],"i3091":[10,11],"i3094":[11,11],"i3095":[12,11],"i3100":[13,11],"i3102":[14,11],"i3107":[15,11],"i3108":[0,12],"i3110":[1,12],"i3111":[2,12],"i3113":[3,12],"i3114":[4,12],"i3115":[5,12],"i3116":[6,12],"i3118":[7,12],"i3121":[8,12],"i3123":[9,12],"i3124":[10,12],"i3133":[11,12],"i3134":[12,12],"i3135":[13,12],"i3137":[14,12],"i3139":[15,12],"i3140":[0,13],"i3142":[1,13],"i3143":[2,13],"i3144":[3,13],"i3145":[4,13],"i3146":[5,13],"i3147":[6,13],"i3152":[7,13],"i3153":[8,13],"i3157":[9,13],"i3158":[10,13],"i3161":[11,13],"i3165":[12,13],"i3177":[13,13],"i3211":[14,13],"i3222":[15,13],"i3302":[0,14],"i3504":[1,14],"i3508":[2,14],"i3748":[3,14],"i3801":[4,14],"i3802":[5,14],"i3803":[6,14],"i3814":[7,14],"i3916":[8,14],"i4005":[9,14],"i4401":[10,14],"i4628":[11,14],"i4629":[12,14],"i4630":[13,14],"i4632":[14,14],"i4633":[15,14],"i4642":[0,15],"i4645":[1,15],"i4646":[2,15],"i6333":[3,15],"i6610":[4,15],"i6617":[5,15],"i6621":[6,15],"i6631":[7,15],"i6653":[8,15],"i6655":[9,15],"i6657":[10,15],"i6660":[11,15],"i6664":[12,15],"i6665":[13,15],"i6670":[14,15],"i6672":[15,15],"i6675":[0,16],"i6676":[1,16],"i6690":[2,16],"i6692":[3,16],"i6694":[4,16],"i6695":[5,16],"i6696":[6,16],"i6699":[7,16],"i8010":[8,16],"i8020":[9,16],"i994403":[10,16]};
const championIds={"아트록스":"266","아리":"103","아칼리":"84","아크샨":"166","알리스타":"12","암베사":"799","아무무":"32","애니비아":"34","애니":"1","아펠리오스":"523","애쉬":"22","아우렐리온 솔":"136","오로라":"893","아지르":"268","바드":"432","벨베스":"200","블리츠크랭크":"53","브랜드":"63","브라움":"201","브라이어":"233","케이틀린":"51","카밀":"164","카시오페아":"69","초가스":"31","코르키":"42","다리우스":"122","다이애나":"131","드레이븐":"119","문도 박사":"36","에코":"245","엘리스":"60","이블린":"28","이즈리얼":"81","피들스틱":"9","피오라":"114","피즈":"105","갈리오":"3","갱플랭크":"41","가렌":"86","나르":"150","그라가스":"79","그레이브즈":"104","그웬":"887","헤카림":"120","하이머딩거":"74","흐웨이":"910","일라오이":"420","이렐리아":"39","아이번":"427","잔나":"40","자르반 4세":"59","잭스":"24","제이스":"126","진":"202","징크스":"222","카이사":"145","칼리스타":"429","카르마":"43","카서스":"30","카사딘":"38","카타리나":"55","케일":"10","케인":"141","케넨":"85","카직스":"121","킨드레드":"203","클레드":"240","코그모":"96","크산테":"897","르블랑":"7","리 신":"64","레오나":"89","릴리아":"876","리산드라":"127","로크":"805","루시안":"236","룰루":"117","럭스":"99","말파이트":"54","말자하":"90","마오카이":"57","마스터 이":"11","멜":"800","밀리오":"902","미스 포츈":"21","오공":"62","모데카이저":"82","모르가나":"25","나피리":"950","나미":"267","나서스":"75","노틸러스":"111","니코":"518","니달리":"76","닐라":"895","녹턴":"56","누누와 윌럼프":"20","올라프":"2","오리아나":"61","오른":"516","판테온":"80","뽀삐":"78","파이크":"555","키아나":"246","퀸":"133","라칸":"497","람머스":"33","렉사이":"421","렐":"526","레나타 글라스크":"888","레넥톤":"58","렝가":"107","리븐":"92","럼블":"68","라이즈":"13","사미라":"360","세주아니":"113","세나":"235","세라핀":"147","세트":"875","샤코":"35","쉔":"98","쉬바나":"102","신지드":"27","사이온":"14","시비르":"15","스카너":"72","스몰더":"901","소나":"37","소라카":"16","스웨인":"50","사일러스":"517","신드라":"134","탐 켄치":"223","탈리야":"163","탈론":"91","타릭":"44","티모":"17","쓰레쉬":"412","트리스타나":"18","트런들":"48","트린다미어":"23","트위스티드 페이트":"4","트위치":"29","우디르":"77","우르곳":"6","바루스":"110","베인":"67","베이가":"45","벨코즈":"161","벡스":"711","바이":"254","비에고":"234","빅토르":"112","블라디미르":"8","볼리베어":"106","워윅":"19","자야":"498","제라스":"101","신 짜오":"5","야스오":"157","요네":"777","요릭":"83","유나라":"804","유미":"350","자헨":"904","자크":"154","제드":"238","제리":"221","직스":"115","질리언":"26","조이":"142","자이라":"143"};
function gameIcon(key){
  const tile=iconAtlas[key];
  if(!tile&&key[0]==='c'&&extraPortraits[key.slice(1)]){
    const [x,y]=extraPortraits[key.slice(1)];
    const icon=element('span','','game-icon extra-portrait');
    icon.setAttribute('aria-hidden','true');
    icon.style.setProperty('--icon-x',String(-x));
    icon.style.setProperty('--icon-y',String(-y));
    return icon;
  }
  if(!tile){
    const file=key[0]==='c'?championFiles[key.slice(1)]:key[0]==='i'&&/^i[0-9]+$/.test(key)?key.slice(1)+'.png':null;
    if(!file)return null;
    const image=document.createElement('img');
    image.className='game-icon remote-icon';
    image.src='https://ddragon.leagueoflegends.com/cdn/16.23.1/img/'+(key[0]==='c'?'champion':'item')+'/'+file;
    image.alt='';
    image.loading='lazy';
    image.onerror=()=>image.remove();
    return image;
  }
  const icon=document.createElement('span');
  icon.className='game-icon';
  icon.setAttribute('aria-hidden','true');
  icon.style.setProperty('--icon-x',String(-tile[0]));
  icon.style.setProperty('--icon-y',String(-tile[1]));
  return icon;
}

function mostPlayed(records, mode){
  const entries=summarize(records,mode);
  return entries.filter(entry=>entry.count===entries[0]?.count);
}

function element(tag,text,className=''){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(className)node.className=className;
  return node;
}
function winLine(wins,total){
  return total?(100*wins/total).toFixed(1)+'% · '+wins+'승 '+(total-wins)+'패':'전적 없음';
}
function weightInfo(wins,total){
  if(!total)return {label:'원판 중량 미집계',kind:'empty'};
  return {label:(1000*(total-wins)/total).toFixed(1)+'t 원판',kind:wins===total?'feather':wins/total<.5?'plate':'bag'};
}
function weightMessage(wins,total){
  if(!total)return '아직 원판 중량을 측정할 기록이 없습니다.';
  const rate=wins/total;
  if(rate===0)return '1000t 초중량 원판. 바벨에 끼우면 랙부터 비명을 지릅니다.';
  if(rate===1)return '0t 무중량 원판. 바벨에 끼워도 무게가 늘지 않습니다.';
  if(rate<.4)return '랙이 휘어질 만큼 묵직한 강철 원판입니다.';
  if(rate<.5)return '표준 원판을 넘어선 묵직한 고밀도 원판입니다.';
  if(rate<.7)return '중량 부담이 비교적 작은 경량 원판입니다.';
  return '가볍게 끼울 수 있는 초경량 원판입니다.';
}
function loadMeter(wins,total){
  const block=element('div','','load-block');
  const strip=element('div','','plate-strip');
  strip.setAttribute('aria-hidden','true');
  const filled=total?Math.ceil(10*(total-wins)/total):0;
  for(let i=0;i<10;i++)strip.append(element('span','','plate'+(i<filled?' plate-on':'')));
  block.append(strip);
  return block;
}
function weightBadge(wins,total){
  const {label,kind}=weightInfo(wins,total);
  const badge=element('span','','weight-badge weight-'+kind);
  const mark=element('span','','weight-mark');
  mark.setAttribute('aria-hidden','true');
  mark.append(GymPlates.image(total>=10?1000*(total-wins)/total:null,'weight-plate-art'));
  badge.append(mark,label+(total?' (승률 '+(100*wins/total).toFixed(1)+'%)':''));
  return badge;
}
function trainingWeight(records,name){return GymRPG.weight(records,name).final;}
function weightBreakdown(records,name){const w=GymRPG.weight(records,name);if(w.base===null)return '전적 없음';return '최근 '+w.count+'/20경기 '+w.rate.toFixed(1)+'% · 기본 '+w.base+'t · 적용 -'+w.applied+'t · 최종 '+w.final+'t';}
function trainingOrder(records){return [...records].sort((a,b)=>String(b.id).length-String(a.id).length||String(b.id).localeCompare(String(a.id)));}
function trainingBadge(records,name){
  const w=trainingWeight(records,name);
  if(records.length<10)return ['검수 대기 원판','10경기부터 원판 중량과 분류를 확정합니다.'];
  if(w>=900)return ['랙 붕괴급 원판','랙이 구조 안전 검사를 요청했습니다.'];
  if(w>=800)return ['산업용 초고밀도 원판','원판 한 장 배송에 화물열차가 필요합니다.'];
  if(w>=700)return ['지게차 전용 원판','사람 손으로는 이동 불가. 지게차 출동!'];
  if(w>=650)return ['과적 경고 원판','바벨에 이 원판 하나만 끼워도 과적 경보가 울립니다.'];
  if(w>=600)return ['고밀도 주철 원판','이 한 장만으로 랙의 하중이 크게 늘어납니다.'];
  if(w>=550)return ['육중한 강철 원판','바벨에 끼우자마자 철컹 소리가 납니다.'];
  if(w>500)return ['표준 초과 원판','500t 표준 원판보다 조금 더 무겁습니다.'];
  if(w===500)return ['표준 균형 원판','정확히 500t. 승패가 반반인 기준 원판입니다.'];
  if(w===0)return ['무중량 원판','바벨에 끼워도 무게 증가가 없습니다.'];
  if(w<=200)return ['초경량 합금 원판','랙에서 가볍게 꺼낼 수 있는 초경량 원판입니다.'];
  if(w<=350)return ['경량 합금 원판','바벨에 끼워도 부담이 적은 원판입니다.'];
  return ['경량 강철 원판','500t 미만. 표준보다 가벼운 원판입니다.'];
}
function recentForm(records){
  const sorted=trainingOrder(records),recent=sorted.slice(0,10),losses=recent.filter(g=>!g.win).length;
  let streak=0;for(const g of sorted){if(g.win!==sorted[0].win)break;streak++;}
  const picks=new Map();for(const g of sorted)picks.set(g.champion,(picks.get(g.champion)||0)+1);
  const main=[...picks].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko'))[0];
  return {losses,streak,lossStreak:sorted[0]?.win===false?streak:0,latestLoss:sorted[0]?.win===false?1:0,main:main?.[0],mainCount:main?.[1]||0,latest:sorted[0]?.champion||'',win:sorted[0]?.win};
}
function personalTrainingBadge(records,name){
  const [base,joke]=trainingBadge(records,name);if(records.length<10)return [base,joke];
  const f=recentForm(records),form=f.losses>=7?'과적 각인':f.losses>=5?'증량 각인':f.losses<=2?'초경량 각인':'경량 각인';
  const main=f.main||f.latest||'챔피언';
  return [main+' '+form+' · '+base,joke+' 최근 10경기 '+f.losses+'패 · 현재 '+f.streak+(f.win?'연승':'연패')+' · '+main+' '+f.mainCount+'회.'];
}
function trainingCard(records,name){
  const sorted=trainingOrder(records),recent=sorted.slice(0,10),previous=sorted.slice(10,20);
  const box=element('div','','training-note');
  const [title,quip]=personalTrainingBadge(records,name);
  box.append(element('span',title,'gym-title'),element('p',trainingBadge(records,name)[1]));
  const markers=element('div','','training-form');
  markers.setAttribute('aria-label','최근 10경기, 왼쪽부터 최신순');
  recent.forEach(game=>markers.append(element('span',game.win?'승':'패',game.win?'w':'l')));
  let streak=0;
  for(const game of sorted){if(game.win!==sorted[0]?.win)break;streak++;}
  box.append(element('small','최근 '+recent.length+'경기 · '+(streak?streak+'연'+(sorted[0].win?'승':'패'):'기록 없음')),markers);
  if(previous.length===10&&recent.length===10){
    const delta=trainingWeight(recent)-trainingWeight(previous);
    box.append(element('p','최근 10경기 vs 직전 10경기 중량: '+(delta>0?'+':'')+delta.toFixed(0)+'t'+(delta<0?' · 원판 경량화':delta>0?' · 원판 증량':' · 유지')));
  }
  return box;
}
function renderGymInsights(accounts){
  const valid=accounts.filter(a=>a.records.length>=10).sort((a,b)=>trainingWeight(a.records,a.profile.player)-trainingWeight(b.records,b.profile.player));
  const root=byId('gym-insights');root.replaceChildren();
  if(!valid.length)return;
  const heavy=valid.at(-1),light=valid[0],all=valid.flatMap(a=>a.records);
  for(const [label,value,description,cls] of [
    ['현재 최중량 원판',heavy.profile.player,trainingWeight(heavy.records,heavy.profile.player).toFixed(0)+'t · 랙 하중 1순위','heavy'],
    ['현재 최경량 원판',light.profile.player,trainingWeight(light.records,light.profile.player).toFixed(0)+'t · 가벼운 기록',''],
    ['전체 원판 평균 중량',(valid.reduce((sum,a)=>sum+trainingWeight(a.records,a.profile.player),0)/valid.length).toFixed(0)+'t','최근 20경기 · 감량 적용 중량 평균',''],
    ['원판 보관 대장',valid.length+'장 / '+all.length+'건','원판별 최신 최대 50경기','']
  ]){
    const card=element('div','','gym-stat '+cls);card.append(element('small',label),element('strong',value),element('small',description));root.append(card);
  }
}
let userWinHigh=true;
const expandedMembers=new Set();
function renderAccountRanking(){
  const root=byId('players');
  const ranked=profiles.map(p=>({name:p.player,records:p.records,w:trainingWeight(p.records,p.player),form:recentForm(p.records)})).sort((a,b)=>(b.records.length>=10)-(a.records.length>=10)||(b.w??-1)-(a.w??-1)||b.form.losses-a.form.losses||b.form.lossStreak-a.form.lossStreak||b.form.latestLoss-a.form.latestLoss||a.name.localeCompare(b.name,'ko'));
  const all=tabs.find(([n])=>!n)?.[1];
  if(all){all.className='account-all';all.textContent='전체 원판 분석';}
  const rows=[];
  for(const [i,a] of ranked.entries()){
    const button=tabs.find(([n])=>n===a.name)?.[1];if(!button)continue;
    const measured=a.records.length>=10;
    
    const [title,joke]=personalTrainingBadge(a.records,a.name);
    button.className='account-rank-row';
    button.dataset.heavy=String(measured&&a.w>500);
    const name=element('span',a.name,'rank-name'),weight=element('strong',measured?a.w.toFixed(0)+'t':'측정 대기','rank-weight');
    const label=element('span',measured?(i===0?'최중량 · ':'')+title.split(' · ')[0]:'검수 대기','rank-title');
    const stats=element('small',measured?weightBreakdown(a.records,a.name):'10경기부터 중량 측정','rank-joke');
    if(measured)button.dataset.place=String(i+1);else delete button.dataset.place;button.title=title+' · '+joke+' · '+weightBreakdown(a.records,a.name);
    button.replaceChildren(element('span',measured?String(i+1):'—','rank-number'),GymPlates.image(measured?a.w:null,'rank-plate-art'),name,weight,label,stats);
    button.setAttribute('aria-label',a.name+' '+(measured?a.w.toFixed(0)+'t':'측정 대기')+' 원판 분석');
    rows.push(button);
  }
  root.replaceChildren(...(all?[all]:[]),...rows);
  byId('account-ranking-label').textContent='등록 원판 '+ranked.length+'장 · 최근 20경기 기준 중량순';

}
function latestPerPlate(records){const seen=new Set();return trainingOrder(records).filter(g=>{if(seen.has(g.player))return false;seen.add(g.player);return true;});}
function renderHome(){
  const ranked=profiles.map(p=>({p,w:trainingWeight(p.records,p.player)})).sort((a,b)=>(b.p.records.length>=10)-(a.p.records.length>=10)||(b.w??-1)-(a.w??-1)||recentForm(b.p.records).losses-recentForm(a.p.records).losses||recentForm(b.p.records).lossStreak-recentForm(a.p.records).lossStreak||recentForm(b.p.records).latestLoss-recentForm(a.p.records).latestLoss||a.p.player.localeCompare(b.p.player,'ko'));
  const measured=ranked.filter(x=>x.p.records.length>=10),all=profiles.flatMap(p=>p.records),fmt=w=>w==null?'—':w.toFixed(0)+'t';
  const stats=byId('home-stats');stats.replaceChildren();
  for(const [label,value] of [['등록 원판',profiles.length+'장'],['최중량',fmt(measured[0]?.w)],['평균 중량',fmt(measured.length?measured.reduce((n,x)=>n+x.w,0)/measured.length:null)]]){const card=element('div','','home-stat');card.append(element('small',label),element('strong',value));stats.append(card);}
  const root=byId('home-ranks');root.replaceChildren();ranked.forEach(({p,w},i)=>{const row=element('button','','home-rank');row.type='button';if(p.records.length>=10)row.dataset.place=String(i+1);row.append(element('span',p.records.length>=10?String(i+1):'—','home-rank-num'),GymPlates.image(p.records.length>=10?w:null,'home-plate'),element('span',p.player,'home-name'),element('strong',p.records.length>=10?fmt(w):'측정 대기','home-weight'));row.title=weightBreakdown(p.records,p.player);row.append(element('small',weightBreakdown(p.records,p.player),'home-weight-detail'));row.onclick=()=>openTraining(p.player);const form=element('span','','home-form');const recent=trainingOrder(p.records).slice(0,10);form.setAttribute('aria-label','최근 '+recent.length+'경기, 최신순: '+recent.map(g=>g.win?'승':'패').join(' '));recent.forEach(g=>{const mark=element('span',g.win?'승':'패',g.win?'form-win':'form-loss');form.append(mark);});row.append(form);root.append(row);});
  if(!ranked.length)root.append(element('p','등록 원판이 없습니다.'));
  const recent=byId('home-recent');recent.replaceChildren();const latest=latestPerPlate(games);for(const g of latest){const row=element('button','','home-match '+(g.win?'home-win':'home-loss'));row.type='button';row.append(element('strong',g.win?'승리':'패배','home-result'));const icon=gameIcon('c'+g.championId);if(icon)row.append(icon);const names=element('span','','home-match-copy');names.append(element('strong',g.champion),element('small',g.player));row.append(names,element('span','상세 ›','home-go'));row.onclick=()=>openExactMatch(g.player,g.id);recent.append(row);}
  if(!latest.length)recent.append(element('p','최근 경기 기록이 없습니다.'));
  const sel=byId('record-account');sel.replaceChildren(new Option('전체 원판',''),...ranked.map(x=>new Option(x.p.player,x.p.player)));sel.value=player;
  const adminSel=byId('admin-account-select'),prior=adminSel.value;adminSel.replaceChildren(new Option('원판 선택',''),...ranked.map(x=>new Option(x.p.player,x.p.player)));adminSel.value=names.includes(prior)?prior:player;
}
function renderOverview(){
  for(const p of profiles)GymRPG.update(p.player,p.records);
  renderAccountRanking();
  renderHome();
  globalThis.MayhemRefine?.update();
  globalThis.MayhemInsights?.home();
  GymRPGUI.render(profiles);
byId('overview').replaceChildren();
  const accounts=profiles.map(profile=>{
    const records=games.filter(game=>game.player===profile.player);
    return {profile,records,official:GymRPG.recentStats(records)};
  }).sort((a,b)=>(userWinHigh?-1:1)*((a.official.rate??-1)-(b.official.rate??-1))||b.records.length-a.records.length||a.profile.player.localeCompare(b.profile.player,'ko'));
  renderGymInsights(accounts);
  byId('user-win-high').setAttribute('aria-pressed',String(userWinHigh));
  byId('user-win-low').setAttribute('aria-pressed',String(!userWinHigh));
  for(const {profile,records,official} of accounts){
  const card=element('article','','player-card');
  const gameLoad=trainingWeight(records,profile.player);
  card.dataset.load=gameLoad===null?'medium':gameLoad>=550?'heavy':gameLoad<=500?'light':'medium';
  const [name,tag]=profile.player.split('#');
  const source=element('span','#'+tag,'card-id');
  const rate=official.rate??0;
  const metric=element('div','','metric');
  metric.append(element('b',official.count?rate.toFixed(1)+'%':'—'), ' · 최근 '+official.count+'/20경기 · '+official.wins+'승 '+(official.count-official.wins)+'패');
  const bar=element('span','','bar');
  bar.setAttribute('aria-hidden','true');
  const fill=element('span');
  fill.style.width=rate+'%';
  bar.append(fill);
  const picks=element('div','','picks');
  for(const entry of mostPlayed(records,'champion')){
    const champion=entry.parts[0];
    const pick=element('span','','pick');
    const icon=gameIcon('c'+championIds[champion]);
    if(icon)pick.append(icon);
    pick.append(champion+' '+entry.count+'회');
    picks.append(pick);
  }
  const augment=mostPlayed(records,'augment').map(entry=>entry.parts[0]+' '+entry.count+'회').join(' · ');
  const open=element('button','원판 전적 보기');
  open.type='button';
  open.setAttribute('aria-label',name+' 원판 전적 보기');
  open.onclick=()=>openTraining(profile.player);
  const latest=profile.records[0];
  const latestLabel=element('small',latest?'최근 경기: '+latest.champion+' · '+(latest.win?'승리':'패배')+' · ID '+latest.id:'최근 경기 없음','metric');
  const detail=element('details','','member-details');
  detail.open=expandedMembers.has(profile.player);
  const summary=element('summary','원판 상세 정보');detail.append(summary,latestLabel,loadMeter(official.wins,official.count),trainingCard(records,profile.player),element('small','최다 챔피언'),picks,element('small','최다 증강'),element('div',augment,'metric'));
  detail.addEventListener('toggle',()=>{if(detail.open)expandedMembers.add(profile.player);else expandedMembers.delete(profile.player);});
  const weight=element('strong',gameLoad===null?'미집계':gameLoad.toFixed(0)+'t','member-weight');
  const metrics=element('div','','member-metrics');metrics.append(metric,weight);weight.title=weightBreakdown(records,profile.player);
  const actions=element('div','','member-actions');actions.append(open);
  const plate=element('div','','plate-display');
  const identity=element('div','','member-identity');identity.append(element('h3',name),source,metrics);
  plate.append(GymPlates.image(records.length>=10?gameLoad:null,'member-plate-art'),identity);
  card.append(plate,bar,GymRPGUI.card(profile.player,records),actions,detail);
  byId('overview').append(card);
}
}
renderOverview();
byId('expand-members').onclick=()=>{profiles.forEach(p=>expandedMembers.add(p.player));byId('overview').querySelectorAll('details.member-details').forEach(d=>d.open=true);};
byId('collapse-members').onclick=()=>{expandedMembers.clear();byId('overview').querySelectorAll('details.member-details').forEach(d=>d.open=false);};
for(const [id,high] of [['user-win-high',true],['user-win-low',false]]){
  byId(id).onclick=()=>{userWinHigh=high;renderOverview();};
}
setupChampionSearch('global-champion','global-champion-list',()=>Object.keys(allChampionData),name=>openChampion(name));
setupChampionSearch('champion-search','champion-options',()=>championChoices,name=>{
  byId('champion-filter').value=name;
  byId('query').value='';
  resetPage();
});
for(const [id,target] of [['scope-public',()=>publicMode],['scope-account',()=>accountMode]]){
  byId(id).onclick=()=>{
    gotoAnalysis(id==='scope-public'?'guide':'games');
    byId('query').value='';
    byId('champion-filter').value='';
    resetPage();navigateTab(id==='scope-public'?'guide':'account');
  };
}
byId('global-champion-form').onsubmit=event=>{
  event.preventDefault();
  const name=indexedChampion(byId('global-champion').value);
  byId('global-champion-status').textContent=name?'':'자동완성 목록에서 챔피언을 선택하세요.';
  if(name)openChampion(name);
};
for(const [id,tab] of [['tab-home','home'],['tab-summary','summary'],['collection-summary','summary'],['collection-training','training'],['tab-notices','notices']])byId(id).onclick=()=>{showMainTab(tab);navigateTab(tab);};
byId('brand-home').onclick=e=>{e.preventDefault();showMainTab('home');navigateTab('home');};
byId('home-collection').onclick=()=>{showMainTab('summary');navigateTab('summary');};
byId('home-matches').onclick=()=>openTraining('');
byId('record-account').onchange=e=>openTraining(e.target.value);
byId('home-account-form').onsubmit=e=>{e.preventDefault();const v=byId('home-account').value.trim();const exact=findAccount(v);const matches=names.filter(n=>accountIdentity(n).includes(accountIdentity(v)));const found=exact||(matches.length===1?matches[0]:null);if(found){byId('home-account-status').textContent='';openTraining(found);}else byId('home-account-status').textContent=matches.length?'일치하는 원판: '+matches.join(', '):'등록된 원판이 없습니다.';};

function validatedSnapshot(data){
  if(!data||!Array.isArray(data.profiles)||!data.profiles.length||data.profiles.length>100)throw Error('올바른 records.json 파일이 아닙니다.');
  const seen=new Set(),clean=[];
  for(const p of data.profiles){
    if(!p||typeof p.player!=='string'||!/^([^#,|]{1,40})#[\p{L}\p{N}]{3,5}$/u.test(p.player)||!Array.isArray(p.records)||!p.records.length||p.records.length>50||!p.records.every(validRecord))throw Error('잘못된 원판 Riot ID 또는 경기 데이터');
    const key=accountIdentity(p.player);if(seen.has(key))throw Error('중복 원판 Riot ID');seen.add(key);
    const records=mergeRecords([],p.records.map(g=>({...g,matchDetail:MayhemMatch.matches(MayhemMatch.clean(g.matchDetail),g,p.player)?g.matchDetail:undefined})));
    clean.push({player:p.player,url:'https://playaram.gg/ko/profile/kr/'+encodeURIComponent(p.player),records});
  }
  return {profiles:clean,date:typeof data.date==='string'?data.date.slice(0,100):''};
}
function applySnapshot(data,merge=false){
  const clean=validatedSnapshot(data);
  GuideRank.hydrate(data.guides,merge);
  GymRPG.hydrate(data.rpg,!merge);
  if(merge){const map=new Map(profiles.map(p=>[accountIdentity(p.player),p]));for(const p of clean.profiles){const old=map.get(accountIdentity(p.player));map.set(accountIdentity(p.player),{...p,records:mergeRecords(old?.records||[],p.records)});}profiles.splice(0,profiles.length,...map.values());}
  else profiles.splice(0,profiles.length,...clean.profiles);
  names.splice(0,names.length,...profiles.map(p=>p.player));
  tabs.splice(0);byId('players').replaceChildren();byId('account-options').replaceChildren();['',...names].forEach(addTab);
  if(player&&!names.includes(player))selectPlayer('');
  games=flattenedProfiles();rankings.clear();suggestionRecords=undefined;
  byId('snapshot-date').textContent=clean.date?'한국 서버 · 전적 반영 '+clean.date:'한국 서버 · 전적 반영 날짜 미상';
  renderOverview();resetPage();return clean;
}

byId('pool').checked=true;
chooseMode(labSelected.size?'lab':'games');
render();routeMain();

const refreshButton=byId('refresh-all');
const refreshStatus=byId('refresh-status');
const refreshFullButton=byId('refresh-full');
let requestId='';
let refreshTimer;
let activeStatus=refreshStatus;
let batch=null;
let refreshReady=false;
let detailDiagnostic=null;
function saveDetailDiagnostic(result,error){if(!batch?.focusGameId)return;detailDiagnostic={version:connectedExtension,createdAt:new Date().toISOString(),player:batch.players[batch.index],gameId:batch.focusGameId,diagnostics:result?.diagnostics||null,error:error||result?.error||null,received:(result?.records||[]).filter(g=>String(g.id)===batch.focusGameId).map(g=>({id:g.id,matchDetail:g.matchDetail||null}))};const x=detailDiagnostic.received[0]?.matchDetail,all=x?.teams?.flatMap(t=>t.players)||[];byId('detail-diagnostic-status').textContent='진단 결과 · 명단 '+all.length+'/10 · 딜량 '+all.filter(p=>p.damage!=null).length+'/10 · '+(error||result?.error||'진단 파일 다운로드 가능');byId('detail-diagnostic-download').disabled=false;}

const supportedExtensions=new Set(['1.4.20']);
const probeId=globalThis.crypto?.randomUUID?.()||String(Date.now())+'-probe';
let extensionVerified=false;
let connectedExtension='';
window.addEventListener('message',event=>{
  if(event.source!==window||event.origin!==location.origin||event.data?.type!=='mayhem-refresh-probe-result'||event.data.id!==probeId)return;
  if(!supportedExtensions.has(event.data.version))return;
  extensionVerified=true;connectedExtension=event.data.version;
  if(!adminUnlocked)return;
  byId('extension-status').textContent='웹 1.8.6 · 연결된 확장 프로그램 '+event.data.version+' ✓';
});
window.postMessage({type:'mayhem-refresh-probe',id:probeId},location.origin==='null'?'*':location.origin);
setTimeout(()=>{if(adminUnlocked&&!extensionVerified)byId('extension-status').textContent='웹 1.8.6 · 확장 프로그램 1.4.20 미확인 (설치/새로고침 필요)';},2500);
function finishRefresh(message){
  clearTimeout(refreshTimer);
  requestId='';
  batch=null;
  refreshReady=false;
  refreshButton.disabled=false;
  refreshFullButton.disabled=false;
  byId('register').disabled=false;
  byId('refresh-selected').disabled=false;
  byId('lookup').disabled=false;
  byId('detail-focus-start').disabled=false;
  activeStatus.textContent=message;
  if(activeStatus!==refreshStatus)refreshStatus.textContent=message;
}
function acceptResult(result,target,focus){
  if(result?.error)throw Error(result.error);
  if(!result||typeof result.player!=='string'||accountIdentity(result.player)!==accountIdentity(target))throw Error('원판 Riot ID가 일치하지 않습니다.');
  if(!Array.isArray(result.records)||!result.records.length)throw Error(result.error||'아수라장 기록이 없습니다.');
  const namesById=new Map(Object.entries(championIds).map(([name,id])=>[String(id),name]));
  const shared=MayhemMatch.index(profiles);
  const incoming=result.records.filter(validRecord).map(game=>{
    const candidate=MayhemMatch.clean(game.matchDetail),fromOther=shared.byId.get(String(game.id));
    const matchDetail=MayhemMatch.choose(MayhemMatch.matches(fromOther,game,target)?fromOther:null,MayhemMatch.matches(candidate,game,target)?candidate:null);
    return {...game,champion:namesById.get(String(game.championId))||game.champion,matchDetail:matchDetail||undefined};
  });
  if(!incoming.length)throw Error('유효한 경기 기록이 없습니다.');
  const old=profiles.find(profile=>accountIdentity(profile.player)===accountIdentity(target));
  const previous=old?.records||[];
  const prevIds=new Set(previous.map(g=>String(g.id)));
  const records=mergeRecords(previous,incoming);
  if(previous.length)GymRPG.update(target,previous);
  const beforeState=GymRPG.state(target),beforeMission=beforeState.missions;
  GymRPG.update(target,incoming,{observation:true,measure:false});
  const afterState=GymRPG.state(target),afterMission=afterState.missions;
  const missionToday=Math.max(0,afterMission[0].progress-beforeMission[0].progress);
  const missionWeek=Math.max(0,afterMission.find(m=>m.weekly&&m.key==='matches').progress-beforeMission.find(m=>m.weekly&&m.key==='matches').progress);
  const newCount=records.filter(g=>!prevIds.has(g.id)).length;
  const newest=mergeRecords(previous,[])[0]?.id;
  const newerCount=records.filter(g=>!prevIds.has(g.id)&&(!newest||g.id.length>String(newest).length||(g.id.length===String(newest).length&&g.id>String(newest)))).length;
  if(old)old.records=records;
  else{
    profiles.push({player:target,url:'https://playaram.gg/ko/profile/kr/'+encodeURIComponent(target),records});
    if(!names.some(name=>accountIdentity(name)===accountIdentity(target)))names.push(target);
    if(!extraAccounts.some(name=>accountIdentity(name)===accountIdentity(target)))extraAccounts.push(target);
    addTab(target);
  }
  if(focus&&(!old||player!==old.player)){
    selectPlayer(old?.player||target);
    if(activeMainTab!=='admin')gotoAnalysis('games');
    byId('query').value='';
  }
  games=flattenedProfiles();
  rankings.clear();
  suggestionRecords=undefined;
  const date=new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date());
  const changed=JSON.stringify(previous)!==JSON.stringify(records)||missionToday>0||missionWeek>0||afterState.reduction.total!==beforeState.reduction.total;
  GymRPG.update(old?.player||target,records);
  const saved=globalThis.MayhemLocalAdmin?.saveRecords()===true;
  try{renderOverview();resetPage();}catch(error){console.error('전적 저장 후 화면 표시 오류',error);if(batch)batch.warnings.push(target+' 화면 재표시 오류: '+String(error?.message||error));}
  byId('snapshot-date').textContent='한국 서버 · 관리자 갱신 '+date+(changed?' · 전적 변경':' · 신규 변경 없음')+' · 공개 게시 전';
  return {newCount,newerCount,missionToday,missionWeek,changed,sourceUpdate:result.sourceUpdate,saved,latest:records[0],sourceLatest:mergeRecords([],incoming)[0],sourceCount:incoming.length,detailCount:records.filter(g=>MayhemMatch.full(MayhemMatch.clean(g.matchDetail))).length};
}
let bulkReport=null;
function refreshCoverage(targets){
  const idx=MayhemMatch.index(profiles), unique=new Map();let accounts=0;
  for(const p of profiles){if(!targets.some(t=>accountIdentity(t)===accountIdentity(p.player)))continue;accounts++;for(const g of p.records){const id=String(g.id),d=idx.byId.get(id);if(!unique.has(id))unique.set(id,{id,player:p.player,champion:g.champion,detail:MayhemMatch.matches(d,g,p.player)?d:null});}}
  const rows=[...unique.values()].map(g=>{const ps=g.detail?.teams?.flatMap(t=>t.players)||[];return {id:g.id,player:g.player,champion:g.champion,roster:ps.length,damage:ps.filter(p=>p.damage!=null).length,taken:ps.filter(p=>p.taken!=null).length,kda:ps.filter(p=>p.kda).length,gold:ps.filter(p=>p.gold!=null).length,items:ps.filter(p=>Array.isArray(p.items)).length,augments:ps.filter(p=>Array.isArray(p.augments)).length,tagged:ps.filter(p=>p.name.includes('#')).length,full:MayhemMatch.full(g.detail)};});
  return {accounts,total:rows.length,full:rows.filter(r=>r.full).length,roster:rows.filter(r=>r.roster===10).length,damage:rows.filter(r=>r.damage===10).length,missing:rows.filter(r=>!r.full)};
}
function updateBulkReport(state){
  if(!batch||batch.focusGameId)return null;const coverage=refreshCoverage(batch.players);bulkReport={version:'1.4.20',createdAt:new Date().toISOString(),state,coverage,errors:[...batch.errors],warnings:[...batch.warnings],accounts:[...batch.reports]};byId('bulk-report-download').disabled=false;return coverage;
}
function advanceRefresh(){
  if(!batch)return;
  if(batch.index>=batch.players.length){
    const {ok,total,latest,missionToday,missionWeek,errors,warnings,details,changed,focusGameId,mode,followDetails,players}=batch;
    const c=updateBulkReport('collection-finished');
    const confirmed=batch.reports.filter(r=>r.mode==='basic'&&['changed','checked'].includes(r.sourceUpdate)).length;
    const result=(mode==='basic'?'원본 갱신 확인 '+confirmed+'/'+batch.players.length+'장 · ':'')+'전적 수신 '+ok+'/'+batch.players.length+'장 원판 · 변경 '+changed.size+'장 · 신규 경기 '+latest+'건 · 오늘 미션 +'+missionToday+'경기 / 주간 +'+missionWeek+'경기'+(c&&mode!=='basic'?' · 고유 경기 '+c.total+'건 · 전체 상세 '+c.full+'/'+c.total+' · 명단 '+c.roster+'/'+c.total+' · 딜량 '+c.damage+'/'+c.total+(c.full<c.total?' · 일부 수집 (미완료 '+(c.total-c.full)+'경기, 보고서 확인)':' · 상세 수집 완료'):'')+(total>latest?' · 이전 누락 '+(total-latest)+'건':'')+(errors.length?' · 계정 실패 '+errors.length+'건: '+errors.slice(0,3).join(' / '):'')+(warnings.length?' · 경고 '+warnings.length+'건: '+warnings.slice(0,2).join(' / '):'')+(focusGameId&&details.length?' · '+details.join(' / '):'');
    finishRefresh(result+' · '+(ok>0?'공개 게시 중…':'공개 게시 안 됨'));
    if(ok>0){const output=activeStatus;Promise.resolve(globalThis.MayhemLocalAdmin?.publishRecords()).catch(()=>false).then(success=>{if(bulkReport&&!focusGameId)bulkReport.state=success?'published':'publish-failed';if(!batch){output.textContent=result+' · '+(success?'확보 기록 공개 게시 완료':'공개 게시 실패 · 관리자 메뉴에서 재시도');refreshStatus.textContent=output.textContent;if(followDetails&&success&&adminUnlocked)startRefresh(players,output,'','detail');}});}
    return;
  }
  const target=batch.players[batch.index];
  requestId=globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random();
  refreshReady=false;batch.partial=false;
  if(!batch.round)batch.accountNew=0;
  activeStatus.textContent='['+(batch.index+1)+'/'+batch.players.length+'] '+target+' · '+(batch.mode==='detail'?'누락 상세 수집 ('+(batch.pass+1)+'차)':'기본 전적 갱신 연결 중…');
  refreshTimer=setTimeout(()=>{batch.errors.push(target+' (확장 1.4.20 응답 없음)');saveDetailDiagnostic(null,'확장 프로그램 응답 없음');nextRefresh();},15000);
  window.postMessage({type:'mayhem-refresh-request-v1420',id:requestId,players:[target],focusGameId:batch.focusGameId,chunked:batch.mode==='detail',basicOnly:batch.mode==='basic',detailOnly:batch.mode==='detail',skipDetailIds:[...batch.attempted],knownDetailIds:[...MayhemMatch.index(profiles).byId].filter(([,d])=>MayhemMatch.full(d)).map(([id])=>id)},location.origin==='null'?'*':location.origin);
}
function nextRefresh(){
  clearTimeout(refreshTimer);requestId='';refreshReady=false;
  if(batch.accountOK)batch.ok++;
  batch.index++;batch.round=0;batch.pass=0;batch.attempted=new Set();batch.accountOK=false;
  advanceRefresh();
}
function continueDetail(result){
  if(!batch||batch.mode!=='detail'||batch.focusGameId||!result?.diagnostics?.chunked)return false;
  const d=result.diagnostics,ids=Array.isArray(d.attemptedIds)?d.attemptedIds:[];
  ids.forEach(id=>batch.attempted.add(String(id)));
  const target=batch.players[batch.index],idx=MayhemMatch.index(profiles),p=profiles.find(p=>accountIdentity(p.player)===accountIdentity(target));
  const missing=(p?.records||[]).filter(g=>!MayhemMatch.full(idx.byId.get(String(g.id)))).map(g=>String(g.id));
  batch.reports.push({player:target,pass:batch.pass+1,round:batch.round+1,attempted:ids,missing,diagnostics:d,warning:result.warning||''});
  if(!missing.length||batch.round>=23)return false;
  const remaining=Array.isArray(d.remainingIds)?d.remainingIds.filter(id=>missing.includes(String(id))&&!batch.attempted.has(String(id))):[];
  if(!(remaining.length&&ids.length)){
    if(batch.pass>=1||!batch.attempted.size)return false;
    batch.pass++;batch.attempted.clear();
  }
  clearTimeout(refreshTimer);requestId='';refreshReady=false;batch.round++;
  advanceRefresh();return true;
}
function startRefresh(players,status=refreshStatus,focusGameId='',mode=focusGameId?'focus':'basic',followDetails=false){
  if(!adminUnlocked)return;
  if(batch||guideSinglePending||globalThis.MayhemLocalAdmin?.isPublishing()||globalThis.MayhemLocalAdmin?.isGuideRunning()){status.textContent='전적 갱신 또는 공개 게시 중입니다. 완료 후 다시 눌러주세요.';return;}
  const clean=[...new Map(players.filter(name=>typeof name==='string'&&/^.{1,40}#[\p{L}\p{N}]{3,5}$/u.test(name)).map(name=>[accountIdentity(name),name])).values()];
  if(!clean.length){status.textContent='유효한 Riot ID가 없습니다.';return;}
  activeStatus=status;
  batch={players:clean,focusGameId,mode,followDetails,index:0,ok:0,total:0,latest:0,missionToday:0,missionWeek:0,errors:[],warnings:[],details:[],changed:new Set(),partial:false,round:0,pass:0,attempted:new Set(),accountOK:false,reports:[]};
  refreshButton.disabled=true;
  refreshFullButton.disabled=true;
  byId('register').disabled=true;
  byId('refresh-selected').disabled=true;
  byId('lookup').disabled=true;
  byId('detail-focus-start').disabled=true;
  try{advanceRefresh();}catch(error){finishRefresh('갱신 시작 실패 · '+String(error?.message||error));}
}
refreshButton.onclick=()=>startRefresh(profiles.map(p=>p.player));
refreshFullButton.onclick=()=>startRefresh(profiles.map(p=>p.player),refreshStatus,'','basic',true);
byId('bulk-report-download').onclick=()=>{if(!adminUnlocked||!bulkReport)return;const u=URL.createObjectURL(new Blob([JSON.stringify(bulkReport,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='mayhem-bulk-detail-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
byId('detail-focus-start').onclick=()=>{if(!adminUnlocked)return;const target=byId('admin-account-select').value||player;const id=byId('detail-focus-id').value.trim();if(!target||!/^\d{1,20}$/.test(id)){byId('detail-diagnostic-status').textContent='원판과 숫자 경기 ID를 입력하세요.';return;}startRefresh([target],refreshStatus,id);if(batch?.focusGameId===id)byId('detail-diagnostic-status').textContent='원본 경기 상세 진단 중…';};
byId('detail-diagnostic-download').onclick=()=>{if(!adminUnlocked||!detailDiagnostic)return;const u=URL.createObjectURL(new Blob([JSON.stringify(detailDiagnostic,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='mayhem-detail-diagnostic-'+detailDiagnostic.gameId+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
byId('refresh-selected').onclick=()=>{const target=byId('admin-account-select').value||findAccount(byId('account').value.trim())||player;if(!target){refreshStatus.textContent='갱신할 원판을 선택하세요.';return;}startRefresh([target]);};
window.addEventListener('message',event=>{
  if(event.source!==window||event.origin!==location.origin||!batch||!requestId||event.data?.id!==requestId||!supportedExtensions.has(event.data.version))return;
  const target=batch.players[batch.index];
  if(event.data.type==='mayhem-refresh-ready'){
    if(refreshReady)return;
    refreshReady=true;extensionVerified=true;connectedExtension=event.data.version;
    byId('extension-status').textContent='웹 1.8.6 · 연결된 확장 프로그램 '+event.data.version+' ✓';
    clearTimeout(refreshTimer);
    activeStatus.textContent='['+(batch.index+1)+'/'+batch.players.length+'] '+target+' · PlayARAM.gg에서 갱신 및 조회 중…'+(event.data.version?' (v'+event.data.version+')':'');
    refreshTimer=setTimeout(()=>{saveDetailDiagnostic(null,'상세 수집 시간 초과');if(batch.partial||batch.accountOK){batch.accountOK=true;batch.warnings.push(target+' 우선 반영 유지 · 추가 수집 시간 초과');}else batch.errors.push(target+' (갱신 시간 초과)');batch.warnings.push('응답 시간 초과로 남은 계정 중단 · Chrome 확장 새로고침 후 재시도');batch.followDetails=false;batch.players.slice(batch.index+1).forEach(p=>batch.errors.push(p+' (미실행)'));if(batch.accountOK)batch.ok++;batch.index=batch.players.length;advanceRefresh();},batch.focusGameId?480000:batch.mode==='basic'?240000:240000);
  }else if(event.data.type==='mayhem-refresh-progress'){
    try{
      const result=event.data.result;
      if(result?.diagnostics?.sourceControl&&batch.mode==='basic'){
        const entry={player:target,mode:'basic-progress',sourceUpdate:result.sourceUpdate,diagnostics:result.diagnostics,warning:result.warning||'',phase:result.phase};
        bulkReport={version:'1.4.20',createdAt:new Date().toISOString(),state:'in-progress',accounts:[...batch.reports,entry],errors:[...batch.errors],warnings:[...batch.warnings]};byId('bulk-report-download').disabled=false;
      }
      if(!result?.records?.length){activeStatus.textContent='['+(batch.index+1)+'/'+batch.players.length+'] '+target+' · '+(result?.phase==='source-waiting'?'원본 완료 대기 '+(result.remainingSeconds??'')+'초 · '+(result.warning||result.sourceLabel||'열린 탭 확인'):result?.phase==='source-requested'?'원본 갱신 요청 중':result?.phase==='source-error'?(result.warning||'원본 스크립트 호출 실패'):result?.phase==='source-inspect'?(result.warning||'원본 갱신 버튼 탐색 중'):'원본 페이지 갱신 준비 중…');return;}
      const data=acceptResult(result,target,batch.players.length===1);
      batch.partial=true;batch.accountOK=true;
      if(data.changed)batch.changed.add(target);
      if(!data.saved&&!batch.warnings.includes(target+' 브라우저 저장 실패'))batch.warnings.push(target+' 브라우저 저장 실패');
      batch.total+=data.newCount;
      batch.accountNew+=data.newCount;
      batch.latest+=data.newerCount;
      batch.missionToday+=data.missionToday;batch.missionWeek+=data.missionWeek;
      activeStatus.textContent='['+(batch.index+1)+'/'+batch.players.length+'] '+target+' · '+data.sourceCount+'경기 '+(result.phase==='source-waiting'?'원본 탭에서 완료 대기 중'+(Number.isFinite(result.remainingSeconds)?' ('+result.remainingSeconds+'초)':'')+(result.sourceLabel?' · '+result.sourceLabel:'')+(result.warning?' · '+result.warning:''):result.phase==='source-requested'?'원본 갱신 요청 중':result.phase==='source-error'?(result.warning||'원본 스크립트 호출 실패'):result.phase==='source-inspect'?(result.warning||'원본 버튼 탐색 중'):result.phase==='source-finished'?'원본 확인 '+(result.sourceUpdate||''):'우선 반영')+' · 상세 '+data.detailCount+'건 · 오늘 미션 +'+data.missionToday+'경기 · 최신 '+data.latest.champion+' ('+data.latest.id+') · 추가 확인 중…';
      if(activeStatus!==refreshStatus)refreshStatus.textContent=activeStatus.textContent;
    }catch(error){console.warn('전적 우선 반영 실패',error);}
  }else if(event.data.type==='mayhem-refresh-response'){
    const result=event.data.result;
    saveDetailDiagnostic(result?.results?.[0],result?.error);
    try{
      if(result?.error)throw Error(result.error);
      if(result?.results?.[0])batch.reports.push({player:target,mode:batch.mode,sourceUpdate:result.results[0].sourceUpdate,diagnostics:result.results[0].diagnostics,warning:result.results[0].warning||result.results[0].error||''});
      const data=acceptResult(result?.results?.[0],target,batch.players.length===1);
      batch.accountOK=true;
      if(data.changed)batch.changed.add(target);
      batch.details.push(target+' · 원본 '+({'changed':'신규 경기 확인','checked':'갱신 완료 신호 확인','cooldown':'쿨다운','not-clicked':'버튼 미실행','unconfirmed':'완료 미확인','detail-only':'상세 조회만'}[data.sourceUpdate]||'기존 기록 조회')+' · '+data.sourceCount+'건 수신 · 상세 '+data.detailCount+'건 · 신규 '+(batch.accountNew+data.newCount)+'건 · 현재 오늘 '+GymRPG.state(target).missions[0].progress+'경기 / 주간 '+GymRPG.state(target).missions.find(m=>m.weekly&&m.key==='matches').progress+'경기 · 최신 '+data.latest.champion+' #'+data.latest.id);
      if(data.sourceLatest?.id!==data.latest?.id)batch.warnings.push(target+' 원본보다 최신인 기존 기록 유지');
      batch.total+=data.newCount;
      batch.accountNew+=data.newCount;
      batch.latest+=data.newerCount;
      batch.missionToday+=data.missionToday;batch.missionWeek+=data.missionWeek;
      if(!data.saved)batch.warnings.push(target+' 저장 실패(현재 화면만 반영)');
      if(result.results[0].warning)batch.warnings.push(target+' '+result.results[0].warning);
      else if(!['changed','checked','detail-only'].includes(data.sourceUpdate))batch.warnings.push(target+' 원본 표시 기록 사용');
    }catch(error){if(batch.partial||batch.accountOK){batch.accountOK=true;batch.warnings.push(target+' 우선 수집 기록 유지; 추가 확인 실패 ('+String(error?.message||error)+')');}else batch.errors.push(target+' ('+String(error?.message||error)+')');}
    if(batch.mode==='basic'&&result?.results?.[0]?.diagnostics?.sourceTabKept&&result.results[0].sourceUpdate!=='cooldown'){
      batch.warnings.unshift(target+' 원본 갱신 미확인 · PlayARAM.gg 탭 유지 · 원본에서 직접 갱신 후 다시 실행');
      batch.followDetails=false;batch.players.slice(batch.index+1).forEach(p=>batch.errors.push(p+' (원본 갱신 확인 필요로 미실행)'));
      if(batch.accountOK)batch.ok++;batch.index=batch.players.length;advanceRefresh();return;
    }
    if(!result?.error&&batch.accountOK&&continueDetail(result?.results?.[0]))return;
    nextRefresh();
  }
});

byId('import-records').onchange=async event=>{
  if(!adminUnlocked)return;
  const status=byId('admin-file-status');if(batch||guideSinglePending||globalThis.MayhemLocalAdmin?.isPublishing()||globalThis.MayhemLocalAdmin?.isGuideRunning()){status.textContent='갱신/공개 게시 완료 후 가져오세요.';event.target.value='';return;}
  const file=event.target.files?.[0];if(!file)return;
  try{if(file.size>20000000)throw Error('파일 크기 제한');const raw=JSON.parse(await file.text());if(!adminUnlocked)return;applySnapshot(raw,true);const saved=globalThis.MayhemLocalAdmin?.saveRecords()===true;status.textContent='가져오기 완료 · '+profiles.length+'장 원판 / '+games.length+'경기'+(saved?' · 브라우저 저장 완료 · 공개 게시 별도':' · 저장 실패 (현재 탭만 반영)');}
  catch(e){status.textContent='가져오기 실패: '+e.message;}finally{event.target.value='';}
};
byId('export-records').onclick=()=>{
  if(!adminUnlocked)return;
  const status=byId('admin-file-status');if(batch||guideSinglePending||globalThis.MayhemLocalAdmin?.isPublishing()||globalThis.MayhemLocalAdmin?.isGuideRunning()){status.textContent='갱신/공개 게시 완료 후 내보내세요.';return;}
  const data={schema:2,rpg:GymRPG.dump(),guides:GuideRank.dump(),date:new Intl.DateTimeFormat('ko-KR',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date()),profiles};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=element('a');a.href=url;a.download='records.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='records.json 다운로드 요청 완료. GitHub에 업로드하세요.';
};


GymNotices.init([{"date": "2026.12.06", "title": "1.7.6 원판 세계관 개편", "body": "등록된 Riot ID 하나가 헬스장의 원판 한 장이 됩니다. 원판 보관함, 중량 분류, 주조 등급, 각인 50종, 일일·주간 주조 미션을 새롭게 정리했습니다. 기존 전적과 획득 조건은 유지합니다.", "category": "업데이트", "pinned": true, "id": "update-176"},{"date": "2026.12.06", "title": "1.7.4 전적 칭호 정비", "body": "현재 전적 칭호와 누적 훈련 배지를 분리하고 50종 배지 이름을 실제 획득 조건에 맞게 정리했습니다.", "category": "업데이트", "pinned": true, "id": "update-174"}, {"date": "2026.12.06", "title": "1.7.2 헬스 클럽 명칭 개편", "body": "회원 등급, 훈련 포인트(TP), 훈련 배지, 훈련 과제, 훈련 성과 등 헬스장 명칭으로 통일했습니다.", "category": "업데이트", "pinned": true, "id": "update-172"}, {"date": "2026.12.06", "title": "1.7.1 공지사항 게시판 업데이트", "body": "관리자 공지 작성·수정·삭제 및 상단 고정 기능을 추가했습니다.", "category": "업데이트", "pinned": true, "id": "update-171"}, {"date": "2026.12.06", "title": "1.7.0 헬스 클럽 성장 시스템 업데이트", "body": "회원 등급·훈련 포인트, 훈련 배지 50종, 일일 및 주간 훈련 과제, 헬스장 명예의 전당을 추가했습니다. 실제 확인한 경기 기록을 누적합니다."}, {"date": "2026.12.06", "title": "1.6.0 업데이트 안내", "body": "회원 카드 접기·펼치기, 증강 조합 실험실 및 챔피언 원판 티어 추가. 계정 추가와 경기 갱신은 관리자가 진행하며 공개 웹은 조회 전용입니다."}]);
