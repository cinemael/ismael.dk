
const v=document.querySelector('#viewer'),items=[...document.querySelectorAll('.album img')],btn=v.querySelectorAll('button');
let n=0,x;
function show(i){n=(i+items.length)%items.length;const pic=v.querySelector('img');pic.alt=items[n].alt;pic.src=items[n].src;v.querySelector('span').textContent=(n+1)+' / '+items.length;if(!v.open)v.showModal()}
items.forEach((p,i)=>p.parentNode.onclick=()=>show(i));
btn[0].onclick=()=>show(n-1);btn[1].onclick=()=>show(n+1);btn[2].onclick=()=>v.close();
v.onkeydown=e=>{if(e.key==='ArrowRight')show(n+1);if(e.key==='ArrowLeft')show(n-1)};
v.ontouchstart=e=>x=e.touches[0].clientX;v.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)show(n-Math.sign(dx))};
v.onclick=e=>{if(e.target===v)v.close()};

