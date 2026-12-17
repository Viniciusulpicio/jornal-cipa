
const pg=[...document.querySelectorAll('.pg')],$=id=>document.getElementById(id);let i=0;
pg.forEach((p,n)=>p.style.zIndex=pg.length-n);
function ir(n){i=Math.max(0,Math.min(pg.length-1,n));pg.forEach((p,k)=>p.classList.toggle('virada',k<i));$('n').textContent=(i+1)+' / '+pg.length;$('a').disabled=!i;$('p').disabled=i==pg.length-1}
function fit(){const s=Math.min((innerWidth-20)/794,(innerHeight-70)/1122);$('book').style.zoom=s}
$('a').onclick=()=>ir(i-1);$('p').onclick=()=>ir(i+1);
$('f').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();ir(i+1)}if(['ArrowLeft','PageUp'].includes(e.key))ir(i-1)});
let x=null;$('book').onpointerdown=e=>x=e.clientX;
$('book').onpointerup=e=>{if(x===null)return;const d=e.clientX-x,r=$('book').querySelector('.pg:last-child').getBoundingClientRect();if(Math.abs(d)>40)ir(i+(d<0?1:-1));else ir(i+(e.clientX>r.left+r.width/2?1:-1));x=null};
addEventListener('resize',fit);fit();ir(0);
