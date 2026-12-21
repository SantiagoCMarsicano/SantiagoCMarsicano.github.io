const $=id=>document.getElementById(id),body=document.body,d=body.dataset;
// Hover readouts for the quarterly and break-date charts
function readout(sel,out,text){const els=[...document.querySelectorAll(sel)];els.forEach(r=>{const show=()=>{out.textContent=text(r.dataset);els.forEach(o=>o.classList.toggle('on',o===r))};
 r.addEventListener('mouseenter',show);r.addEventListener('focus',show);r.addEventListener('click',show)})}
readout('#pregunta .hit',$('q1info'),s=>s.q+' · '+s.v+' · '+d.china+' '+s.c+' / '+d.other+' '+s.o+' '+d.unit);
readout('#fecha .hit',$('dinfo'),s=>s.q+' · '+d.t+' = '+s.t+' · '+d.change+' '+s.p+' · #'+s.r+'/24');
// 02 events: highlight in the chart and in the list
const evEls=[...document.querySelectorAll('[data-ev]')];
function event(k){const same=evEls.some(e=>e.dataset.ev===k&&e.classList.contains('on'));evEls.forEach(e=>e.classList.toggle('on',!same&&e.dataset.ev===k))}
evEls.filter(e=>e.matches('.ev,.evbtn')).forEach(e=>{e.addEventListener('click',()=>event(e.dataset.ev));if(e.matches('.ev'))e.addEventListener('keydown',x=>{if(x.key==='Enter'||x.key===' '){x.preventDefault();event(e.dataset.ev)}})});
// 03 model variants
const rows=[...document.querySelectorAll('.vrow')],vinfo=$('vinfo');
rows.forEach(r=>r.onclick=()=>{rows.forEach(o=>{o.classList.toggle('on',o===r);o.setAttribute('aria-pressed',o===r)});
 vinfo.innerHTML='';const b=document.createElement('b');b.textContent=r.dataset.sum;const s=document.createElement('span');s.textContent=r.dataset.desc;vinfo.append(b,s)});
// 05 power dots
const dots=[...document.querySelectorAll('.dots span')],pbtn=[...document.querySelectorAll('.pbtn')];
pbtn.forEach(b=>b.onclick=()=>{const n=+b.dataset.n;pbtn.forEach(o=>o.setAttribute('aria-pressed',o===b));dots.forEach((s,i)=>s.classList.toggle('hit-dot',i<n));
 $('pinfo').innerHTML='<strong>'+n+'</strong> '+d.detected+' · <strong>'+(100-n)+'</strong> '+d.missed});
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

// Regroup the same four rates without changing the scale.
const growthControls = document.querySelector('.growth-chart .controls');
const modes = growthControls.querySelectorAll('button');
const views = document.querySelectorAll('[data-growth-view]');
modes.forEach((button, index) => {
  button.addEventListener('click', () => {
    modes.forEach((mode, i) => mode.setAttribute('aria-pressed', String(i === index)));
    views.forEach((view, i) => { view.hidden = i !== index; });
  });
});
growthControls.hidden = false;
