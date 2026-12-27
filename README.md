# CV de Rodrigo Alejandro López Flores

La portada muestra el currículum en una columna, con los puestos más recientes primero. La vista «Mi trayectoria» conserva los textos narrativos y enlaza cada capítulo con los puestos correspondientes. El selector de idioma cambia también el PDF. Para compartir un idioma, usa [español](https://rodo2424.github.io/mi-cv/?lang=es), [inglés](https://rodo2424.github.io/mi-cv/?lang=en) o [portugués](https://rodo2424.github.io/mi-cv/?lang=pt).

El botón principal descarga una página en formato Harvard ([ES](cv-harvard-es.pdf), [EN](cv-harvard-en.pdf), [PT](cv-harvard-pt.pdf)). Los tres archivos se mantienen por separado. Actualiza los tres cuando cambien los datos. El script de exportación no los sobrescribe. La flecha junto al botón permite descargar el CV Harvard de dos páginas ([ES](cv-es.pdf), [EN](cv-en.pdf), [PT](cv-pt.pdf)) o [verlo antes de descargar](cv.html). La vista de dos páginas presenta el perfil, las competencias y los cuatro puestos recientes en la primera hoja. En la segunda aparecen los proyectos, los tres puestos anteriores, la formación, los cursos y los idiomas.

## Actualizar el contenido

Los datos y las traducciones se mantienen en `content.js`, compartido por las dos versiones. `app.js` y `harvard.css` controlan la portada. `cv-tools.js` comparte los idiomas y enlaces de descarga. `resume.js` y `resume.css` controlan el CV de dos páginas y `postulacion.js` gestiona las cartas y los correos. La página `postulacion.html` permite personalizar una carta y un correo con empresa y puesto; los campos no se almacenan. El enlace de correo abre un borrador para revisar y adjuntar el CV.

Los archivos `cv-es.pdf`, `cv-en.pdf`, `cv-pt.pdf`, `carta-es.pdf`, `carta-en.pdf` y `carta-pt.pdf` son documentos generados: deben actualizarse cuando cambie el contenido o el formato del CV de dos páginas.

Los datos adicionales provienen del texto de LinkedIn y del PDF actualizado del perfil que compartió el titular. La residencia actual es La Paz; el puesto nacional figura en Santa Cruz. El PDF actualizado sitúa su inicio en febrero de 2026 y actualiza idiomas y disponibilidad. Los emisores y fechas de cursos nuevos que no aparecen en la fuente se dejan sin completar. Se conserva su corrección: Asistente de Distribución termina en febrero de 2026. La investigación de maestría se presenta en desarrollo. Los resultados cuantitativos deben añadirse únicamente cuando se pueda confirmar su alcance, período y fuente.

## Ejecutar localmente

Desde la carpeta del repositorio:

```sh
python3 -m http.server 8001 --bind 127.0.0.1
```

El CV de dos páginas muestra los cursos seleccionados para la postulación. La portada conserva todos los cursos confirmados.

El sitio no necesita instalación de paquetes ni un proceso de compilación. Comprobar la portada, la trayectoria, el cambio de idioma y `cv.html` en escritorio y móvil.

## Regenerar los PDFs

Para esta operación de mantenimiento se necesitan Node.js, Playwright y Chromium. En el entorno usado para preparar el CV ya están disponibles. Con el servidor anterior activo:

```sh
node scripts/export-pdfs.cjs
```

El script utiliza Chromium en `/usr/bin/chromium` y el servidor local del puerto 8001. Se pueden configurar otras ubicaciones con `CV_CHROMIUM_PATH` y `CV_BASE_URL`. Genera el CV y la carta general en los tres idiomas y comprueba que el servidor entrega los PDFs. Para regenerar solo las cartas, usar `node scripts/export-pdfs.cjs --letters`. Revisar que el CV siga teniendo dos páginas A4, que la carta general tenga una página y que se pueda extraer el texto; el texto del enlace de descarga debe reflejar el número real de páginas.

Publicar todos los archivos necesarios en la raíz de `main`: HTML, JavaScript, CSS y PDFs. GitHub Pages sirve el sitio desde esa rama.

La guía `GUIA_POSTULACIONES.md` contiene sugerencias para adaptar el perfil a ofertas y preparar entrevistas; sus borradores de LinkedIn no se publicaron en la cuenta del titular.

El QR de `assets/cv-qr.svg` codifica directamente `https://rodo2424.github.io/mi-cv/`. Es un recurso local compartido por la portada, el CV de dos páginas y la carta; no utiliza un servicio externo de redirección. Mantener el margen blanco del código y comprobar su lectura desde el PDF después de cambiar su tamaño o destino.
