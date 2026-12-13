(function(){
'use strict';
var D={}, app=document.getElementById('app');
var BASE_DESC='네 개의 마법 왕국과 검은 장미의 전설을 담은 판타지 애니메이션 프로젝트.';
var NAV=[['home','HOME'],['intro','INTRODUCTION'],['world','WORLD'],['story','STORY'],['episodes','EPISODES'],['characters','CHARACTERS'],['video','VIDEO'],['music','MUSIC'],['shop','SHOP'],['membership','MEMBERSHIP'],['news','NEWS'],['contact','CONTACT'],['mypage','MY PAGE']];

/* helpers: all text goes through textContent */
function h(tag,attrs){
  var e=document.createElement(tag),i,k,c;
  if(attrs)for(k in attrs){var v=attrs[k]; if(v===false||v==null)continue; if(k==='class')e.className=v; else if(k==='on'){for(var ev in v)e.addEventListener(ev,v[ev]);} else e.setAttribute(k,v===true?'':v);}
  for(i=2;i<arguments.length;i++){c=arguments[i]; if(c==null||c===false)continue; if(Array.isArray(c))c.forEach(function(x){if(x!=null&&x!==false)e.appendChild(typeof x==='string'?document.createTextNode(x):x)}); else e.appendChild(typeof c==='string'?document.createTextNode(c):c);}
  return e;
}
function bd(kind,text){return h('span',{class:'bd '+kind},text);}
function ph(en,ko,desc){return h('div',{class:'phead'},h('div',{class:'wrap'},h('h1',null,en,h('span',null,ko)),desc&&h('p',null,desc)));}
function sechd(kick,title,link,label){return h('div',{class:'sechd'},h('div',null,h('span',{class:'kicker'},kick),h('h2',{class:'t'},title)),link&&h('a',{class:'more',href:'#'+link},label||'VIEW ALL'));}
function sec(alt){var a=[].slice.call(arguments,1);return h('section',{class:'sec'+(alt?' alt':'')},h('div',{class:'wrap'},a));}
function note(strong,text){return h('p',{class:'note'},h('b',null,strong+' '),text);}
function table(head,rows){return h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,head.map(function(x){return h('th',null,x)}))),h('tbody',null,rows.map(function(r){return h('tr',null,r.map(function(c){return h('td',null,c)}))}))));}
var STATUS={production:['prep','제작 진행 중'],preparing:['prep','준비 중'],live:['live','공개'],scheduled:['prep','공개 예정']};

/* ---------- views ---------- */
var V={};

V.home=function(){
  var ep=D.episodes[0], vids=D.videos.items.filter(function(v){return !v.vertical}).slice(0,3), news=D.news.slice(0,2);
  var hero=h('section',{class:'hero'},
    h('img',{class:'poster',src:'assets/hero_kingdoms.jpg',alt:'구름 위에 펼쳐진 네 개의 마법 왕국 풍경'}),
    h('video',{src:'assets/hero_kingdoms.mp4',autoplay:true,muted:true,loop:true,playsinline:true,preload:'metadata','aria-hidden':'true'}),
    h('svg',{class:'circle','aria-hidden':'true'},h('use',{href:'#ring'})),
    h('div',{class:'in'},
      h('svg',{class:'mark','aria-hidden':'true'},h('use',{href:'#mark'})),
      h('h1',null,'BLACK ROSE'),h('p',{class:'ko'},'검은 장미'),
      h('p',{class:'copy'},'네 개의 왕국, 하나의 운명.',h('br'),'검은 장미의 전설이 시작된다.'),
      h('div',{class:'btns'},h('a',{class:'bt fill',href:'#intro'},'작품 소개'),h('a',{class:'bt',href:'#world'},'세계관 보기'),h('a',{class:'bt',href:'#episodes'},'에피소드 보기'))));
  var hv=hero.querySelector('video'); hv.muted=true;
  return [hero,
    sec(false,sechd('INTRODUCTION','작품 소개','intro','자세히'),h('div',{class:'split'},
      h('div',null,h('p',{class:'lead',style:'margin:0'},'서로 다른 마법의 힘을 가진 네 개의 왕국. 빛과 어둠, 숲과 불꽃이 공존하는 세계에서 새로운 운명의 이야기가 시작된다.'),
        h('p',{class:'lead'},'왕국을 둘러싼 갈등과 마법의 비밀, 그리고 아직 밝혀지지 않은 검은 장미의 전설.')),
      h('div',{class:'pic'},h('img',{src:'assets/princess.jpg',alt:'달빛 아래 장미 정원에 선 분홍 머리의 BLACK ROSE',loading:'lazy'})))),
    sec(true,sechd('FOUR KINGDOMS','네 개의 왕국','world','WORLD'),kcards()),
    sec(false,sechd('LATEST EPISODE','최신 에피소드','episodes','EPISODES'),epcard(ep)),
    sec(true,sechd('CHARACTERS','캐릭터 미리보기','characters','CHARACTERS'),chars(D.characters.slice(0,4))),
    sec(false,sechd('OFFICIAL VIDEO','공식 영상','video','VIDEO'),h('div',{class:'vgrid'},vids.map(vcard))),
    sec(true,sechd('MUSIC','OST','music','MUSIC'),emptyBox('정식 OST는 추후 별도 제작 예정입니다','등록된 정식 음원은 없습니다.')),
    sec(false,sechd('DIGITAL CONTENT','디지털 콘텐츠','shop','SHOP'),emptyBox('판매 중인 상품이 없습니다','실제로 등록된 상품만 판매 대상으로 표시합니다.')),
    sec(true,sechd('NEWS','최신 소식','news','NEWS'),newsList(news))];
};
function emptyBox(a,b){return h('div',{class:'empty'},h('b',null,a),b);}
function kcards(){return h('div',{class:'g4'},D.kingdoms.map(function(k,i){return h('a',{class:'card',href:'#kingdom-'+k.id},h('div',{class:'im'},h('img',{src:k.img,alt:k.alt,loading:'lazy'})),h('div',{class:'tx'},h('small',null,'0'+(i+1)+' · '+k.en),h('h3',null,k.name),h('ul',{class:'tags'},k.tags.map(function(t){return h('li',null,t)}))))}));}
function epcard(ep){
  var st=STATUS[ep.status];
  return h('div',{class:'ep'},
    h('div',{class:'th'},h('img',{src:ep.thumb,alt:'제1화 썸네일(본편 제작 진행 중)',loading:'lazy'}),ep.status!=='live'&&h('span',null,'제작 진행 중')),
    h('div',null,h('small',{class:'kicker'},ep.code),h('h3',null,ep.title),h('p',{style:'margin:0;color:var(--silver)'},ep.synopsis),
      h('div',{class:'meta'},bd(st[0],st[1]),bd('free','무료 공개 예정'),bd('future','러닝타임 '+ep.runtime),bd('future','공개 예정일 '+(ep.release||'미정'))),
      h('div',{class:'btns'},h('a',{class:'bt',href:'#episode-'+ep.no},'상세 보기'),playBtn(ep))));
}
function playBtn(ep){
  var v=ep.video;
  if(ep.status!=='live')return h('button',{class:'bt',type:'button',disabled:true},'본편 제작 진행 중');
  if(v.type==='file')return h('button',{class:'bt fill',type:'button',on:{click:function(){openDlg(v.src,ep.title)}}},'재생');
  if(v.type==='youtube')return h('a',{class:'bt fill',href:v.url,target:'_blank',rel:'noopener'},'YouTube에서 보기');
  return h('button',{class:'bt',type:'button',disabled:true},'재생 준비 중');
}
function chars(list,cls){return h('div',{class:cls||'g4'},list.map(function(c){
  return h('a',{class:'card',href:'#character-'+c.id},(c.revealed&&c.img)?h('div',{class:'im'},h('img',{src:c.img,alt:c.alt,loading:'lazy'})):h('div',{class:'sil'},h('svg',{'aria-hidden':'true'},h('use',{href:'#sil'})),h('span',null,'?')),
    h('div',{class:'tx'},h('small',null,c.role),h('h3',null,c.name)));}));}
function vcard(v){
  return h('button',{class:'vc'+(v.vertical?' v':''),type:'button',on:{click:function(){openDlg(v.src,v.title)}},'aria-label':v.title+' 재생'},
    h('div',{class:'im'},h('img',{src:v.poster,alt:v.title+' 미리보기',loading:'lazy'}),h('span',{class:'pl'})),
    h('div',{class:'tx'},h('small',null,catName(v.cat)),h('h3',null,v.title)));
}
function catName(id){var c=D.videos.categories.filter(function(x){return x[0]===id})[0];return c?c[1]:id;}
function newsList(list){return h('div',{class:'nws'},list.map(function(n){return h('article',{class:'nw'},h('time',{datetime:n.date},n.date),h('span',null,bd('future',n.cat)),h('div',null,h('h3',null,n.title),h('p',null,n.body)));}));}

V.intro=function(){
  return [ph('INTRODUCTION','작품 소개','독립 판타지 애니메이션 및 디지털 콘텐츠 브랜드, BLACK ROSE.'),
    sec(false,h('div',{class:'split'},
      h('div',null,h('span',{class:'kicker'},'BLACK ROSE - 검은 장미'),h('h2',{class:'t'},'서로 다른 마법의 힘을 가진 네 개의 왕국'),
        h('p',{class:'lead'},'빛과 어둠, 숲과 불꽃이 공존하는 세계에서 새로운 운명의 이야기가 시작된다.'),
        h('p',{class:'lead'},'왕국을 둘러싼 갈등과 마법의 비밀, 그리고 아직 밝혀지지 않은 검은 장미의 전설. 각자의 운명을 짊어진 이들이 어떤 미래를 맞이하게 될 것인가?'),
        h('dl',{class:'kv'},h('dt',null,'장르'),h('dd',null,'판타지 · 마법 · 왕국 전쟁 · 모험 · 드라마 · 미스터리'),h('dt',null,'첫 번째 작품'),h('dd',null,'BLACK ROSE EPISODE 01'),h('dt',null,'형태'),h('dd',null,'독립 판타지 애니메이션 및 디지털 콘텐츠'))),
      h('div',{class:'pic'},h('img',{src:'assets/scene02.jpg',alt:'장미 정원의 BLACK ROSE',loading:'lazy'})))),
    sec(true,sechd('FOUR KINGDOMS','네 개의 왕국','world','WORLD'),kcards())];
};

V.world=function(){return [ph('WORLD','세계관','네 개의 왕국은 각자 독립된 카드와 상세 소개를 가집니다.'),sec(false,kcards(),note('공개 정책','왕국의 정식 이름, 역사, 인물 관계는 확정되기 전에 공개하지 않습니다. 현재 표기는 분류명입니다.'))];};
function kingdom(id){
  var k=D.kingdoms.filter(function(x){return x.id===id})[0]; if(!k)return notFound();
  var i=D.kingdoms.indexOf(k), nx=D.kingdoms[(i+1)%4];
  return [ph(k.en,k.name),h('div',{class:'wrap'},h('p',{class:'crumb'},h('a',{href:'#world'},'WORLD'),' / '+k.name)),
    sec(false,h('div',{class:'split'},h('div',{class:'pic'},h('img',{src:k.img,alt:k.alt})),
      h('div',null,h('span',{class:'kicker'},'DETAIL'),h('h2',{class:'t'},k.name),h('ul',{class:'list'},k.tags.map(function(t){return h('li',null,t)})),
        h('p',{class:'lead'},'이 왕국의 상세 설정은 에피소드가 공개되는 순서에 맞춰 추가됩니다.'),
        note('미확정','왕국의 정식 명칭, 역사, 다른 왕국과의 관계는 아직 확정되지 않아 표시하지 않습니다.'),
        h('div',{class:'btns'},h('a',{class:'bt',href:'#world'},'WORLD 목록'),h('a',{class:'bt',href:'#kingdom-'+nx.id},'다음 · '+nx.name)))))];
}

V.story=function(){
  var blocks=[['네 왕국의 관계','서로 다른 마법의 힘을 가진 네 개의 왕국이 한 세계에 공존합니다.'],['마법의 세계','빛, 어둠, 숲, 불꽃. 각 왕국의 마법은 서로 다른 색을 띱니다.'],['왕국 사이의 갈등','왕국을 둘러싼 갈등이 이야기의 배경에 흐르고 있습니다.'],['검은 장미의 전설','아직 밝혀지지 않은 전설입니다. 한 장의 검은 꽃잎에서 이야기가 시작됩니다.'],['주인공의 운명','각자의 운명을 짊어진 이들이 어떤 미래를 맞이하게 될지는 아직 알 수 없습니다.'],['앞으로 펼쳐질 이야기','제1화에서 시작된 마법은 다음 에피소드에서 이어집니다.']];
  return [ph('STORY','스토리','핵심 반전과 후반부 내용은 공개하지 않습니다.'),
    sec(false,h('div',{class:'g3'},blocks.map(function(b,i){return h('div',{class:'tier'},h('small',{class:'kicker'},'0'+(i+1)),h('h3',null,b[0]),h('p',{style:'color:var(--mute);margin:0'},b[1]));})),
      h('p',{class:'lead',style:'margin-top:36px'},'세상을 지배할 수도, 구원할 수도 있는 힘. 그것은 검은 장미라 불렸다.'),
      h('div',{class:'btns',style:'margin-top:24px'},h('a',{class:'bt fill',href:'#episodes'},'에피소드 보기')))];
};

V.episodes=function(){
  return [ph('EPISODES','에피소드','에피소드 데이터를 추가하면 이 목록에 계속 이어서 표시됩니다.'),
    sec(false,h('div',{style:'display:grid;gap:20px'},D.episodes.map(epcard)),
      note('안내','본편이 완성되어 업로드되기 전까지는 "제작 진행 중"으로 표시하며 재생할 수 없습니다. 무료와 유료 구분은 에피소드의 access 값(free / premium)으로 관리하는 구조입니다.'))];
};
function episode(n){
  var ep=D.episodes.filter(function(e){return String(e.no)===n})[0]; if(!ep)return notFound();
  var st=STATUS[ep.status];
  return [ph('EPISODE 0'+ep.no,ep.title),h('div',{class:'wrap'},h('p',{class:'crumb'},h('a',{href:'#episodes'},'EPISODES'),' / '+ep.code)),
    sec(false,epcard(ep),h('div',{class:'g2',style:'margin-top:24px'},
      h('div',{class:'tier'},h('small',{class:'kicker'},'SYNOPSIS'),h('p',{style:'margin:0'},ep.synopsis)),
      h('div',{class:'tier'},h('small',{class:'kicker'},'VIDEO SOURCE'),h('p',{style:'margin:0 0 8px;color:var(--silver)'},'본편 영상: '+(ep.status==='live'?'공개':'제작 진행 중 (업로드 전)')),h('p',{style:'margin:0;color:var(--mute);font-size:13.5px'},'본편 mp4 업로드가 끝나면 이곳에 연결합니다. 완성되지 않은 본편은 공개된 것으로 표시하지 않습니다.')))),
    ep.teasers&&ep.teasers.length&&sec(true,sechd('TEASER','티저 콘텐츠'),note('안내','아래 영상은 제1화 티저이며 본편이 아닙니다.'),h('div',{class:'vgrid'},ep.teasers.map(function(id){var v=D.videos.items.filter(function(x){return x.id===id})[0];return v&&vcard(v);}))) ];
}

V.characters=function(){
  return [ph('CHARACTERS','캐릭터','등장인물은 순차적으로 공개합니다.'),
    sec(false,chars(D.characters,'g5'),note('공개 정책','미공개 캐릭터는 실루엣과 물음표로만 표시합니다. 공개 여부는 characters 데이터의 revealed 값으로 관리합니다.'))];
};
function character(id){
  var c=D.characters.filter(function(x){return x.id===id})[0]; if(!c)return notFound();
  if(!c.revealed||!c.img)return [ph('???',c.revealed?'이름 미정':'미공개'),sec(false,h('div',{class:'split'},h('div',{class:'sil pic'},h('svg',{'aria-hidden':'true'},h('use',{href:'#sil'})),h('span',null,'?')),h('div',null,h('h2',{class:'t'},c.revealed?'이름과 디자인은 아직 확정되지 않았습니다':'아직 공개되지 않았습니다'),h('p',{class:'lead'},c.role),h('div',{class:'btns',style:'margin-top:20px'},h('a',{class:'bt',href:'#characters'},'CHARACTERS')))))];
  return [ph(c.name,c.role),h('div',{class:'wrap'},h('p',{class:'crumb'},h('a',{href:'#characters'},'CHARACTERS'),' / '+c.name)),
    sec(false,h('div',{class:'split'},h('div',{class:'pic'},h('img',{src:c.img,alt:c.alt})),
      h('div',null,h('span',{class:'kicker'},c.role),h('h2',{class:'t'},c.name),h('dl',{class:'kv'},c.facts.map(function(f){return [h('dt',null,f[0]),h('dd',null,f[1])]}).reduce(function(a,b){return a.concat(b)},[])),
        note('안내','확정되지 않은 능력과 관계는 표시하지 않습니다.'))))];
}

V.video=function(){
  var cat='all', grid=h('div',{class:'vgrid'}), tabs=h('div',{class:'tabs',role:'group','aria-label':'영상 분류'});
  var st=h('div');
  function render(){
    tabs.innerHTML=''; var all=[['all','전체']].concat(D.videos.categories);
    all.forEach(function(c){tabs.appendChild(h('button',{class:'tab',type:'button','aria-pressed':String(cat===c[0]),on:{click:function(){cat=c[0];render();}}},c[1]));});
    var items=D.videos.items.filter(function(v){return cat==='all'||v.cat===cat});
    grid.innerHTML=''; st.innerHTML='';
    if(items.length)items.forEach(function(v){grid.appendChild(vcard(v))}); else st.appendChild(emptyBox('준비 중입니다',catName(cat)+' 영상은 아직 등록되지 않았습니다.'));
  }
  render();
  return [ph('VIDEO','공식 영상'),sec(false,note('안내',D.videos.note),tabs,st,grid)];
};

V.music=function(){
  var m=D.music;
  return [ph('MUSIC','음악','BLACK ROSE 전용 음악 페이지'),
    sec(false,h('span',{class:'kicker'},'OFFICIAL SOUNDTRACK'),h('h2',{class:'t'},m.ost.label),h('p',{class:'lead'},bd('prep',m.ost.status),' ',m.ost.note),
      h('div',{class:'g3',style:'margin-top:24px'},m.categories.map(function(c){return h('div',{class:'tier'},h('small',{class:'kicker'},'CATEGORY'),h('h3',null,c),h('p',{style:'margin:0;color:var(--mute)'},'추후 별도 제작 예정'));})),
      h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'음원 등록 시 관리하는 항목'),
      h('ul',{class:'tags'},m.fields.map(function(f){return h('li',null,f)}))),
    sec(true,h('span',{class:'kicker'},'TEMPORARY SOUND'),h('h2',{class:'t'},m.temp.label),h('p',{class:'lead'},m.temp.note),
      h('div',{class:'g3',style:'margin-top:24px'},m.temp.items.map(function(t){return h('div',{class:'tier'},bd('future','임시 효과음'),h('h3',null,t.title),h('p',{style:'margin:0;color:var(--mute);font-size:13.5px'},'사용처: '+t.use+' · '+t.how));})),
      note('안내','임시 효과음은 정식 OST와 구분하며, 상업적 이용 권리는 확인되기 전까지 허용된 것으로 표시하지 않습니다.'))];
};

function shopPage(kind,en,ko,extra){
  var s=D.products[kind];
  return [ph(en,ko),sec(false,
    note('안내',extra),
    s.items.length?h('div',{class:'g3'}):emptyBox('현재 판매 중인 상품이 없습니다','실제로 등록된 상품만 이곳에 표시합니다.'),
    h('h3',{style:'font-family:var(--serif);margin:44px 0 14px'},'판매 예정 분류 (등록 전)'),
    h('ul',{class:'tags'},s.planned.map(function(p){return h('li',null,p)})),
    h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'상품 등록 시 관리하는 항목'),
    h('ul',{class:'tags'},D.products.fields.map(function(p){return h('li',null,p)})),
    h('p',{class:'lead'},bd('prep','구매 기능 비활성'),' 결제 연결 전까지 구매 버튼은 표시하지 않습니다.'))];
}
V.shop=function(){return shopPage('digital','SHOP','디지털 콘텐츠 샵','디지털 콘텐츠 판매는 준비 중입니다. 아래 분류는 판매 예정 목록이며 판매 중인 상품이 아닙니다.').concat([sec(true,h('a',{class:'bt',href:'#goods'},'공식 굿즈 보기'))]);};
V.goods=function(){return shopPage('goods','GOODS','공식 굿즈','실제 제작되지 않은 상품은 판매 중으로 표시하지 않습니다. 재고와 주문 관리는 서버 연결 후 추가합니다.');};

V.membership=function(){
  var T=[['비회원','live','현재 가능',['공개 콘텐츠 이용','공지사항 확인']],['무료 회원','prep','준비 중',['공개 콘텐츠 이용','공지사항 확인','기본 회원 페이지']],['프리미엄 회원','future','향후 개발',['향후 유료 콘텐츠 이용','독점 영상 이용','특별 디지털 콘텐츠 이용']]];
  return [ph('MEMBERSHIP','멤버십'),
    sec(false,note('현재 상태','회원 가입과 로그인은 아직 연결되지 않았습니다. 멤버십 결제는 활성화하지 않았으며, 카드 정보나 개인정보를 수집하지 않습니다.'),
      h('div',{class:'g3'},T.map(function(t,i){return h('div',{class:'tier'+(i===2?' pr':'')},bd(t[1],t[2]),h('h3',null,t[0]),h('ul',{class:'list'},t[3].map(function(x){return h('li',null,x)})));})),
      h('p',{class:'lead',style:'margin-top:30px'},'회원별 권한은 서버에서 검증하도록 설계합니다. 화면 표시만으로 권한을 제어하지 않습니다.'))];
};

V.news=function(){return [ph('NEWS','소식','제작 소식, 에피소드 공개, 캐릭터 공개, 세계관 업데이트, 공식 이벤트'),sec(false,newsList(D.news),h('p',{class:'lead',style:'margin-top:28px'},'팬 게시판과 댓글 기능은 서버 연결 후 운영자가 관리할 수 있는 구조로 추가합니다. ',bd('future','향후 개발')))];};

V.contact=function(){
  var types=['일반 문의','애니메이션 관련 문의','협업 문의','콘텐츠 관련 문의','사업 및 제휴 문의'];
  var f=h('form',{class:'fm',novalidate:true}), out=h('div');
  function field(id,label,ctrl){var er=h('span',{class:'er',id:id+'-er','aria-live':'polite'});ctrl.id=id;ctrl.setAttribute('aria-describedby',id+'-er');return h('label',{for:id},label,ctrl,er);}
  var name=h('input',{type:'text',autocomplete:'name',maxlength:'60'}), mail=h('input',{type:'email',autocomplete:'email',maxlength:'120'}),
      type=h('select',null,h('option',{value:''},'선택하세요'),types.map(function(t){return h('option',{value:t},t)})), msg=h('textarea',{maxlength:'2000'});
  f.appendChild(field('c-name','이름',name));f.appendChild(field('c-mail','이메일',mail));f.appendChild(field('c-type','문의 유형',type));f.appendChild(field('c-msg','문의 내용',msg));
  f.appendChild(h('button',{class:'bt fill',type:'submit'},'내용 확인'));
  f.addEventListener('submit',function(e){
    e.preventDefault(); var ok=true;
    function chk(el,cond,m){var er=document.getElementById(el.id+'-er');er.textContent=cond?'':m;el.setAttribute('aria-invalid',cond?'false':'true');if(!cond)ok=false;}
    chk(name,name.value.trim().length>=1,'이름을 입력하세요.');
    chk(mail,/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim()),'올바른 이메일 주소를 입력하세요.');
    chk(type,!!type.value,'문의 유형을 선택하세요.');
    chk(msg,msg.value.trim().length>=10,'문의 내용을 10자 이상 입력하세요.');
    out.innerHTML=''; if(!ok)return;
    var text='[BLACK ROSE 문의]\n이름: '+name.value.trim()+'\n이메일: '+mail.value.trim()+'\n유형: '+type.value+'\n\n'+msg.value.trim();
    out.appendChild(note('전송되지 않았습니다','서버 연결 전이라 이 내용은 어디에도 저장되거나 전송되지 않았습니다. 아래 내용을 복사해 운영자에게 직접 전달하세요.'));
    out.appendChild(h('div',{class:'res'},text));
    out.appendChild(h('button',{class:'bt',type:'button',style:'margin-top:12px',on:{click:function(){try{navigator.clipboard.writeText(text).then(function(){this.textContent='복사했습니다'}.bind(this),function(){this.textContent='복사 실패'}.bind(this));}catch(x){this.textContent='복사 실패';}}}},'내용 복사'));
  });
  return [ph('CONTACT','문의','공식 문의 페이지'),sec(false,note('현재 상태','실제 제출과 저장은 아직 연결되지 않았습니다. 입력값 검증과 내용 복사만 작동합니다.'),f,out)];
};

V.mypage=function(){
  var items=['회원 정보','구매 내역','주문 내역','구독 상태','관심 콘텐츠','다운로드 내역','계정 설정'];
  return [ph('MY PAGE','마이페이지'),sec(false,note('준비 중','로그인과 데이터 저장이 연결되지 않아 아래 기능은 아직 사용할 수 없습니다. 이 화면에는 개인 데이터가 없습니다.'),
    h('div',{class:'g3'},items.map(function(t){return h('div',{class:'tier'},bd('prep','준비 중'),h('h3',null,t),h('p',{style:'margin:0;color:var(--mute);font-size:13.5px'},'로그인 연결 후 제공'));})))];
};

/* admin: status dashboard, not an editing tool */
V.admin=function(){
  var cls={1:['live','현재 구현 가능'],2:['prep','일부 구현 가능'],3:['future','외부 서비스 연결 필요'],4:['future','유료 요금제 필요'],5:['future','향후 개발 필요']};
  var counts=[['에피소드',D.episodes.length],['영상',D.videos.items.length],['음원',D.music.tracks.length],['캐릭터',D.characters.length],['상품',D.products.digital.items.length+D.products.goods.items.length],['소식',D.news.length]];
  var pay=[['디지털 콘텐츠 결제'],['애니메이션 유료 시청'],['OST 구매'],['디지털 아트워크 구매'],['공식 굿즈 주문'],['프리미엄 멤버십'],['정기 구독']];
  return [ph('ADMIN STATUS','관리 현황','이 화면은 보안 기능이 아닌 현황 문서입니다. 편집 기능은 서버 연결 후 제공합니다.'),
    sec(false,note('중요','관리자 권한 검증은 서버에서 해야 합니다. 현재 사이트에는 서버와 로그인이 없어 관리자 기능을 제공하지 않으며, 콘텐츠는 데이터 파일을 직접 수정해 추가합니다. 샘플 데이터로 운영 중인 것처럼 표시하지 않습니다.'),
      h('span',{class:'kicker'},'REGISTRY'),h('h2',{class:'t'},'등록된 콘텐츠 수'),
      h('div',{class:'g3',style:'margin-top:20px'},counts.map(function(c){return h('div',{class:'tier'},h('small',{class:'kicker'},c[0]),h('h3',null,String(c[1])+'개'));}))),
    sec(true,h('span',{class:'kicker'},'FEATURE MATRIX'),h('h2',{class:'t'},'기능 구현 분류'),h('p',{class:'lead'},'1 현재 구현 가능 · 2 일부 구현 가능 · 3 외부 서비스 연결 필요 · 4 유료 요금제 필요 · 5 향후 개발 필요'),
      h('div',{style:'margin-top:24px'},table(['분류','영역','기능','상태'],D.features.map(function(f){return [bd(cls[f[0]][0],f[0]+' '+cls[f[0]][1]),f[1],f[2],f[3]];})))),
    sec(false,h('span',{class:'kicker'},'PAYMENT DESIGN'),h('h2',{class:'t'},'결제 구조 설계 (미연결)'),
      h('p',{class:'lead'},'실제 카드 결제는 활성화하지 않았고, 카드 정보나 결제 정보를 수집하지 않으며, 결제 서비스에 가입하지 않았습니다.'),
      h('div',{style:'margin-top:24px'},table(['결제 구조','현재 상태'],pay.map(function(p){return [p[0],bd('future','미연결')];}))),
      h('div',{class:'g2',style:'margin-top:24px'},
        h('div',{class:'tier'},h('small',{class:'kicker'},'관리 항목 (데이터 구조)'),h('ul',{class:'list'},['상품 가격','주문 번호','주문 상태','결제 상태','환불 상태','구매 내역','판매 현황','관리자 주문 관리'].map(function(x){return h('li',null,x)}))),
        h('div',{class:'tier'},h('small',{class:'kicker'},'연결 전에 필요한 것'),h('ul',{class:'list'},['사업 운영 요건과 사업자 등록 여부 확인','결제 대행 서비스 선택과 계약','서버와 데이터베이스, 로그인 시스템','결제 완료를 서버에서 검증하는 처리','이용약관, 환불 규정, 개인정보 처리방침','판매 대상 콘텐츠의 권리 확인'].map(function(x){return h('li',null,x)}))))),
    sec(true,h('span',{class:'kicker'},'RIGHTS REGISTER'),h('h2',{class:'t'},'콘텐츠별 권리 대장'),
      h('ul',{class:'list'},D.licenses.rules.map(function(x){return h('li',null,x)})),
      h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'AI 이미지·영상 사용 기록'),
      h('div',null,table(['자산','분류','사용 서비스','모델명','상업적 이용','약관 확인일','약관 주소','비고'],D.licenses.ai.map(function(l){return [l.item,l.kind,l.service,l.model,commBadge(l),l.checkedDate||'미확인',l.termsUrl?h('a',{href:l.termsUrl,target:'_blank',rel:'noopener'},'약관'):'미기록',l.note||''];}))),
      h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'음악'),
      h('div',null,table(['항목','구분','출처','라이선스','상업적 이용','상태'],D.licenses.music.map(function(l){return [l.item,bd(l.kind==='정식 OST'?'prep':'future',l.kind),l.source,l.license,commBadge(l),l.status];}))),
      h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'폰트와 디자인'),
      h('div',null,table(['항목','분류','출처','라이선스','상업적 이용','상태'],D.licenses.other.map(function(l){return [l.item,l.kind,l.source,l.license,commBadge(l),bd('prep',l.status)];}))),
      h('h3',{style:'font-family:var(--serif);margin:36px 0 14px'},'기록 양식'),
      h('div',{class:'res'},'{\n  "item": "자산 이름",\n  "service": "사용한 서비스 이름",\n  "model": "모델명",\n  "commercial": "unverified | allowed | restricted | prohibited",\n  "checkedDate": "약관 확인 날짜 (예: 2026-12-13)",\n  "termsUrl": "확인한 약관 주소"\n}'),
      h('p',{class:'lead'},'data/licenses.json의 ai 목록에 위 양식으로 기록합니다.')),
    sec(false,h('span',{class:'kicker'},'DATA PORTABILITY'),h('h2',{class:'t'},'데이터 백업과 이전'),
      h('p',{class:'lead'},'모든 콘텐츠는 JSON 데이터 파일과 일반 이미지·영상 파일로 구성되어 있어 다른 호스팅으로 그대로 복사해 옮길 수 있습니다. 서버 기능을 붙일 때도 같은 데이터 구조를 그대로 사용할 수 있습니다.'),
      h('ul',{class:'tags'},['episodes.json','characters.json','videos.json','music.json','products.json','news.json','kingdoms.json','licenses.json'].map(function(x){return h('li',null,'data/'+x)})))];
};

function commBadge(l){
  var c=l.commercial;
  if(c==='allowed'&&l.checkedDate&&l.termsUrl)return bd('live','허용 확인');
  if(c==='restricted'&&l.checkedDate&&l.termsUrl)return bd('prep','조건부');
  if(c==='prohibited'&&l.checkedDate&&l.termsUrl)return bd('future','불가 확인');
  return bd('prep','미확인');
}
function notFound(){return [ph('404','페이지를 찾을 수 없습니다'),sec(false,h('a',{class:'bt',href:'#home'},'HOME'))];}

/* ---------- meta per page ---------- */
var META={home:['BLACK ROSE | 검은 장미 공식 애니메이션',BASE_DESC],intro:['INTRODUCTION | BLACK ROSE 검은 장미','서로 다른 마법의 힘을 가진 네 개의 왕국과 검은 장미의 전설을 소개합니다.'],world:['WORLD | BLACK ROSE 검은 장미','빛, 어둠, 숲, 불꽃의 네 왕국으로 이루어진 BLACK ROSE의 세계관.'],story:['STORY | BLACK ROSE 검은 장미','네 왕국의 관계와 검은 장미의 전설. 핵심 내용은 공개하지 않습니다.'],episodes:['EPISODES | BLACK ROSE 검은 장미','BLACK ROSE 에피소드 목록과 공개 상태.'],characters:['CHARACTERS | BLACK ROSE 검은 장미','BLACK ROSE의 등장인물 소개.'],video:['VIDEO | BLACK ROSE 검은 장미','BLACK ROSE의 공식 영상과 모션 일러스트.'],music:['MUSIC | BLACK ROSE 검은 장미','BLACK ROSE 음악 페이지.'],shop:['SHOP | BLACK ROSE 검은 장미','BLACK ROSE 디지털 콘텐츠 샵(준비 중).'],goods:['GOODS | BLACK ROSE 검은 장미','BLACK ROSE 공식 굿즈(준비 중).'],membership:['MEMBERSHIP | BLACK ROSE 검은 장미','BLACK ROSE 멤버십 안내.'],news:['NEWS | BLACK ROSE 검은 장미','BLACK ROSE 공지와 제작 소식.'],contact:['CONTACT | BLACK ROSE 검은 장미','BLACK ROSE 공식 문의 페이지.'],mypage:['MY PAGE | BLACK ROSE 검은 장미','회원 개인 페이지(준비 중).'],admin:['ADMIN STATUS | BLACK ROSE 검은 장미','BLACK ROSE 플랫폼 구현 현황과 권리 대장.']};
function setMeta(key,fallbackTitle){
  var m=META[key]||[fallbackTitle||META.home[0],BASE_DESC]; document.title=m[0];
  var d=document.querySelector('meta[name=description]'); if(d)d.setAttribute('content',m[1]);
  var o=document.querySelector('meta[property="og:title"]'); if(o)o.setAttribute('content',m[0]);
}

/* ---------- router ---------- */
function route(){
  var hash=(location.hash||'#home').slice(1)||'home', key=hash, view, m;
  if(m=hash.match(/^kingdom-([a-z]+)$/)){view=kingdom(m[1]);key='world';}
  else if(m=hash.match(/^episode-(\d+)$/)){view=episode(m[1]);key='episodes';}
  else if(m=hash.match(/^character-([a-z0-9-]+)$/)){view=character(m[1]);key='characters';}
  else if(V[hash]){view=V[hash]();}
  else{view=notFound();key='home';}
  app.innerHTML=''; var clone=app.cloneNode(false); [].concat(view).filter(Boolean).forEach(function(n){app.appendChild(n)});
  app.style.animation='none'; void app.offsetWidth; app.style.animation='';
  setMeta(hash.indexOf('-')>-1?key:hash,'BLACK ROSE | 검은 장미');
  [].forEach.call(document.querySelectorAll('.nv a'),function(a){a.classList.toggle('on',a.getAttribute('data-k')===(key==='goods'?'shop':key));});
  closeNav(); window.scrollTo(0,0);
}
/* nav */
var nv=document.getElementById('nv'), bg=document.getElementById('burger');
NAV.forEach(function(n){var a=h('a',{href:'#'+n[0],'data-k':n[0]},n[1]);nv.appendChild(h('li',null,a));});
function closeNav(){nv.classList.remove('open');bg.setAttribute('aria-expanded','false');}
bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',String(o));});
/* dialog */
var dlg=document.getElementById('dlg'),dv=document.getElementById('dv'),dtt=document.getElementById('dt'),lastF=null;
function openDlg(src,title){lastF=document.activeElement;dlg.classList.add('open');dv.src=src;dtt.textContent=title;var p=dv.play();if(p&&p.catch)p.catch(function(){});document.getElementById('dx').focus();}
function closeDlg(){dlg.classList.remove('open');dv.pause();dv.removeAttribute('src');dv.load();if(lastF&&lastF.focus)lastF.focus();}
document.getElementById('dx').addEventListener('click',closeDlg);
dlg.addEventListener('click',function(e){if(e.target===dlg)closeDlg();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dlg.classList.contains('open'))closeDlg();});
/* stars (desktop only, hidden on small screens via CSS) */
(function(){
  var c=document.getElementById('stars'),x=c.getContext('2d'),W,H,S=[];
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<760)return;
  function rs(){W=c.width=innerWidth;H=c.height=innerHeight;} rs(); addEventListener('resize',rs);
  for(var i=0;i<70;i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,p:Math.random()*6.28,v:.4+Math.random()*.9,u:i%7===0});
  function f(t){x.clearRect(0,0,W,H);S.forEach(function(s){var a=.25+.45*Math.abs(Math.sin(t/1000*s.v+s.p));x.fillStyle=s.u?'rgba(197,164,255,'+a+')':'rgba(199,201,214,'+a*.7+')';x.beginPath();x.arc(s.x,s.y,s.r,0,6.2832);x.fill();if(s.u){s.y-=.12;if(s.y<-4)s.y=H+4;}});if(!document.hidden)requestAnimationFrame(f);else setTimeout(function(){requestAnimationFrame(f)},500);}
  requestAnimationFrame(f);
})();
/* ticks for magic circle */
(function(){var g=document.getElementById('ticks'),s='';for(var i=0;i<72;i++){var a=i*5*Math.PI/180,r1=i%6===0?196:200,r2=205;s+='<line x1="'+(200+r1*Math.cos(a)).toFixed(1)+'" y1="'+(200+r1*Math.sin(a)).toFixed(1)+'" x2="'+(200+r2*Math.cos(a)).toFixed(1)+'" y2="'+(200+r2*Math.sin(a)).toFixed(1)+'"/>';}if(g){var ns='http://www.w3.org/2000/svg';var t=document.createElementNS(ns,'svg');t.innerHTML=s;[].slice.call(t.childNodes).forEach(function(n){g.appendChild(n)});}})();

/* boot */
var files=['kingdoms','episodes','characters','videos','music','products','news','licenses','features'];
Promise.all(files.map(function(n){return fetch('data/'+n+'.json').then(function(r){if(!r.ok)throw new Error(n);return r.json();});})).then(function(a){
  files.forEach(function(n,i){D[n]=a[i];}); window.addEventListener('hashchange',route); route();
}).catch(function(){app.innerHTML='';app.appendChild(h('div',{class:'wrap sec'},h('p',{class:'lead'},'콘텐츠 데이터를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.')));});
})();
