export const home={
 es:['Sobre mí','Proyectos','Contacto','Economista y sociólogo','Análisis de datos, investigación económica y social e inteligencia de negocios.','Licenciado en Economía y en Sociología por la Universidad de la República.\nAdmitido en la Maestría en Ciencia de Datos y Aprendizaje Automático (FING,\u00a0Udelar\u00a0·\u00a02027).','Herramientas','Elegí una herramienta para destacar proyectos.','Tema','Claro','Oscuro','Ver todos','Iconos','En desarrollo','Retrato de Santiago Castillo Marsicano, de frente, con camisa a cuadros','Descargar CV'],
 en:['About me','Projects','Contact','Economist and sociologist','Data analysis, economic and social research, and business intelligence.','I hold bachelor’s degrees in Economics and Sociology from the Universidad de la República.\nAdmitted to the Master’s Program in Data Science and Machine Learning (FING,\u00a0Udelar\u00a0·\u00a02027).','Tools','Select a tool to highlight projects.','Theme','Light','Dark','Show all','Icons','In progress','Portrait of Santiago Castillo Marsicano, facing the camera in a checked shirt','Download CV']
}
// id: nombre que usan los proyectos en su lista de herramientas. label: texto del botón.
export const tools=[
 {id:'Excel',label:'Excel',icon:'planilla.svg',
 es:'Gestión, análisis y visualización de datos.',
 en:'Data management, analysis and visualization.'},
 {id:'PostgreSQL',label:'SQL',icon:'postgresql.svg',
 es:'Consultas, modelado y organización de bases de datos.',
 en:'Querying, modeling and organizing databases.'},
 {id:'Power BI',label:'Power BI',icon:'indicadores.svg',
 es:'Tableros interactivos y medidas DAX para el análisis de negocio.',
 en:'Interactive dashboards and DAX measures for business analysis.'},
 {id:'Python',label:'Python',icon:'python.svg',
 es:'Extracción, generación, limpieza y transformación de datos.',
 en:'Data extraction, generation, cleaning and transformation.'},
 {id:'R',label:'R',icon:'r.svg',
 es:'Análisis estadístico, econometría y visualización de datos.',
 en:'Statistical analysis, econometrics and data visualization.'}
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
 {img:'surtido.webp',tools:['Python','PostgreSQL','Excel'],repo:'',soon:true,
 es:['Datos abiertos','El Surtido','¿Cuánto subió el surtido? Precios y canastas de supermercados y farmacias en Uruguay, 2025–2026.','Python · SQL · DuckDB · Excel'],
 en:['Open data','Shelf Talk','What are the shelves saying? Supermarket and pharmacy prices and baskets in Uruguay, 2025–2026.','Python · SQL · DuckDB · Excel']},
 {img:'aula.webp',tools:[],repo:'',page:{es:'/tesis/',en:'/en/thesis/'},url:'https://www.colibri.udelar.edu.uy/jspui/handle/20.500.12008/46128',
 es:['Tesis de Sociología','La relación con el saber en disputa: Experiencias de teletrabajo en FCS','¿Cómo vivieron el teletrabajo los académicos de la Facultad de Ciencias Sociales de la Universidad de la República?','Investigación cualitativa · Entrevistas'],
 en:['Sociology thesis','The contested relationship with knowledge: Experiences of remote work at FCS','How did academics at Universidad de la República’s Faculty of Social Sciences experience remote work?','Qualitative research · Interviews']}
]
