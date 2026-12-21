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
    "Currency changes the revenue picture. Revenue grew 1.4% in nominal pesos but fell 2.1% in dollars. Net income fell in both currencies. The exchange rate amplified a decline that was already visible in pesos.",
    "Identify which portfolios accounted for most losses before setting growth targets."
  ],
  [
    "Profitability",
    "How much of the decline came from operating costs?",
    "For every 100 pesos of revenue, operating costs rose from 61.56 to 62.50 pesos between 2025 and 2026. Net income fell from 26.02 to 20.95 pesos. The higher operating cost ratio explains only part of the margin decline.",
    "The cost ratio also depends on revenue. Operating expenses fell from USD 348.9 million to USD 346.8 million. Revenue fell faster, so the bank needed a larger share of each dollar of revenue to cover operating expenses.",
    "Assess operating expenses and credit losses separately before deciding on cuts."
  ],
  [
    "Branches",
    "What can a department total hide?",
    "The three branches in Maldonado department earned a combined USD 26.5 million over 2021–2026. Piriápolis and Punta del Este offset a USD 37.2 million loss at Maldonado branch. Across the network, seven of 37 branches lost money over the period.",
    "Fray Bentos and Maldonado accounted for just over half the combined losses of the seven loss-making branches. Geographic coverage matters too. Fray Bentos was the only BTYT branch in Río Negro, while two other branches operated in Maldonado department.",
    "Determine which costs a closure would actually eliminate and how it would affect access for customers."
  ],
  [
    "Customers",
    "Do more customer exits mean weaker retention?",
    "From 2021 to 2026, both the active customer base and annual exits grew. With more customers, exits can increase even if each customer’s likelihood of leaving stays the same.",
    "Which customers leave also matters. Mean deposits per customer were USD 116,919, compared with a median of USD 19,076. With balances this uneven, two groups with the same number of exits can have very different effects on the funds available for lending.",
    "Compare exit rates across groups with similar tenure and customer type."
  ],
  [
    "Risk",
    "Did longer arrears drive the deterioration?",
    "From 2025 to 2026, the share of exposure at least 30 days past due rose from 9.11% to 10.43%. The share at least 90 days past due rose from 1.70% to 3.71%. Since the latter is part of the former, the share 30–89 days past due fell from 7.41% to 6.72%.",
    "In 2025, about 19 out of every 100 pesos at least 30 days past due were already 90 days or more past due. By 2026 that figure had risen to 36. These figures describe the mix of outstanding balances. They cannot tell us how individual loans moved between categories.",
    "Track the same loans monthly to measure how many return to current status and how many reach 90 days past due."
  ],
  [
    "Channels",
    "Where would reducing failures have the greatest reach?",
    "Mobile accounted for 34.3% of completed transactions and web for 19.5%. Failure rates were similar at 3.34% and 3.37% of attempts, respectively.",
    "From 2021 to 2026, the bank recorded 863,282 failed mobile attempts and 494,979 failed web attempts. If failure rates had fallen by 0.1 percentage points on both channels at the same volume of attempts, mobile would have avoided about 25,800 failures and web about 14,700.",
    "Separate technical errors from business rule rejections and compare equivalent transactions."
  ],
  [
    "Campaigns",
    "Did campaigns help regain market share?",
    "BTYT’s simulated market share fell from 4.85% in 2023 to 3.12% in 2026. Among individuals, the youth or student account had the highest positive response rate. That metric alone cannot tell us how many new accounts the campaign generated.",
    "For every 100 customers selected in campaigns targeting individuals, roughly 86 received the campaign and 9 responded positively. The dashboard’s 10.57% response rate uses only those reached as its denominator. Tracking how many ultimately signed up would help assess commercial impact.",
    "Compare signups and costs with a similar unexposed group before increasing the budget."
  ]
]:[
  [
    "Resumen",
    "¿Por qué el resultado cayó mucho más que los ingresos?",
    "En 2026, los ingresos en dólares bajaron un 2,1 % y el resultado neto un 21,2 %. Las pérdidas crediticias pasaron de USD 21,2 a 53,1 millones, un aumento del 150 %.",
    "La moneda cambia la lectura de los ingresos. En pesos corrientes crecieron un 1,4 %, pero al convertirlos a dólares cayeron un 2,1 %. El resultado neto, en cambio, retrocedió en ambas monedas. El tipo de cambio acentuó la caída, pero el banco ya ganaba menos en pesos.",
    "Revisar qué carteras concentraron las pérdidas antes de fijar metas de crecimiento."
  ],
  [
    "Rentabilidad",
    "¿Cuánto del deterioro se explica por los costos operativos?",
    "Por cada 100 pesos de ingresos, los costos operativos pasaron de 61,56 a 62,50 pesos entre 2025 y 2026. En el mismo período, la ganancia neta bajó de 26,02 a 20,95 pesos. El aumento del peso de los costos operativos explica solo una parte de la caída del margen.",
    "El indicador de costos también depende de los ingresos. Medidos en dólares, los gastos operativos bajaron de 348,9 a 346,8 millones. Como los ingresos cayeron más rápido, el banco necesitó una proporción mayor de cada dólar facturado para cubrir sus gastos.",
    "Evaluar por separado el gasto operativo y las pérdidas crediticias antes de definir recortes."
  ],
  [
    "Sucursales",
    "¿Qué oculta el resultado de un departamento?",
    "Entre 2021 y 2026, las tres sucursales del departamento de Maldonado ganaron en conjunto USD 26,5 millones. Piriápolis y Punta del Este compensaron una pérdida de USD 37,2 millones en la sucursal Maldonado. En toda la red, siete de las 37 sucursales cerraron el período con pérdidas.",
    "Fray Bentos y Maldonado concentraron algo más de la mitad de las pérdidas de las siete sucursales deficitarias. La cobertura territorial también importa. Fray Bentos era la única sucursal de BTYT en Río Negro, mientras que en el departamento de Maldonado operaban otras dos.",
    "Identificar qué costos se evitarían realmente al cerrar una sucursal y qué cobertura perderían sus clientes."
  ],
  [
    "Clientes",
    "¿Más bajas significan menor retención?",
    "De 2021 a 2026 crecieron tanto la base de clientes activos como las bajas anuales. Con una base mayor pueden aumentar las bajas incluso si la probabilidad de que un cliente se vaya permanece estable.",
    "También importa qué clientes se van. El depósito promedio por cliente fue de USD 116.919, frente a una mediana de USD 19.076. Con saldos tan desiguales, dos grupos con la misma cantidad de bajas pueden tener efectos muy distintos sobre los fondos disponibles para prestar.",
    "Comparar la proporción de clientes que se van entre grupos de igual antigüedad y tipo de cliente."
  ],
  [
    "Riesgo",
    "¿El deterioro se concentró en los atrasos más largos?",
    "Entre 2025 y 2026, la proporción de la exposición con al menos 30 días de atraso pasó del 9,11 % al 10,43 %. La de 90 días o más subió del 1,70 % al 3,71 %. Como el segundo grupo está incluido en el primero, la proporción con atrasos de 30 a 89 días bajó del 7,41 % al 6,72 %.",
    "La diferencia se entiende al mirar los atrasos más graves dentro del total en mora. En 2025, aproximadamente 19 de cada 100 pesos con al menos 30 días de atraso ya acumulaban 90 días o más. En 2026 eran 36. Es una comparación de saldos, no un seguimiento de los mismos préstamos.",
    "Seguir los mismos préstamos mes a mes para medir cuántos regularizan sus pagos y cuántos llegan a 90 días de atraso."
  ],
  [
    "Canales",
    "¿Dónde tendría más alcance reducir las fallas?",
    "El móvil concentró el 34,3 % de las operaciones completadas y la web el 19,5 %. Sus tasas de fallas fueron similares, del 3,34 % y el 3,37 % de los intentos, respectivamente.",
    "Entre 2021 y 2026, el banco registró 863.282 intentos fallidos en el móvil y 494.979 en la web. Si la tasa de fallas hubiera bajado 0,1 puntos porcentuales en ambos canales, con el mismo volumen de intentos, se habrían evitado unas 25.800 fallas en el móvil y 14.700 en la web.",
    "Separar los errores técnicos de los rechazos por reglas de negocio y comparar operaciones equivalentes."
  ],
  [
    "Campañas",
    "¿Las campañas ayudaron a recuperar mercado?",
    "La cuota simulada de BTYT bajó del 4,85 % en 2023 al 3,12 % en 2026. En las campañas dirigidas a personas, la cuenta joven o estudiante obtuvo la mayor tasa de respuesta positiva. Ese indicador por sí solo no permite saber cuántas cuentas nuevas se abrieron gracias a la campaña.",
    "En las campañas dirigidas a personas, de cada 100 clientes seleccionados, unos 86 recibieron la campaña y alrededor de 9 respondieron positivamente. El 10,57 % de respuesta que muestra el tablero se calcula sobre quienes recibieron la campaña. Para evaluar el alcance comercial conviene seguir también cuántos terminaron contratando el producto.",
    "Comparar altas y costos con los de un grupo similar sin exposición a la campaña antes de ampliar el presupuesto."
  ]
];
const images=Array.from({length:7},(_,i)=>'/img/btyt/Pag'+(i+1)+'.png');
function show(i){const [label,q,h,analysis,d]=data[i];$('dashboard').src=images[i];$('dashboard').alt='Power BI · '+label;$('reading').innerHTML='<h3>'+q+'</h3><p>'+h+'</p><p>'+analysis+'</p><p><strong>'+(en?'Next step':'Próximo paso')+'</strong> · '+d+'</p>';[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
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
