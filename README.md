# Santiago Castillo Marsicano

Portafolio personal de economía, sociología y análisis de datos. La portada actual sirve para verificar el entorno. Conserva `noindex` hasta sustituirla por el sitio definitivo.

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
- `src/styles/global.css` define tipografía, colores y tema según el sistema.
- `astro.config.mjs` define la URL prevista y la salida estática.
- `package-lock.json` fija las versiones para repetir la instalación.
- [Decisiones](DECISIONES.md) y [guía de colaboración](AGENTS.md).

## Comprobación antes de publicar

```powershell
npm.cmd run build
npm.cmd run preview
```

La compilación genera `dist/`. La vista previa es local. GitHub Actions publica en GitHub Pages al actualizar main. Mantener `node_modules/`, `.astro/` y `dist/` fuera del historial.

## Buscadores y vistas previas

Cada página usa `src/components/Seo.astro` con sus rutas en español e inglés. Al sumar un proyecto, agregar sus textos en `src/i18n/seo.ts` y una portada PNG de 1200 × 630 por idioma en `public/img/`. La portada personal declara un perfil y cada estudio identifica al autor.

`search-files.mjs` genera el mapa del sitio y las instrucciones para rastreadores al compilar. Comprobar con `npm.cmd run build` y `npm.cmd run preview` que las rutas de `/sitemap.xml` coincidan con las URL canónicas y que `/robots.txt` apunte al mapa. Si se cambia el dominio, actualizar `site` en `astro.config.mjs` y verificar la nueva propiedad en Search Console.
