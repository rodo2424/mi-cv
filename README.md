# CV de Rodrigo Alejandro López Flores

La portada muestra el currículum en una columna, con los puestos más recientes primero. La vista «Mi trayectoria» conserva los textos narrativos y enlaza cada capítulo con los puestos correspondientes. El selector de idioma cambia también el PDF. Para compartir un idioma, usa [español](https://rodo2424.github.io/mi-cv/?lang=es), [inglés](https://rodo2424.github.io/mi-cv/?lang=en) o [portugués](https://rodo2424.github.io/mi-cv/?lang=pt).

El botón principal descarga un único CV Harvard de dos páginas en [español](cv-es.pdf), [inglés](cv-en.pdf) o [portugués](cv-pt.pdf). La flecha abre la [vista previa](cv.html) o permite imprimir el mismo documento. La primera hoja reúne el perfil, las competencias y los cuatro puestos más recientes. La segunda recoge los dos proyectos, tres puestos anteriores, la formación, los cursos seleccionados y los idiomas.

## Actualizar el contenido

`content.js` reúne los datos y traducciones de la web interactiva y del PDF. `app.js` y `harvard.css` controlan la portada. `cv-tools.js` gestiona el idioma y los enlaces de descarga. `resume.js` y `resume.css` dan formato a la vista previa y al documento impreso. En `postulacion.html`, el código de `postulacion.js` permite personalizar una carta y un correo para cada vacante sin guardar los campos. El enlace de correo abre un borrador para revisar y adjuntar el CV.

Cada idioma tiene un único documento. Para conservar los enlaces compartidos anteriormente, el generador escribe los mismos bytes tanto en `cv-{idioma}.pdf` como en `cv-harvard-{idioma}.pdf`. Regenera los PDF al cambiar el contenido o la plantilla. Evita editar las copias a mano.

Los datos adicionales provienen del texto de LinkedIn y del PDF actualizado del perfil que compartió el titular. La residencia actual es La Paz y el puesto nacional figura en Santa Cruz. El titular confirmó que su cargo de Analista Nacional de Distribución sigue vigente desde febrero de 2026. Los emisores y fechas de cursos nuevos que no aparecen en la fuente se dejan sin completar. Su cargo de Asistente de Distribución terminó en febrero de 2026. La investigación de maestría se presenta en desarrollo. Los resultados cuantitativos deben añadirse únicamente cuando se pueda confirmar su alcance, período y fuente.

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

El script utiliza Chromium en `/usr/bin/chromium` y el servidor local del puerto 8001. Se pueden configurar otras ubicaciones con `CV_CHROMIUM_PATH` y `CV_BASE_URL`. Genera el CV y la carta general en los tres idiomas y comprueba que el servidor entrega los PDFs. Usar `node scripts/export-pdfs.cjs --cv` para regenerar solo los currículums. Para regenerar solo las cartas, usar `node scripts/export-pdfs.cjs --letters`. Revisar que el CV siga teniendo dos páginas A4, que la carta general tenga una página y que el texto extraído empiece por el nombre y los datos de contacto antes del perfil.

Publicar los archivos HTML, JavaScript, CSS y PDF en la raíz de `main` junto con los directorios `scripts` y `assets`. GitHub Pages sirve el sitio desde esa rama.

La guía `GUIA_POSTULACIONES.md` contiene sugerencias para adaptar el perfil a ofertas y preparar entrevistas; sus borradores de LinkedIn no se publicaron en la cuenta del titular.

El QR de `assets/cv-qr.svg` codifica directamente `https://rodo2424.github.io/mi-cv/`. Es un recurso local compartido por la portada, el CV de dos páginas y la carta; no utiliza un servicio externo de redirección. Mantener el margen blanco del código y comprobar su lectura desde el PDF después de cambiar su tamaño o destino.
