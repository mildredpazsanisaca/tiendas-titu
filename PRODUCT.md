# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Público principal (confirmado):** familias en Ecuador que cuidan el presupuesto de casa y escriben por WhatsApp para consultar precios, ofertas o la tienda más cercana.

**Público secundario:** negocios pequeños (tiendas, restaurantes, emprendimientos de comida) que compran por volumen.

## Product Purpose

Tiendas TiTu es una cadena de retail con modelo hard discount: productos de alta calidad a precios bajos. La página web existe para que el visitante **escriba por WhatsApp**. El éxito se mide en clics en los botones de WhatsApp y conversaciones iniciadas.

## Positioning

**Calidad comprobada a bajo precio.** Los productos de marca propia se prueban a ciegas frente a las marcas líderes y tienen garantía de devolución del dinero.

## Operating Context

- 48 tiendas de barrio, **todas en Guayaquil**. Dirección principal: Calle 1234 Ave 99.
- Horario: lunes a domingo, de 08:00 a 21:00.
- Contacto por WhatsApp: 0990000000 (enlaces como `593990000000`), con respuesta en minutos.
- Mensaje precargado general: "Hola Tiendas TiTu, quiero más información". El botón de negocios usa: "Hola Tiendas TiTu, tengo un negocio y quiero precios por volumen".
- Venta en tienda; entregas solo para pedidos de negocios.

## Capabilities and Constraints

- **No se vende nada al granel:** todos los productos van empacados.
- Surtido limitado de 550 productos; alrededor del 70 % es marca TiTu.
- Compra directa a fabricantes y productores locales.
- Precios especiales por volumen para negocios.
- Encuesta de atención en `web-nueva/#encuesta`: tienda, siete preguntas y comentarios; llega como mensaje de WhatsApp y no se consolida automáticamente.
- Sugerencia de productos faltantes desde `web-nueva/`: arma un mensaje de WhatsApp al mismo número; no guarda datos.
- Postulación a empleos desde `web-nueva/` con un formulario que arma un mensaje de WhatsApp al mismo número; no guarda datos. Los puestos listados son **de ejemplo**.
- Moneda: dólares. Idioma: español de Ecuador.
- Sitio estático existente: `index.html`, `css/styles.css`, `js/main.js`.

**Decisiones y datos pendientes**

- Confirmar que 0990000000 es el número real: parece de ejemplo (termina en ceros) y el chat no se ha probado.
- Direcciones reales de las tiendas de Guayaquil.
- Enlaces de redes sociales.
- Año de fundación (el de `brief.md` no está confirmado).
- Riesgo de confusión con Tiendas Tuti (nombre, formato y colores) y estado del registro de marca.

## Brand Commitments

- Nombre: **Tiendas TiTu**. La marca propia y la garantía se llaman "marca TiTu" y "Garantía TiTu".
- Eslogan: "Calidad que rinde, precios que alcanzan".
- Identidad vigente (`web-nueva/`, estilo "impactante y ordenado" elegido por el usuario): azul `#143A96`, amarillo `#FFC800`, rojo para precios `#C81E2C`; letras Archivo y Figtree; logo en forma de etiqueta de precio.
- Estructura: las páginas se editan en `fuentes/paginas/` y se arman con `python construir.py` en `web-nueva/` (no editar a mano los `.html` de salida). Dominio e interruptor de publicación en `fuentes/config.json`. La lista de tiendas vive en `web-nueva/datos-tiendas.js`. Plan en `PLAN-LANZAMIENTO.md`.
- La versión de una sola página quedó respaldada en `web-nueva-anterior/`.
- La web anterior (raíz del proyecto) conserva los colores amarillo y azul iguales a los de Tuti.
- Voz (tomada de `brief.md`): trato de "tú", frases cortas y claras, sin promesas exageradas.
- Referencias de estilo, en orden de preferencia: Tuti, B-Sí y Tía. No se usan sus logos, textos ni fotos.

## Evidence on Hand

**Confirmado por el usuario:** 48 tiendas; 550 productos; hasta 40 % de ahorro frente a marcas líderes; 70 % de marca propia; garantía de devolución; pruebas a ciegas; horario y respuesta en minutos; precios por volumen, entregas a negocios y compra directa a productores locales.

**No disponible (no inventar ni publicar):**

- Testimonios de clientes: los de `textos.md` son ficticios.
- Cifra de 120.000 familias al mes.
- Comparación de precios de la canasta ($85,00 frente a $54,90).
- Precios reales. Los precios por categoría de la página son **de ejemplo**, pedidos por el usuario, y deben reemplazarse antes de publicar.
- Direcciones reales de las demás tiendas. `web-nueva/` lista 47 en sectores de Guayaquil con calles y números **de ejemplo**; solo la principal la dio el usuario. La web anterior aún muestra otras ciudades.
- Productos nuevos reales: jugo, jabón líquido y pan de molde están marcados como "Nuevo" **de ejemplo**.
- Ubicaciones exactas para el mapa: Google Maps busca las direcciones de ejemplo y la principal sin ciudad.
- Fotos de las tiendas y productos de TiTu. Las de `img/` son de referencia de Unsplash (ver `img/creditos.md`).
- Logo propio: la página usa el nombre escrito.

## Product Principles

1. La calidad se demuestra: cada afirmación se apoya en algo comprobable, como pruebas o garantía.
2. Todo lleva a WhatsApp: es la única acción principal.
3. Primero las familias; los negocios tienen un camino propio sin competir con ellas.
4. Claridad antes que adorno: lenguaje simple, entendible desde el celular.
5. Nada inventado: lo no confirmado se omite o queda marcado como pendiente.
