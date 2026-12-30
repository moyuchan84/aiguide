// 발표 화면: 페이지가 준 한 장을 꽉 차게 보여 주고, 넘기는 일만 맡는다. class="st"인 요소는 '다음'을 누를 때마다 하나씩 나타난다.
window.Deck=(()=>{
const H=document.documentElement;let o=null,s=0,L=[],pend=0;
const b=document.createElement('nav');b.className='dbar';b.hidden=true;b.setAttribute('aria-label','발표 넘기기');
b.innerHTML='<i></i><button data-d="x">끝내기</button><button data-d="f">전체 화면</button><span aria-live="polite"></span><button data-d="p">이전</button><button class="pri" data-d="n">다음</button>';
document.body.append(b);const B=k=>b.querySelector(`[data-d=${k}]`);B('f').hidden=!document.fullscreenEnabled;
// 넘치지 않는 가장 큰 글씨를 고른다. 아주 긴 장만 위아래로 움직인다.
const fit=()=>{if(!o)return;let z=Math.max(17,Math.min(innerWidth*.026,innerHeight*.044,44));for(;;z--){H.style.fontSize=z+'px';if(z<=16||o.el.scrollHeight<=o.el.clientHeight+1)break}};
const step=n=>{s=Math.max(0,Math.min(L.length,n));L.forEach((e,j)=>e.classList.toggle('off',j>=s));B('p').disabled=!o.i&&!s;B('n').disabled=o.i===o.n-1&&s===L.length};
const move=d=>{if(d>0&&s<L.length||d<0&&s>0){step(s+d);o.step?.(s);return}const i=o.i+d;if(i>=0&&i<o.n){pend=d<0?99:0;o.go(i,pend)}};
const full=()=>document.fullscreenElement?document.exitFullscreen():H.requestFullscreen?.().catch(()=>{});
B('p').onclick=()=>move(-1);B('n').onclick=()=>move(1);B('f').onclick=full;B('x').onclick=()=>o.exit();
document.addEventListener('fullscreenchange',()=>{B('f').textContent=document.fullscreenElement?'창으로 보기':'전체 화면'});
addEventListener("resize",fit);document.addEventListener("click",()=>o&&setTimeout(fit));document.fonts?.ready.then(fit);
addEventListener('keydown',e=>{if(!o||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select'))return;
const k=e.key;if(k==='ArrowRight'||k==='PageDown')move(1);else if(k===' '&&!e.target.closest?.('button,a,summary'))move(1);else if(k==='ArrowLeft'||k==='PageUp')move(-1);else if(k==='Home')o.go(0,0);else if(k==='End')o.go(o.n-1,0);else if(k==='Escape')o.exit();else if(k==='f'||k==='F')full();else if(o.keys?.[k.toLowerCase()])o.keys[k.toLowerCase()]();else return;e.preventDefault()});
return{move,step,show(x){o=x;b.hidden=false;document.body.classList.add('deck');L=[...x.el.querySelectorAll('.st')];step(x.s??pend);pend=0;b.querySelector('span').innerHTML=`${x.label?`<em>${x.label}</em>`:''}${x.i+1} / ${x.n}`;b.querySelector('i').style.width=(x.i+1)/x.n*100+'%';x.el.tabIndex=-1;fit();x.el.scrollTop=0;x.el.focus({preventScroll:true})},
hide(){if(!o)return;o=null;b.hidden=true;document.body.classList.remove('deck');H.style.fontSize='';if(document.fullscreenElement)document.exitFullscreen()}};
})();
