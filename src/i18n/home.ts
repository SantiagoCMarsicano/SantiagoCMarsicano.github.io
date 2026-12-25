export const home={
 es:['Sobre mí','Proyectos','Contacto','Economista y sociólogo','Análisis de datos, investigación económica y social e inteligencia de negocios.','Me formé en Economía y Sociología en la Universidad de la República. En 2027 comenzaré la Maestría en Ciencia de Datos y Aprendizaje Automático en la Facultad de Ingeniería de la Udelar.','Herramientas','Elegí una herramienta para destacar proyectos.','Tema','Automático','Claro','Oscuro','Ver todos','Iconos','Próxima etapa','Retrato de Santiago Castillo Marsicano, de frente, con camisa a cuadros'],
 en:['About me','Projects','Contact','Economist and sociologist','Data analysis, economic and social research, and business intelligence.','I hold degrees in Economics and Sociology from Universidad de la República. In 2027, I will begin a master’s in Data Science and Machine Learning at its Faculty of Engineering.','Tools','Select a tool to highlight projects.','Theme','System','Light','Dark','Show all','Icons','Next stage','Portrait of Santiago Castillo Marsicano, facing the camera in a checked shirt']
}
// id: nombre que usan los proyectos en su lista de herramientas. label: texto del botón.
export const tools=[
 {id:'Excel',label:'Excel',icon:'planilla.svg',
 es:'Usé Excel para conciliar datos y preparar informes de auditoría de facturación sanitaria.',
 en:'I used Excel to reconcile data and prepare audit reports on healthcare billing.'},
 {id:'PostgreSQL',label:'SQL',icon:'postgresql.svg',
 es:'Usé SQL para organizar las 23 tablas de BTYT en PostgreSQL y crear las vistas del análisis.',
 en:'I used SQL to organize BTYT’s 23 tables in PostgreSQL and build the views behind the analysis.'},
 {id:'Power BI',label:'Power BI',icon:'indicadores.svg',
 es:'Usé Power BI para analizar los resultados de BTYT en siete páginas, con 107 medidas DAX.',
 en:'I used Power BI to analyze BTYT’s results across seven pages, with 107 DAX measures.'},
 {id:'Python',label:'Python',icon:'python.svg',
 es:'Usé Python para generar los clientes, cuentas, préstamos y operaciones ficticios de BTYT.',
 en:'I used Python to generate BTYT’s fictional customers, accounts, loans and transactions.'},
 {id:'R',label:'R',icon:'r.svg',
 es:'Usé R para estudiar el mercado de semiconductores, con gráficos y modelos de series de tiempo.',
 en:'I used R to study the semiconductor market, with charts and time-series models.'}
]
export const projects=[
 {img:'light.webp',tools:['PostgreSQL','Python','Power BI'],repo:'btyt-banking-analytics',page:{es:'/btyt/',en:'/en/btyt/'},
 es:['Inteligencia de negocios','BTYT I','¿Qué explica los resultados de un banco? Construcción de un banco ficticio uruguayo y análisis de su rentabilidad, riesgo y calidad de datos.','PostgreSQL · Python · Power BI'],
 en:['Business intelligence','BTYT I','What drives a bank’s results? Building a fictional Uruguayan bank and examining profitability, risk and data quality.','PostgreSQL · Python · Power BI']},
 {img:'a0-000.jpg',tools:['R'],repo:'semiconductor-analysis',page:{es:'/semiconductores-i/',en:'/en/semiconductors-i/'},
 es:['Investigación económica','Semiconductores I','¿Cómo cambió el mercado mundial de chips entre 2010 y 2025? Ventas por región y evolución de cinco empresas.','R · Análisis sectorial'],
 en:['Economic research','Semiconductors I','How did the global chip market change from 2010 to 2025? Regional sales and the performance of five companies.','R · Industry analysis']},
 {img:'a1-000.webp',tools:['R'],repo:'semiconductor-trade-policy-analysis',page:{es:'/semiconductores-ii/',en:'/en/semiconductors-ii/'},
 es:['Econometría aplicada','Semiconductores II','¿La guerra comercial frenó a China? Econometría sobre las ventas de chips a China y al resto de Asia Pacífico entre 2015 y 2024.','R · Series temporales'],
 en:['Applied econometrics','Semiconductors II','Did the trade war slow China down? Econometrics on chip sales to China and the rest of Asia Pacific from 2015 to 2024.','R · Time series']},
 {img:'aula.webp',tools:[],repo:'',page:{es:'/tesis/',en:'/en/thesis/'},url:'https://www.colibri.udelar.edu.uy/jspui/handle/20.500.12008/46128',
 es:['Tesis de Sociología','La relación con el saber en disputa: Experiencias de teletrabajo en FCS','¿Cómo vivieron el teletrabajo los académicos de la Facultad de Ciencias Sociales de la Universidad de la República?','Investigación cualitativa · Entrevistas'],
 en:['Sociology thesis','The contested relationship with knowledge: Experiences of remote work at FCS','How did academics at Universidad de la República’s Faculty of Social Sciences experience remote work?','Qualitative research · Interviews']},
 {img:'light.webp',tools:[],repo:'',soon:true,
 es:['Inteligencia de negocios','BTYT II','¿Era posible anticipar el deterioro de 2026? La continuación de BTYT I.','Próxima etapa'],
 en:['Business intelligence','BTYT II','Could the 2026 deterioration have been anticipated? The follow-up to BTYT I.','Next stage']}
]
