# Portafolio de Santiago Castillo Marsicano

**18 de diciembre de 2026 · Fase 0 cerrada · Fase 1 en curso**

Este documento registra las decisiones de Santiago. Las pautas de trabajo para asistentes están en [AGENTS.md](AGENTS.md).

## Propósito y presentación

La portada debe permitir entender en un minuto quién es Santiago, qué preguntas investiga y qué puede hacer con datos. Cada trabajo debe poder compartirse por separado. La web presenta la pregunta, la evidencia y sus límites. Los informes desarrollan la investigación y GitHub conserva el código y la documentación técnica.

**Encabezado aprobado**

> Santiago Castillo Marsicano  
> Economista y sociólogo  
> Análisis de datos, investigación económica y social e inteligencia de negocios.

**Versión en inglés**

> Santiago Castillo Marsicano  
> Economist and Sociologist  
> Data Analytics, Economic and Social Research, and Business Intelligence.

Los pilares son Economía, Sociología y Análisis de datos. Revisar el uso de «Ciencia de Datos» cuando haya avances pertinentes en el posgrado o en BTYT II.

## Alcance previsto para la primera versión

Navegación en español e inglés con Inicio, Proyectos, Sobre mí, Contacto y descarga del CV. El nombre vuelve al inicio. Incluir enlaces a GitHub y LinkedIn, selector de idioma y tema claro, oscuro o automático. Contacto puede ser una sección de la portada.

| Trabajo | Tratamiento editorial | Fuente |
|---|---|---|
| BTYT Banking Analytics I | Abrir con el caso bancario. Identificar los datos sintéticos y mostrar cómo se valida un indicador antes de interpretarlo. | [Repositorio](https://github.com/SantiagoCMarsicano/btyt-banking-analytics) |
| Semiconductores I | Mostrar cómo evolucionaron el mercado y las empresas seleccionadas. | [Repositorio](https://github.com/SantiagoCMarsicano/semiconductor-analysis) |
| Semiconductores II | Explicar qué evidencia respalda la hipótesis de un cambio en 2018 y qué incertidumbre persiste. | [Repositorio](https://github.com/SantiagoCMarsicano/semiconductor-trade-policy-analysis) |
| Tesis de Sociología | Presentar el trabajo sobre teletrabajo académico y enlazar la publicación institucional. Queda por definir su ubicación. | [Colibrí, Udelar](https://www.colibri.udelar.edu.uy/jspui/handle/20.500.12008/46128) |

Agrupar ambos estudios de semiconductores en la portada y conservar sus páginas individuales enlazadas. Usar textos breves, gráficos legibles y, cuando ayude, una muestra técnica real con su resultado. Reservar los proyectos futuros hasta que estén terminados.

## Diseño y tecnología

- Dirección C, editorial y analítica. Dar protagonismo a gráficos propios y espacio para leer. Evitar tarjetas repetitivas, barras de habilidades y animaciones decorativas.
- Probar Source Serif 4, IBM Plex Sans e IBM Plex Mono. Paleta inicial marfil `#F8F9F7`, grafito `#1C2933`, petróleo `#175566`, terracota `#A34A32` y fondo oscuro `#10171D`. En modo oscuro usar el acento claro `#EFA78C` sobre `#10171D`.
- Construir la primera versión visual directamente en Astro. Usar HTML, CSS, Markdown y TypeScript cuando aporte valor. Node.js y npm para desarrollo y compilación.
- Priorizar SVG reproducibles para las figuras elegidas y capturas de Power BI. Mantener los gráficos sobre fondo claro en ambos temas. Postergar Plotly, MDX, dashboards incrustados y dominio propio.
- Generar un sitio estático con español en `/` e inglés en `/en/`. Mantener el idioma por defecto sin prefijo. Publicar mediante GitHub Actions y GitHub Pages. Presupuesto inicial de alojamiento y dominio de USD 0.

## Repositorio y copia local

El sitio tendrá su propio repositorio. Los proyectos de análisis conservan los suyos. La carpeta local y GitHub compartirán el historial de Git.

| Elemento | Acuerdo o propuesta |
|---|---|
| Repositorio previsto | `SantiagoCMarsicano/SantiagoCMarsicano.github.io` |
| Sitio previsto | `https://santiagocmarsicano.github.io/` |
| Carpeta sugerida en Windows | `C:\Users\santi\Proyectos\SantiagoCMarsicano.github.io` |
| Organización sugerida | Rama principal `main`, remoto `origin`, ambos Markdown en la raíz junto a `package.json` |

El repositorio inicial ya tiene un primer commit en `main` y la URL prevista de `origin`. Extraer la carpeta completa en Windows, incluida la carpeta oculta `.git`. Si ya existe una copia, comprobar su historial antes de integrar cambios. Crear el remoto vacío y enviar la rama local. No ejecutar `git init` otra vez. Astro se configura en la raíz. Instalar sus dependencias con `npm.cmd ci`.

## Hoja de ruta

| Fase | Criterio de cierre | Estado |
|---|---|---|
| 0. Estrategia | Decisiones y pautas de colaboración documentadas | Cerrada |
| 1. Repositorio y entorno | Copia en Windows, Astro local probado y rama main sincronizada con GitHub | En curso |
| 2. Contenidos | Fichas con fuentes, selección visual, textos base, tesis y CV revisados | Pendiente |
| 3. Diseño funcional | Navegación, plantilla, temas e idiomas probados en móvil y escritorio | Pendiente |
| 4. Integración | Contenidos bilingües y recursos verificados en cada página | Pendiente |
| 5. Publicación | Pruebas superadas, sitio público verificado y mantenimiento documentado | Pendiente |

Objetivo orientativo de 25 horas personales. Revisar el alcance a las 20 horas para preservar el tiempo del proyecto de ETL y Excel. En fase 2 falta elegir el gráfico de portada y las muestras de cada proyecto. Figura 10 de Semiconductores I resuelta con el script bilingüe de R (PNG y SVG).

Al cambiar una decisión, registrar la fecha, el motivo y las fases afectadas.

## Registro de cambios

- 18/12/2026 — **Reemplazada por la entrada siguiente.** Santiago adelantó la creación del repositorio para versionar el trabajo antes de seleccionar contenidos. La preparación del sitio con Astro pasa al inicio de la fase 3.
- 18/12/2026 — Se adelanta el entorno de Astro a la fase 1 por pedido de Santiago. Se incluye una página temporal con el encabezado aprobado. Quedan pendientes la comprobación en Windows y la sincronización con GitHub.
- 18/12/2026 — Fase 1. Se configuran las dos rutas y el selector de idioma. Se conserva el terracota del CSS por su mayor contraste y se cierra la nota de la figura 10.
