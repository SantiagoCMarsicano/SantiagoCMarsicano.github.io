# Portafolio de Santiago Castillo Marsicano

**21 de diciembre de 2026 · Auditoría de cierre de la versión inicial**

Este documento registra las decisiones de Santiago. Las pautas de trabajo para asistentes están en [AGENTS.md](AGENTS.md).

## Propósito y presentación

La portada debe permitir entender en un minuto quién es Santiago, qué preguntas investiga y qué puede hacer con datos. Cada trabajo debe poder compartirse por separado. La web presenta la pregunta, la evidencia y sus límites. Los informes desarrollan la investigación y GitHub conserva el código y la documentación técnica.

**Encabezado aprobado**

> Santiago Castillo Marsicano<br>
> Economista y sociólogo<br>
> Análisis de datos, investigación económica y social e inteligencia de negocios.

**Versión en inglés**

> Santiago Castillo Marsicano<br>
> Economist and sociologist<br>
> Data analysis, economic and social research, and business intelligence.

Los pilares son Economía, Sociología y Análisis de datos. Revisar el uso de «Ciencia de Datos» cuando haya avances pertinentes en el posgrado o en BTYT II.

La presentación académica tiene dos párrafos: las licenciaturas en Economía y en Sociología por la Udelar y la admisión a la Maestría en Ciencia de Datos y Aprendizaje Automático (FING, Udelar · 2027). Revisar el tiempo verbal al comenzar. Mantener fuera de la portada la Maestría en Economía por ahora.

## Portada aprobada

La propuesta D combina el encabezado de la B con la tipografía y la numeración de la C. El nombre completo va en blanco sobre petróleo, con ambos apellidos juntos. En escritorio, el retrato va a la derecha del encabezado. En tablet y celular, el nombre ocupa todo el ancho y la foto queda junto a la presentación.

- Fraunces para títulos e IBM Plex Sans para texto y controles. Fuentes locales con sus licencias.
- Fondo marfil, encabezado `#123F49`, grafito `#1C2933` y terracota `#A34A32`. En modo oscuro se usan fondo `#10171D` y acento `#EFA78C`.
- Navegación por Sobre mí, Proyectos y Contacto. El nombre vuelve arriba. Español en `/` e inglés en `/en/`. Tema claro por defecto y oscuro opcional, sin seguir la preferencia del sistema. En todas las páginas se cambia con un botón de luna y sol que muestra el tema al que lleva.
- Cinco tarjetas numeradas (cuatro proyectos terminados y El Surtido, en desarrollo, en cuarto lugar, antes de la tesis) en dos columnas y una en celular. Imágenes horizontales con esquinas redondeadas. El logo de BTYT y el chip se integran al fondo de cada tema.
- Al elegir R se destacan ambos estudios de semiconductores. SQL y Python destacan BTYT I y El Surtido; Power BI, BTYT I; Excel, El Surtido. El orden es Excel, SQL (con el logotipo de PostgreSQL), Power BI, Python y R. Al elegir una herramienta aparece debajo una frase breve sobre para qué la usa, sin resultados de proyectos, tomada de `tools` en `src/i18n/home.ts`. Volver a pulsar desactiva la selección. Sin instrucciones ni contadores en pantalla.
- Contacto incluye Correo electrónico o Email mediante `mailto:`, LinkedIn y GitHub. La dirección sigue presente en el HTML. Se conservan las licencias de Devicon y de las fuentes. Excel y Power BI usan símbolos propios.

## Proyectos y fuentes

Las cuatro tarjetas de proyectos terminados abren sus páginas bilingües internas. Mantener el informe y el repositorio accesibles desde cada ficha.

| Orden | Portada y fuente | Criterio editorial |
|---|---|---|
| 01 | [BTYT I](https://github.com/SantiagoCMarsicano/btyt-banking-analytics) | Logo del banco ficticio. Explicitar el uso de datos sintéticos. Reservar el nombre completo para la ficha. |
| 02 | [Semiconductores I](https://github.com/SantiagoCMarsicano/semiconductor-analysis) | Chip de la portada del informe. Mostrar ventas por región y evolución empresarial. La figura 10 quedó corregida con el script bilingüe de R. |
| 03 | [Semiconductores II](https://github.com/SantiagoCMarsicano/semiconductor-trade-policy-analysis) | Foto de portada con ambas banderas. Presentar la evidencia sobre 2018 y su incertidumbre, sin inferir causalidad. |
| 04 | [La relación con el saber en disputa: Experiencias de teletrabajo en FCS](https://www.colibri.udelar.edu.uy/jspui/handle/20.500.12008/46128) | Conservar el título original en español. Santiago decide mantener por ahora la imagen de aula; su permiso de reutilización sigue sin verificar. |

Cada ficha debe ofrecer una pregunta, un hallazgo verificable, una visualización y una interpretación breve. Indicar fuente, período, unidad, denominador y limitaciones cuando corresponda. Dejar la implementación extensa en GitHub. Admitir una salida SQL breve si aclara una decisión analítica.

### BTYT I · Memoria anual 2026

La memoria abre con resultados, compara UYU y USD y distingue exposición en mora de cantidad de préstamos. El deterioro de 2026 se conserva como caso de análisis. Una nota explica la concentración de impagos al final de la simulación. Su incidencia sigue sin cuantificarse. Revisarla antes de modelar el riesgo en BTYT II.

Las rutas `/btyt/` y `/en/btyt/` comparten el componente Bank, con textos en español e inglés y capturas en español. Los gráficos web usan datos de la consulta SQL anual. El visor de siete páginas permite ampliar capturas. El mapa por departamentos está implementado. La integración de Power BI en vivo y el gráfico de cascada quedan fuera del cierre inicial. La sección del proceso explica Python, PostgreSQL y Power BI. Excel es una ampliación prevista.

### Semiconductores I · ¿Quién ganó el crecimiento?

Aprobado el 21 de diciembre de 2026. Semiconductores I y II quedan como dos páginas enlazadas bajo el encabezado «Línea de investigación · Semiconductores», sin fusionarse. La página responde en tres planos: destinos, empresas y expectativas. Usar «América» en español y «the Americas» en inglés.

Rutas `/semiconductores-i/` y `/en/semiconductors-i/`, componente Semis. Los cuatro gráficos se dibujan en SVG al compilar, con los valores de `src/data/semis1.json`, que reproduce `data/raw/` de semiconductor-analysis (commit e73a8dc). El desglose en cuatro destinos no figura en el informe y lo indica una nota. Las 12 figuras de R se ofrecen en un visor con fondo blanco. Las figuras 6 y 7 (smartphones y videojuegos) quedan solo en GitHub y en el informe. Pendiente: agregar el desglose por destinos al README del repositorio de investigación.

## Entorno y publicación

- Proyecto Astro estático en [SantiagoCMarsicano.github.io](https://github.com/SantiagoCMarsicano/SantiagoCMarsicano.github.io). Rama `main`, remoto `origin`, carpeta local `C:\Users\santi\Proyectos\SantiagoCMarsicano.github.io`.
- Usar `npm.cmd run dev` para desarrollo y `npm.cmd run build` para compilar. Mantener `AGENTS.md` y `DECISIONES.md` en la raíz.
- Presupuesto inicial de alojamiento y dominio de USD 0. Destino previsto en [GitHub Pages](https://santiagocmarsicano.github.io/). Comprobar el flujo de GitHub Actions antes del despliegue. Santiago autorizó publicar la portada y la primera memoria el 21 de diciembre.
- Priorizar gráficos SVG exportados desde R y capturas verificadas de Power BI. Evaluar más adelante visualizaciones interactivas, integración de Power BI y dominio propio.

## Hoja de ruta

| Fase | Criterio de cierre | Estado |
|---|---|---|
| 0. Estrategia | Identidad, público y alcance definidos | Cerrada |
| 1. Entorno | Repositorio local conectado a GitHub y Astro probado en Windows | Cerrada |
| 2. Identidad visual | Dirección D seleccionada | Cerrada |
| 3. Portada | Dos idiomas, temas, cuatro proyectos, filtros y contacto | Cerrada en contenido |
| 4. BTYT I | Validar indicador y evidencia, aprobar narrativa y probar la primera ficha bilingüe | Cerrada en contenido |
| 5. Semiconductores I | Seleccionar resultados y SVG, enlazar informe y repositorio | Cerrada en contenido |
| 6. Semiconductores II | Explicar resultados, robustez y límites en ambos idiomas | Cerrada en contenido |
| 7. Tesis | Revisar texto, imagen y enlace institucional | Cerrada en contenido; PDF confirmado por Santiago |
| 8. Perfil | Incorporar retrato, revisar CV público y enlaces | Retrato y CV público incorporados |
| 9. Pruebas | Revisar teclado, contraste, celular, idiomas, rendimiento, SEO, licencias y archivos públicos sin uso | Auditoría estática realizada; prueba visual y contraste pendientes |
| 10. Publicación | Verificar Actions, sitio publicado y documentación de mantenimiento | Sitio publicado; verificar último despliegue y revisión móvil |

Conservar el objetivo orientativo de 25 horas personales y revisar el alcance a las 20 para proteger el tiempo del proyecto ETL y Excel. Priorizar una versión funcional antes del 25 de enero de 2027. Documentar los cambios de decisión con fecha, motivo y fases afectadas.

## Registro de cambios

- 21/12/2026 — Semiconductores II, sección 03. Intervalos bilaterales nominales al 90, 95 y 99 %. Referencia del estudio al 95 %. Fuente 8b868b8, output/tables/phase3/intervention20/07_intervention_results.csv, siete filas M0. Para cada nivel c en proporción, aplicar 100 × expm1(4 × (estimate ± qt((1+c)/2, df_residual) × standard_error)). Contrastar ambos límites al 95 % con la exportación de R. Los recuentos no representan pruebas independientes.

- 21/12/2026 — Semiconductores II. Comparación interactiva por período y destino (informe, figura 6), prueba supF por serie (sección 3, valores p iid sin ajustar) y proceso en cinco pasos. Se explicitan el diseño retrospectivo, la incertidumbre y los supuestos de potencia en ambos idiomas.

- 18/12/2026 — **Reemplazada por la entrada siguiente.** Santiago adelantó la creación del repositorio para versionar el trabajo antes de seleccionar contenidos. La preparación del sitio con Astro pasa al inicio de la fase 3.
- 18/12/2026 — Se adelanta el entorno de Astro a la fase 1 por pedido de Santiago. Se incluye una página temporal con el encabezado aprobado. Quedan pendientes la comprobación en Windows y la sincronización con GitHub.
- 18/12/2026 — Fase 1. Se configuran las dos rutas y el selector de idioma. Se conserva el terracota del CSS por su mayor contraste y se cierra la nota de la figura 10.
- 19/12/2026 — Fases 1 a 3. Se confirma Astro en Windows y se elige la propuesta D para combinar una presentación profesional con el carácter editorial de la investigación. Portada bilingüe guardada en `645e56f`.
- 20/12/2026 — Fase 3. El commit `c35a2ef` simplifica la interacción y el contacto. Se reordena la hoja de ruta para trabajar una ficha a la vez y comenzar por BTYT I. Los dos commits de portada permanecen locales según el estado de Git compartido por Santiago.
- 21/12/2026 — Fase 4. Primera versión bilingüe de la memoria anual con datos sintéticos. Se eligió la identidad híbrida y se autorizó el envío a GitHub.
- 21/12/2026 — BTYT I. Mapa por departamento con las 37 sucursales. Se utilizan los resultados netos acumulados de 2021 a 2026 redondeados en Power BI (Pag3.png). El catálogo público carece de coordenadas. Los colores distinguen el signo de los resultados individuales, sin sumar cifras redondeadas. Límites simplificados de Natural Earth.
- 21/12/2026 — Mapa de BTYT I. Se reemplazan los valores transcritos por los del modelo Power BI (powerbi/BTYT_Banking_Analytics.pbix, Branch Performance, revisión e0c5dfb). Para cada sucursal se suman net_income y total_operating_cost de 2021–2026 convertidos al tipo anual de 08_usd_reporting_views.sql. Se usa active_customers de diciembre de 2026 según sucursal de referencia y no residencia. Controles de red sobre 2.664 registros mensuales: 71.293 clientes, USD 658,68 millones de resultado y USD 1.864,42 millones de costos operativos. Se corrigen Melo y Salto. Los cortes de color de clientes y costos facilitan la lectura y no son objetivos de desempeño.
- 21/12/2026 — Fase 9. Se unifican los metadatos bilingües, se conservan las seis portadas sociales y se añade JSON-LD de perfil y autoría. Se generan sitemap.xml y robots.txt con las rutas de Astro sin dependencias nuevas. La verificación de la propiedad en Google se administra por separado.
- 21/12/2026 — Fase 6. Página bilingüe de Semiconductores II, «¿La guerra comercial frenó a China?», aprobada por Santiago a partir de la propuesta. Gráficos dibujados desde las tablas del repositorio de investigación (commit 8b868b8); el modelo principal se reestimó por separado y coincide. Las trayectorias contrafactuales (figuras 7 y 8) quedan solo en el visor. Semiconductores I enlaza ahora a la página interna.

- 21/12/2026 — Fase 7. Santiago aprueba la identidad editorial de la tesis, sin referencia a la tutora en la ficha web. Rutas `/tesis/` y `/en/thesis/`, título original, marco conceptual, metodología cualitativa, testimonios publicados con página y traducción identificada, alcance y enlace institucional. Sin publicar entrevistas originales ni datos personales adicionales.

- 21/12/2026 — Fase 7. Segunda versión editorial aprobada: conexiones entre autores, mapa conceptual de cuatro tensiones, testimonios adicionales de pp. 32, 41 y 47, distinción entre percepciones y resultados de aprendizaje y cierre interpretativo basado en pp. 50–52. Sin estadísticas nuevas ni cambios al documento original.

- 21/12/2026 — Tesis. Se sustituye el ornamento geométrico por una laptop con videoconferencia en SVG de trazo fino, sin marca comercial. Se explicita la definición de trabajador académico (docencia, investigación y/o extensión) y se incorpora la IA como fenómeno no abordado, distinguiendo el trabajo de campo de 2022 de la expansión posterior de la IA generativa. Ambos idiomas.

- 21/12/2026 — Auditoría: Santiago incorpora el PDF original de la tesis en `public/TS_CastilloSantiago.pdf` (649173 bytes). Las dos páginas enlazan directamente al PDF y mantienen por separado el identificador permanente institucional de Colibrí, cuya redirección presentó un bloqueo. Sin modificaciones al PDF.

- 21/12/2026 — Auditoría de cierre. Los cuatro proyectos quedan cerrados en contenido. Se actualiza el README, se documentan las diez rutas y se aplica una regla común de movimiento reducido a todos los componentes, incluido el desplazamiento de BTYT. Santiago compartirá únicamente la portada general, por lo que no se crean imágenes OG adicionales de la tesis. Se mantienen las imágenes actuales por decisión de Santiago; la autorización de la imagen de aula no se ha verificado. La revisión estática confirma metadatos viewport y reglas adaptables, pero queda pendiente comprobar visualmente en celular, contraste e interacciones. Retrato y CV quedan diferidos.

- 25/12/2026 — Fase 8. Santiago aprueba incorporar su retrato a la derecha de la portada, en ambos idiomas. Rectángulo 6:7 con esquinas muy redondeadas, marco terracota de 2 px (1,5 px en celular) y sin sombra. En modo claro se usa la foto original recortada. En modo oscuro se reemplaza solo el fondo por `#2A3136`, afín al fondo de la página, sin retocar a la persona ni usar IA generativa. Las dos versiones están en `src/assets/` y Astro genera AVIF, WebP y JPG. El CV sigue diferido.

- 26/12/2026 — Fase 8. Santiago aprueba publicar su CV en español y una traducción al inglés con el mismo diseño, sin teléfono en ambos casos. El botón «Descargar CV» aparece en la portada, debajo de la presentación, y en el título de Contacto. Cada idioma descarga su versión.

- 30/12/2026 — Portada. Santiago retira la tarjeta de BTYT II; el cierre de la página de BTYT I que la anuncia se mantiene, porque la etapa sigue prevista. Suma el proyecto de retail con el nombre «El Surtido» en español y «Shelf Talk» en inglés, sin cifras ni enlace mientras esté en desarrollo. La imagen es una composición original inspirada en el constructivismo rioplatense, dibujada en vector y terminada con textura de óleo, sin marcas ni textos.

- 30/12/2026 — BTYT. Santiago pide que el logo diga «Banco Oriental» en lugar de «Banco del Uruguay». Se mantienen el dibujo, los colores y la tipografía. La B de BTYT queda alineada con la B de «Banco», con espacio parejo entre las letras. Se actualizan los dos logos, las imágenes para compartir y el texto alternativo.
