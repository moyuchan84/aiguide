// 강의 엔진: 한 장씩 넘기기, 발표자 창, 실습 타이머. 내용은 각 강의 페이지(lecture.html, claude.html)의 D 목록에 있다.
window.Lec=(()=>{
const $=i=>document.getElementById(i),Q=(s,e=document)=>[...e.querySelectorAll(s)];
const QR=(d,n,l)=>`<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" role="img" aria-label="${l}" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
const pane=(h,t,c='')=>`<div class="pane ${c}"><h3>${h}</h3>${t}</div>`;
const clock='<div class="tmr"><span class="clock" id="ck" role="timer"></span><button class="pri" id="cb"></button><button id="cr">처음부터</button></div>';
const run=C=>{const{A,D}=C;
// 두 창(강의 화면, 발표자 창)이 같은 기록을 본다. 한쪽에서 넘기면 다른 쪽도 넘어간다.
const K=C.key,P=new URLSearchParams(location.search).has('p');let S={};const load=()=>{try{S=JSON.parse(localStorage.getItem(K))||S}catch{}S.m??=0;S.i??=0;S.s??=0};load();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
const L=()=>D.filter(d=>d.m[S.m]);
// 실습 타이머: 끝나는 시각을 적어 두므로 새로 고쳐도 이어진다
const left=d=>{const t=S.t;if(!t||t.k!==d.k||t.m!==S.m)return d.t[S.m]*60;return t.end?Math.max(0,Math.ceil((t.end-Date.now())/1e3)):t.left};
const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const cur=()=>L()[Math.min(S.i,L().length-1)];
const tick=()=>{const d=cur(),c=$('ck');if(c&&d.t){const l=left(d),run=S.t?.k===d.k&&S.t.end&&l>0;c.textContent=mm(l);c.classList.toggle('done',!l);$('cb').textContent=run?'멈춤':l?'시작':'시간이 됐습니다';$('cb').disabled=!l}
if(P){const e=S.t0?Math.floor((Date.now()-S.t0)/1e3):0,pl=L().slice(0,Math.min(S.i,L().length-1)+1).reduce((a,d)=>a+d.m[S.m],0),df=Math.round(e/60-pl);$('el').textContent=mm(e);$('pa').textContent=S.t0?`이 장까지 계획 ${pl}분. ${df>1?`${df}분 늦었습니다.`:'계획대로입니다.'}`:'시작을 누르면 지난 시간을 잽니다.';$('t0').textContent=S.t0?'다시 재기':'강의 시작'}};
const wire=()=>{const d=cur();if(!$('cb')||!d.t)return;$('cb').onclick=()=>{const l=left(d),run=S.t?.k===d.k&&S.t.end;S.t=run?{k:d.k,m:S.m,left:l}:{k:d.k,m:S.m,end:Date.now()+l*1e3};save();tick()};$('cr').onclick=()=>{S.t=null;save();tick()}};
const note=d=>`<div class="note">${d.n.map(x=>`<p>${x}</p>`).join('')}</div>`;
const to=(i,s=0)=>{S.i=Math.max(0,Math.min(L().length-1,i));S.s=s;save();draw()};
const mode=m=>{const k=cur().k;S.m=m;S.i=Math.max(0,L().findIndex(d=>d.k===k));S.s=0;save();draw()};
const modes=()=>`<div class="btns" role="group" aria-label="강의 길이">${C.modes.map((x,i)=>`<button data-m="${i}" aria-pressed="${S.m===i}">${x}</button>`).join('')}</div>`;
const list=()=>{$('ob').innerHTML=`<h3>강의 순서</h3>${modes()}<ol class="toc">${L().map((d,i,l)=>`${!i||l[i-1].a!==d.a?`<li class="sec">${A[d.a]}</li>`:''}<li><button data-i="${i}" ${i===S.i?'aria-current="true"':''}><span>${i+1}</span>${d.k}<em>${d.m[S.m]}분</em></button></li>`).join('')}</ol><p><small>다음: 오른쪽 화살표, 스페이스. 이전: 왼쪽 화살표. 전체 화면: F. 순서: M. 발표자 창: P. 메모: N</small></p><div class="btns"><button class="pri" data-x>닫기</button></div>`};
$('ov').onclick=e=>{const b=e.target.closest('button');if(e.target===$('ov')||b?.dataset.x!==undefined)$('ov').close();else if(b?.dataset.i){$('ov').close();to(+b.dataset.i)}else if(b?.dataset.m){mode(+b.dataset.m);list()}};
const openList=()=>{list();$('ov').showModal()};
const pop=()=>{const w=window.open(location.pathname.split('/').pop()+'?p',C.key,'width=980,height=720');if(!w){notes=true;draw()}};
let notes=false;
const draw=()=>{const l=L(),i=Math.min(S.i,l.length-1),d=l[i],h=typeof d.h==='function'?d.h({L,m:S.m}):d.h;
if(P){const e=l[i+1];document.title='발표자 창';$('m').innerHTML=`<div class="pres"><header><div><span class="clock" id="el"></span><p id="pa"></p></div><div class="btns"><button id="t0"></button><button id="pl">강의 순서</button></div></header><section><p class="lb">지금 ${i+1} / ${l.length}, ${A[d.a]}, ${d.m[S.m]}분</p><h1>${d.k}</h1>${note(d)}${d.t?clock:''}</section><footer><p><span class="lb">다음</span> ${e?e.k:'마지막 장입니다'}</p><div class="btns"><button id="bk">이전</button><button class="pri" id="nx">다음</button></div></footer><div id="gh" hidden>${h}</div></div>`;
Q('#gh [id]').forEach(x=>x.removeAttribute('id'));const n=Q('#gh .st').length;S.s=Math.min(S.s,n);$('nx').textContent=S.s<n?`다음 (${S.s}/${n} 열림)`:'다음 장';$('nx').disabled=!e&&S.s>=n;$('bk').disabled=!i&&!S.s;
$('nx').onclick=()=>S.s<n?to(i,S.s+1):to(i+1);$('bk').onclick=()=>S.s?to(i,S.s-1):to(i-1,99);$('t0').onclick=()=>{S.t0=Date.now();save();tick()};$('pl').onclick=openList;wire();tick();return}
$('m').innerHTML=`<section class="slide ${d.c||''} ${notes?'wn':''}" id="sl" aria-label="${d.k}"><div class="in2">${h}</div>${notes?note(d):''}${i?'':`<div class="btns strt">${modes()}<button id="so">발표자 창 열기</button><button id="sl2">강의 순서</button></div>`}</section>`;
Q('.strt [data-m]').forEach(b=>b.onclick=()=>mode(+b.dataset.m));if($('so')){$('so').onclick=pop;$('sl2').onclick=openList}
d.r?.();wire();tick();Deck.show({el:$('sl'),i,n:l.length,s:S.s,label:A[d.a],go:to,step:s=>{S.s=s;save()},exit:()=>{location.href='index.html'},keys:{m:openList,p:pop,n:()=>{notes=!notes;draw()}}});if(location.hash!==`#${i+1}`)history.replaceState(null,'',`#${i+1}`)};
if(P)addEventListener('keydown',e=>{if($('ov').open)return;if(['ArrowRight','PageDown'].includes(e.key))$('nx').click();else if(['ArrowLeft','PageUp'].includes(e.key))$('bk').click();else return;e.preventDefault()});
addEventListener('storage',e=>{if(e.key!==K)return;const a=S.i,b=S.s,c=S.m;load();if(a!==S.i||b!==S.s||c!==S.m)draw();else tick()});
const hash=()=>{const n=+location.hash.slice(1);if(n&&!P&&n-1!==S.i){S.i=Math.max(0,Math.min(L().length-1,n-1));S.s=0;save();return true}};
if(!P&&!location.hash){S.i=0;S.s=0;save()}hash();addEventListener('hashchange',()=>{if(hash())draw()});draw();setInterval(tick,300);
};
return{$,Q,QR,pane,clock,run}})();
