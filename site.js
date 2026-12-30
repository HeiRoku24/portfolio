{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RIDI='https://heiroku24.github.io/RIDIVERSE/',MZ='https://heiroku24.github.io/-/?nogate=1';

/* ── 프로젝트 목록 (첫 화면 패널, 상단 메뉴, 다음 이동에 함께 쓰임) ── */
const P=[
{k:'ridi',c:'#1668e8',t:'#fff',i:'#1257cf',a_:'#fff7c4',n:'리디 게임즈 팝업',s:'리디 캡스톤',q:'웹소설 플랫폼의 게임 신사업과 런칭 팝업 기획',g:'기획 배경부터 보기',a:'<img src="img/ridi.webp" alt="리디 게임즈 캐릭터 세 명">'},
{k:'mz',c:'#0f3d33',t:'#ffe9ae',i:'#0d6b50',a_:'#ffc61a',n:'몸짱용사',s:'몸짱용사',q:'혼자 만들고 지인 테스트로 고친 게임형 운동 앱',g:'앱 실행해 보기',a:'<img src="img/mz.webp" alt="몸짱용사 앱 화면">'},
{k:'yt',h:'youtube',c:'#d91f2a',t:'#fff',i:'#c81923',a_:'#fff6dc',n:'유튜브 채널 운영',s:'유튜브',q:'일본 음악 플레이리스트 채널 운영',g:'영상 성과 비교하기',a:'<img src="img/yt-lp.svg" alt="플레이리스트 음반 그림" width="580" height="400">'},
{k:'bk',h:'books',c:'#dfe5ff',t:'#3f27b3',i:'#4a2fc9',a_:'#c01f63',n:'교재 제작',s:'교재',q:'마케팅 강의 35개를 엮은 343쪽 교과서',g:'교과서 맛보기',a:'<img class="i2" src="img/book-in.webp" alt="교과서 본문 한 쪽"><img class="i1" src="img/book.webp" alt="AI 그로스 마케팅 교재 표지">'},
{k:'tl',h:'tools',c:'#ffc61a',t:'#5a1d00',i:'#ad4600',a_:'#a3220a',n:'직접 만든 AI 도구',s:'AI 도구',q:'회사 조사와 영상 학습 시간을 줄인 도구',g:'판별기 써 보기',a:`<div class="score"><h3>가상 회사 A</h3><div class="big"><b>72</b><div class="lamp"><i></i><i class="y"></i><i></i></div></div>${[['성장성',84],['재무',66],['평판',52],['적합도',76]].map(r=>`<div class="row">${r[0]}<i><u style="width:${r[1]}%"></u></i>${r[1]}</div>`).join('')}<small>화면 예시입니다. 실제 회사가 아닙니다.</small></div>`}];
P.forEach(p=>p.h??=p.k);

/* ── 원본 문서: docs/이름-0.js부터 20쪽씩 묶은 쪽 이미지. 가까이 내려갔을 때 불러옴 ── */
const D={book:['마케팅 교과서 맛보기',16,'표지와 차례, 1장 전체',1],deck:['발표자료',39,'최종 발표에 쓴 자료입니다'],report:['마케팅 리서치 보고서',65,'단독 작성. 시장 분석부터 측정 설계와 검증까지',1],plan:['사업계획서',61,'단독 작성. 가격 구조와 36개월 손익, 중단 규칙',1],mzdeck:['발표자료',19,'기획 배경, 구현 화면, 지인 테스트 결과'],prd:['제품 요구사항 정의서',17,'기능 요구사항 28개와 지표',1],acp:['포토샵 교과서 맛보기',9,'표지와 차례, 1·2장 본문',1]};
const docs=(...ks)=>`<div class="docs">${ks.map(k=>`<button data-doc="${k}"><img src="img/doc-${k}.webp" alt="" loading="lazy"><span><b>${D[k][0]}</b>${D[k][1]}쪽, ${D[k][2]}</span></button>`).join('')}</div>`;
const live=(u,img,label,wide='',c2='#fff')=>`<div class="phone ${wide}" data-live="${u}" style="--c2:${c2}"><div class="poster">${img?`<img src="${img}" alt="">`:''}<button class="btn">${label}</button></div></div>`;
const hero=(h,l,m,fig)=>`<section class="band hero"><div><h1>${h}</h1><p class="lead">${l}</p><ul class="nums">${m.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul></div>${fig}</section>`;

/* ── 상세 화면: 큰 숫자 셋 → 배경·한 일·배운 점 세 칸 → 자세한 내용 → 원본 문서 ── */
const V={
ridi:()=>hero('리디 독자에게<br>게임을<br>제안했습니다','성장세가 꺾인 웹소설·웹툰 시장에서, 새 사업과 이를 알릴 팝업을 기획했습니다.',[['2위','최종 평가'],['3명, 3주','팀 캡스톤'],['2종','보고서 단독 작성']],'<figure><img src="img/ridi.webp" alt="리디 게임즈 캐릭터 세 명"></figure>')+`
<section class="band"><ul class="why"><li><span>배경</span><b>꺾인 성장세</b>시장의 성장이 느려졌고, 새 독자는 네이버와 카카오가 먼저 만납니다.</li><li><span>한 일</span><b>게임과 팝업</b>돈을 꾸준히 쓰는 기존 독자에게 새 즐길 거리를 제안하고, 알릴 방법을 기획했습니다.</li><li><span>배운 점</span><b>기준이 먼저</b>무엇을 성과로 셀지 정해 두지 않으면 실패도 성공처럼 보입니다.</li></ul></section>
<section class="band"><h2>왜 새로운 사업이 필요했나</h2><p class="sub">웹소설과 웹툰은 이미 경쟁이 치열한 시장입니다. 매출은 계속 늘고 있지만 느는 속도가 1년 사이 크게 꺾였고, 새로 들어오는 독자는 네이버와 카카오가 먼저 만납니다.</p>
<div class="two"><figure class="ch"><figcaption>웹툰 산업 매출 성장률</figcaption><div class="rank bar"><div class=""><span>2023년</span><i style="--w:100%">+19.7%</i></div><div class="me1"><span>2024년</span><i style="--w:22.3%">+4.4%</i></div></div></figure><figure class="ch"><figcaption>웹툰·웹소설 앱 월 사용자, 2025년 6월</figcaption><div class="rank bar"><div class=""><span>네이버웹툰</span><i style="--w:100%">1,229만 명</i></div><div class=""><span>카카오페이지</span><i style="--w:48.1%">591만 명</i></div><div class=""><span>네이버 시리즈</span><i style="--w:32.2%">396만 명</i></div><div class="me1"><span>리디</span><i style="--w:17.3%">213만 명</i></div><div class=""><span>카카오웹툰</span><i style="--w:14.6%">180만 명</i></div></div></figure></div>
<p class="note">출처: 한국콘텐츠진흥원 웹툰산업 실태조사(<a href="https://nocutnews.co.kr/news/6271902" target="_blank" rel="noopener">노컷뉴스</a>, <a href="https://mobile.newsis.com/view/NISX20260213_0003515106" target="_blank" rel="noopener">뉴시스</a>), 와이즈앱·리테일(<a href="https://kmib.co.kr/article/20250725500051" target="_blank" rel="noopener">국민일보</a>)</p></section>
<section class="band line"><div class="two"><h2>새 독자를 데려오는 대신, 이미 있는 독자에게 집중했습니다</h2><div class="txtb"><p>리디가 네이버, 카카오와 같은 방식으로 새 독자를 모으려면 광고와 할인에 돈을 더 써야 합니다. 그런데 리디는 2025년 매출의 77.5%가 수수료로 나갔고 262억 원의 영업손실을 냈습니다.</p><p>대신 리디에는 좋아하는 작품에 꾸준히 돈을 쓰는 로맨스 독자가 모여 있습니다. 이들이 지금 살 수 있는 것은 대부분 '읽을거리'입니다. 그래서 <b>기존 독자가 더 즐기고, 기꺼이 돈을 쓸 새 콘텐츠</b>를 만드는 쪽을 택했습니다.</p></div></div><p class="note">리디 매출과 수수료: 리디 2025년 연결감사보고서(DART). 핵심 고객은 이미 결제하고 있는 20~40대 여성 로맨스 독자로 정했습니다.</p></section>
<section class="band"><h2>제안한 사업: 읽던 작품 속으로 들어가는 게임</h2><p class="sub">게임을 따로 출시하지 않고 리디 앱과 웹 안에 '게임' 메뉴를 만듭니다. 독자가 쓰던 앱에서 바로 해 보고, 게임을 마치면 원작으로 돌아가게 했습니다.</p>
<ul class="zs"><li><img src="img/zone1.webp" alt="초상화가 걸린 저택 응접실 모양의 체험 공간" loading="lazy"><h3>AI 대화 게임</h3>로맨스 주인공과 직접 대화하며 이야기를 이어 갑니다.</li><li><img src="img/zone2.webp" alt="보랏빛 게이트가 열린 도시 모양의 체험 공간" loading="lazy"><h3>액션 슈팅 게임</h3>능력을 각성한 주인공이 되어 몬스터를 처치합니다.</li><li><img src="img/zone3.webp" alt="나무 벽과 등불로 꾸민 탐험가의 방 모양의 체험 공간" loading="lazy"><h3>방탈출 게임</h3>단서를 찾아 판타지 세계의 방을 빠져나갑니다.</li></ul>
<ul class="list pr"><li><b>1화 무료</b><span>누구나 게임마다 첫 화를 무료로 해 봅니다.</span></li><li><b>월 9,900원</b><span>2화부터는 구독 하나로 세 게임을 모두 즐깁니다. 할인 경쟁을 피하려고 할인은 두지 않았습니다.</span></li></ul><p class="note">사진은 팝업 체험 공간의 예상 이미지입니다. 게임 3종은 팀원이 만들었습니다.</p></section>
<section class="band tint"><div class="two mid"><div><h2>알리는 방법으로는 팝업 이벤트를 골랐습니다</h2><div class="txtb"><p>사업을 정한 다음에는 독자에게 알릴 방법이 필요했습니다. 게임은 설명을 듣는 것보다 한 번 해 보는 편이 빠르고, 좋아하는 작품이 있는 독자는 직접 찾아옵니다. 20~40대 열 명 중 여덟 명쯤은 이미 팝업에 가 본 적이 있습니다.</p><p>굿즈만 파는 팝업은 이미 많아서, <b>와서 직접 플레이하는 팝업</b>으로 차이를 두었습니다. 굿즈 판매로 비용 일부를 돌려받고, QR로 방문 뒤의 행동까지 확인할 수 있다는 점도 고려했습니다.</p></div></div><figure class="pic"><img src="img/space.webp" alt="입구, 체험존 세 곳, 투표존, 굿즈존이 있는 팝업 내부 조감도" loading="lazy"><figcaption>성수동 50평, 3월 5일부터 14일 동안 1만 명 방문을 가정한 팝업 내부</figcaption></figure></div>
<ol class="flow"><li><b>사전예약</b>리디 계정으로 시간 예약</li><li><b>1분 체험</b>게임 3종을 조금씩</li><li><b>투표</b>다음에 게임이 될 작품 고르기</li><li><b>출구 QR</b>리디 앱 게임 메뉴로 이동</li><li><b>1화 무료</b>집에서 이어서 플레이</li><li><b>구독</b>2화부터 월 9,900원</li></ol><p class="note">팝업 경험: 엠브레인 트렌드모니터(<a href="https://view.asiae.co.kr/article/2024012515224684756" target="_blank" rel="noopener">아시아경제</a>, 2024.1)</p></section>
<section class="band"><h2>제가 가장 공들인 일은 성과를 재는 기준이었습니다</h2><p class="sub">팝업은 사람이 많이 오면 성공처럼 보입니다. 하지만 목적은 독자가 리디에서 돈을 더 쓰게 하는 것이었습니다. 그래서 팝업에 온 독자의 <b>1인당 리디 디지털 매출이, 오지 않은 비슷한 독자보다 10% 넘게 늘어야 성공</b>이라고 먼저 정했습니다.</p>
<div class="box"><h3>굿즈 매출을 성과에 넣으면 어떻게 될까요?</h3><p>눌러서 비교해 보세요. 성과가 나쁜 상황을 일부러 만든 가상 데이터입니다.</p><div class="seg" id="goods"><button aria-pressed="true">굿즈 제외 (정한 기준)</button><button aria-pressed="false">굿즈 포함</button></div><div class="gauge"><div class="f" id="gf"></div><div class="l"></div></div><div class="two mid"><p class="huge" id="gn">+1.3%</p><p class="say" id="gs" role="status"></p></div></div></section>
<section class="band line"><h2>기준이 문제를 찾아내는지도 시험했습니다</h2><p class="sub">실제로 팝업을 열 수는 없어서, AI로 만든 가상 데이터에 문제를 하나 숨겨 두고 제가 만든 측정 방법이 찾아내는지 확인했습니다. 어느 단계에서 사람들이 떠났는지 골라 보세요.</p><div class="fun" id="fun"></div><p class="say" id="funSay" role="status"></p>
<details><summary>어떻게 측정했는지 자세히 보기</summary><div class="two"><div><h3>QR 위치마다 다른 주소</h3><p>어느 공간에서 앱으로 넘어왔는지 구분하려고 QR마다 주소 끝에 다른 꼬리표(UTM)를 붙였습니다.</p><div class="seg" id="utm"></div><code class="url" id="url"></code></div><div><h3>기록할 행동 12가지</h3><p>방문부터 구매까지 GA4에 남길 행동을 정하고 이름을 같은 규칙으로 맞췄습니다.</p><ul class="ev">${[['popup_qr_scan','QR 스캔'],['vote_submit','투표'],['sign_up','가입'],['game_tab_view','게임 탭 진입'],['play_start','플레이 시작'],['episode_complete','1화 완료'],['purchase','결제'],['origin_click','원작 클릭'],['origin_purchase','원작 구매'],['shop_purchase','리디샵 구매'],['vote_result_view','투표 결과 확인'],['popup_goods_sale','현장 굿즈 판매']].map(e=>`<li><code>${e[0]}</code>${e[1]}</li>`).join('')}</ul></div></div></details></section>
<section class="band"><h2>돈이 되는 사업인지, 언제 멈출지도 계산했습니다</h2><p class="sub">사업계획서를 단독으로 쓰며 3년 치 손익을 계산했습니다. 잘될 때의 숫자와 함께, 안될 때 손실을 어디서 끊을지도 정했습니다.</p><ul class="kp"><li><b>8개월</b>들인 돈을 회수하는 데 걸리는 기간</li><li><b>약 5.5억 원</b>24개월 동안 쌓이는 이익</li><li><b>3.6%</b>24개월 안에 회수하려면 필요한 구독 비율. 리디 앱에서 바로 들어온 사람 기준</li><li><b>약 2.4억 원</b>석 달째 기준에 못 미치면 멈출 때의 최대 손실</li></ul><p class="note">가정을 넣어 계산한 예상치이며 실제 실적이 아닙니다.</p></section>
<section class="band line"><div class="two"><h2>결과와 배운 점</h2><div class="txtb"><p>최종 평가에서 <b>2위</b>를 했습니다. 발표 직전 강사님께 내용이 사업 설계에 쏠렸다는 의견을 받고, 공들여 만든 부분을 덜어 내 마케팅 전략 중심으로 다시 구성했습니다.</p><p>많이 판 것과 광고가 효과를 낸 것은 다를 수 있다는 점을 배웠습니다. 굿즈 매출을 넣으면 실패한 팝업도 성공으로 보였습니다. 광고에서도 무엇을 성과로 셀지 먼저 정하고 시작하겠습니다.</p></div></div>
<ul class="list pr"><li><b>직접 한 일</b><span>시장·고객 분석, 성과 기준과 측정 설계, 가격과 손익 계산, 데모 웹 제작, 보고서 2종 단독 작성, 최종 발표</span></li><li><b>팀원이 한 일</b><span>게임 3종 기획·개발, 팝업 공간·굿즈·웹 화면 디자인</span></li></ul></section>
<section class="band"><div class="try"><div><h2>팝업 방문객이 되어 보세요</h2><p class="sub">사전예약부터 게임 체험, 구독까지 이어지는 데모 웹입니다. Claude Code로 만들었고 화면마다 GA4로 행동이 기록됩니다. 결제는 시연용이라 실제로 청구되지 않습니다.</p><a class="btn" href="${RIDI}" target="_blank" rel="noopener">새 창에서 크게 보기</a></div>${live(RIDI,'img/ridi.webp','데모 웹 실행','','#1f9bff')}</div></section>
<section class="band tint"><h2>원본 문서</h2>${docs('deck','report','plan')}<p class="note">교육과정 캡스톤 프로젝트로 리디 주식회사와 무관합니다. 모든 성과 수치는 AI 가상 데이터로 시험한 값이며 리디의 실적이나 예측이 아닙니다. 위의 가상 데이터는 일부러 나쁘게 만든 조합이고, 발표자료의 ×2.3과 +12%는 기준 시나리오의 값입니다.</p></section>`,

mz:()=>hero('몸짱용사','맨몸 운동으로 보스를 잡는 웹앱입니다.',[['1명','기획·개발·배포'],['한 달','2026.09–10'],['8명','지인 테스트']],'<figure class="mid"><img src="img/mz.webp" alt="몸짱용사 앱 화면 세 장"></figure>')+`
<section class="band"><ul class="why"><li><span>배경</span><b>운동을 게임으로</b>게임 장치가 있으면 운동을 안 하던 사람도 시작할 것이라고 봤습니다.</li><li><span>한 일</span><b>타깃 다시 정하기</b>지인들의 반응을 보고, 누구를 위한 앱인지부터 고쳤습니다.</li><li><span>배운 점</span><b>말보다 행동</b>쓰겠다는 답보다 실제로 다시 오는지를 봐야 합니다.</li></ul></section>
<section class="band tint"><div class="try"><div><h2>앱을 직접 실행해 보세요</h2><p class="sub">앱이 오늘 할 운동을 정해 주고, 세트를 채울 때마다 보스의 체력이 깎입니다. 맨몸 운동 64가지, 보스 5종, 장비 아이콘 120종이 들어 있습니다.</p><a class="btn" href="${MZ}" target="_blank" rel="noopener">새 창에서 실행</a></div>${live(MZ,'img/mz.webp','앱 실행','','#ffe9ae')}</div></section>
<section class="band solid"><h2>반응을 보고 타깃을 다시 정했습니다</h2><p class="sub">지인 열다섯 명쯤에게 링크를 보냈지만 실제로 해 본 사람은 8명이었습니다.</p><div class="seg" id="tg"><button aria-pressed="true">처음 가설</button><button aria-pressed="false">고친 타깃</button></div><p class="huge tgt" id="tgT"></p><div class="txtb" id="tgD" role="status"></div></section>
<section class="band"><h2>쓰겠다는 말과 실제 행동은 달랐습니다</h2><div class="vs"><p><b>5명</b>한 달 뒤에도 쓸 것 같다</p><i></i><p><b>1명</b>7일 넘게 썼다</p></div><div class="two"><div><h3>배운 점</h3><p>설문의 호감은 꾸준한 사용을 보장하지 않습니다. 호감이나 클릭보다 재방문처럼 뒷단계의 행동으로 판단해야 했습니다. 사람들이 왜 떠났는지 가려낼 수 없었던 것이 아쉬워, 다음 프로젝트인 리디에서는 무엇을 잴지부터 정했습니다.</p></div><div><h3>다음 방향</h3><p>계속 쓰려면 무엇이 필요한지 묻자 더 많은 보상과 장비라는 답이 가장 많았습니다. 3D 그래픽과 이야기를 새로 만들고 있으며, 구글플레이 출시 앞뒤로 다시 재 볼 계획입니다.</p></div></div><p class="note">2026년 10월 지인 설문 8건과 사용 기록을 비교한 결과입니다. '쓸 것 같다'는 응답자 7명 중 5명이며, 표본이 작아 방향을 확인하는 용도로만 봤습니다.</p></section>
<section class="band tint"><div class="two"><h2>혼자 만든 방법</h2><ul class="list"><li><b>기획</b><span>경쟁 앱 조사, 기능 요구사항 28개 정리</span></li><li><b>개발</b><span>Claude와 대화하며 HTML·CSS·JS로 제작, GitHub Pages로 배포</span></li><li><b>AI 챗봇</b><span>Claude API로 운동 도우미 '반디' 제작. 키는 서버에만 두고 1인 하루 사용 횟수를 제한</span></li><li><b>검증</b><span>화면 폭 4가지 줄바꿈 검사, 실제 휴대폰에서 확인</span></li></ul></div></section>
<section class="band solid"><h2>원본 문서</h2>${docs('mzdeck','prd')}</section>`,

youtube:()=>hero('유튜브 채널 운영','일본 음악 플레이리스트 채널을 혼자 운영합니다.',[['24만','누적 조회수'],['1,440명','구독자'],['95개','영상']],'<figure class="mid"><img src="img/yt.webp" alt="채널 썸네일 여섯 장"></figure>')+`
<section class="band"><ul class="why"><li><span>배경</span><b>취미로 시작</b>일본 음악을 분위기별로 묶어 2년 넘게 소개하고 있습니다.</li><li><span>한 일</span><b>보고 고치기</b>클릭률과 시청 시간을 보고 썸네일과 제목, 다음 콘셉트를 바꿨습니다.</li><li><span>알게 된 점</span><b>숫자의 재미</b>영상을 만드는 일보다, 바꾼 뒤 숫자가 움직이는 것을 보는 일이 더 재미있었습니다.</li></ul></section>
<section class="band"><h2>기준을 바꾸면 1등도 바뀝니다</h2><p class="sub">조회수 상위 5편입니다. 보고 싶은 기준을 골라 보세요.</p><div class="seg" id="yk"></div><div class="rank" id="yr"></div><p class="say" id="ys" role="status"></p></section>
<section class="band solid"><h2>보고, 짐작하고, 바꾸고, 다시 봅니다</h2><ol class="steps" style="color:#222b55">${[['보기','영상별 노출 클릭률과 시청 지속 시간을 확인합니다.'],['짐작하기','노출은 되는데 클릭이 적으면 썸네일과 제목, 금방 나가면 내용의 문제로 나눠 봅니다.'],['바꾸기','vidIQ 추천을 참고해 썸네일과 제목을 바꾸고, 시즌과 유행 키워드를 더합니다.'],['다시 보기','바꾼 뒤 숫자를 확인하고, 오래 본 영상의 분위기를 다음 콘셉트에 반영합니다.']].map(s=>`<li><h3>${s[0]}</h3>${s[1]}</li>`).join('')}</ol></section>
<section class="band tint"><div class="two"><div><h2>잘된 한 편이 채널을 키웠습니다</h2><p class="sub">대표 영상 한 편이 조회수 14만 회를 넘기며 구독자 449명을 데려왔습니다. 광고 소재도 같은 순서로 운영하겠습니다. 클릭률이 낮은 소재는 문구와 이미지를 바꾸고, 성과가 좋은 소재의 공통점은 다음 시안에 반영하겠습니다.</p></div><ul class="list"><li><b>분석</b><span>YouTube Studio, vidIQ</span></li><li><b>제작</b><span>CapCut Pro, 니지저니, Wallpaper Engine</span></li></ul></div><p class="note">수치는 YouTube Studio 2026.12.13 기준입니다. 취미로 운영하는 채널이며 광고비를 집행한 경험은 아닙니다.</p></section>`,

tools:()=>hero('직접 만든 AI 도구','반복되는 일은 도구로 줄이고, 판단은 직접 합니다.',[['10분','1시간 걸리던 회사 조사'],['50곳+','판별한 회사'],['2개','회사 판별기, 유튜브 학습기']],`<figure class="mid">${P[3].a.replace('class="score"','class="score" style="position:static;translate:none;margin:30px auto"')}</figure>`)+`
<section class="band"><ul class="why"><li><span>배경</span><b>한 시간씩 조사</b>지원할 회사의 정보를 모으고 따져 보는 데 시간이 너무 많이 들었습니다.</li><li><span>한 일</span><b>기준을 도구로</b>무엇을 어떤 비중으로 볼지 정하고, AI에게 설명해 도구로 만들었습니다.</li><li><span>결과</span><b>10분 안으로</b>아낀 시간은 지원 서류를 준비하는 데 썼습니다.</li></ul></section>
<section class="band tint"><h2>회사 판별기를 써 보세요</h2><p class="sub">채용 사이트 6곳에 흩어진 정보를 같은 기준으로 모아 점수와 신호등으로 정리합니다. 아래 회사는 모두 가상이고, 계산 규칙은 실제로 쓰는 것과 같습니다.</p><div class="seg" id="co"></div><div class="lab" style="margin-top:22px"><div class="panel" id="sl"></div><div class="panel res" id="rs" aria-live="polite"></div></div></section>
<section class="band"><div class="two"><h2>만들고 나서 고친 것</h2><ul class="list"><li><b>평판</b><span>네이버, 당근 같은 기준 회사로 먼저 시험해 보니 업종 탓에 점수가 쏠려서, 업종 평균과의 차이로 바꿨습니다.</span></li><li><b>모르는 정보</b><span>확인하지 못한 항목을 빼고 계산하면 작은 회사가 유리해져서, 배점의 40%만 주도록 바꿨습니다.</span></li><li><b>광고와의 연결</b><span>흩어진 숫자를 한 기준으로 모아 비교하는 구조는 매체마다 다른 광고 데이터를 모아 판단하는 일과 같습니다.</span></li></ul></div></section>
<section class="band ink"><h2>유튜브 학습기는 긴 영상을 나눠서 기록합니다</h2><p class="sub">운동 앱을 만들 때 참고할 자료가 대부분 영상이라 모두 볼 수 없어서 만들었습니다. 2분 단위로 나눠 최대 6구간을 동시에 기록합니다. 중간에 멈춰도 끝난 구간 다음부터 이어 갑니다.</p><div class="rng"><label for="len">영상 길이</label><input type="range" id="len" min="10" max="90" step="2" value="40"><output id="lenO"></output></div><div class="blocks" id="bl"></div><div class="acts"><button class="btn" id="go">기록 시작</button><button class="btn line" id="rst">처음부터</button></div><p class="say" id="ls" role="status"></p><p class="note">작동 방식을 보여 주는 모형입니다. 실제 도구는 Gemini가 화면을 기록하고 자막과 합쳐 문서로 저장합니다. 정리본에서 Claude가 후보를 추리면, 몸짱용사에 반영할 것은 제가 검토해 골랐습니다.</p></section>`,

books:()=>hero('마케팅 강의 35개를<br>교과서 한 권으로','강의 전 과정을 처음 배우는 사람도 혼자 읽을 수 있게 다시 정리했습니다.',[['343쪽','처음 배우는 AI 그로스 마케팅'],['35강','바탕이 된 강의'],['7부','주제별로 나눈 구성']],'<figure class="mid bkf"><img src="img/book.webp" alt="처음 배우는 AI 그로스 마케팅 표지"><img src="img/book-in2.webp" alt="AI 도입 통계를 그래프로 설명한 본문 쪽"></figure>')+`
<section class="band"><ul class="why"><li><span>배경</span><b>정리가 필요한 강의</b>강의만으로는 배운 내용이 머릿속에 체계적으로 정리되지 않았습니다.</li><li><span>한 일</span><b>책으로 엮기</b>좋은 교재의 기준부터 찾아보고, AI와 함께 책으로 만들었습니다.</li><li><span>역할</span><b>기준과 검토</b>초안은 AI가 쓰고, 무엇을 담을지 정하고 검토하는 일은 제가 맡았습니다.</li></ul></section>
<section class="band tint"><div class="two mid bks"><div>${docs('book')}</div><div><h2>1장을 읽어 보세요</h2><p class="sub">표지와 차례, 1장 'AI가 바꾼 마케팅의 판' 전체를 그대로 옮겼습니다. 장 끝에는 확인 문제와 해설이 있습니다.</p><button class="btn" data-doc="book">맛보기 열기</button><p class="note">교육과정 강의를 바탕으로 한 개인 복습용 책이라 1장까지만 공개합니다.</p></div></div></section>
<section class="band"><h2>시장 분석부터 데이터 분석까지 담았습니다</h2><ul class="list"><li><b>1부</b><span>AI 시대의 마케팅과 마케터</span></li><li><b>2부</b><span>AI 검색 시대의 노출 전략</span></li><li><b>3부</b><span>마케팅 전략 설계: 시장 분석, 타깃, 퍼널</span></li><li><b>4부</b><span>고객 경험과 캠페인: 고객 여정, 채널, 예산, 핵심 지표</span></li><li><b>5부</b><span>Google Ads로 배우는 광고 측정: 전환 추적, 기여 분석, 입찰</span></li><li><b>6부</b><span>광고 운영 실무: 성과 보고, 최적화, 리타게팅</span></li><li><b>7부</b><span>데이터로 성장 읽기: 퍼널, 재방문, 대시보드</span></li></ul></section>
<section class="band solid"><div class="two"><h2>기준은 직접 정하고, 초안은 AI에게 맡겼습니다</h2><ul class="list"><li><b>조사</b><span>좋은 교재를 만드는 방법을 먼저 조사하고 시중 교재 디자인을 참고해 기준을 세웠습니다.</span></li><li><b>구성</b><span>장마다 학습 목표, 본문, 요약, 확인 문제를 넣었습니다.</span></li><li><b>검토</b><span>AI가 쓴 초안을 기준에 맞춰 직접 검토했습니다.</span></li></ul></div></section>
<section class="band"><div class="two mid"><div><h2>같은 방법으로 자격증 교재도 만들었습니다</h2><p class="sub">어도비 자격증 세 과목의 교과서와 모의고사입니다. 이 교재로 공부해 일주일 만에 포토샵 자격증을 땄고, 일러스트레이터와 Firefly 교재는 시험을 보는 동기들과 나눴습니다.</p></div><div style="max-width:400px">${docs('acp')}</div></div></section>
<section class="band" style="padding-bottom:28px"><h2>포토샵 모의고사 풀어 보기</h2><p class="sub">문항 95개를 새로 만들고 실전, 단계별 연습, 오답 노트를 붙인 웹앱입니다. 기록은 지금 쓰는 브라우저에만 저장됩니다.</p><a class="btn line" href="mock.html" target="_blank">새 창에서 풀기</a></section><section class="band" style="padding-top:0">${live('mock.html','img/mock.webp','모의고사 시작','wide','#dfe5ff')}</section>`};

/* ── 체험 기능 ── */
const seg=(el,fn)=>{const b=$$('button',el);b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(i)});fn(0)};
const fill=(el,a)=>el.innerHTML=a.map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join('');
let timer;
const R={
ridi(){
 const F=[['체험한 이용자 → 게임 탭','7,129명 → 5,996명',84.1,80],['게임 탭 → 1화 시작','5,996명 → 4,442명',74.1,75],['1화 시작 → 1화 완료','4,442명 → 3,563명',80.2,80],['1화 완료 → 패스 구독','3,563명 → 83명',2.3,22.4],['1화 시작 → 원작 클릭','4,442명 → 1,555명',35,28]],f=$('#fun'),s=$('#funSay');
 f.innerHTML=F.map(x=>`<button><span>${x[0]}</span><span class="bars">${x[1]}</span></button>`).join('');
 $$('button',f).forEach((b,i)=>b.onclick=()=>{if(f.classList.contains('done'))return;f.classList.add('done');$$('.bars',f).forEach((e,j)=>e.innerHTML=`<i style="--w:${F[j][2]}%;--b:#1668e8">측정 ${F[j][2].toFixed(1)}%</i><i style="--w:${F[j][3]}%;--b:#a9b3bd">기대 ${F[j][3].toFixed(1)}%</i>`);$$('button',f)[3].classList.add('bad');
  s.textContent=(i===3?'맞습니다. ':'문제는 1화 완료 → 패스 구독 단계입니다. ')+'기대한 전환율 22.4%의 10분의 1 수준인 2.3%만 구독했습니다. 나머지 단계는 기대와 비슷하거나 높았습니다. 숨겨 둔 문제를 정확히 찾아낸 것입니다. 체험자의 구독 비율은 1.868%로 숨겨 두었고, 측정값은 1.869%였습니다.'});
 seg($('#goods'),i=>{$('#gf').style.width=i?'78.6%':'8.6%';$('#gf').classList.toggle('ok',!!i);$('#gn').textContent=i?'+11.8%':'+1.3%';$('#gs').textContent=i?'통과로 바뀝니다. 하지만 늘어난 것은 굿즈 매출이고, 목표였던 디지털 매출은 거의 늘지 않은 거짓 성공입니다.':'기준에 못 미쳐 실패입니다. 굿즈는 게임이 만든 효과로 보기 어려워 처음부터 뺐고, 덕분에 실패를 실패로 읽을 수 있었습니다.'});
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
W.innerHTML=P.map((p,i)=>`<section class="p ${p.k}${i?'':' on'}" style="--c:${p.c};--t:${p.t};--k:${p.i};--a:${p.a_}"><div class="art">${p.a}</div><div class="txt"><h2>${p.n}</h2><p>${p.q}</p><a class="go" href="#${p.h}">${p.g}</a></div><button class="tab" aria-label="${p.n} 펼치기"><span><b>${p.n}</b></span></button></section>`).join('');
const S=[...W.children],open=s=>S.forEach(x=>x.classList.toggle('on',x===s));let hv;
S.forEach(s=>{$('.tab',s).onclick=()=>{open(s);$('.go',s).focus({preventScroll:true})};if(matchMedia('(hover:hover) and (min-width:821px)').matches){s.onmouseenter=()=>{hv=setTimeout(()=>open(s),140)};s.onmouseleave=()=>clearTimeout(hv)}});

/* ── 화면 이동 ── */
const top=$('#top'),view=$('#view'),home=$('#home');
top.innerHTML='<a href="#home">이병록</a>'+P.map(p=>`<a href="#${p.h}" style="--c:${p.c};--t:${p.t};--k:${p.i};--a:${p.a_}">${p.s}</a>`).join('');
const route=()=>{const h=location.hash.slice(1),i=P.findIndex(p=>p.h===h),p=P[i];clearInterval(timer);if($('#doc').open)$('#doc').close();home.hidden=!!p;view.hidden=top.hidden=!p;view.innerHTML='';
 if(p){const n=P[(i+1)%P.length];view.style.cssText=`--c:${p.c};--t:${p.t};--k:${p.i};--a:${p.a_}`;view.innerHTML=V[h]()+`<a class="band next" href="#${n.h}" style="background:${n.c};color:${n.t}">${n.n}</a>`;R[h]();$$('a',top).forEach(a=>{const on=a.hash==='#'+h;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','page');top.scrollLeft=a.offsetLeft-90}else a.removeAttribute('aria-current')})}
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

/* ── 움직임: 내려가며 나타나기, 큰 숫자 세기 ── */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in')}),{rootMargin:'0px 0px -8% 0px'});
 const count=b=>{const t=b.textContent,m=t.match(/^[0-9,]+/);if(!m)return;const n=+m[0].replaceAll(',',''),r=t.slice(m[0].length);if(n<5)return;
  const t0=performance.now();b.style.minWidth=b.offsetWidth+'px';
  const f=x=>{const k=Math.max(0,Math.min(1,(x-t0)/900)),v=Math.round(n*(1-(1-k)**3));if(k<1&&b.isConnected){b.textContent=(m[0].includes(',')?v.toLocaleString('ko-KR'):v)+r;requestAnimationFrame(f)}else b.textContent=t};requestAnimationFrame(f)};
 const arm=()=>{$$('section.band:not(.hero)>*',view).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.92){e.classList.add('rv');io.observe(e)}});$$('.hero .nums b',view).forEach(count)};
 new MutationObserver(arm).observe(view,{childList:true});if(view.firstChild)arm();
}
}
