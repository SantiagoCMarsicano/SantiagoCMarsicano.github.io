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
// 03: confidence level and selected specification are independent.
const rows = [...document.querySelectorAll('.vrow')];
const viewsByRow = rows.map(row => JSON.parse(row.dataset.views));
const confidence = document.querySelector('.ci-controls');
const levels = [...confidence.querySelectorAll('button')];
const info = $('vinfo');
let selected = 0;
let level = 1;
function selectRow(index) {
  selected = index;
  rows.forEach((row,i) => {
    row.classList.toggle('on', i === index);
    row.setAttribute('aria-pressed', String(i === index));
  });
  const view = viewsByRow[index][level];
  info.querySelector('b').textContent = view.summary;
  info.querySelector('strong').textContent = view.status;
  info.querySelector('strong').classList.toggle('no', !view.sig);
  info.querySelector('span').textContent = rows[index].dataset.desc;
}
rows.forEach((row,i) => row.addEventListener('click', () => selectRow(i)));
levels.forEach((button,index) => button.addEventListener('click', () => {
  level = index;
  levels.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
  $('ci-count').textContent = button.dataset.count;
  rows.forEach((row,i) => {
    const view = viewsByRow[i][level];
    Object.assign(row.querySelector('.ci').style, {left:view.left, width:view.width});
    row.classList.toggle('sig', view.sig);
    row.setAttribute('aria-label', [view.summary,row.querySelector('.vp').textContent,view.status].join(' · '));
  });
  selectRow(selected);
}));
confidence.hidden = false;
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
