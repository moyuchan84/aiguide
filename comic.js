// 단원과 용어 앞에 나오는 세 칸 만화. 대사만 고치면 그림이 따라 그려진다.
// 한 칸 = '누구 표정 물건:대사'. 두 사람이 나오면 +로 잇는다.
window.Comic=(()=>{
const WHO={gm:'할머니',da:'아빠',ha:'하늘',ai:'요리사 AI',rb:'다른 AI'};
const ST={
start:['gm huh phone:AI? 날씨나 물어보는 거 아니냐?','ha joy book:할머니 김치전 비법, 요리책으로 만들어 볼까?+gm ok:','gm wow phone:세상에, 내 요리책이네!'],
5:['da joy:가족 퀴즈 앱 하나 만들어 줘!','ai joy pile:로그인, 채팅, 결제까지 다 넣었어요!+da wow:난 퀴즈면 됐는데…','ai ok list:그럼 세 가지만 먼저 물어볼게요.'],
6:['ha huh laptop:게임 만들려면 뭘 배워야 해?','da joy pile:일단 다 깔아 보자!+ha sad:하루가 다 갔어…','ai ok phone:휴대폰 게임이면 HTML 하나로 돼요.'],
7:['gm sad note:글씨가 깨알이라 내 할 일이 안 보여.','da sad pile:서른 줄 중에 있을 텐데…','gm joy phone:“할머니”를 누르니 내 것만 나오네!'],
8:['ha ok files:발표_최종_진짜최종.html','ha wow laptop:어제 게 나았는데 덮어썼어!','ha joy book:장부에 다 있네. 어제로 되돌리기!'],
9:['ha sad phone:게임이 안 돼! 고쳐 줘!','ai huh:어디가 어떻게 안 되나요?','ha ok bowl:빈 그릇을 냈는데 점수가 올라가.+ai joy:찾았다!'],
10:['da joy laptop:내가 만든 것 좀 보세요!','gm sad phone:파일이 안 열린다, 얘야.','gm joy globe:주소 누르니 바로 되네!'],
11:['ha sad globe:게임할 때마다 주소 치기 귀찮아.','ha wow phone:지하철에서 인터넷이 끊겼어!','ha joy phone:홈 화면에서 톡. 인터넷 없이도 돼!'],
12:['da sad laptop:나가야 하는데 아직 안 끝났네.','da wow:아차, 노트북을 집에 두고 왔다!','da joy phone:휴대폰으로 이어서 시키면 되지.'],
13:['da sad pile:영수증 서른 장… 주말 다 갔다.','ai joy chart:사진만 주세요. 표로 만들게요.','ai huh note:이 한 장은 흐려요. 확인해 주세요.+da ok:'],
14:['da sad laptop:다섯 군데 가격 비교, 눈 빠지겠네.','ai joy chart:제가 열어 보고 표로 적을게요.','ai ok card:결제 버튼이네요. 여기서 멈출게요.'],
15:['da sad cal:월요일마다 똑같은 부탁을 또…','ai ok clock:월요일 아침마다 제가 먼저 해 둘게요.','da joy phone:커피 마시면서 확인만!'],
16:['da huh phone:비서가 내 메일을 다 읽겠대.','gm ok key:첫날부터 금고 열쇠를 주면 쓰나.','da joy cal:일정 보기만 먼저 맡겨 볼게요.'],
17:['da wow pile:가게 소개 하나에 이렇게 많이 필요해?','ai ok note:보여 주기만 할 거면 한 장이면 돼요.','da joy db:예약을 받게 되면 그때 장부를 붙이자.'],
18:['gm ok book:내 메뉴판은 다 공책에 있어.','ai huh:컴퓨터는 이름표가 있어야 읽어요.','gm joy chart:값 하나 고치니 전부 바뀌네!'],
19:['ha huh laptop:내 프로그램이 AI한테 물어볼 순 없어?','ai ok key:출입증을 보여 주면 답해 드려요.','da wow card:그 키, 인터넷에 올리면 큰일 나!'],
20:['ha sad star:내가 1등인데 아무도 몰라.','gm huh phone:내 휴대폰엔 내 점수만 보인다.','ha wow star:어? 할머니가 1등이야!+gm joy:'],
21:['da sad phone:별점 한 개… 뭐라고 답하지?','ai joy note:정중한 답글 세 개를 써 봤어요.','da ok phone:내가 읽어 보고 골라 올려야지.'],
22:['da joy cam:떡볶이 영상, 예쁘게 만들어 줘!','ha wow cam:장면마다 주인공 얼굴이 달라!','ai ok list:노란 우비, 단발, 창가. 이대로 계속 쓸게요.'],
23:['da sad cam:맡기자니 부담, 배우자니 막막.','ha ok files:아빠, 사진 세 장이면 돼.','da joy phone:15초 광고, 내가 만들었다!'],
24:['ha wow cam:말이 안 끝났는데 영상이 끝났어!','ai ok mic:목소리부터 재고, 화면을 맞춰요.','gm joy phone:소리를 꺼도 자막으로 다 보이네.'],
25:['ai joy star:제가 만들고 제가 채점해서 100점!','ha huh:그건 반칙이지.','rb ok list:세 군데가 이상해요.+ai wow:'],
26:['ha sad phone:새 게임 아이디어가 바닥났어.','ai joy moon:제가 밤새 만들게요.+rb ok:저는 따져 볼게요.','ha joy sun:이건 합격, 이건 탈락!'],
prompt:['gm ok:맛있는 거 하나 줘요.','ai joy fire:불닭 나왔습니다!+gm wow:','gm joy bowl:안 맵게, 말랑하게, 2인분!'],
fix:['ha sad phone:음… 별로야.','ai huh:어디가 별로인지 모르겠어요.','ha joy phone:글씨가 작아. 두 배로 키워 줘!'],
spec:['da joy:집 하나 지어 줘!','ai joy house:다 지었어요! 문은 말씀 안 하셔서…+da wow:','da ok note:그림부터 그리고 시작하자.'],
agent:['gm huh phone:물어보면 요리법만 알려 주더라.','ai joy pot:저는 재료 찾고, 끓이고, 다시 해 봐요.','gm ok bowl:그래도 간은 내가 본다.'],
context:['da joy pile:여행, 숙제, 게임 얘기를 한 번에!','ai sad pile:아까 뭐라고 하셨죠…?','da ok phone:새 이야기는 새 대화에서!'],
model:['ha joy star:무조건 제일 센 걸로!','ai huh pot:라면 하나에 주방장 다섯 명이요?','ha ok bowl:기본으로 하고 모자라면 올리자.'],
skills:['da sad phone:우리 집 말투로, 짧게, 농담 넣고… 또 썼네.','gm ok book:레시피로 적어 두면 되잖니.','ai joy book:“안내문” 한마디면 알아서 할게요.'],
mcp:['da sad cal:일정을 또 베껴 적고 있네.','ai ok cal:달력 문을 열어 주시면 직접 볼게요.','da ok key:달력만이야. 통장은 안 돼!'],
api:['da wow pile:손님 질문 100개를 하나씩 붙이라고?','ai ok laptop:앱이 창구로 보내면 제가 답할게요.','da joy chart:나는 확인만 하면 되네.'],
rag:['gm ok:우리 가게 환불 규칙이 뭐게?','ai huh:보통은… 되지 않나요?','ai joy book:공책을 보니 “받은 날만”이네요!'],
harness:['da joy:알아서 다 해 줘!','ai sad:칼도, 냄비도, 규칙도 없는데요?','ai joy pot:도구, 규칙, 맛보기까지 준비됐어요!'],
repo:['gm sad pot:작년 그 맛이 안 나네.','ai ok book:장부에 작년 비법이 적혀 있어요.','gm joy bowl:그래, 이 맛이야!'],
pages:['ha huh phone:멀리 사는 이모한테 어떻게 보여 주지?','da sad files:사진으로는 눌러 볼 수가 없잖아.','ha joy globe:주소를 보냈더니 이모가 1등 했어!'],
clock:['gm sad moon:새벽마다 일어나 육수 내기 힘들어.','ai ok clock:알람을 맞춰 두면 제가 시작할게요.','gm joy sun:나는 아침에 간만 보면 되네.'],
phone:['da sad laptop:만들던 게 집 노트북에 있는데…','ai ok phone:같은 계정이면 대화가 여기서도 보여요.','da joy phone:버스에서 이어서 하자!']};
const R=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,Ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,L=(d,c='#2a1512',w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,D=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const I='#2a1512',RD='#c9241a',Y='#ffd23f',G='#3d8a66',B='#365f8c',W='#fff';
const PR={phone:R(-22,-40,44,80,I,9)+R(-17,-31,34,60,'#bfe3f2',3)+R(-10,-22,20,12,Y)+L('M-10 0h20M-10 10h13',B),
laptop:R(-44,-34,88,58,I,6)+R(-37,-27,74,44,'#bfe3f2',2)+L('M-26-14h34M-26-2h22',B)+D('M-56 24H56l-7 13H-49z','#94a3a6'),
note:D('M-28-40H18l12 12v68h-58z',W)+D('M18-40v12h12z','#d8cabb')+L('M-18-18h34M-18-5h36M-18 8h28M-18 21h32','#a8978a',3),
files:R(-40,-32,52,64,'#e6d3cc')+R(-24,-24,52,64,Y)+R(-8,-16,52,64,W)+L('M4 2h28M4 14h20',I,3),
pile:[0,1,2,3,4].map(i=>`<g transform="translate(${[4,-6,3,-4,2][i]} ${32-i*17}) rotate(${[-2,4,-5,3,-7][i]})">${R(-38,-8,76,15,[W,'#e6d3cc',Y,W,'#d3ebdc'][i],3)}</g>`).join(''),
list:R(-32,-42,64,84,W,6)+R(-14,-49,28,14,'#7a4a2a')+[-22,0,22].map(y=>L(`M-22 ${y}l5 6 9-11`,G)+L(`M2 ${y}h20`,I,3)).join(''),
book:D('M-46-26q24-12 46 2 22-14 46-2v58q-24-10-46 4-22-14-46-4z',G)+D('M-40-24q22-8 38 4v52q-18-10-38-5zM40-24Q18-32 2-20v52q18-10 38-5z',W)+L('M-32-8h20M-32 4h20M12-8h20M12 4h16','#a8978a',3),
chart:R(-44,-34,88,68,W,5)+R(-44,-34,88,18,G,5)+L('M-44 0h88M-44 17h88M-14-16v50M16-16v50','#cbb8ad',3),
globe:Ci(0,0,38,B)+L('M-38 0h76M0-38v76M-30-20q30 14 60 0M-30 20q30-14 60 0','#bfe3f2',3)+`<ellipse rx="17" ry="38" fill="none" stroke="#bfe3f2" stroke-width="3"/>`,
cal:R(-38,-34,76,72,W,6)+R(-38,-34,76,20,RD,6)+[0,1,2,3,4,5].map(i=>R(-28+i%3*20,-6+(i/3|0)*20,14,13,i===1?Y:'#e6d3cc',2)).join(''),
clock:Ci(0,0,40,RD)+Ci(0,0,31,W)+L('M0 0v-20M0 0l13 9',I,5)+Ci(-28,-34,9,RD)+Ci(28,-34,9,RD),
key:`<circle cx="-20" r="17" fill="none" stroke="#e0a100" stroke-width="10"/>`+L('M0 0h44M32 0v14M42 0v10','#e0a100',9),
card:R(-44,-28,88,56,B,8)+R(-44,-14,88,11,I,0)+R(-34,8,24,9,Y),
star:D('M-26-36h52v22c0 22-12 32-26 32s-26-10-26-32z',Y)+L('M-26-28h-14q0 24 18 26M26-28h14q0 24-18 26','#e0a100',5)+R(-5,16,10,14,'#e0a100',0)+R(-22,30,44,11,'#7a4a2a'),
cam:R(-46,-18,64,46,I,7)+D('M22-2l24-14v40L22 10z',I)+Ci(-28,-28,13,'#94a3a6')+Ci(2,-30,16,'#94a3a6')+D('M-20-6l20 11-20 11z',Y),
mic:R(-14,-42,28,50,RD,14)+L('M-24-10q0 28 24 28t24-28M0 18v20M-16 38h32',I,5),
pot:D('M-42-8h84v32q-42 22-84 0z','#94a3a6')+`<ellipse cy="-8" rx="42" ry="11" fill="${RD}"/>`+L('M-18-10l14 3M4-11l14 3',W,5)+L('M-14-30q-7-9 0-18M12-30q-7-9 0-18','#b9a79c',4),
bowl:D('M-42-4h84q-4 38-42 38t-42-38z',G)+`<ellipse cy="-4" rx="42" ry="10" fill="#fff3dc"/>`+L('M-18-6l12 3M4-7l12 3','#e0643c',6),
fire:D('M-42 4h84q-4 34-42 34T-42 4z',I)+`<ellipse cy="4" rx="42" ry="10" fill="${RD}"/>`+D('M0-46q22 20 12 38 10-4 10-14 14 22-6 28h-32q-18-10-2-32 0 10 8 12 0-18 10-32z','#ff8a1f')+D('M0-20q12 12 4 24h-12q-8-8 8-24z',Y),
house:D('M-46-2L0-42 46-2z',RD)+R(-34,-4,68,44,'#fff1dc',0)+R(-22,8,16,14,'#bfe3f2')+R(6,8,16,14,'#bfe3f2'),
db:D('M-34-26v54q34 18 68 0v-54z',B)+`<ellipse cy="-26" rx="34" ry="11" fill="#7fa6cf"/>`+L('M-34-6q34 18 68 0M-34 12q34 18 68 0','#7fa6cf',3),
moon:D('M10-38a38 38 0 1 0 26 56A32 32 0 0 1 10-38z',Y),
sun:Ci(0,0,24,'#ffb02e')+[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-32v-11" stroke="#ffb02e" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join('')};
const FACE={ok:Ci(-13,86,4,I)+Ci(13,86,4,I)+L('M-9 101q9 7 18 0'),joy:L('M-19 87q6-9 12 0M7 87q6-9 12 0')+D('M-12 98h24q-2 14-12 14t-12-14z','#8f130c'),sad:Ci(-13,88,4,I)+Ci(13,88,4,I)+L('M-21 77l12-4M21 77l-12-4',I,3)+L('M-9 107q9-9 18 0'),huh:Ci(-13,87,4,I)+Ci(13,87,4,I)+L('M-20 76h12M8 71l12 3',I,3)+L('M-6 104l13-3'),wow:Ci(-14,85,9,W)+Ci(14,85,9,W)+Ci(-14,85,4,I)+Ci(14,85,4,I)+`<ellipse cy="107" rx="7" ry="9" fill="#8f130c"/>`};
const body=c=>D('M-48 192c0-46 16-66 48-66s48 20 48 66z',c),head=Ci(0,88,37,'#ffd9b8');
const FIG={gm:body('#a85a78')+D('M-15 130l15 16 15-16z',W)+Ci(0,42,16,'#cfc9c6')+Ci(0,82,41,'#cfc9c6')+D('M-34 92a34 32 0 0 1 68 0q0 32-34 33-34-1-34-33z','#ffd9b8')+Ci(-22,101,6,'#f7b3a0')+Ci(22,101,6,'#f7b3a0')+'<circle cx="-13" cy="86" r="12" fill="#fff" fill-opacity=".45" stroke="#7a4a2a" stroke-width="3"/><circle cx="13" cy="86" r="12" fill="#fff" fill-opacity=".45" stroke="#7a4a2a" stroke-width="3"/>'+L('M-1 86h2','#7a4a2a',3),
da:body(B)+D('M-13 128l13 14 13-14z',W)+head+Ci(-37,90,7,'#ffd9b8')+Ci(37,90,7,'#ffd9b8')+D('M-38 82q-4-40 34-42 42-2 42 42-10-6-14-18-24 10-48 2-8 6-14 16z',I),
ha:D('M-43 122V84q0-46 43-46t43 46v38z','#6e3d1b')+body(Y)+head+D('M-37 86q0-42 37-42t37 42q-22-4-32-20-14 18-42 20z','#6e3d1b')+L('M-9 134v16M9 134v16',W,4),
ai:body(W)+D('M-26 132q26 16 52 0l5 60h-62z',RD)+head+D('M-35 66h70l-5-24h-60z',W)+D('M-30 44c-22-32 18-44 28-30 8-18 44-12 40 10 16 2 10 24-8 20z',W)+R(-35,58,70,9,'#e6d3cc',3),
rb:body('#2f8f8a')+L('M0 50V34',I,4)+Ci(0,30,7,RD)+R(-38,50,76,68,'#8fd6cf',18)+R(-30,66,60,46,'#e9fffc',12)};
const fig=(k,m,x)=>`<g transform="translate(${x} 0)">${FIG[k]}${FACE[m]}${m==='huh'?`<text x="48" y="58" style="font-size:34px" fill="${RD}">?</text>`:m==='wow'?L('M42 52l10-12M50 66l14-5M30 42l4-14',RD):''}</g>`;
const esc=t=>t.replace(/</g,'&lt;');
const panel=(p,i)=>{const a=p.split('+').map(x=>{const j=x.indexOf(':'),[k,m,o]=x.slice(0,j).split(' ');return{k,m,o,t:x.slice(j+1)}}),two=a.length>1,o=a[0].o,night=o==='moon';
return`<li>${a.filter(x=>x.t).map((x)=>`<p class="${x===a[1]?'r':''}"><b>${WHO[x.k]}</b> ${esc(x.t)}</p>`).join('')}<svg viewBox="0 0 300 192" aria-hidden="true">${R(0,0,300,192,night?'#2b3a5c':['#ffeab0','#ffd3c7','#cdebd9'][i],0)}${R(0,172,300,20,night?'#1d2943':['#f3d27a','#f3b3a2','#a5d6ba'][i],0)}${fig(a[0].k,a[0].m,two?68:92)}${two?fig(a[1].k,a[1].m,232):''}${o?`<g transform="translate(${two?150:212} ${two?(night?40:140):108}) scale(${two?.74:1.12})">${PR[o]}</g>`:''}</svg></li>`};
return{ST,html:k=>ST[k]?`<ol class="comic">${ST[k].map(panel).join('')}</ol>`:''};
})();
