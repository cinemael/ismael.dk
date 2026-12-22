
const box=document.querySelector('dialog'),photos=[...document.querySelectorAll('main img')],controls=box.querySelectorAll('button');
let i=0;
function show(n){
 i=(n+photos.length)%photos.length;
 const photo=photos[i],full=box.querySelector('img');
 full.src=photo.src;full.alt=photo.alt;
 box.querySelector('span').textContent=box.hasAttribute('data-no-caption') || photo.closest('.walk') ? '' : photo.alt;
 if(!box.open)box.showModal();
}
photos.forEach((img,n)=>{
 const b=document.createElement('button');b.setAttribute('aria-label','Forstør '+img.alt);img.before(b);b.append(img);b.onclick=()=>show(n)
});
controls[0].onclick=()=>show(i-1);controls[1].onclick=()=>show(i+1);controls[2].onclick=()=>box.close();
box.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)};
box.onclick=e=>{if(e.target===box)box.close()};

document.querySelectorAll('.hops a').forEach(link=>{
 link.addEventListener('click',()=>{
  const id=link.hash.split('/').pop().replace('#','');
  const list=document.getElementById(id)?.nextElementSibling?.nextElementSibling;
  if(list?.matches('details')) list.open=true;
 });
});

let swipeStart;
box.addEventListener('touchstart', e => {
  swipeStart = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
box.addEventListener('touchend', e => {
  if (!swipeStart) return;
  const dx = e.changedTouches[0].clientX - swipeStart.clientX;
  const dy = e.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.5) show(i-Math.sign(dx));
}, {passive:true});
