// 발표 화면: 페이지가 준 한 장을 화면에 꽉 차게 보여 주고, 넘기는 일만 맡는다.
window.Deck=(()=>{
const H=document.documentElement;let o=null;
const b=document.createElement('nav');b.className='dbar';b.hidden=true;b.setAttribute('aria-label','발표 넘기기');
b.innerHTML='<button data-d="x">끝내기</button><button data-d="f">전체 화면</button><span aria-live="polite"></span><button data-d="p">이전</button><button class="pri" data-d="n">다음</button>';
document.body.append(b);const B=k=>b.querySelector(`[data-d=${k}]`);B('f').hidden=!document.fullscreenEnabled;
// 넘치지 않는 가장 큰 글씨를 고른다. 아주 긴 장만 위아래로 움직인다.
const fit=()=>{if(!o)return;let s=Math.max(17,Math.min(innerWidth*.026,innerHeight*.044,44));for(;;s--){H.style.fontSize=s+'px';if(s<=16||o.el.scrollHeight<=o.el.clientHeight+1)break}};
const move=d=>{const i=o.i+d;if(i>=0&&i<o.n)o.go(i)};
const full=()=>document.fullscreenElement?document.exitFullscreen():H.requestFullscreen?.().catch(()=>{});
B('p').onclick=()=>move(-1);B('n').onclick=()=>move(1);B('f').onclick=full;B('x').onclick=()=>o.exit();
document.addEventListener('fullscreenchange',()=>{B('f').textContent=document.fullscreenElement?'창으로 보기':'전체 화면'});
addEventListener('resize',fit);document.fonts?.ready.then(fit);
addEventListener('keydown',e=>{if(!o||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select'))return;
const k=e.key;if(k==='ArrowRight'||k==='PageDown')move(1);else if(k==='ArrowLeft'||k==='PageUp')move(-1);else if(k==='Home')o.go(0);else if(k==='End')o.go(o.n-1);else if(k==='Escape')o.exit();else if(k==='f'||k==='F')full();else return;e.preventDefault()});
return{show(x){o=x;b.hidden=false;document.body.classList.add('deck');B('p').disabled=!x.i;B('n').disabled=x.i===x.n-1;b.querySelector('span').textContent=`${x.i+1} / ${x.n}`;x.el.tabIndex=-1;fit();x.el.scrollTop=0;x.el.focus({preventScroll:true})},
hide(){if(!o)return;o=null;b.hidden=true;document.body.classList.remove('deck');H.style.fontSize='';if(document.fullscreenElement)document.exitFullscreen()}};
})();
