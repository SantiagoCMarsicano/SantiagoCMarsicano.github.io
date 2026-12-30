# Santiago Castillo Marsicano

Portafolio personal de economía, sociología y análisis de datos. Sitio bilingüe publicado en [GitHub Pages](https://santiagocmarsicano.github.io/), con cuatro proyectos terminados, tema claro y oscuro y navegación por herramientas.

## Proyectos publicados

| Proyecto | Español | English |
|---|---|---|
| Portada | [ES](https://santiagocmarsicano.github.io/) | [EN](https://santiagocmarsicano.github.io/en/) |
| BTYT I · Memoria anual | [ES](https://santiagocmarsicano.github.io/btyt/) | [EN](https://santiagocmarsicano.github.io/en/btyt/) |
| Semiconductores I | [ES](https://santiagocmarsicano.github.io/semiconductores-i/) | [EN](https://santiagocmarsicano.github.io/en/semiconductors-i/) |
| Semiconductores II | [ES](https://santiagocmarsicano.github.io/semiconductores-ii/) | [EN](https://santiagocmarsicano.github.io/en/semiconductors-ii/) |
| Tesis de Sociología | [ES](https://santiagocmarsicano.github.io/tesis/) | [EN](https://santiagocmarsicano.github.io/en/thesis/) |

BTYT I utiliza datos sintéticos; los estudios de semiconductores enlazan informes y repositorios de investigación; la tesis ofrece el PDF original en español y el registro institucional. BTYT II es una etapa futura. El Surtido (*Shelf Talk* en inglés), sobre precios de retail, figura en la portada como proyecto en desarrollo y todavía no tiene página.

## Inicio en Windows

Abrí en VS Code la carpeta que contiene este archivo. Instalá la extensión recomendada Astro. En la terminal de PowerShell comprobá que Node.js, npm y Git estén disponibles. La versión de desarrollo usada es Node.js 24.24.0 LTS.

```powershell
node --version
npm.cmd --version
git status -sb
git remote -v
npm.cmd ci
npm.cmd run dev -- --open
```

La primera instalación requiere conexión. Usá la dirección que aparezca en la terminal, normalmente http://localhost:4321/. En las sesiones siguientes basta con el último comando. Para detener el servidor usá Ctrl+C o, si quedó en segundo plano, `npm.cmd run dev -- stop`.

## Estructura

- `src/pages/index.astro` sirve la portada en español en `/` y `src/pages/en/index.astro` la versión inglesa en `/en/`.
- Editar los textos en `src/i18n/home.ts` y la presentación común en `src/components/Home.astro`.
- `src/components/` contiene los componentes compartidos por idioma de cada proyecto; `src/i18n/` contiene sus textos y `src/data/` las series de investigación.
- `src/styles/global.css`, `btyt.css`, `semis.css` y `thesis.css` definen presentación y temas; `motion.css` unifica la preferencia de movimiento reducido.
- `public/TS_CastilloSantiago.pdf` es el PDF original de la tesis. `public/img/` y `public/fonts/` contienen los recursos estáticos.
- `public/CV_Santiago_Castillo_Marsicano_ES.pdf` y `public/CV_Santiago_Castillo_Marsicano.pdf` son el CV público en español e inglés, sin teléfono. Para actualizarlo, reemplazar los dos archivos con los mismos nombres.
- `astro.config.mjs` define la URL pública y la salida estática.
- `package-lock.json` fija las versiones para repetir la instalación.
- [Decisiones](DECISIONES.md) y [guía de colaboración](AGENTS.md).

## Comprobación antes de publicar

```powershell
npm.cmd run build
npm.cmd run preview
```

La compilación genera `dist/`. La vista previa es local. GitHub Actions publica en GitHub Pages al actualizar main. Mantener `node_modules/`, `.astro/` y `dist/` fuera del historial.

## Buscadores y vistas previas

Cada página usa `src/components/Seo.astro` con sus rutas en español e inglés. Al sumar un proyecto, definir sus títulos y descripciones bilingües. Las imágenes sociales PNG de 1200 × 630 pueden ser específicas o reutilizar las generales; la tesis utiliza estas últimas. La difusión prevista se concentra en la portada general. La portada personal declara un perfil y cada estudio identifica al autor.

`search-files.mjs` genera el mapa del sitio y las instrucciones para rastreadores al compilar. Comprobar con `npm.cmd run build` y `npm.cmd run preview` que las rutas de `/sitemap.xml` coincidan con las URL canónicas y que `/robots.txt` apunte al mapa. Si se cambia el dominio, actualizar `site` en `astro.config.mjs` y verificar la nueva propiedad en Search Console.

## Control de calidad y mantenimiento

Antes de publicar cambios, probar las rutas en ambos idiomas, los temas, la navegación por teclado, los enlaces externos y las descargas. Comprobar en celular (320–430 px), tablet y escritorio que las tarjetas, gráficos, tablas, menús y visores sean legibles y utilizables. Verificar también la preferencia de movimiento reducido del sistema. La revisión del código adaptable no sustituye una prueba visual real.

La versión pública inicial tiene sus cuatro proyectos cerrados. Las ampliaciones analíticas quedan para etapas posteriores. Consultar DECISIONES.md para pendientes de licencias y validaciones. No incluir datos privados en el repositorio.
