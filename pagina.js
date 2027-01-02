const q=s=>document.querySelector(s),v=q('#mueve'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,ahorra=quieto||navigator.connection?.saveData,botones=[...document.querySelectorAll('.temas button')];
v.addEventListener('playing',()=>v.classList.add('va'));
function pon(b){const k=b.dataset.k;viste(k);botones.forEach(x=>x.setAttribute('aria-pressed',x===b));document.documentElement.style.setProperty('--ac',b.dataset.c);q('#nombre').textContent=b.title;v.classList.remove('va');q('#app').src='i/'+k+'-app.webp';q('#luz').src='i/'+k+'-luz.webp';{const o=new Image();o.onload=()=>{if(b.getAttribute('aria-pressed')==='true')document.documentElement.style.setProperty('--oleo','url('+o.src+')')};o.src='i/'+k+'-oleo.webp'}if(k==='tipazos'){v.pause();v.removeAttribute('src');v.load()}else if(!ahorra){v.src='i/'+k+'.mp4';v.play().catch(()=>{})}}
if(q('#ver-team'))q('#ver-team').onclick=()=>{pon(q('[data-k=tipazos]'));q('.tel').scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'})};
botones.forEach(b=>b.addEventListener('click',()=>pon(b)));
if(!ahorra){v.src='i/jabali.mp4';v.play().catch(()=>{})}
// El video descansa cuando el telefono no esta a la vista.
new IntersectionObserver(([e])=>{if(ahorra)return;if(e.isIntersecting&&v.getAttribute('src'))v.play().catch(()=>{});else v.pause()}).observe(q('.tel'));
// El mismo dado 3D de la app. El de arriba cambia de piel con el tema y es al azar; el del Team es una muestra y siempre cae en su 20, que lleva el logo.
const PIELES={rey:'granate',dragona:'granate',mago:'esmeraldo',hechicera:'amatista',conquistador:'bronce0',rayo:'zafiro',leones:'esmeraldo',arcoiris:'esmeraldo',aguas:'turquesa',jabali:'turquesa',halcon:'zafiro',nilo:'amatista',portal:'turquesa',tipazos:'rubi'},ms=quieto?0:1500;
let dado,cara=20,girando=false;const viste=k=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.dataset.sombra=.35;q('#dado').replaceChildren(c);dado=Dado.crea(c,PIELES[k],false);girando=false;dado.pon(cara)};
q('#dado').onclick=()=>{if(girando)return;girando=true;const d=dado;cara=1+crypto.getRandomValues(new Uint32Array(1))[0]%20;q('#tira').textContent='…';d.rueda(cara,ms).then(()=>{if(d!==dado){q('#tira').textContent='Toca el dado';return}girando=false;q('#tira').textContent='Sacaste '+cara+(cara===20?', ¡el máximo!':'. Ahora tu rival');if(cara===20&&!quieto)d.brilla()})};
let gt=false;const caja=q('#dado-t'),dt=caja&&Dado.crea(q('#dado-t canvas'),'rubi',false),tiraT=()=>{if(gt)return;gt=true;dt.rueda(20,ms).then(()=>{gt=false;if(!quieto)dt.brilla(1400)})};if(caja)caja.onclick=tiraT;
if(dt)dt.pon(20);viste('jabali');
if(caja){const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();tiraT()}},{threshold:.8});o.observe(q('#dado-t'))}
addEventListener('resize',()=>{if(!girando)dado.ajusta();if(dt&&!gt)dt.ajusta()});
// La versión y el peso salen de lo que de verdad se descarga. Si GitHub no responde, queda lo escrito en la página.
fetch('https://api.github.com/repos/arsenalpb/arsenalpb.github.io/releases/latest').then(r=>r.ok?r.json():0).then(d=>{const a=d&&d.assets&&d.assets.find(x=>x.name==='Arsenal-PB.apk'),v=a&&/^v(\d+\.\d+)$/.exec(d.tag_name);if(!v)return;q('#peso b').textContent='Versión '+v[1];q('#peso').lastChild.textContent='Gratis, unos '+Math.round(a.size/1e7)*10+' MB, desde Android 7'}).catch(()=>{});
