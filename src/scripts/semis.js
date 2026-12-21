const $=id=>document.getElementById(id),body=document.body,d=body.dataset;
// 01 year readout
const info=$('salesinfo');
document.querySelectorAll('.hit').forEach(r=>{
 const show=()=>{info.textContent=r.dataset.yr+' · '+r.dataset.v+' '+d.unit+(r.dataset.ch?' · '+r.dataset.ch+' '+d.prev:'');document.querySelectorAll('.hit').forEach(o=>o.classList.toggle('on',o===r))};
 r.addEventListener('mouseenter',show);r.addEventListener('focus',show);r.addEventListener('click',show);
});
// 02 destination grouping
function group(four){$('four').setAttribute('aria-pressed',four);$('blocs').setAttribute('aria-pressed',!four);$('g-four').toggleAttribute('hidden',!four);$('g-blocs').toggleAttribute('hidden',four)}
$('four').onclick=()=>group(true);$('blocs').onclick=()=>group(false);
// figure viewer
const dialog=document.querySelector('dialog');
function zoom(on){$('pan').classList.toggle('zoom',on);$('zoom').textContent=on?d.fit:d.zoom}
document.querySelectorAll('.fig').forEach(b=>b.onclick=()=>{const img=b.querySelector('img');$('full').src=img.src;$('full').alt=img.alt;zoom(innerWidth<680);dialog.showModal();$('pan').scrollTo(0,0)});
$('close').onclick=()=>dialog.close();$('zoom').onclick=()=>zoom(!$('pan').classList.contains('zoom'));
// theme, shared with the rest of the site
function theme(dark){body.classList.toggle('dark',dark);$('theme').textContent=dark?d.light:d.dark}
let choice='auto';try{choice=localStorage.getItem('portfolio-theme')||'auto'}catch{}
theme(choice==='dark'||(choice==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches));
$('theme').onclick=()=>{const dark=!body.classList.contains('dark');theme(dark);try{localStorage.setItem('portfolio-theme',dark?'dark':'light')}catch{}};
// A, B, C: highlight the event in the chart, the legend and the text
const evEls=[...document.querySelectorAll('[data-ev]')];
function event(k){const same=evEls.some(e=>e.dataset.ev===k&&e.classList.contains('on'));evEls.forEach(e=>e.classList.toggle('on',!same&&e.dataset.ev===k))}
evEls.filter(e=>e.matches('.ev,.evbtn,.events div')).forEach(e=>{e.addEventListener('click',()=>event(e.dataset.ev));if(e.matches('.ev'))e.addEventListener('keydown',x=>{if(x.key==='Enter'||x.key===' '){x.preventDefault();event(e.dataset.ev)}})});
