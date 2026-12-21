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
// Panels for the other six tabs. Figures: own calculations from the Power BI model (.pbix).
const loc=en?'en-US':'es-UY',pc=en?'%':' %',dash='—';
const fm=(v,k)=>v==null?dash:v.toLocaleString(loc,{minimumFractionDigits:k,maximumFractionDigits:k});
const sg=(v,k)=>v==null?dash:(v>0?'+':v<0?'−':'')+fm(Math.abs(v),k);
function goLinks(list){return '<p class="go">'+(en?'Connects with: ':'Se conecta con: ')+list.map(([k,t])=>typeof k==='number'?'<button data-go="'+k+'">'+data[k][0]+'</button>'+(t?' <span>'+t+'</span>':''):'<a href="'+k+'">'+t+'</a>').join(' · ')+'</p>'}
function panel(o){
 const box=document.createElement('div');box.className='depth';
 box.innerHTML='<h4>'+o.title+'</h4>'+(o.opts?'<div class="controls" role="group">'+o.opts.map(([k,t])=>'<button data-k="'+k+'" aria-pressed="'+(k===o.key)+'">'+t+'</button>').join('')+'</div>':'')+'<p class="note" id="panelcap">'+o.cap+'</p>'+o.body+(o.find||[]).map(p=>'<p>'+p+'</p>').join('')+(o.links?goLinks(o.links):'')+(o.notes||[]).map(p=>'<p class="note">'+p+'</p>').join('');
 const old=$('reading').querySelector('.depth');old?old.replaceWith(box):$('reading').append(box);
 box.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>o.redraw(b.dataset.k));
 box.querySelectorAll('button[data-go]').forEach(b=>b.onclick=()=>{show(+b.dataset.go);$('tabs').scrollIntoView({behavior:'smooth',block:'start'})});
}
const tbl=(head,rows,min)=>'<div class="scroll"><table aria-describedby="panelcap"'+(min?' style="min-width:'+min+'px"':'')+'><thead><tr>'+head.map((h,i)=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';

// 0 · Summary: net income bridge
const bridge={2022:[49.9,58.6,3.8,-29.6,1.8,-8.6,4.4,80.3],2023:[80.3,62.5,3.1,-22.1,0.6,-11.0,7.0,120.3],2024:[120.3,61.3,3.3,-25.8,0.9,-9.9,-5.6,144.5],2025:[144.5,45.8,3.1,-30.1,-6.4,-3.1,-6.2,147.5],2026:[147.5,6.0,1.9,-10.2,-33.7,9.0,-4.2,116.3]};
function pSummary(y){y=y||'2026';const v=bridge[y],p=+y-1;
 const lab=en?['Net income '+p,'Net interest income','Fees','Operating costs','Credit losses','Income tax','Exchange rate','Net income '+y]:['Resultado '+p,'Margen de interés','Comisiones','Costos operativos','Pérdidas crediticias','Impuestos','Tipo de cambio','Resultado '+y];
 let c=0;const seg=v.map((x,i)=>{if(i===0||i===7){c=x;return [0,x,'tot']}const a=c;c+=x;return [a,c,x>=0?'pos':'neg']});
 const max=Math.max(...seg.map(s=>Math.max(s[0],s[1])));
 const rows=seg.map((s,i)=>{const lo=Math.min(s[0],s[1]),w=Math.abs(s[1]-s[0]);return '<tr><th scope="row">'+lab[i]+'</th><td class="wf"><span class="'+s[2]+'" style="left:'+(100*lo/max)+'%;width:'+Math.max(100*w/max,.4)+'%"></span></td><td>'+(s[2]==='tot'?fm(v[i],1):sg(v[i],1))+'</td></tr>'});
 panel({key:y,redraw:pSummary,title:en?'What moved net income each year?':'¿Qué movió el resultado cada año?',opts:Object.keys(bridge).map(k=>[k,k]),
  cap:en?'Change in net income versus the previous year, USD million. Each component is valued at the previous year’s exchange rate; the translation effect is shown separately.':'Variación del resultado neto frente al año anterior, en millones de USD. Cada componente se valora al tipo de cambio del año anterior y el efecto de conversión se muestra aparte.',
  body:tbl(en?['','','USD M']:['','','USD M'],rows,520),
  find:en?['Until 2024, net interest income added USD 58–63 million a year to net income. It added 45.8 in 2025 and only 6.0 in 2026. Credit losses took away 33.7 million, more than the whole fall in net income (31.2). But credit is not the only story. Profit before credit losses also fell in pesos (from UYU 9,150 to 9,051 million), and revenue per average active customer fell about 6% in pesos, because customers grew 8% and revenue only 1.4%. Credit explains the blow; the slowdown in interest income explains why there was no cushion.']
  :['Hasta 2024, el margen de interés sumaba entre USD 58 y 63 millones por año al resultado. En 2025 aportó 45,8 y en 2026 apenas 6,0. La pérdida crediticia restó 33,7 millones, más que toda la caída del resultado (31,2). Pero el crédito no es toda la historia. El resultado antes de pérdidas crediticias también bajó en pesos (de UYU 9.150 a 9.051 millones), y el ingreso por cliente activo promedio cayó cerca de un 6 % en pesos, porque los clientes crecieron un 8 % y los ingresos solo un 1,4 %. El crédito explica el golpe; el freno del margen explica por qué no hubo colchón.'],
  links:en?[[4,'why credit losses jumped'],[1,'where each 100 pesos goes'],[3,'who the new customers are']]:[[4,'por qué saltaron las pérdidas'],[1,'adónde va cada 100 pesos'],[3,'quiénes son los clientes']],
  notes:[en?'Own calculation from the Power BI model. The components add up to the change in net income.':'Cálculo propio a partir del modelo de Power BI. Los componentes suman la variación del resultado neto.']})}

// 1 · Profitability: cost structure per 100 of revenue
const costs=[['Personal','Personnel',[32.43,30.31,28.17,26.92,26.78,27.14]],['Costos fijos','Fixed costs',[7.17,6.71,6.20,5.88,5.83,5.90]],['Costos variables','Variable costs',[15.73,15.06,14.12,13.68,13.79,14.25]],['Gastos generales','General overhead',[18.28,17.25,15.86,15.08,15.15,15.21]],['Total de costos operativos','Total operating costs',[73.61,69.33,64.35,61.55,61.56,62.50]],['Pérdidas crediticias','Credit losses',[5.52,4.15,3.46,2.90,3.74,9.56]],['Comisiones (ingreso)','Fees (revenue)',[4.42,4.68,4.69,4.73,4.86,5.11]],['Resultado neto','Net income',[15.65,19.89,24.14,26.66,26.02,20.95]]];
function pProfit(k){k=k||'years';const yrs=['2021','2022','2023','2024','2025','2026'];
 const rows=costs.map(([es,e,v],i)=>'<tr'+(i===4?' class="sum"':'')+'><th scope="row">'+(en?e:es)+'</th>'+(k==='years'?v.map(x=>'<td class="heat" style="--v:'+Math.min(x*2.2,100)+'%">'+fm(x,1)+'</td>').join(''):[[0,3],[3,4],[4,5]].map(([a,b])=>{const d=v[b]-v[a];return '<td class="'+(Math.abs(d)<.05?'':(d>0)===(i<6)?'bad':'good')+'">'+sg(d,1)+'</td>'}).join(''))+'</tr>');
 panel({key:k,redraw:pProfit,title:en?'Where does each 100 pesos of revenue go?':'¿Adónde va cada 100 pesos de ingresos?',opts:en?[['years','By year'],['change','Change (points)']]:[['years','Por año'],['change','Cambio (puntos)']],
  cap:en?'Each item per 100 pesos of revenue. General overhead groups technology, administration, compliance and support charged to the branches.':'Cada partida por cada 100 pesos de ingresos. Los gastos generales agrupan tecnología, administración, cumplimiento y soporte cargados a las sucursales.',
  body:tbl([''].concat(k==='years'?yrs:['2021→2024','2024→2025','2025→2026']),rows,k==='years'?600:440),
  find:en?['The improvement from 2021 to 2024 came from costs: the bank went from spending 73.6 to 61.6 pesos of every 100 of revenue. Personnel explains 5.5 of those 12.1 points, more than any other item. Since 2024 costs have moved by less than one point. What changed in 2026 is credit: losses went from 3.7 to 9.6 pesos per 100. Fees gained some weight (from 4.4 to 5.1), but they remain a complement to interest income.']
  :['La mejora de 2021 a 2024 vino de los costos: el banco pasó de gastar 73,6 a 61,6 pesos de cada 100 de ingresos. El personal explica 5,5 de esos 12,1 puntos, más que cualquier otra partida. Desde 2024 los costos casi no se movieron (menos de un punto). Lo que cambió en 2026 es el crédito: las pérdidas pasaron de 3,7 a 9,6 pesos por cada 100. Las comisiones ganaron algo de peso (de 4,4 a 5,1), pero siguen siendo un complemento del margen de interés.'],
  links:en?[[0,'the full bridge'],[2,'the same costs, branch by branch']]:[[0,'el puente completo'],[2,'los mismos costos, sucursal por sucursal']],
  notes:[en?'Own calculation from the Power BI model, in current pesos. In the change view, red marks items that worsened the result.':'Cálculo propio a partir del modelo de Power BI, en pesos corrientes. En la vista de cambios, el rojo marca las partidas que empeoraron el resultado.']})}

// 2 · Branches: loss-makers with and without general overhead
const losers=[['Fray Bentos',-50.5,-20.2],['Maldonado',-37.2,-5.4],['Rivera',-24.5,5.3],['Minas',-21.7,1.0],['Paysandú',-20.6,-1.9],['José Pedro Varela',-9.1,6.6],['Rocha',-3.7,13.4]];
function pBranch(k){k=k||'pre';const j=k==='pre'?1:2,max=51;
 const rows=losers.map(r=>{const x=r[j];return '<tr><th scope="row">'+r[0]+'</th><td class="dv"><span class="'+(x<0?'neg':'pos')+'" style="'+(x<0?'right:50%':'left:50%')+';width:'+(50*Math.abs(x)/max)+'%"></span></td><td class="'+(x<0?'bad':'good')+'">'+sg(x,1)+'</td></tr>'});
 panel({key:k,redraw:pBranch,title:en?'Do they still lose money without general overhead?':'¿Siguen perdiendo sin los gastos generales?',opts:en?[['pre','Pre-tax result'],['ex','Without general overhead']]:[['pre','Resultado antes de impuestos'],['ex','Sin gastos generales']],
  cap:en?'The seven branches with losses in 2021–2026, USD million.':'Las siete sucursales con pérdidas en 2021–2026, en millones de USD.',
  body:tbl(['','',en?'USD M':'USD M'],rows,440),
  find:en?['Without that component, four of the seven turn profitable: Rivera, Minas, José Pedro Varela and Rocha. Fray Bentos, Maldonado and Paysandú keep losing money, so their problem is not just the network’s charges. Across the network, general overhead equals 15.9% of revenue. Closing a branch does not remove that share: it is spread over the others, which then look less profitable.']
  :['Sin ese componente, cuatro de las siete pasan a ganar: Rivera, Minas, José Pedro Varela y Rocha. Fray Bentos, Maldonado y Paysandú siguen perdiendo, así que su problema no es solo lo que les cobra la red. En el conjunto de la red, los gastos generales equivalen al 15,9 % de los ingresos. Cerrar una sucursal no elimina esa parte: se reparte entre las demás, que pasan a verse menos rentables.'],
  links:en?[['#red','Branch map'],[1,'the cost structure']]:[['#red','Mapa de sucursales'],[1,'la estructura de costos']],
  notes:[en?'Own calculation from the Power BI model. The exercise is a bound: according to the model documentation, central services are also spread over the other cost components, so it does not fully separate a branch’s own costs from allocated ones.':'Cálculo propio a partir del modelo de Power BI. El ejercicio es una cota: según la documentación del modelo, los servicios centrales también se reparten en los demás componentes de costo, así que no separa por completo lo propio de cada sucursal de lo asignado.']})}

// 4 · Risk: same-age cohorts
const cohorts={2020:[3.83,5.34,4.83,5.29],2021:[3.99,4.51,4.46,4.93],2022:[3.75,4.44,4.48,8.91],2023:[3.58,4.65,7.69,null],2024:[3.36,6.19,null,null],2025:[4.59,null,null,null]};
function pRisk(k){k=k||'all';
 const rows=Object.entries(cohorts).map(([y,v])=>'<tr><th scope="row">'+y+'</th>'+v.map((x,a)=>{const cal=+y+a+1,last=cal===2026;if(x==null)return '<td></td>';if(last&&k==='ex')return '<td class="off">'+dash+'</td>';return '<td class="heat'+(last?' y26':'')+'" style="--v:'+Math.min(x*10,100)+'%">'+fm(x,2)+pc+'</td>'}).join('')+'</tr>');
 panel({key:k,redraw:pRisk,title:en?'Are newer loans worse?':'¿Los préstamos nuevos son peores?',opts:en?[['all','All years'],['ex','Without 2026']]:[['all','Todos los años'],['ex','Sin 2026']],
  cap:en?'Share of loan-months 30+ days past due, by origination year (rows) and year of the loan’s life (columns). Outlined cells fall in 2026.':'Proporción de meses-préstamo con 30 días o más de atraso, según el año de otorgamiento (filas) y el año de vida del préstamo (columnas). Las celdas con borde caen en 2026.',
  body:tbl(en?['Origination','Year 1','Year 2','Year 3','Year 4']:['Otorgamiento','Año 1','Año 2','Año 3','Año 4'],rows,480),
  find:en?['At the same age, newer cohorts are not worse. In their first year, 3.99% of loan-months from 2021 loans were 30+ days past due, against 3.36% for 2024 loans. That argues against looser lending criteria. Instead, every 2026 cell rises at once, whatever the age of the loan: 8.91% in the fourth year of the 2022 cohort, 6.19% in the second year of the 2024 cohort. When all cohorts worsen in the same year, the cause lies in that year, not in how the loans were granted.','Other tabs add pieces to the diagnosis. Loan payments fail about 14% of the time in every channel, and basic-tier customers are behind on 25% of their loan-months. Whether 2026 could have been anticipated is the question for BTYT II.']
  :['Con la misma edad, las cohortes nuevas no se ven peores. En su primer año, el 3,99 % de los meses-préstamo otorgados en 2021 tuvo 30 días o más de atraso, frente al 3,36 % de los otorgados en 2024. Eso va en contra de que se hayan flexibilizado los criterios de otorgamiento. En cambio, todas las celdas de 2026 suben a la vez, sea cual sea la edad del préstamo: 8,91 % en el cuarto año de la cohorte 2022 y 6,19 % en el segundo de la cohorte 2024. Cuando todas las cohortes empeoran el mismo año, la causa está en ese año y no en cómo se otorgaron los préstamos.','Otras pestañas suman piezas al diagnóstico. El pago de préstamos falla cerca del 14 % de las veces en todos los canales, y los clientes con relación básica están atrasados en el 25 % de sus meses-préstamo. Si 2026 se podía anticipar es la pregunta de BTYT II.'],
  links:en?[[5,'loan payments that fail'],[3,'delinquency by relationship tier'],['#detras','Behind the scenes']]:[[5,'pagos de préstamo que fallan'],[3,'mora según la relación'],['#detras','Detrás del escenario']],
  notes:[en?'Own calculation from the Power BI model. Year 1 covers months 1 to 12 of each loan.':'Cálculo propio a partir del modelo de Power BI. El año 1 abarca los meses 1 a 12 de cada préstamo.']})}

// 5 · Channels: failure rate by transaction type and channel
const chs=en?['Mobile','Web','Branch','ATM','POS','Automatic']:['Móvil','Web','Sucursal','Cajero','POS','Automático'];
const tx=[['Pago de préstamo','Loan payment',[14.11,14.21,14.94,null,null,14.44],[2.3,2.6,1.6,null,null,13.3]],['Transferencia enviada','Transfer sent',[3.78,3.78,3.59,null,null,null],[35.3,34.4,21.8,null,null,null]],['Transferencia recibida','Transfer received',[3.14,3.15,2.98,null,null,null],[42.0,40.9,26.2,null,null,null]],['Pago de servicios','Bill payment',[1.82,1.82,1.66,null,null,1.69],[20.5,22.0,13.0,null,null,68.2]],['Retiro de efectivo','Cash withdrawal',[null,null,1.82,1.71,null,null],[null,null,14.8,68.8,null,null]],['Compra con débito','Debit purchase',[null,null,null,null,1.35,null],[null,null,null,null,100,null]],['Depósito de efectivo','Cash deposit',[null,null,0.36,0.46,null,null],[null,null,22.4,31.2,null,null]],['Otras (desembolsos, intereses)','Other (disbursements, interest)',[null,null,0,null,null,0],[null,null,0.2,null,null,18.5]],['Total','Total',[3.34,3.37,2.37,1.32,1.35,3.08],[100,100,100,100,100,100]]];
function pChannels(k){k=k||'fail';const j=k==='fail'?2:3;
 const rows=tx.map((r,i)=>'<tr'+(i===tx.length-1?' class="sum"':'')+'><th scope="row">'+(en?r[1]:r[0])+'</th>'+r[j].map(x=>x==null?'<td class="off">'+dash+'</td>':'<td class="heat" style="--v:'+(k==='fail'?Math.min(x*6,100):x)+'%">'+fm(x,k==='fail'?2:1)+pc+'</td>').join('')+'</tr>');
 panel({key:k,redraw:pChannels,title:en?'Does the channel fail, or the transaction?':'¿Falla el canal o la operación?',opts:en?[['fail','Failure rate'],['mix','Mix of attempts']]:[['fail','Tasa de fallas'],['mix','Composición de los intentos']],
  cap:en?'2021–2026. Failure rate: failed attempts over attempts. Mix: share of each channel’s attempts.':'2021–2026. Tasa de fallas: intentos fallidos sobre intentos. Composición: proporción de los intentos de cada canal.',
  body:tbl([''].concat(chs),rows,640),
  find:en?['Within each type of transaction, the branch fails about as often as mobile and web. The overall gap (2.37% against 3.34%) comes from the mix: 22% of what is attempted at a branch is cash deposits, which almost never fail, while 77% of mobile attempts are transfers. Failures depend on the transaction, not the channel. Loan payments fail about 14% of the time everywhere, which may reflect lack of funds more than technical problems, although the data do not record the reason.','Failure rates also fell every year in every channel (mobile, from 4.94% in 2021 to 2.83% in 2026), while the branch lost weight: from 20.1% to 15.1% of completed transactions.']
  :['Dentro de cada tipo de operación, la sucursal falla casi igual que el móvil y la web. La diferencia total (2,37 % frente a 3,34 %) viene de la composición: el 22 % de lo que se intenta en la sucursal son depósitos en efectivo, que casi nunca fallan, mientras que en el móvil el 77 % son transferencias. Las fallas dependen de la operación, no del canal. El pago de préstamos falla cerca del 14 % de las veces en todos los canales, lo que podría reflejar falta de fondos más que problemas técnicos, aunque los datos no registran el motivo.','Además, las tasas de fallas bajaron todos los años en todos los canales (en el móvil, del 4,94 % en 2021 al 2,83 % en 2026), mientras la sucursal perdió peso: del 20,1 % al 15,1 % de las operaciones completadas.'],
  links:en?[[4,'credit risk'],[2,'branches']]:[[4,'el riesgo de crédito'],[2,'las sucursales']],
  notes:[en?'Own calculation from the Power BI model.':'Cálculo propio a partir del modelo de Power BI.']})}

// 6 · Campaigns: funnel of all 20 campaigns
const camps=[['Tu Primera Cuenta BTYT','Your First BTYT Account',2021,'acq','ind',12719,11072,1075],['Inversión Rural 2021','Rural Investment 2021',2021,'cross','biz',293,220,21],['Cobrá tu Sueldo con BTYT 2021','Payroll with BTYT 2021',2021,'acq','ind',6512,5374,624],['Ahorrá en Dólares 2021','Save in USD 2021',2021,'cross','both',8375,6808,507],['Vuelta a la Universidad 2022','Back to University 2022',2022,'acq','ind',15100,13354,1630],['Crecimiento PyME 2022','SME Growth 2022',2022,'cross','biz',1938,1494,125],['BTYT Digital 2022','BTYT Digital 2022',2022,'act','both',7842,7050,579],['Tu Primera Vivienda 2023','Your First Home 2023',2023,'cross','ind',10499,8739,720],['Mejora Premium 2023','Premium Upgrade 2023',2023,'up','ind',0,0,0],['Liquidez Empresarial 2023','Business Liquidity 2023',2023,'cross','biz',703,556,39],['Verano en la Costa Este 2024','Summer East Coast 2024',2023,'acq','ind',225,211,33],['Conducí con BTYT 2024','Drive with BTYT 2024',2024,'cross','both',15338,13711,822],['Quedate con BTYT 2024','Stay with BTYT 2024',2024,'ret','both',17754,15123,1099],['Inversión Rural 2025','Rural Investment 2025',2025,'cross','biz',393,334,16],['Equipamiento Empresarial 2025','Business Equipment 2025',2025,'cross','biz',1111,868,75],['Ahorrá en Dólares 2025','Save in USD 2025',2025,'cross','both',36454,32121,2981],['Cobrá tu Sueldo con BTYT 2026','Payroll with BTYT 2026',2026,'acq','ind',1598,1440,167],['BTYT Raíces del Este 2026','BTYT Eastern Roots 2026',2026,'cross','both',3754,3361,241],['BTYT Cerca 2026','BTYT Cerca 2026',2026,'act','both',640,529,43],['Mejora Premium 2026','Premium Upgrade 2026',2026,'up','ind',0,0,0]];
function pCampaigns(k){k=k||'all';const T=en?{ind:'Individuals',biz:'Businesses',both:'Both'}:{ind:'Personas',biz:'Empresas',both:'Ambos'};
 const rows=camps.filter(c=>k==='all'||c[3]===k).map(c=>{const z=!c[5];return '<tr'+(z?' class="flag"':'')+'><th scope="row">'+(en?c[1]:c[0])+'</th><td>'+c[2]+'</td><td>'+T[c[4]]+'</td><td>'+fm(c[5],0)+'</td><td>'+(z?dash:fm(100*c[6]/c[5],0)+pc)+'</td><td class="'+(z?'':'heat')+'" style="--v:'+(z?0:Math.min(100*c[7]/c[6]*5,100))+'%">'+(z?dash:fm(100*c[7]/c[6],1)+pc)+'</td><td>'+fm(c[7],0)+'</td></tr>'});
 panel({key:k,redraw:pCampaigns,title:en?'What did each campaign achieve?':'¿Qué logró cada campaña?',opts:en?[['all','All'],['acq','Acquisition'],['cross','Cross-selling'],['act','Activation'],['ret','Retention'],['up','Upselling']]:[['all','Todas'],['acq','Adquisición'],['cross','Venta cruzada'],['act','Activación'],['ret','Retención'],['up','Venta adicional']],
  cap:en?'All 20 campaigns, 2021–2026. Response: positive responses over customers who received the campaign.':'Las 20 campañas de 2021–2026. Respuesta: respuestas positivas sobre los clientes que recibieron la campaña.',
  body:tbl(en?['Campaign','Start','Target','Selected','Received','Response','Positive']:['Campaña','Inicio','Público','Seleccionados','Recibieron','Respuesta','Positivas'],rows,700),
  find:en?['Response ranges from 4.8% (Rural Investment 2025) to 15.6% (Summer East Coast 2024), but the campaigns with the highest response tend to be small: Summer East Coast reached 211 customers. Save in USD 2025 had an average response (9.3%) and still added 2,981 positive responses, the most in the period. Two campaigns, Premium Upgrade 2023 and 2026, show zero selected customers: either they never ran or their selection was not recorded. That should be checked at the source before evaluating them.','Market data also need care. The market layer records BTYT revenue of USD 116–151 million a year, while the bank’s own statements show USD 319–567 million. The two sources do not reconcile, so market share is useful to read trends in the simulated system, not to compare BTYT’s size with its own accounts.']
  :['La respuesta va del 4,8 % (Inversión Rural 2025) al 15,6 % (Verano en la Costa Este 2024), pero las campañas con más respuesta suelen ser chicas: Verano en la Costa Este llegó a 211 clientes. Ahorrá en Dólares 2025 tuvo una respuesta media (9,3 %) y aun así sumó 2.981 respuestas positivas, la mayor cantidad del período. Dos campañas, Mejora Premium 2023 y 2026, figuran con cero clientes seleccionados: o no se ejecutaron o su selección no quedó registrada. Antes de evaluarlas habría que revisarlo en la fuente.','Los datos de mercado también piden cuidado. La capa de mercado registra para BTYT ingresos de USD 116 a 151 millones por año, mientras que sus propios estados muestran entre 319 y 567 millones. Las dos fuentes no concilian, así que la cuota sirve para leer tendencias del sistema simulado, no para comparar el tamaño de BTYT con sus propias cuentas.'],
  links:en?[[3,'relationship depth'],[0,'the year’s result']]:[[3,'la profundidad de la relación'],[0,'el resultado del año']],
  notes:[en?'Own calculation from the Power BI model. Start: year the campaign began.':'Cálculo propio a partir del modelo de Power BI. Inicio: año en que empezó la campaña.']})}
const panels={0:pSummary,1:pProfit,2:pBranch,3:()=>depthMatrix('all'),4:pRisk,5:pChannels,6:pCampaigns};
const images=Array.from({length:7},(_,i)=>'/img/btyt/Pag'+(i+1)+'.png');
function show(i){const [label,q,h,analysis]=data[i];$('dashboard').src=images[i];$('dashboard').alt='Power BI · '+label;$('reading').innerHTML='<h3>'+q+'</h3><p>'+h+'</p><p>'+analysis+'</p>';if(panels[i])panels[i]();[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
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
document.querySelectorAll('a[data-tab]').forEach(a=>a.addEventListener('click',()=>show(+a.dataset.tab)));
