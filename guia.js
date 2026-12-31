const q=s=>document.querySelector(s),v=q('#mueve'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
v.addEventListener('playing',()=>v.classList.add('va'));
if(!quieto&&!navigator.connection?.saveData){v.src='i/jabali.mp4';new IntersectionObserver(([e])=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}).observe(v)}
const d=Dado.crea(q('#dado canvas'),'granate',false);let gira=false;d.pon(20);
q('#dado').onclick=()=>{if(gira)return;gira=true;const c=1+crypto.getRandomValues(new Uint32Array(1))[0]%20;q('#tira').textContent='…';d.rueda(c,quieto?0:1500).then(()=>{gira=false;q('#tira').textContent='Sacaste '+c+(c===20?', ¡el máximo!':'. Ahora tu rival');if(c===20&&!quieto)d.brilla()})};
addEventListener('resize',()=>{if(!gira)d.ajusta()});
