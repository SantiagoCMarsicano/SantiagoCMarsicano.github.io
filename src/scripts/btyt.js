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
  [
    "Summary",
    "Why did earnings fall so much faster than revenue?",
    "In 2026, dollar revenue fell 2.1% and net income dropped 21.2%. Credit losses rose from USD 21.2 million to USD 53.1 million, an increase of 150%.",
    "Currency changes the revenue picture. Revenue grew 1.4% in nominal pesos but fell 2.1% in dollars. Net income fell in both currencies. The exchange rate amplified a decline that was already visible in pesos."
  ],
  [
    "Profitability",
    "How much of the decline came from operating costs?",
    "For every 100 pesos of revenue, operating costs rose from 61.56 to 62.50 pesos between 2025 and 2026. Net income fell from 26.02 to 20.95 pesos. The higher operating cost ratio explains only part of the margin decline.",
    "The cost ratio also depends on revenue. Operating expenses fell from USD 348.9 million to USD 346.8 million. Revenue fell faster, so the bank needed a larger share of each dollar of revenue to cover operating expenses."
  ],
  [
    "Branches",
    "What can a department total hide?",
    "The three branches in Maldonado department earned a combined USD 26.5 million over 2021–2026. Piriápolis and Punta del Este offset a USD 37.2 million loss at Maldonado branch. Across the network, seven of 37 branches lost money over the period.",
    "Fray Bentos and Maldonado accounted for just over half the combined losses of the seven loss-making branches. Geographic coverage matters too. Fray Bentos was the only BTYT branch in Río Negro, while two other branches operated in Maldonado department. Before deciding on a closure, the branch’s own costs would need to be separated from central costs allocated to it."
  ],
  [
    "Customers",
    "How deep is each customer’s relationship with the bank?",
    "I classified each customer using four observable signals: holding at least two active accounts on average, having an active card, carrying an outstanding loan in at least half of the months and transacting in at least half of the months. Each signal adds one point. According to the dashboard, most customers fall in the middle tiers: about 30,900 with a linked relationship and 28,800 with a deep one, compared with 10,500 with a full relationship and 6,300 with a basic one.",
    "Showing that full-relationship customers transact more would be circular, because transacting is one of the index components. I therefore compared it with variables that do not define it: deposits, tenure and delinquency. For deposits I use the median, because a few very large balances pull the mean up (USD 116,919 versus a median of USD 19,076)."
  ],
  [
    "Risk",
    "Did longer arrears drive the deterioration?",
    "From 2025 to 2026, the share of exposure at least 30 days past due rose from 9.11% to 10.43%. The share at least 90 days past due rose from 1.70% to 3.71%. Since the latter is part of the former, the share 30–89 days past due fell from 7.41% to 6.72%.",
    "In 2025, about 19 out of every 100 pesos at least 30 days past due were already 90 days or more past due. By 2026 that figure had risen to 36. These figures describe the mix of outstanding balances. They cannot tell us how individual loans moved between categories."
  ],
  [
    "Channels",
    "Where would reducing failures have the greatest reach?",
    "Mobile accounted for 34.3% of completed transactions and web for 19.5%. Failure rates were similar at 3.34% and 3.37% of attempts, respectively.",
    "From 2021 to 2026, the bank recorded 863,282 failed mobile attempts and 494,979 failed web attempts. If failure rates had fallen by 0.1 percentage points on both channels at the same volume of attempts, mobile would have avoided about 25,800 failures and web about 14,700."
  ],
  [
    "Campaigns",
    "Did campaigns help regain market share?",
    "BTYT’s simulated market share fell from 4.85% in 2023 to 3.12% in 2026. Among individuals, the youth or student account had the highest positive response rate. That metric alone cannot tell us how many new accounts the campaign generated.",
    "For every 100 customers selected in campaigns targeting individuals, roughly 86 received the campaign and 9 responded positively. The dashboard’s 10.57% response rate uses only those reached as its denominator. Tracking how many ultimately signed up would help assess commercial impact."
  ]
]:[
  [
    "Resumen",
    "¿Por qué el resultado cayó mucho más que los ingresos?",
    "En 2026, los ingresos en dólares bajaron un 2,1 % y el resultado neto un 21,2 %. Las pérdidas crediticias pasaron de USD 21,2 a 53,1 millones, un aumento del 150 %.",
    "La moneda cambia la lectura de los ingresos. En pesos corrientes crecieron un 1,4 %, pero al convertirlos a dólares cayeron un 2,1 %. El resultado neto, en cambio, retrocedió en ambas monedas. El tipo de cambio acentuó la caída, pero el banco ya ganaba menos en pesos."
  ],
  [
    "Rentabilidad",
    "¿Cuánto del deterioro se explica por los costos operativos?",
    "Por cada 100 pesos de ingresos, los costos operativos pasaron de 61,56 a 62,50 pesos entre 2025 y 2026. En el mismo período, la ganancia neta bajó de 26,02 a 20,95 pesos. El aumento del peso de los costos operativos explica solo una parte de la caída del margen.",
    "El indicador de costos también depende de los ingresos. Medidos en dólares, los gastos operativos bajaron de 348,9 a 346,8 millones. Como los ingresos cayeron más rápido, el banco necesitó una proporción mayor de cada dólar facturado para cubrir sus gastos."
  ],
  [
    "Sucursales",
    "¿Qué oculta el resultado de un departamento?",
    "Entre 2021 y 2026, las tres sucursales del departamento de Maldonado ganaron en conjunto USD 26,5 millones. Piriápolis y Punta del Este compensaron una pérdida de USD 37,2 millones en la sucursal Maldonado. En toda la red, siete de las 37 sucursales cerraron el período con pérdidas.",
    "Fray Bentos y Maldonado concentraron algo más de la mitad de las pérdidas de las siete sucursales deficitarias. La cobertura territorial también importa. Fray Bentos era la única sucursal de BTYT en Río Negro, mientras que en el departamento de Maldonado operaban otras dos. Antes de decidir un cierre habría que distinguir qué costos son propios de la sucursal y cuáles son costos centrales que se le asignan."
  ],
  [
    "Clientes",
    "¿Qué tan profunda es la relación de los clientes con el banco?",
    "Clasifiqué a cada cliente según cuatro señales observables: tener al menos dos cuentas activas en promedio, tener una tarjeta activa, mantener un préstamo vigente la mitad de los meses o más y operar la mitad de los meses o más. Cada señal suma un punto. Según el tablero, la mayoría se ubica en los niveles intermedios: unos 30.900 clientes con relación vinculada y 28.800 con relación profunda, frente a 10.500 con relación integral y 6.300 con relación básica.",
    "Mostrar que los clientes integrales operan más sería circular, porque operar es uno de los componentes del índice. Por eso lo crucé con variables que no lo definen: depósitos, antigüedad y mora. Para los depósitos uso la mediana, porque unos pocos saldos muy altos elevan el promedio (USD 116.919 frente a una mediana de USD 19.076)."
  ],
  [
    "Riesgo",
    "¿El deterioro se concentró en los atrasos más largos?",
    "Entre 2025 y 2026, la proporción de la exposición con al menos 30 días de atraso pasó del 9,11 % al 10,43 %. La de 90 días o más subió del 1,70 % al 3,71 %. Como el segundo grupo está incluido en el primero, la proporción con atrasos de 30 a 89 días bajó del 7,41 % al 6,72 %.",
    "La diferencia se entiende al mirar los atrasos más graves dentro del total en mora. En 2025, aproximadamente 19 de cada 100 pesos con al menos 30 días de atraso ya acumulaban 90 días o más. En 2026 eran 36. Es una comparación de saldos, no un seguimiento de los mismos préstamos."
  ],
  [
    "Canales",
    "¿Dónde tendría más alcance reducir las fallas?",
    "El móvil concentró el 34,3 % de las operaciones completadas y la web el 19,5 %. Sus tasas de fallas fueron similares, del 3,34 % y el 3,37 % de los intentos, respectivamente.",
    "Entre 2021 y 2026, el banco registró 863.282 intentos fallidos en el móvil y 494.979 en la web. Si la tasa de fallas hubiera bajado 0,1 puntos porcentuales en ambos canales, con el mismo volumen de intentos, se habrían evitado unas 25.800 fallas en el móvil y 14.700 en la web."
  ],
  [
    "Campañas",
    "¿Las campañas ayudaron a recuperar mercado?",
    "La cuota simulada de BTYT bajó del 4,85 % en 2023 al 3,12 % en 2026. En las campañas dirigidas a personas, la cuenta joven o estudiante obtuvo la mayor tasa de respuesta positiva. Ese indicador por sí solo no permite saber cuántas cuentas nuevas se abrieron gracias a la campaña.",
    "En las campañas dirigidas a personas, de cada 100 clientes seleccionados, unos 86 recibieron la campaña y alrededor de 9 respondieron positivamente. El 10,57 % de respuesta que muestra el tablero se calcula sobre quienes recibieron la campaña. Para evaluar el alcance comercial conviene seguir también cuántos terminaron contratando el producto."
  ]
];

const depthData={
 all:{n:[6300,30941,28784,10521],c:[[0,0.2,45.8,53.8],[0.7,89.3,21.0,89.0],[22.5,98.2,79.3,100],[100,100,100,100]],dep:[105,556,1269,3103],ten:[7.3,6.0,10.3,15.4],dpd:[25.2,7.4,7.2,7.8]},
 ind:{n:[4617,26257,25026,8793],c:[[0,0.3,48.2,51.4],[0.5,91.0,20.1,88.4],[21.5,98.6,79.9,100],[100,100,100,100]],dep:[60,444,1056,2488],ten:[8.4,6.4,10.7,15.8],dpd:[28.6,8.3,7.8,8.7]},
 biz:{n:[1683,4684,3758,1728],c:[[0,0.1,39.3,60.4],[1.9,79.6,26.1,92.4],[29.5,95.3,75.2,100],[100,100,100,100]],dep:[872,3431,7659,24569],ten:[4.5,4.0,7.9,13.6],dpd:[10.7,2.7,2.4,3.1]}
};
function depthMatrix(seg){
 const d=depthData[seg],loc=en?'en-US':'es-UY',pc=en?'%':' %',f=(v,k)=>v.toLocaleString(loc,{minimumFractionDigits:k,maximumFractionDigits:k});
 const L=en?{title:'What does each tier have?',segs:[['all','All'],['ind','Individuals'],['biz','Businesses']],rows:['Basic','Linked','Deep','Full'],cols:['Customers','2+ accounts','Card','Credit','Activity','Median deposits (thousand UYU)','Tenure (years)','30+ DPD (2021–2025)'],
  cap:'Share of customers in each tier that meets each signal. Credit and activity: at least half of the months observed.',
  find:'Across all customers, moving from linked to deep is mostly about credit (from 21% to 79% of customers). Reaching full requires a second account (from 22% to 100%). Median deposits and tenure rise with each step beyond linked, partly because more accounts tend to hold more balances. Delinquency does not: among linked, deep and full customers about 7–8% of loan-months were 30+ days past due, compared with 25% in the basic tier. That association can run both ways, since a delinquent customer may lose their card or stop transacting.',
  robust:'Robustness: if the 50% thresholds change to 40% or 60%, 92–93% of customers keep their tier.',
  method:'Own calculation from the Power BI model. Customers present in December 2026 (76,546); signals measured over 2021–2026, card status at the cutoff. Delinquency: share of loan-months 30+ days past due in 2021–2025, excluding the 2026 cutoff effect. Tenure: 2026 minus registration year.'}
 :{title:'¿Qué tiene cada nivel?',segs:[['all','Todos'],['ind','Personas'],['biz','Empresas']],rows:['Básica','Vinculada','Profunda','Integral'],cols:['Clientes','2+ cuentas','Tarjeta','Crédito','Actividad','Depósito mediano (miles de UYU)','Antigüedad (años)','Mora 30+ (2021–2025)'],
  cap:'Porcentaje de clientes de cada nivel que cumple cada señal. Crédito y actividad: al menos la mitad de los meses observados.',
  find:'En el conjunto de clientes, para pasar de vinculada a profunda, lo que más cambia es el crédito (del 21 % al 79 % de los clientes). Para llegar a integral hace falta una segunda cuenta (del 22 % al 100 %). Desde el nivel vinculado, los depósitos medianos y la antigüedad crecen en cada escalón, en parte porque más cuentas suelen sumar más saldo. La mora no sigue ese patrón: entre los clientes vinculados, profundos e integrales, entre el 7 % y el 8 % de los meses-préstamo tuvo 30 días o más de atraso, frente al 25 % en la relación básica. Esa asociación puede ir en ambos sentidos, porque un cliente en mora puede perder la tarjeta o dejar de operar.',
  robust:'Robustez: si los umbrales del 50 % pasan al 40 % o al 60 %, entre el 92 % y el 93 % de los clientes conserva su nivel.',
  method:'Cálculo propio a partir del modelo de Power BI. Clientes presentes en diciembre de 2026 (76.546); señales medidas en 2021–2026, tarjeta según su estado al cierre. Mora: proporción de meses-préstamo con 30 días o más de atraso entre 2021 y 2025, para excluir el efecto de cierre de 2026. Antigüedad: 2026 menos el año de alta.'};
 const head='<tr><th></th>'+L.cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr>';
 const body=L.rows.map((r,i)=>'<tr><th scope="row">'+r+'</th><td>'+f(d.n[i],0)+'</td>'+d.c[i].map(v=>'<td class="heat" style="--v:'+v+'%">'+f(v,v%1?1:0)+pc+'</td>').join('')+'<td>'+f(d.dep[i],0)+'</td><td>'+f(d.ten[i],1)+'</td><td>'+f(d.dpd[i],1)+pc+'</td></tr>').join('');
 const box=document.createElement('div');box.className='depth';
 box.innerHTML='<h4>'+L.title+'</h4><div class="controls" role="group">'+L.segs.map(([k,t])=>'<button data-seg="'+k+'" aria-pressed="'+(k===seg)+'">'+t+'</button>').join('')+'</div><p class="note" id="depthcap">'+L.cap+'</p><div class="scroll"><table aria-describedby="depthcap"><thead>'+head+'</thead><tbody>'+body+'</tbody></table></div><p>'+L.find+'</p><p class="note">'+L.robust+'</p><p class="note">'+L.method+'</p>';
 const old=$('reading').querySelector('.depth');old?old.replaceWith(box):$('reading').append(box);
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>depthMatrix(b.dataset.seg));
}
const images=Array.from({length:7},(_,i)=>'/img/btyt/Pag'+(i+1)+'.png');
function show(i){const [label,q,h,analysis]=data[i];$('dashboard').src=images[i];$('dashboard').alt='Power BI · '+label;$('reading').innerHTML='<h3>'+q+'</h3><p>'+h+'</p><p>'+analysis+'</p>';if(i===3)depthMatrix('all');[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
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
