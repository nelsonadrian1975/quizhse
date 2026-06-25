# Quiz HSE Diario

Proyecto web ligero para publicar un mini quiz diario de Seguridad, Salud Ocupacional y Medio Ambiente (HSE) usando GitHub Pages.

## Objetivo

Crear una página estática moderna, responsiva y fácil de ampliar para compartir tests HSE cortos en celulares y WhatsApp.

## Características iniciales

- Single page app con `index.html`
- Soporte para quiz diario según la fecha actual
- Carga de quiz específica vía URL `?quiz=001`
- Quizzes alojados en archivos independientes dentro de `/quizzes`
- Diseño mobile-first con estilo corporativo HSE
- Espacio reservado para logo en `/assets/logo.png`

## Estructura del proyecto

- `index.html` - Página principal
- `style.css` - Estilos globales y responsive
- `app.js` - Lógica de carga, selección y navegación de quiz
- `/assets/logo.png` - Logo de la empresa
- `/assets/imagenes/` - Imágenes de apoyo para los quizzes
- `/quizzes/quiz-001-extintores.js` - Quiz de ejemplo

## Uso

1. Abrir `index.html` en el navegador.
2. Para cargar el quiz del día, el sitio seleccionará el quiz según la fecha.
3. Para abrir un quiz específico, usar `index.html?quiz=001`.
4. Para ver la lista completa de quizzes en modo especial, usar `index.html?list=1`.

## Instrucciones de despliegue en GitHub Pages

1. Crear un repositorio en GitHub.
2. Subir esta carpeta al repositorio.
3. Configurar GitHub Pages para servir la rama principal.
4. Asegurarse de que `index.html` esté en la raíz.

## Ampliación

- Agregar nuevos quizzes en `quizzes/` con el formato `quiz-###-slug.js`
- Mantener los datos claros y estructurados para soportar distintos tipos de preguntas
- Añadir recursos corporativos en `assets/imagenes/`

## Nota

El archivo `assets/logo.png` debe sustituirse por el logo real de la empresa. Mientras tanto, el espacio ya está reservado en la interfaz.
