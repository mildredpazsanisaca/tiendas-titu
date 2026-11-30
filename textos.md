# Textos del homepage: Tiendas TiTu

> Estructura tipo XML. Cada `<seccion>` corresponde a un bloque del homepage, en orden de aparición.
> **CTA principal en todo el sitio:** contacto por WhatsApp mediante enlace `wa.me`.
> Número de WhatsApp: `0990000000` (Ecuador). En los enlaces se escribe como `593990000000`: código de país + número sin el 0 inicial, sin `+`, espacios ni guiones.

```xml
<homepage marca="Tiendas TiTu">

  <!-- ===================== CONFIGURACIÓN GLOBAL ===================== -->
  <config>
    <whatsapp_numero>593990000000</whatsapp_numero>
    <whatsapp_link>https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n</whatsapp_link>
    <meta_title>Tiendas TiTu | Calidad que rinde, precios que alcanzan</meta_title>
    <meta_description>Tiendas TiTu, tu tienda de descuento: productos de alta calidad a precios bajos todos los días. Escríbenos por WhatsApp y consulta precios, ofertas y tu tienda más cercana.</meta_description>
  </config>

  <!-- ===================== 1. HEADER ===================== -->
  <seccion id="header">
    <logo>Tiendas TiTu</logo>
    <menu>
      <item enlace="#beneficios">Por qué TiTu</item>
      <item enlace="#productos">Productos</item>
      <item enlace="#tiendas">Tiendas</item>
      <item enlace="#como-funciona">Cómo ahorramos</item>
      <item enlace="#testimonios">Opiniones</item>
      <item enlace="#faq">Preguntas</item>
    </menu>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">Escríbenos</boton_cta>
  </seccion>

  <!-- ===================== 2. HERO ===================== -->
  <seccion id="hero">
    <etiqueta>Tienda de descuento · 48 tiendas cerca de ti</etiqueta>
    <titulo>Calidad que rinde, precios que alcanzan</titulo>
    <subtitulo>En Tiendas TiTu pagas por el producto, no por la publicidad. Productos de primera a precios bajos todos los días, en tu barrio.</subtitulo>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">Escríbenos por WhatsApp</boton_cta>
    <prueba icono="sello-calidad" titulo="Probado a ciegas">Comparamos cada producto con las marcas líderes.</prueba>
    <prueba icono="escudo" titulo="Garantía TiTu">Si un producto de nuestra marca no te convence, te devolvemos tu dinero.</prueba>
    <texto_apoyo>Te respondemos en minutos, de lunes a domingo, de 08:00 a 21:00.</texto_apoyo>
  </seccion>

  <!-- ===================== 3. BARRA DE CONFIANZA ===================== -->
  <seccion id="confianza">
    <dato>
      <numero>48</numero>
      <texto>tiendas de barrio</texto>
    </dato>
    <dato>
      <numero>hasta 40 %</numero>
      <texto>de ahorro frente a marcas líderes</texto>
    </dato>
    <dato>
      <numero>+120.000</numero>
      <texto>familias compran con nosotros cada mes</texto>
    </dato>
    <dato>
      <numero>70 %</numero>
      <texto>del surtido es marca TiTu</texto>
    </dato>
  </seccion>

  <!-- ===================== 4. BENEFICIOS ===================== -->
  <seccion id="beneficios">
    <titulo>¿Por qué comprar en Tiendas TiTu?</titulo>
    <subtitulo>Ahorrar no debería significar conformarse.</subtitulo>
    <beneficio icono="etiqueta-precio">
      <titulo>Precios bajos todos los días</titulo>
      <texto>Sin ofertas infladas ni letra pequeña. El precio bajo está ahí siempre, no solo en temporada.</texto>
    </beneficio>
    <beneficio icono="sello-calidad">
      <titulo>Calidad comprobada</titulo>
      <texto>Probamos cada producto a ciegas frente a las marcas líderes. Si no está a la altura, no llega a tu mesa.</texto>
    </beneficio>
    <beneficio icono="ubicacion">
      <titulo>Cerca de tu casa</titulo>
      <texto>Tiendas pequeñas en tu barrio, para entrar, comprar y salir rápido.</texto>
    </beneficio>
    <beneficio icono="escudo">
      <titulo>Garantía TiTu</titulo>
      <texto>¿Un producto de nuestra marca no te convenció? Te devolvemos tu dinero, sin preguntas.</texto>
    </beneficio>
  </seccion>

  <!-- ===================== 5. CATEGORÍAS DE PRODUCTOS ===================== -->
  <seccion id="productos">
    <titulo>Todo lo que tu casa necesita</titulo>
    <subtitulo>Un surtido limitado de 550 productos bien escogidos, para que elijas rápido y sin confundirte.</subtitulo>
    <categoria imagen="abarrotes.jpg" producto_ejemplo="Arroz blanco TiTu, 2 kg" precio_ejemplo="$2,29" medida="$1,15 por kg">Abarrotes</categoria>
    <categoria imagen="lacteos.jpg" producto_ejemplo="Leche entera TiTu, 1 L" precio_ejemplo="$0,89" medida="$0,89 por litro">Lácteos y huevos</categoria>
    <categoria imagen="frutas-verduras.jpg" producto_ejemplo="Surtido de temporada, 3 kg" precio_ejemplo="$3,60" medida="$1,20 por kg">Frutas y verduras</categoria>
    <categoria imagen="carnes.jpg" producto_ejemplo="Carne de res TiTu, 500 g" precio_ejemplo="$2,80" medida="$5,60 por kg">Carnes y embutidos</categoria>
    <categoria imagen="panaderia.jpg" producto_ejemplo="Pan de la casa, 6 unidades" precio_ejemplo="$0,90" medida="$0,15 cada uno">Panadería</categoria>
    <categoria imagen="bebidas.jpg" producto_ejemplo="Jugo de fruta TiTu, 1 L" precio_ejemplo="$1,19" medida="$1,19 por litro">Bebidas</categoria>
    <categoria imagen="limpieza.jpg" producto_ejemplo="Limpiador TiTu, 500 ml" precio_ejemplo="$0,99" medida="$1,98 por litro">Limpieza del hogar</categoria>
    <categoria imagen="cuidado-personal.jpg" producto_ejemplo="Jabón TiTu, 2 unidades" precio_ejemplo="$0,96" medida="$0,48 cada uno">Cuidado personal</categoria>
    <nota>Precios de ejemplo y fotos referenciales. Consulta los precios vigentes por WhatsApp.</nota>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">Pregunta por un producto</boton_cta>
  </seccion>

  <!-- ===================== ENCUENTRA TU TIENDA ===================== -->
  <seccion id="tiendas">
    <titulo>Encuentra tu tienda TiTu más cercana</titulo>
    <texto>Escríbenos por WhatsApp con tu barrio o sector y te enviamos la ubicación de la tienda TiTu más cercana.</texto>
    <direccion etiqueta="Dirección principal">Calle 1234 Ave 99</direccion>
    <horario>Lunes a domingo · 08:00 a 21:00</horario>
    <lista_tiendas titulo="Algunas de nuestras 48 tiendas" nota="Las direcciones de esta lista son de ejemplo.">
      <tienda ciudad="Quito">Av. de los Arupos 214 y Calle Los Capulíes</tienda>
      <tienda ciudad="Guayaquil">Calle Las Palmeras 508 y Av. del Muelle Nuevo</tienda>
      <tienda ciudad="Cuenca">Calle de los Molinos 37 y Pasaje El Nogal</tienda>
      <tienda ciudad="Ambato">Av. Los Duraznos 120 y Calle La Cosecha</tienda>
      <tienda ciudad="Manta">Calle Brisa Marina 45 y Av. Los Veleros</tienda>
      <tienda ciudad="Loja">Av. Los Cafetales 310 y Calle El Mirador</tienda>
    </lista_tiendas>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">Escríbenos por WhatsApp</boton_cta>
  </seccion>

  <!-- ===================== 6. CÓMO AHORRAMOS (MODELO HARD DISCOUNT) ===================== -->
  <seccion id="como-funciona">
    <titulo>¿Cómo logramos precios tan bajos?</titulo>
    <subtitulo>No es magia: es eficiencia. Todo lo que ahorramos te lo trasladamos a ti.</subtitulo>
    <paso numero="1">
      <titulo>Menos variedad, más volumen</titulo>
      <texto>Compramos pocos productos en grandes cantidades y así conseguimos mejores precios.</texto>
    </paso>
    <paso numero="2">
      <titulo>Directo del fabricante</titulo>
      <texto>Trabajamos con productores locales, sin intermediarios que encarezcan el precio.</texto>
    </paso>
    <paso numero="3">
      <titulo>Tiendas sencillas</titulo>
      <texto>Exhibimos en las cajas de origen y no gastamos en decoración. Tú pagas el producto, no la vitrina.</texto>
    </paso>
    <paso numero="4">
      <titulo>Cero publicidad cara</titulo>
      <texto>Crecemos gracias a clientes que nos recomiendan, no gracias a comerciales de televisión.</texto>
    </paso>
  </seccion>

  <!-- ===================== 7. COMPARATIVA DE AHORRO ===================== -->
  <seccion id="comparativa">
    <titulo>Haz la cuenta tú mismo</titulo>
    <subtitulo>Una canasta básica familiar, comparada producto por producto.</subtitulo>
    <comparacion>
      <columna nombre="Marcas líderes">$85,00</columna>
      <columna nombre="TiTu" destacado="true">$54,90</columna>
    </comparacion>
    <resultado>En este ejemplo ahorras $30,10. Si compras esta canasta cada semana, son más de $1.500 al año.</resultado>
    <nota>Precios referenciales. Consulta los precios vigentes por WhatsApp.</nota>
  </seccion>

  <!-- ===================== 8. TESTIMONIOS ===================== -->
  <seccion id="testimonios">
    <titulo>Lo que dicen nuestros clientes</titulo>
    <testimonio>
      <texto>"Al principio desconfiaba porque era muy barato, pero el arroz y el aceite de TiTu son igual de buenos que los que compraba antes. Ahora me alcanza para todo el mes."</texto>
      <autor>Rosa M.</autor>
      <detalle>Mamá de dos hijos</detalle>
    </testimonio>
    <testimonio>
      <texto>"Tengo un local de almuerzos y pido por WhatsApp cada semana. Me responden rápido y los precios no cambian de un día para otro."</texto>
      <autor>Carlos P.</autor>
      <detalle>Dueño de restaurante</detalle>
    </testimonio>
    <testimonio>
      <texto>"Me gusta que la tienda está a dos cuadras y no pierdo tiempo buscando entre mil marcas. Entro, compro y listo."</texto>
      <autor>Andrea L.</autor>
      <detalle>Estudiante universitaria</detalle>
    </testimonio>
  </seccion>

  <!-- ===================== 9. NEGOCIOS / MAYORISTAS ===================== -->
  <seccion id="negocios">
    <titulo>¿Tienes un negocio?</titulo>
    <texto>Si tienes una tienda, un restaurante o un emprendimiento de comida, te ofrecemos precios especiales por volumen y pedidos fáciles por WhatsApp.</texto>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20tengo%20un%20negocio%20y%20quiero%20precios%20por%20volumen">Quiero precios para mi negocio</boton_cta>
  </seccion>

  <!-- ===================== 10. PREGUNTAS FRECUENTES ===================== -->
  <seccion id="faq">
    <titulo>Preguntas frecuentes</titulo>
    <pregunta>
      <p>¿Por qué sus precios son tan bajos? ¿La calidad es menor?</p>
      <r>No. Ahorramos en operación, no en calidad: surtido limitado, compra directa a fabricantes, tiendas sencillas y poca publicidad. Cada producto pasa nuestro control de calidad.</r>
    </pregunta>
    <pregunta>
      <p>¿Qué es la marca TiTu?</p>
      <r>Es nuestra marca propia, fabricada por productores locales con estándares similares a los de las marcas líderes, pero hasta 40 % más barata.</r>
    </pregunta>
    <pregunta>
      <p>¿Hacen entregas a domicilio?</p>
      <r>Por ahora atendemos en tienda y hacemos entregas para pedidos de negocios. Consulta disponibilidad en tu zona por WhatsApp.</r>
    </pregunta>
    <pregunta>
      <p>¿Cómo funciona la Garantía TiTu?</p>
      <r>Si un producto de nuestra marca no te convence, llévalo con tu comprobante a cualquier tienda y te devolvemos tu dinero.</r>
    </pregunta>
  </seccion>

  <!-- ===================== 11. CTA FINAL ===================== -->
  <seccion id="cta-final">
    <titulo>Ahorrar está a un mensaje de distancia</titulo>
    <subtitulo>Consulta precios, recibe las ofertas de la semana o encuentra tu tienda más cercana. Escríbenos ahora.</subtitulo>
    <boton_cta tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">Escríbenos por WhatsApp</boton_cta>
    <texto_apoyo>Sin compromiso. Respuesta en minutos.</texto_apoyo>
  </seccion>

  <!-- ===================== 12. FOOTER ===================== -->
  <seccion id="footer">
    <logo>Tiendas TiTu</logo>
    <eslogan>Calidad que rinde, precios que alcanzan.</eslogan>
    <ubicacion>Calle 1234 Ave 99</ubicacion>
    <horario>Lunes a domingo · 08:00 a 21:00</horario>
    <contacto tipo="whatsapp" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">WhatsApp: +593 99 000 0000</contacto>
    <redes>
      <red nombre="Facebook" enlace="#">Facebook</red>
      <red nombre="Instagram" enlace="#">Instagram</red>
      <red nombre="TikTok" enlace="#">TikTok</red>
    </redes>
    <legal>© 2026 Tiendas TiTu. Todos los derechos reservados.</legal>
  </seccion>

  <!-- ===================== BOTÓN FLOTANTE ===================== -->
  <elemento id="whatsapp-flotante">
    <boton_cta tipo="whatsapp" posicion="abajo-derecha" enlace="https://wa.me/593990000000?text=Hola%20Tiendas%20TiTu%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n">¿Te ayudamos?</boton_cta>
  </elemento>

</homepage>
```
