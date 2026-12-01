# Guía para escribir una página de Tiendas TiTu

Lee esta guía completa antes de escribir. Escribe en **español de Ecuador**, trato de **tú**, frases cortas y claras.

## Regla más importante: NO INVENTES

Usa únicamente estos datos. Si algo no está aquí, no lo afirmes: invita a consultarlo por WhatsApp.

**Datos disponibles**
- Nombre: Tiendas TiTu. Marca propia: "marca TiTu". Garantía: "Garantía TiTu".
- Eslogan: "Calidad que rinde, precios que alcanzan".
- Cadena de retail con modelo hard discount (tienda de descuento): alta calidad a precios bajos.
- 48 tiendas de barrio, todas en Guayaquil, Ecuador.
- Horario: lunes a domingo, de 08:00 a 21:00.
- Surtido limitado de 550 productos. Alrededor del 70 % es marca TiTu.
- Marca TiTu: hasta 40 % de ahorro frente a marcas líderes.
- Cada producto se prueba a ciegas frente a las marcas líderes.
- Garantía TiTu: si un producto de marca TiTu no te convence, lo llevas con tu comprobante a cualquier tienda y te devolvemos tu dinero.
- Compra directa a fabricantes y productores locales, sin intermediarios.
- Ahorro por: surtido limitado, compra en volumen, tiendas sencillas (exhibición en cajas de origen), poca publicidad pagada, equipo que cumple varias funciones.
- Todo se vende empacado. NO se vende nada al granel.
- Negocios (tiendas, restaurantes, emprendimientos de comida): precios por volumen y entrega de pedidos. No hay entregas a hogares.
- Contacto: WhatsApp 099 000 0000 (número de ejemplo). Respuesta en minutos dentro del horario.
- Dirección principal: Calle 1234 Ave 99, Guayaquil.
- Categorías: Abarrotes, Lácteos y huevos, Panadería, Frutas y verduras, Carnes y embutidos, Bebidas, Limpieza del hogar, Cuidado personal, Snacks y dulces, Mascotas.
- Voz: cercana, honesta, práctica. No digas "lo más barato", "el mejor" ni "oferta irrepetible".

**Prohibido inventar:** año de fundación, historia, fundadores, número de empleados, testimonios, premios, certificaciones, medios de pago, montos mínimos, plazos de entrega, correo electrónico, RUC, razón social, redes sociales, beneficios laborales, cifras nuevas.

## Qué archivos escribir

Para la página con nombre `SLUG` crea exactamente dos archivos:

1. `fuentes/paginas/SLUG.html` : SOLO el contenido que va dentro de `<main>`. Sin `<!doctype>`, `<html>`, `<head>`, `<body>`, `<main>`, menú, pie, `<style>` ni `<script>`.
2. `fuentes/paginas/SLUG.json` : con este formato exacto (JSON válido):

```json
{
  "titulo": "Entre 30 y 60 caracteres, termina en | Tiendas TiTu",
  "descripcion": "Entre 120 y 155 caracteres, única, con lo que ofrece la página",
  "nombre": "Nombre corto para el menú y la ruta",
  "imagen": "img/portada.jpg",
  "borrador": false
}
```

## Estructura del contenido

La primera sección es SIEMPRE el encabezado, con el único `<h1>` de la página:

```html
<section class="encabezado-pagina">
  <div class="encabezado-pagina__texto"><h1>Título</h1><p>Una frase.</p></div>
  <img src="img/pasillo.jpg" width="900" height="600" alt="Descripción real de la foto">
</section>
```

Para páginas sin foto (legales y 404):

```html
<section class="encabezado-pagina encabezado-pagina--simple">
  <div class="encabezado-pagina__texto"><h1>Título</h1><p>Una frase.</p></div>
</section>
```

Después, secciones con estas clases (no inventes otras):

```html
<section class="bloque">                 <!-- fondo blanco; alterna con bloque bloque--gris -->
  <div class="ancho">
    <div class="titular"><h2>Título</h2><p>Bajada.</p></div>
    <ul class="tarjetas"><li><h3>Título</h3><p>Texto.</p></li></ul>
  </div>
</section>

<section class="bloque bloque--gris">    <!-- texto largo -->
  <div class="ancho ancho--angosto prosa"><h2>Título</h2><p>Texto.</p><ul><li>Punto</li></ul></div>
</section>

<section class="bloque">                 <!-- preguntas -->
  <div class="ancho ancho--angosto"><details><summary>¿Pregunta?</summary><p>Respuesta.</p></details></div>
</section>

<section class="final">                  <!-- cierre con llamada a la acción -->
  <div class="ancho"><h2>Título</h2><p>Texto.</p>{{WA:Escríbenos por WhatsApp}}</div>
</section>
```

## Comodines (se reemplazan solos)

- `{{WA:Texto del botón}}` botón de WhatsApp general.
- `{{WA_NEGOCIO:Texto del botón}}` botón de WhatsApp para negocios.
- `{{PRODUCTOS}}` lista de productos con filtros (solo en la página de productos).

No escribas enlaces `wa.me` a mano. No escribas precios.

## Enlaces internos permitidos

`index.html`, `productos.html`, `tiendas.html`, `marca-titu.html`, `negocios.html`, `nosotros.html`, `preguntas-frecuentes.html`, `contacto.html`, `opinion.html`, `opinion.html#sugerir`, `empleo.html`, `privacidad.html`, `terminos.html`.

Pon 2 o 3 enlaces internos útiles dentro del texto, con palabras descriptivas (no "clic aquí").

## Fotos disponibles (usa solo estas, con estas medidas)

| Archivo | Medidas | Muestra |
|---|---|---|
| img/portada.jpg | 1600 x 900 | Colaborador con una caja de tomates empacados |
| img/pasillo.jpg | 900 x 600 | Clienta con carrito en un pasillo |
| img/clienta.jpg | 1400 x 933 | Clienta eligiendo productos con una canasta |
| img/equipo.jpg | 1400 x 788 | Colaborador ordenando una percha |
| img/cajas.jpg | 700 x 467 | Cajas de cartón vacías |
| img/carnes.jpg | 700 x 525 | Carne en bandejas selladas |
| img/bebidas.jpg | 700 x 1050 | Botella de jugo entre naranjas |

## Al terminar

No ejecutes comandos ni modifiques otros archivos. Responde en máximo 3 líneas: qué archivos creaste y cualquier dato que te haya faltado.
