# Plan de lanzamiento web: Tiendas TiTu

Objetivo: lanzar un sitio claro para familias en Guayaquil, que Google pueda entender, y que lleve a escribir por WhatsApp.

## 1. Páginas

| Página | Archivo | Para qué sirve | Búsqueda que apunta a atender* | Estado |
|---|---|---|---|---|
| Inicio | `index.html` | Presentar la marca y llevar a WhatsApp | tienda de descuento en Guayaquil | Lista |
| Productos y precios | `productos.html` | Categorías, precios y novedades | precios de supermercado Guayaquil | Lista |
| Tiendas | `tiendas.html` | Encontrar el local y cómo llegar | TiTu cerca de mí | Lista |
| Marca TiTu | `marca-titu.html` | Calidad, pruebas y garantía | marca propia calidad precio | Lista |
| Negocios | `negocios.html` | Precios por volumen y entregas | proveedor por volumen Guayaquil | Lista |
| Nosotros | `nosotros.html` | Confianza: quiénes son y cómo ahorran | Tiendas TiTu | Lista |
| Preguntas frecuentes | `preguntas-frecuentes.html` | Resolver dudas | garantía TiTu, horarios TiTu | Lista |
| Contacto | `contacto.html` | Canales y horario | contacto Tiendas TiTu | Lista |
| Tu opinión | `opinion.html` | Encuesta y sugerencias | (no busca tráfico) | Lista |
| Empleo | `empleo.html` | Postulaciones | trabajo en Tiendas TiTu | Lista |
| Privacidad | `privacidad.html` | Obligación legal y confianza | (legal) | Borrador |
| Términos | `terminos.html` | Condiciones y garantía | (legal) | Borrador |
| Página no encontrada | `404.html` | Recuperar visitas perdidas | (no se indexa) | Lista |

\* Hipótesis de búsquedas: no se midió su volumen. Confirmarlas con Google Search Console.

### Para después del lanzamiento
- **Una página por tienda**, solo con direcciones, fotos y datos reales. Con datos inventados o páginas casi iguales, puede perjudicar.
- **Ofertas de la semana**, si habrá quien las actualice.
- **Blog o recetas**, solo si se puede publicar con constancia.

## 2. Navegación

- **Menú principal:** Tu opinión · Productos · Tiendas · Marca TiTu · Negocios · Empleo · Contacto.
- **Pie de página:** Comprar, Empresa, Ayuda y Legal.
- **Ruta visible** (migas de pan) en las páginas interiores.

## 3. Lo que puedes estar pasando por alto

### Ya preparado
- [x] Título y descripción únicos por página.
- [x] Dirección canónica por página.
- [x] Vista previa al compartir (Open Graph y Twitter).
- [x] `sitemap.xml` y `robots.txt`.
- [x] Datos estructurados: organización, sitio y ruta de navegación.
- [x] Ícono del sitio y archivo `manifest.webmanifest`.
- [x] Interruptor de publicación: mientras haya datos de ejemplo, las páginas piden **no aparecer en Google**.

### Necesito de ti (bloquea el lanzamiento)
- [ ] Dominio y alojamiento con HTTPS.
- [ ] Número real de WhatsApp.
- [ ] Direcciones reales de las 48 tiendas y horarios.
- [ ] Precios, productos y vacantes reales.
- [ ] Razón social, RUC y correo para las páginas legales.
- [ ] Revisión de privacidad y términos por un profesional (Ley Orgánica de Protección de Datos Personales).
- [ ] Verificar que todo lo que afirma la web se cumple (40 %, 70 %, pruebas a ciegas, garantía).
- [ ] Resolver el parecido con la marca Tuti y revisar el registro de marca.
- [ ] Fotos propias y logo en buena calidad.
- [ ] Redes sociales oficiales.

### Al publicar
- [ ] Alta en Google Search Console y Bing Webmaster Tools, y envío del sitemap.
- [ ] Un Perfil de Negocio de Google por tienda, con el mismo nombre, dirección y teléfono que la web.
- [ ] Datos estructurados de cada local, ya con datos reales.
- [ ] Medición de visitas y de clics en WhatsApp, con aviso de cookies si la herramienta lo requiere.
- [ ] El mapa de Google carga contenido de terceros: declararlo en privacidad.
- [ ] Servir la página 404 desde el alojamiento.
- [ ] Redirigir `http` y la variante sin `www` (o con `www`) a una sola dirección.
- [ ] Ícono PNG para celulares e imagen para compartir de 1200 × 630.
- [ ] Imágenes en formato WebP o AVIF.
- [ ] Medir velocidad: carga principal menor a 2,5 s, respuesta menor a 200 ms y saltos visuales menores a 0,1.
- [ ] Cabeceras de seguridad y copia de respaldo.

## 4. Reparto del trabajo

Un agente Haiku por tarea, máximo cinco a la vez. Cada uno escribe solo sus archivos en `fuentes/paginas/`.

| Tanda | Tareas |
|---|---|
| 1 | Productos · Marca TiTu · Nosotros · Negocios · Preguntas frecuentes |
| 2 | Contacto · Privacidad · Términos · Página 404 · Títulos y descripciones de las 4 páginas existentes |

La plantilla, la navegación y el SEO técnico se arman con `construir.py`; después se revisa lo escrito por los agentes.

## 5. Cómo medir (primeros 3 meses)

Páginas indexadas, búsquedas que muestran el sitio, clics en "Cómo llegar" y clics en WhatsApp. No hay línea base todavía.

## 6. Cómo actualizar la web

1. Edita el contenido en `fuentes/paginas/`.
2. Ejecuta `python construir.py` en la carpeta del proyecto.
3. Para publicar: pon tu dominio y `"publicar": true` en `fuentes/config.json`, y vuelve a ejecutar.

Antes de publicar, completa los textos entre corchetes y cambia `"borrador"` a `false` en las páginas legales ya revisadas.
