{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RIDI='https://heiroku24.github.io/RIDIVERSE/',MZ='https://heiroku24.github.io/-/?nogate=1';

/* ── 프로젝트 목록 (첫 화면 패널, 상단 메뉴, 다음 이동에 함께 쓰임) ── */
const P=[
{k:'ridi',c:'#1f9bff',t:'#04182b',n:'리디 게임즈 팝업',s:'리디 캡스톤',d:'무엇을 성공으로 볼지 먼저 정하고, 그 기준이 거짓 성공을 걸러 내는지 시험했습니다.',m:[['12종','GA4 이벤트 설계'],['4개','가설과 통과 기준']],f:'3인 팀, 마케팅 전략·최종 발표. 교육용 가상 프로젝트',g:'퍼널 진단해 보기',a:'<img src="img/ridi.webp" alt="리디 게임즈 캐릭터 세 명">'},
{k:'mz',c:'#0f3d33',t:'#ffe9ae',n:'몸짱용사',s:'몸짱용사',d:'혼자 세운 가설을 사용자 반응으로 고친 게임형 운동 앱입니다.',m:[['1인','기획·개발·배포'],['28개','기능 요구사항']],f:'지인 테스트 뒤 타깃을 처음부터 다시 정했습니다',g:'앱 실행해 보기',a:'<img src="img/mz.webp" alt="몸짱용사 앱 화면">'},
{k:'yt',h:'youtube',c:'#e5262b',t:'#fff',n:'유튜브 채널 운영',s:'유튜브',d:'클릭률과 시청 지속 시간을 보고 썸네일과 제목을 고쳐 왔습니다.',m:[['24만','누적 조회수'],['1,440명','구독자'],['95개','영상']],f:'2024.04부터 1인 운영. 2026.12.13 기준',g:'영상 성과 비교하기',a:'<img src="img/yt.webp" alt="채널 썸네일 여섯 장">'},
{k:'tl',h:'tools',c:'#ffc61a',t:'#1b1500',n:'직접 만든 AI 도구',s:'AI 도구',d:'회사 판별기와 유튜브 학습기로 반복되는 조사와 시청을 줄였습니다.',m:[['1시간→10분','회사 한 곳 조사'],['50곳+','판별한 회사']],f:'기준을 정하고 최종 판단하는 일은 직접 합니다',g:'판별기 써 보기',a:`<div class="score"><h3>가상 회사 A</h3><div class="big"><b>72</b><div class="lamp"><i></i><i class="y"></i><i></i></div></div>${[['성장성',84],['재무',66],['평판',52],['적합도',76]].map(r=>`<div class="row">${r[0]}<i><u style="width:${r[1]}%"></u></i>${r[1]}</div>`).join('')}<small>화면 예시입니다. 실제 회사가 아닙니다.</small></div>`},
{k:'bk',h:'books',c:'#dfe5ff',t:'#1b2a7a',n:'교재 제작',s:'교재',d:'배운 것을 교재로 정리하고, 자격증 교재는 동기들과 나눴습니다.',m:[['343쪽','AI 그로스 마케팅'],['3과목','어도비 자격증 교재']],f:'직접 만든 교재로 일주일 만에 포토샵 자격증 합격',g:'모의고사 풀어 보기',a:'<img class="i2" src="img/acp.webp" alt="어도비 자격증 교재 세트"><img class="i1" src="img/book.webp" alt="AI 그로스 마케팅 교재 표지">'}];
P.forEach(p=>p.h??=p.k);

/* ── 원본 문서: docs/이름-0.js부터 20쪽씩 묶은 쪽 이미지. 가까이 내려갔을 때 불러옴 ── */
const D={deck:['발표자료',39,'최종 발표에 쓴 자료입니다'],report:['마케팅 리서치 보고서',65,'단독 작성. 시장 분석부터 측정 설계와 검증까지',1],plan:['사업계획서',61,'단독 작성. 가격 구조와 36개월 손익, 중단 규칙',1],mzdeck:['발표자료',19,'기획 배경, 구현 화면, 지인 테스트 결과'],prd:['제품 요구사항 정의서',17,'기능 요구사항 28개와 지표',1],acp:['포토샵 교과서 맛보기',9,'표지와 차례, 1·2장 본문',1]};
const docs=(...ks)=>`<div class="docs">${ks.map(k=>`<button data-doc="${k}"><img src="img/doc-${k}.webp" alt="" loading="lazy"><span><b>${D[k][0]}</b>${D[k][1]}쪽. ${D[k][2]}</span></button>`).join('')}</div>`;
const live=(u,img,label,wide='',c2='#fff')=>`<div class="phone ${wide}" data-live="${u}" style="--c2:${c2}"><div class="poster">${img?`<img src="${img}" alt="">`:''}<button class="btn">${label}</button></div></div>`;
const hero=(h,l,dl,fig)=>`<section class="band hero"><div><h1>${h}</h1><p class="lead">${l}</p><dl>${dl.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></div>${fig}</section>`;

/* ── 상세 화면 ── */
const V={
ridi:()=>hero('리디 게임즈 런칭 팝업','측정부터 설계하고, 그 측정이 믿을 만한지 시험했습니다.',[['기간','2026.11, 어도비 AGM 3기 캡스톤'],['역할','마케팅 전략, 최종 발표 (3인 팀)'],['과제','웹소설 원작 게임 3종의 런칭을 성수 14일 체험형 팝업으로 알리고 구독까지 잇기']],'<figure><img src="img/ridi.webp" alt="리디 게임즈 캐릭터 세 명"></figure>')+`
<section class="band tint"><h2>퍼널이 어디서 무너졌을까요?</h2><p class="sub">AI로 만든 가상 데이터에 나쁜 조합을 일부러 숨겨 두고, 제가 설계한 측정 체계가 찾아내는지 시험했습니다. 실제 인원만 보고 문제가 있는 단계를 골라 보세요.</p><div class="fun" id="fun"></div><p class="say" id="funSay" role="status"></p></section>
<section class="band solid"><h2>굿즈 매출을 성과에 넣으면 어떻게 될까요?</h2><p class="sub">핵심 지표는 팝업 방문자 1인당 리디 디지털 매출의 증가분입니다. 결과를 보기 전에 통과 기준을 +10%로 정해 두었습니다.</p><div class="seg" id="goods"><button aria-pressed="true">굿즈 제외 (원래 기준)</button><button aria-pressed="false">굿즈 포함</button></div><div class="gauge"><div class="f" id="gf"></div><div class="l"></div></div><div class="two"><p class="huge" id="gn">+1.3%</p><p class="say" id="gs" role="status"></p></div></section>
<section class="band tint"><div class="two"><div><h2>QR 위치마다 다른 꼬리표</h2><p class="sub">어느 공간에서 앱으로 넘어왔는지 구분하려고 모든 QR에 같은 규칙의 UTM을 붙였습니다. 위치를 바꿔 보세요.</p><div class="seg" id="utm"></div><code class="url" id="url"></code></div><div><h2>직접 설계한 이벤트 12종</h2><p class="sub">이름은 모두 '대상_행동' 형식의 소문자로 맞췄습니다.</p><ul class="ev">${[['popup_qr_scan','QR 스캔'],['vote_submit','투표'],['sign_up','가입'],['game_tab_view','게임 탭 진입'],['play_start','플레이 시작'],['episode_complete','1화 완료'],['purchase','결제'],['origin_click','원작 클릭'],['origin_purchase','원작 구매'],['shop_purchase','리디샵 구매'],['vote_result_view','투표 결과 확인'],['popup_goods_sale','현장 굿즈 판매']].map(e=>`<li><code>${e[0]}</code>${e[1]}</li>`).join('')}</ul></div></div></section>
<section class="band"><div class="try"><div><h2>데모 웹을 써 보세요</h2><p class="sub">사전예약부터 게임패스 결제, 마이페이지까지 Claude Code로 만들고 화면마다 GA4 이벤트를 붙였습니다. 결제는 시연용이라 실제로 청구되지 않습니다.</p><a class="btn" href="${RIDI}" target="_blank" rel="noopener">새 창에서 크게 보기</a><p class="note">화면 디자인은 팀원의 시안을 바탕으로 했습니다.</p></div>${live(RIDI,'img/ridi.webp','데모 웹 실행','','#1f9bff')}</div></section>
<section class="band tint"><div class="two"><h2>맡은 일</h2><ul class="list"><li><b>시장·타깃 분석</b><span>PESTEL, STP, 3C, 4P로 이미 결제하는 20~40대 여성 로맨스 독자에 집중</span></li><li><b>성과 측정</b><span>이벤트와 UTM 명세, Amplitude·GA4 설정, 가설별 통과 기준</span></li><li><b>사업 기획</b><span>가격 구조, 팝업 예산, 36개월 손익과 중단 규칙</span></li><li><b>제작·발표</b><span>데모 웹 제작과 배포, 보고서 2종 단독 작성, 최종 발표</span></li></ul></div><p class="note">팀원 두 명은 게임 3종 기획·개발과 팝업·굿즈·웹 화면 디자인을 맡았습니다.</p></section>
<section class="band solid"><h2>원본 문서</h2>${docs('deck','report','plan')}<p class="note">교육과정 캡스톤 프로젝트로 리디 주식회사와 무관합니다. 모든 성과 수치는 AI 가상 데이터로 시험한 값이며 리디의 실적이나 예측이 아닙니다. 위 퍼널은 일부러 나쁘게 만든 조합이고, 발표자료의 ×2.3과 +12%는 기준 시나리오의 값입니다.</p></section>`,

mz:()=>hero('몸짱용사','혼자 세운 가설을 사용자 반응으로 고쳤습니다.',[['기간','2026.09–10'],['역할','1인 기획·개발·배포'],['제품','맨몸 운동을 게임 퀘스트로 바꾸는 웹앱']],'<figure class="mid"><img src="img/mz.webp" alt="몸짱용사 앱 화면 세 장"></figure>')+`
<section class="band tint"><div class="try"><div><h2>앱을 직접 실행해 보세요</h2><p class="sub">앱이 오늘 할 운동을 정해 주고, 세트를 채울 때마다 보스의 체력이 깎입니다. 맨몸 운동 64가지, 보스 5종, 장비 아이콘 120종이 들어 있습니다.</p><a class="btn" href="${MZ}" target="_blank" rel="noopener">새 창에서 실행</a></div>${live(MZ,'img/mz.webp','앱 실행','','#ffe9ae')}</div></section>
<section class="band solid"><h2>첫 번째 타깃은 틀렸습니다</h2><div class="seg" id="tg"><button aria-pressed="true">처음 가설</button><button aria-pressed="false">고친 타깃</button></div><div class="two" style="margin-top:30px"><p class="huge" style="font-size:clamp(34px,4.6vw,66px);line-height:1.12" id="tgT"></p><div id="tgD" role="status"></div></div></section>
<section class="band"><h2>쓰겠다는 말과 실제 행동은 달랐습니다</h2><p class="sub">2026년 10월 지인 테스트, 설문 8건의 결과입니다.</p><div class="rank wl" style="--c:#0f3d33"><div><span>한 달 뒤에도 쓸 것 같다</span><i style="--w:100%">5명</i></div><div><span>7일 이상 꾸준히 썼다</span><i style="--w:20%">1명</i></div></div><div class="two" style="margin-top:36px"><div><h3>배운 것</h3><p>설문의 호감은 꾸준한 사용을 보장하지 않습니다. 호감이나 클릭보다 재방문처럼 뒷단계의 행동으로 판단해야 했습니다.</p></div><div><h3>다음 프로젝트에 반영한 것</h3><p>왜 떠났는지 가려낼 수 없었던 아쉬움 때문에, 리디 캡스톤에서는 무엇을 잴지부터 정했습니다.</p></div></div><p class="note">'쓸 것 같다'는 응답자 7명 중 5명입니다. 표본이 작아 방향을 확인하는 용도로만 봤습니다.</p></section>
<section class="band tint"><div class="two"><h2>혼자 만든 방법</h2><ul class="list"><li><b>기획</b><span>경쟁 앱 조사, 기능 요구사항 28개 정리</span></li><li><b>개발</b><span>Claude와 대화하며 HTML·CSS·JS로 제작, GitHub Pages로 배포</span></li><li><b>AI 챗봇</b><span>Claude API로 운동 도우미 '반디' 제작. 키는 서버에만 두고 1인 하루 사용 횟수를 제한</span></li><li><b>검증</b><span>화면 폭 4가지 줄바꿈 검사, 실제 휴대폰에서 확인</span></li></ul></div></section>
<section class="band solid"><h2>원본 문서</h2>${docs('mzdeck','prd')}</section>`,

youtube:()=>hero('유튜브 채널 운영','숫자를 보고 썸네일과 제목을 고쳤습니다.',[['기간','2024.04–현재'],['역할','1인 기획·제작·운영'],['채널','JPOP 플레이리스트. 영상 95개, 구독자 1,440명, 누적 조회수 24만']],'<figure class="mid"><img src="img/yt.webp" alt="채널 썸네일 여섯 장"></figure>')+`
<section class="band"><h2>기준을 바꾸면 1등도 바뀝니다</h2><p class="sub">조회수 상위 5편입니다. 보고 싶은 기준을 골라 보세요.</p><div class="seg" id="yk"></div><div class="rank" id="yr"></div><p class="say" id="ys" role="status"></p></section>
<section class="band solid"><h2>보고, 짐작하고, 바꾸고, 다시 봅니다</h2><ol class="steps" style="color:#111418">${[['보기','영상별 노출 클릭률과 시청 지속 시간을 확인합니다.'],['짐작하기','노출은 되는데 클릭이 적으면 썸네일과 제목, 금방 나가면 내용의 문제로 나눠 봅니다.'],['바꾸기','vidIQ 추천을 참고해 썸네일과 제목을 바꾸고, 시즌과 유행 키워드를 더합니다.'],['다시 보기','바꾼 뒤 숫자를 확인하고, 오래 본 영상의 분위기를 다음 콘셉트에 반영합니다.']].map(s=>`<li><h3>${s[0]}</h3>${s[1]}</li>`).join('')}</ol></section>
<section class="band tint"><div class="two"><div><h2>잘된 한 편이 채널을 키웠습니다</h2><p class="sub">대표 영상 한 편이 조회수 14만 회를 넘기며 구독자 449명을 데려왔습니다. 광고 소재도 같은 순서로 운영하겠습니다. 클릭률이 낮은 소재는 문구와 이미지를 바꾸고, 성과가 좋은 소재의 공통점은 다음 시안에 반영하겠습니다.</p></div><ul class="list"><li><b>분석</b><span>YouTube Studio, vidIQ</span></li><li><b>제작</b><span>CapCut Pro, 니지저니, Wallpaper Engine</span></li></ul></div><p class="note">수치는 YouTube Studio 2026.12.13 기준입니다. 취미로 운영하는 채널이며 광고비를 집행한 경험은 아닙니다.</p></section>`,

tools:()=>hero('직접 만든 AI 도구','반복되는 일은 도구로 줄이고, 판단은 직접 합니다.',[['회사 판별기','회사 한 곳 조사 1시간을 10분 안쪽으로. 50곳 넘게 판별'],['유튜브 학습기','긴 영상을 화면과 자막으로 기록해 필요한 부분만 활용'],['사용 기술','Claude, Gemini API']],`<figure class="mid">${P[3].a.replace('class="score"','class="score" style="position:static;translate:none;margin:30px auto"')}</figure>`)+`
<section class="band tint"><h2>회사 판별기를 써 보세요</h2><p class="sub">채용 사이트 6곳에 흩어진 정보를 같은 기준으로 모아 점수와 신호등으로 정리합니다. 아래 회사는 모두 가상이고, 계산 규칙은 실제로 쓰는 것과 같습니다.</p><div class="seg" id="co"></div><div class="lab" style="margin-top:22px"><div class="panel" id="sl"></div><div class="panel res" id="rs" aria-live="polite"></div></div></section>
<section class="band"><div class="two"><h2>만들고 나서 고친 것</h2><ul class="list"><li><b>평판</b><span>네이버, 당근 같은 기준 회사로 먼저 시험해 보니 업종 탓에 점수가 쏠려서, 업종 평균과의 차이로 바꿨습니다.</span></li><li><b>모르는 정보</b><span>확인하지 못한 항목을 빼고 계산하면 작은 회사가 유리해져서, 배점의 40%만 주도록 바꿨습니다.</span></li><li><b>광고와의 연결</b><span>흩어진 숫자를 한 기준으로 모아 비교하는 구조는 매체마다 다른 광고 데이터를 모아 판단하는 일과 같습니다.</span></li></ul></div></section>
<section class="band ink"><h2>유튜브 학습기는 영상을 이렇게 나눕니다</h2><p class="sub">2분 단위로 나눠 최대 6구간을 동시에 기록합니다. 중간에 멈춰도 끝난 구간 다음부터 이어 갑니다.</p><div class="rng"><label for="len">영상 길이</label><input type="range" id="len" min="10" max="90" step="2" value="40"><output id="lenO"></output></div><div class="blocks" id="bl"></div><div class="acts"><button class="btn" id="go" style="background:#ffc61a;color:#1b1500">기록 시작</button><button class="btn line" id="rst">처음부터</button></div><p class="say" id="ls" role="status"></p><p class="note">작동 방식을 보여 주는 모형입니다. 실제 도구는 Gemini가 화면을 기록하고 자막과 합쳐 문서로 저장합니다. 정리본에서 Claude가 후보를 추리면, 몸짱용사에 반영할 것은 제가 검토해 골랐습니다.</p></section>`,

books:()=>hero('교재 제작','배운 것은 다시 볼 수 있게 책으로 정리했습니다.',[['AI 그로스 마케팅','35강 강의 자료를 343쪽 복습용 교재로 정리'],['어도비 자격증(ACP)','포토샵·일러스트레이터·Firefly 3과목 교재. 동기들과 공유'],['결과','직접 만든 교재로 준비해 일주일 만에 포토샵 ACP 합격']],'<figure class="mid" style="display:grid;grid-template-columns:1.12fr 1fr;gap:18px;align-items:center;padding:34px 0"><img src="img/book.webp" alt="AI 그로스 마케팅 교재 표지"><img src="img/acp.webp" alt="어도비 자격증 교재 세트 소개"></figure>')+`
<section class="band" style="padding-bottom:28px"><h2>포토샵 모의고사를 풀어 보세요</h2><p class="sub">문항 95개를 새로 만들고 실전, 단계별 연습, 오답 노트를 붙인 웹앱입니다. 기록은 지금 쓰는 브라우저에만 저장됩니다.</p><a class="btn line" href="mock.html" target="_blank">새 창에서 풀기</a></section><section class="band" style="padding-top:0">${live('mock.html','img/mock.webp','모의고사 시작','wide','#dfe5ff')}</section>
<section class="band solid"><div class="two"><h2>기준은 직접 정하고, 초안은 AI에게 맡겼습니다</h2><ul class="list"><li><b>조사</b><span>좋은 교재를 만드는 방법을 먼저 조사하고 시중 교재 디자인을 참고해 기준을 세웠습니다.</span></li><li><b>구성</b><span>장마다 학습 목표, 본문, 요약, 확인 문제를 넣었습니다.</span></li><li><b>검토</b><span>AI가 쓴 초안을 기준에 맞춰 직접 검토했습니다.</span></li></ul></div></section>
<section class="band tint"><h2>책 안쪽 살펴보기</h2><div style="max-width:460px">${docs('acp')}</div><p class="note">AI 그로스 마케팅 교재는 교육과정 강의 자료를 바탕으로 한 개인 복습용이라 본문을 공개하지 않습니다.</p></section>`};

/* ── 체험 기능 ── */
const seg=(el,fn)=>{const b=$$('button',el);b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(i)});fn(0)};
const fill=(el,a)=>el.innerHTML=a.map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join('');
let timer;
const R={
ridi(){
 const F=[['체험한 이용자 → 게임 탭','7,129명 → 5,996명',84.1,80],['게임 탭 → 1화 시작','5,996명 → 4,442명',74.1,75],['1화 시작 → 1화 완료','4,442명 → 3,563명',80.2,80],['1화 완료 → 패스 구독','3,563명 → 83명',2.3,22.4],['1화 시작 → 원작 클릭','4,442명 → 1,555명',35,28]],f=$('#fun'),s=$('#funSay');
 f.innerHTML=F.map(x=>`<button><span>${x[0]}</span><span class="bars">${x[1]}</span></button>`).join('');
 $$('button',f).forEach((b,i)=>b.onclick=()=>{if(f.classList.contains('done'))return;f.classList.add('done');$$('.bars',f).forEach((e,j)=>e.innerHTML=`<i style="--w:${F[j][2]}%;--b:#1f9bff">실제 ${F[j][2].toFixed(1)}%</i><i style="--w:${F[j][3]}%;--b:#a9b3bd">기대 ${F[j][3].toFixed(1)}%</i>`);$$('button',f)[3].classList.add('bad');
  s.textContent=(i===3?'맞습니다. ':'문제는 1화 완료 → 패스 구독 단계입니다. ')+'기대한 전환율 22.4%의 10분의 1 수준인 2.3%만 구독했습니다. 나머지 단계는 기대와 비슷하거나 높았습니다. 숨겨 둔 팝업 구독 전환율은 1.868%였고, 측정값은 1.869%였습니다.'});
 seg($('#goods'),i=>{$('#gf').style.width=i?'78.6%':'8.6%';$('#gf').classList.toggle('ok',!!i);$('#gn').textContent=i?'+11.8%':'+1.3%';$('#gs').textContent=i?'통과로 바뀝니다. 하지만 늘어난 것은 굿즈 매출이고, 목표였던 디지털 매출은 거의 늘지 않은 거짓 성공입니다.':'기준에 못 미쳐 실패입니다. 처음부터 굿즈를 지표에서 뺐기 때문에 실패를 실패로 읽을 수 있었습니다.'});
 const Z=[['입구','entry'],['체험존 1','z1'],['체험존 2','z2'],['체험존 3','z3'],['투표존','vote'],['출구','exit']];fill($('#utm'),Z.map(z=>z[0]));
 seg($('#utm'),i=>$('#url').innerHTML=`?utm_source=popup&amp;utm_medium=offline_qr&amp;utm_campaign=game_launch&amp;utm_content=<mark>${Z[i][1]}</mark>`)},
mz(){seg($('#tg'),i=>{$('#tgT').textContent=i?'운동의 즐거움을 아는, 지금은 쉬고 있는 게이머':'운동과 거리가 먼 사람';$('#tgD').innerHTML=i?'<h3>바꾼 뒤</h3><p>처음 시작할 이유가 아니라 다시 시작하고 이어 갈 이유를 주는 쪽으로 게임 장치를 다시 배치했습니다. 요일과 난이도에 맞춰 운동을 정해 주고, 하루를 놓쳐도 레벨이 떨어지지 않게 했습니다.</p>':'<h3>처음 생각</h3><p>게임이라면 운동을 하지 않는 사람도 할 것이라고 봤습니다. 시장을 조사하고 지인들에게 써 보게 하니, 운동에 관심이 없는 사람은 애초에 운동 앱을 열지 않았습니다.</p>'})},
youtube(){
 const Y=[[144912,27,449],[60310,30,168],[19301,33,55],[14475,20,49],[10778,33,38]].map((v,i)=>({n:'영상 '+'ABCDE'[i],v:[v[0],v[1],v[2],v[2]/v[0]*1000]})),U=[x=>x.toLocaleString('ko-KR')+'회',x=>x+'%',x=>x+'명',x=>x.toFixed(1)+'명'];
 const T=['영상 A 한 편이 상위 5편 조회수의 절반을 넘습니다.','평균 시청 비율은 영상 C와 E가 33%로 가장 높습니다. 조회수 1위인 A보다 높은 비율입니다.','구독자도 영상 A가 가장 많이 데려왔습니다. 조회수 자체가 컸기 때문입니다.','같은 조회수라면 영상 E가 구독자를 가장 많이 데려왔습니다. 조회수 5위 영상에서도 다음 콘셉트의 단서를 찾을 수 있습니다.'];
 fill($('#yk'),['조회수','평균 시청 비율','데려온 구독자','조회 1,000회당 구독자']);
 seg($('#yk'),k=>{const m=Math.max(...Y.map(y=>y.v[k]));$('#yr').innerHTML=[...Y].sort((a,b)=>b.v[k]-a.v[k]).map(y=>`<div><span>${y.n}</span><i style="--w:${y.v[k]/m*100}%">${U[k](y.v[k])}</i></div>`).join('');$('#ys').textContent=T[k]})},
tools(){
 const I=[['재무',25],['성장성',20],['근로조건',15],['인원 안정',15],['평판',15],['규모',10]];
 /* 값: 항목별 달성률(%), null은 확인하지 못한 항목. 끝 값은 적합도 */
 const C=[['가상 회사 A',[66,84,70,72,52,70],76],['신생 스타트업 B',[null,null,75,null,80,20],85],['퇴사 많은 회사 C',[78,85,60,25,30,80],62]];
 let st;const S=$('#sl'),O=$('#rs');
 const calc=()=>{const A=Math.round(I.reduce((a,x,i)=>a+x[1]*(st.off[i]?40:st.v[i])/100,0)),B=st.fit,z=Math.round(A*.6+B*.4),known=I.reduce((a,x,i)=>a+(st.off[i]?0:x[1]),0),h=A>=70?0:A>=50?1:2,f=B>=70?0:B>=50?1:2;
  let [l,t]=[[['g','적극 지원'],['g','지원, 우선순위 보통'],['y','지원하되 우선순위 낮게']],[['y','지원 추천, 입사 전 확인'],['y','선택적 지원'],['r','비추천']],[['y','지원 가능, 입사 전 철저히 확인'],['r','비추천'],['r','비추천']]][h][f];
  if(st.ko)[l,t]=['r','탈락 조건에 해당합니다'];else if(known<60)t+=' (정보 부족)';
  O.innerHTML=`<h3>종합 점수</h3><p class="huge">${z}</p><div class="lamp b"><i class="${l==='r'?'r':''}"></i><i class="${l==='y'?'y':''}"></i><i class="${l==='g'?'g':''}"></i></div><h3>${t}</h3><dl><dt>회사 건전성 (60%)</dt><dd>${A}</dd><dt>나와의 적합도 (40%)</dt><dd>${B}</dd><dt>확인한 정보</dt><dd>${known}%</dd></dl>`};
 const draw=()=>{S.innerHTML=I.map((x,i)=>`<div class="sl ${st.off[i]?'off':''}"><span id="n${i}">${x[0]}<small>배점 ${x[1]}</small></span><input type="range" id="r${i}" aria-labelledby="n${i}" min="0" max="100" value="${st.v[i]}" ${st.off[i]?'disabled':''}><output>${st.off[i]?40:st.v[i]}</output><label><input type="checkbox" id="o${i}" ${st.off[i]?'checked':''}>확인 못 함</label></div>`).join('')+`<div class="sl"><span id="nf">적합도<small>직무·교육 등</small></span><input type="range" id="rf" aria-labelledby="nf" min="0" max="100" value="${st.fit}"><output>${st.fit}</output></div><div class="sl" style="grid-template-columns:1fr;border:0"><label style="grid-column:1;font-size:16px"><input type="checkbox" id="ko" ${st.ko?'checked':''}>임금체불 명단 공개, 폐업 같은 탈락 조건에 해당</label></div>`;
  I.forEach((x,i)=>{$('#r'+i).oninput=e=>{st.v[i]=+e.target.value;e.target.nextElementSibling.textContent=st.v[i];calc()};$('#o'+i).onchange=e=>{st.off[i]=e.target.checked;draw();$('#o'+i).focus()}});
  $('#rf').oninput=e=>{st.fit=+e.target.value;e.target.nextElementSibling.textContent=st.fit;calc()};$('#ko').onchange=e=>{st.ko=e.target.checked;calc()};calc()};
 fill($('#co'),C.map(c=>c[0]));seg($('#co'),i=>{st={v:C[i][1].map(x=>x??60),off:C[i][1].map(x=>x==null),fit:C[i][2],ko:false};draw()});
 let done=0,run=false;const N=()=>Math.ceil(+$('#len').value/2),L=$('#ls'),G=$('#go');
 const paint=()=>{const n=N();$('#lenO').textContent=$('#len').value+'분, '+n+'구간';$('#bl').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<done?'ok':run&&i<done+6?'run':''}">${i*2}분</i>`).join('');G.textContent=run?'중간에 멈추기':done>=n?'기록 완료':done?'이어서 기록':'기록 시작';G.disabled=done>=n};
 const tick=()=>{done=Math.min(N(),done+6);if(done>=N()){run=false;clearInterval(timer);L.textContent='모든 구간을 기록했습니다. 이제 자막과 합쳐 정리본을 만듭니다.'}paint()};
 G.onclick=()=>{clearInterval(timer);run=!run;if(run){L.textContent=done?`${done*2}분부터 이어서 기록합니다.`:'여섯 구간씩 동시에 기록합니다.';timer=setInterval(tick,1100)}else L.textContent=`${done}구간까지 저장했습니다. 다시 누르면 다음 구간부터 이어 갑니다.`;paint()};
 const reset=()=>{clearInterval(timer);run=false;done=0;L.textContent='';paint()};$('#rst').onclick=reset;$('#len').oninput=reset;reset()},
books(){}};

/* ── 첫 화면 ── */
const W=$('#wall');
W.innerHTML=P.map((p,i)=>`<section class="p ${p.k}${i?'':' on'}" style="--c:${p.c};--t:${p.t}"><div class="art">${p.a}</div><div class="txt"><h2>${p.n}</h2><p>${p.d}</p><ul class="nums">${p.m.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul><p style="font-size:14px">${p.f}</p><a class="go" href="#${p.h}">${p.g}</a></div><button class="tab" aria-label="${p.n} 펼치기"><span>${p.n}</span></button></section>`).join('');
const S=[...W.children],open=s=>S.forEach(x=>x.classList.toggle('on',x===s));let hv;
S.forEach(s=>{$('.tab',s).onclick=()=>{open(s);$('.go',s).focus({preventScroll:true})};if(matchMedia('(hover:hover) and (min-width:821px)').matches){s.onmouseenter=()=>{hv=setTimeout(()=>open(s),140)};s.onmouseleave=()=>clearTimeout(hv)}});

/* ── 화면 이동 ── */
const top=$('#top'),view=$('#view'),home=$('#home');
top.innerHTML='<a href="#home">이병록</a>'+P.map(p=>`<a href="#${p.h}" style="--c:${p.c};--t:${p.t}">${p.s}</a>`).join('');
const route=()=>{const h=location.hash.slice(1),i=P.findIndex(p=>p.h===h),p=P[i];clearInterval(timer);if($('#doc').open)$('#doc').close();home.hidden=!!p;view.hidden=top.hidden=!p;view.innerHTML='';
 if(p){const n=P[(i+1)%P.length];view.style.cssText=`--c:${p.c};--t:${p.t}`;view.innerHTML=V[h]()+`<a class="band next" href="#${n.h}" style="background:${n.c};color:${n.t}">${n.n}</a>`;R[h]();$$('a',top).forEach(a=>{const on=a.hash==='#'+h;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','page');top.scrollLeft=a.offsetLeft-90}else a.removeAttribute('aria-current')})}
 document.title=(p?p.n+' | ':'')+'이병록 포트폴리오';scrollTo(0,0)};
addEventListener('hashchange',route);

/* ── 체험 창과 문서 창 ── */
const packs={};
window.addPages=(k,from,list)=>{packs[k+'-'+from/20]=list.map(b=>'data:image/webp;base64,'+b);paintPages()};
const paintPages=()=>$$('#pages img.near:not([src])').forEach(x=>{const [k,i]=x.dataset.p.split('-'),id=k+'-'+Math.floor(i/20),l=packs[id];
 if(Array.isArray(l))x.src=l[i%20];else if(!l){packs[id]='loading';const s=document.createElement('script');s.src='docs/'+id+'.js';s.onerror=()=>delete packs[id];document.head.append(s)}});
const near=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('near');near.unobserve(e.target)}});paintPages()},{root:$('#doc'),rootMargin:'1200px'});
const blocked=f=>{const b=f.parentElement,u=b.dataset.live;b.innerHTML=`<div class="poster"><p>이 화면 안에서는 열 수 없습니다.</p><a class="btn" href="${u}" target="_blank" rel="noopener">새 창에서 실행</a></div>`};
addEventListener('securitypolicyviolation',e=>{if(/frame|child|default/.test(e.effectiveDirective||e.violatedDirective))$$('.phone iframe').filter(f=>f.src.startsWith('https://heiroku24.github.io/')).forEach(blocked)});
view.onclick=e=>{const d=e.target.closest('[data-doc]'),l=e.target.closest('.poster button');
 if(l){const b=l.closest('.phone'),f=document.createElement('iframe');f.title=l.textContent;f.src=b.dataset.live;b.replaceChildren(f)}
 if(d){const k=d.dataset.doc,[n,c,,tall]=D[k];$('#docT').textContent=n;$('#pages').className=tall?'tall':'';$('#pages').innerHTML=Array.from({length:c},(_,i)=>`<img alt="${n} ${i+1}쪽" data-p="${k}-${i}" width="${tall?1000:1280}" height="${tall?1414:720}">`).join('');$('#doc').showModal();$$('#pages img').forEach(x=>near.observe(x));$('#doc').scrollTop=0;document.body.style.overflow='hidden'}};
$('#docX').onclick=()=>$('#doc').close();$('#doc').onclose=()=>{document.body.style.overflow='';$('#pages').innerHTML=''};
route();
}
