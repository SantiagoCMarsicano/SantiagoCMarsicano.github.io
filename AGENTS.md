# Guía de trabajo para el portafolio

Aplicar estas pautas a todo el repositorio del sitio. Leer [DECISIONES.md](DECISIONES.md) al comenzar y consultar el estado real de los archivos. Santiago decide la identidad, la estética, la narrativa y la interpretación de resultados.

## Antes de modificar archivos

- Identificar la fase y el alcance del pedido. Si se está seleccionando contenido, trabajar en las fichas y fuentes. Iniciar el desarrollo cuando corresponda a la fase acordada.
- Si existe un repositorio, revisar `git status --short --branch` y `git remote -v`. Conservar los cambios de Santiago. Evitar reiniciar Git, sobrescribir archivos, reescribir historial o crear repositorios anidados.
- Trabajar en el repositorio del sitio. Mantener separados los repositorios de investigación. Corregir sus materiales únicamente por pedido específico.
- Dar instrucciones compatibles con Windows y PowerShell. Explicar los conceptos que Santiago necesita para editar, probar y publicar la web.

## Contenido y rigor

- Usar la presentación aprobada en DECISIONES.md. Distinguir estudios admitidos, iniciados y terminados, y separar experiencia actual de puestos anteriores. Verificar fechas antes de publicar.
- Escribir para lectores con y sin formación técnica. Abrir cada ficha con una pregunta y un resultado comprensible. Incluir fuente, período, unidad y limitaciones relevantes. Enlazar el informe y el repositorio cuando existan.
- Respaldar cada cifra con un archivo, tabla o página identificable. Revisar denominadores, moneda, redondeos, diferencias entre porcentajes y puntos porcentuales y consistencia entre idiomas.
- Identificar BTYT como banco ficticio con datos sintéticos. Distinguir destino de envío de lugar de producción en semiconductores y asociación temporal de causalidad. Explicar la incertidumbre de los resultados econométricos.
- Usar gráficos exportados desde datos verificables. Nunca redibujar, traducir ni retocar datos con IA generativa de imágenes. Comprobar posiciones, escalas, etiquetas y unidades. Para la figura 10 de Semiconductores I, coordinar con Claudio la versión reproducible en R antes de presentarla como tal.
- Mantener fuera del sitio y del historial de Git credenciales, datos laborales confidenciales, documentos privados y datos personales innecesarios. Revisar la versión pública del CV y utilizar enlaces institucionales para publicaciones académicas.
- Si falta evidencia, registrar el pendiente en el inventario interno. Evitar publicar cifras provisionales, enlaces ficticios o proyectos futuros como terminados.

## Implementación y mantenimiento

- Usar Astro estático y CSS compartido. Mantener textos y metadatos separados de los componentes. Hacer posible agregar un proyecto reutilizando la plantilla. Justificar dependencias nuevas y conservar el archivo de bloqueo de npm.
- Vincular las traducciones mediante un identificador estable. El cambio de idioma debe conservar la página equivalente. Identificar el idioma real de cada recurso descargable.
- Aplicar HTML semántico, navegación por teclado, foco visible y contraste legible. Acompañar cada gráfico con una explicación textual. Conservar el fondo claro de las figuras en ambos temas. Respetar preferencias de movimiento y tema.
- Mantener estos dos Markdown en la raíz del repositorio, fuera de la carpeta pública del sitio. Documentar en el README los comandos reales y cómo agregar proyectos, cambiar el CV y publicar.

## Comprobaciones y entrega

1. Revisar los scripts disponibles en `package.json`. Si existe el entorno de Astro, ejecutar la compilación y los controles pertinentes. Con un archivo de bloqueo vigente, usar `npm ci` para una instalación limpia cuando haga falta.
2. Para cambios visuales, revisar escritorio, tablet y celular, ambos idiomas, ambos temas y la preferencia automática. Comprobar navegación, lectura de gráficos, desbordes, títulos y textos alternativos.
3. Para contenido, verificar enlaces, descargas, correspondencia entre idiomas y fuentes. En cambios exclusivamente documentales, comprobar rutas y coherencia de los Markdown.
4. Revisar los archivos modificados antes de confirmar cambios. Diferenciar guardado local, commit, envío a GitHub y publicación. Comprobar el resultado de Actions y la URL pública cuando se publique.
5. Informar qué cambió, qué se probó y qué quedó pendiente. Actualizar DECISIONES.md cuando Santiago acuerde un cambio de alcance o se complete una fase.
