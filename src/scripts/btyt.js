const en=document.documentElement.lang==='en';

const $=id=>document.getElementById(id);
function currency(usd){
$('usd').setAttribute('aria-pressed',usd);$('uyu').setAttribute('aria-pressed',!usd);
const values=en?[
 ['Revenue',usd?'USD 554.8 M':'UYU 24,134.9 M',usd?'−2.1%':'+1.4%'],
 ['Net income',usd?'USD 116.3 M':'UYU 5,057.3 M',usd?'−21.2%':'−18.4%'],
 ['Net margin','21.0%','−5.1 pp'],['Cost / income','62.5%','+0.9 pp'],
 ['30+ DPD exposure','10.43%','+1.32 pp'],['90+ DPD exposure','3.71%','+2.01 pp']
]:[['Ingresos',usd?'USD 554,8 M':'UYU 24.134,9 M',usd?'−2,1 %':'+1,4 %'],['Resultado neto',usd?'USD 116,3 M':'UYU 5.057,3 M',usd?'−21,2 %':'−18,4 %'],['Margen neto','21,0 %','−5,1 pp'],['Costos / ingresos','62,5 %','+0,9 pp'],['Exposición en mora 30+','10,43 %','+1,32 pp'],['Exposición en mora 90+','3,71 %','+2,01 pp']];
$('metrics').innerHTML=values.map(([label,val,d],i)=>'<div class="metric">'+label+'<b>'+val+'</b><span class="'+(!i&&!usd?'pos':'neg')+'">'+d+'</span></div>').join('');
$('explain').textContent=en?(usd?'Revenue fell 2.1% in dollars. In current pesos, the change was positive.':'In current pesos, revenue grew 1.4%. At the simulated exchange rates this translated into a 2.1% decline in dollars.'):usd?'Medidos en dólares, los ingresos cayeron un 2,1 %. Al expresarlos en pesos corrientes, la variación cambia de signo.':'En pesos corrientes, los ingresos crecieron un 1,4 %. El aumento del tipo de cambio del modelo hizo que su equivalente en dólares bajara un 2,1 %.';
}
$('usd').onclick=()=>currency(true);$('uyu').onclick=()=>currency(false);currency(true);
const data=en?[
['Summary','What drove the change in earnings?','Credit losses reached USD 53.1 million in 2026, up 150% from 2025.','Review monthly trends and loss recognition before forecasting next year.'],
['Profitability','How much revenue translated into profit?','Net margin fell from 26.02% to 20.95% between 2025 and 2026. Operating costs rose from 61.56% to 62.50% of revenue.','Separate operating expenses from credit losses when setting priorities.'],
['Branches','Where are losses concentrated?','Seven of 37 branches lost money over 2021–2026. Fray Bentos had the largest loss.','Distinguish local expenses from allocated overhead and assess geographic coverage.'],
['Customers','Is retention weakening?','Active customers and customer exits both increased over 2021–2026. A larger customer base can lead to more exits.','Compare exit rates by segment and tenure.'],
['Risk','How much did past-due exposure rise?','The share of exposure 90 or more days past due rose from 1.70% in 2025 to 3.71% in 2026.','Compare cohorts at the same age and identify segments with concentrated arrears.'],
['Channels','Where should failures be investigated?','Mobile and web accounted for 53.8% of transactions. Failure rates were 3.34% and 3.37% respectively.','Separate technical errors from business rule rejections and compare similar transactions.'],
['Campaigns','Which products received the most responses?','Among individuals, the youth or student account led positive responses. Market shares are simulated.','Compare audiences and costs. Estimating incremental signups requires a valid comparison group.']
]:[
['Resumen','¿Qué movió el resultado?','En 2026 las pérdidas crediticias sumaron USD 53,1 millones, un 150 % más que en 2025.','Revisar la evolución mensual y los criterios de reconocimiento de pérdidas antes de proyectar el cierre siguiente.'],
['Rentabilidad','¿Cuánto quedó de cada peso de ingreso?','El margen neto bajó del 26,02 % al 20,95 % entre 2025 y 2026. Los costos operativos pasaron del 61,56 % al 62,50 % de los ingresos.','Separar la evolución de los gastos operativos de las pérdidas crediticias al definir prioridades de gestión.'],
['Sucursales','¿Dónde se concentran las pérdidas?','En el acumulado de 2021 a 2026, siete de las 37 sucursales registran un resultado negativo. Fray Bentos presenta la mayor pérdida.','Distinguir costos propios y centrales asignados, y evaluar la cobertura territorial antes de modificar la red.'],
['Clientes','¿Hay un problema de retención?','Entre 2021 y 2026 aumentaron los clientes activos y las bajas anuales. Una base más grande también puede generar más bajas.','Calcular una tasa de bajas comparable por segmento y antigüedad antes de diseñar medidas de retención.'],
['Riesgo','¿Cuánto aumentó la exposición en mora?','La exposición en mora 90+ pasó de 1,70 % en 2025 a 3,71 % en 2026. El indicador mide una proporción de la exposición crediticia.','Comparar cohortes a igual antigüedad y revisar qué segmentos concentran los atrasos.'],
['Canales','¿Dónde conviene investigar las fallas?','En el período agregado, móvil y web concentraron el 53,8 % de las operaciones. Sus tasas de fallas fueron 3,34 % y 3,37 %, respectivamente.','Distinguir rechazos por reglas de negocio de errores técnicos y comparar operaciones equivalentes.'],
['Campañas','¿Qué productos recibieron mayor respuesta?','En la vista de personas, la cuenta joven o estudiante encabeza la respuesta positiva. Las participaciones de mercado son simuladas.','Comparar públicos y costos por campaña. Para estimar altas atribuibles a una campaña hace falta una comparación válida con clientes sin exposición.']
];
const images=Array.from({length:7},(_,i)=>'/img/btyt/Pag'+(i+1)+'.png');
function show(i){const [label,q,h,d]=data[i];$('dashboard').src=images[i];$('dashboard').alt='Power BI · '+label;$('reading').innerHTML='<h3>'+q+'</h3><p>'+h+'</p><p><strong>'+(en?'Next decision':'Próxima decisión')+'</strong> · '+d+'</p>';[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
data.forEach(([title],i)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>show(i);$('tabs').append(b)});show(0);
const dialog=document.querySelector('dialog');
function zoom(on){$('pan').classList.toggle('zoom',on);$('zoom').textContent=en?(on?'Fit':'Zoom in'):on?'Ajustar':'Aumentar'}
document.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{let img=b.querySelector('img');$('full').src=img.src;$('full').alt=img.alt;zoom(innerWidth<680);dialog.showModal();$('pan').scrollTo(0,0)});
$('expand').onclick=()=>$('dashboard').parentElement.click();$('close').onclick=()=>dialog.close();$('zoom').onclick=()=>zoom(!$('pan').classList.contains('zoom'));
function theme(d){document.body.classList.toggle('dark',d);$('theme').textContent=en?(d?'Light mode':'Dark mode'):d?'Modo claro':'Modo oscuro'}
let choice='auto';
try{choice=localStorage.getItem('portfolio-theme')||'auto'}catch{}
theme(choice==='dark'||(choice==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches));
$('theme').onclick=()=>{
 const dark=!document.body.classList.contains('dark');
 theme(dark);
 try{localStorage.setItem('portfolio-theme',dark?'dark':'light')}catch{}
}

const steps=document.querySelectorAll('.steps button');
function stage(i){
 steps.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 document.querySelectorAll('.step').forEach((p,j)=>p.hidden=i!==j);
}
steps.forEach((b,j)=>b.onclick=()=>stage(j));
$('goSQL').onclick=()=>stage(1);
$('branchImg').src=images[2];$('branch').onclick=()=>show(2);
const historyData=[[2176.72,3307.42,4666.70,5821.82,6194.30,5057.29],[13907.74,16627.99,19329.69,21836.15,23805.79,24134.91],[10237.46,11527.52,12439.52,13440.79,14655.37,15083.90]];
let selected=5;
function annualChart(){
const values=historyData[$('annual').selectedIndex], bars=document.querySelector('.bars');
bars.replaceChildren();
function pick(i){
 selected=i;
 [...bars.children].forEach((bar,k)=>bar.setAttribute('aria-pressed',i===k));
 const delta=i?100*(values[i]/values[i-1]-1):0;
 $('yearinfo').textContent=(2021+i)+' · '+values[i].toLocaleString(en?'en-US':'es-UY',{minimumFractionDigits:2})+(en?' million UYU':' millones de UYU')+(i?' · '+(delta>0?'+':'')+delta.toFixed(1).replace('.',en?'.':',')+(en?'% vs. ':' % respecto de ')+(2020+i):en?' · First year':' · Inicio de la serie');
}
values.forEach((v,i)=>{
 const b=document.createElement('button');b.className='bar';b.style.height=97*v/Math.max(...values)+'%';
 const t=Math.round(v).toLocaleString(en?'en-US':'es-UY');b.innerHTML='<span>'+t+'</span>';b.setAttribute('aria-label',(2021+i)+' · '+t+(en?' million pesos':' millones de pesos'));b.onclick=()=>pick(i);bars.append(b)
});pick(selected)
}
$('annual').onchange=annualChart;annualChart()
