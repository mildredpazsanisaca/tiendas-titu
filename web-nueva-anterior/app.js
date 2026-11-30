const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const todos = (selector) => Array.from(document.querySelectorAll(selector));

// ---------- Vitrina (se mueve solo cuando la persona lo pide) ----------
const pista = document.querySelector('.vitrina__pista');
const laminas = todos('.lamina');
const puntos = todos('.mandos__puntos button');
let actual = 0;

function marcar(indice) {
  actual = indice;
  puntos.forEach((p, i) => (i === indice ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
  // Lo que no se ve no recibe el foco del teclado
  laminas.forEach((l, i) => { l.inert = i !== indice; });
}
function irA(indice) {
  const destino = (indice + laminas.length) % laminas.length;
  pista.scrollTo({ left: laminas[destino].offsetLeft - laminas[0].offsetLeft, behavior: sinMovimiento ? 'auto' : 'smooth' });
  marcar(destino);
}
document.querySelector('.mandos').hidden = false;
puntos.forEach((p, i) => p.addEventListener('click', () => irA(i)));
todos('[data-paso]').forEach((b) => b.addEventListener('click', () => irA(actual + Number(b.dataset.paso))));
let espera;
pista.addEventListener('scroll', () => {
  clearTimeout(espera);
  espera = setTimeout(() => {
    const paso = laminas[1].offsetLeft - laminas[0].offsetLeft;
    marcar(Math.round(pista.scrollLeft / paso));
  }, 120);
}, { passive: true });
window.addEventListener('resize', () => irA(actual));
marcar(0);

// ---------- Filtro de productos ----------
const filtros = document.querySelector('.filtros');
const productos = todos('.producto');
filtros.hidden = false;
filtros.addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (!boton) return;
  todos('.filtros button').forEach((b) => b.setAttribute('aria-pressed', b === boton));
  let visibles = 0;
  productos.forEach((p) => {
    const filtro = boton.dataset.filtro;
    const coincide = filtro === 'nuevo' ? 'nuevo' in p.dataset : p.dataset.grupo === filtro;
    p.hidden = filtro !== 'todo' && !coincide;
    if (!p.hidden) { visibles += 1; p.classList.add('revelar--visible'); }
  });
  document.getElementById('aviso-filtro').textContent = visibles + ' productos';
});

// ---------- Franja deslizante de novedades ----------
// Se arma con los productos marcados con data-nuevo: basta con marcarlos en la lista
const novedades = document.querySelector('.novedades');
const recientes = todos('.producto[data-nuevo]');
if (recientes.length) {
  const cinta = novedades.querySelector('.novedades__cinta');
  const copia = (elemento) => elemento.cloneNode(true);
  const tarjeta = (producto) => {
    const caja = document.createElement('article');
    caja.className = 'novedad';
    const foto = document.createElement('div');
    foto.className = 'novedad__foto';
    foto.append(copia(producto.querySelector('.etiqueta-nuevo')), copia(producto.querySelector('img')));
    foto.querySelector('img').loading = 'eager';
    const texto = document.createElement('div');
    texto.append(...['h3', 'p', 'strong', 'small'].map((s) => copia(producto.querySelector(s))));
    caja.append(foto, texto);
    return caja;
  };
  // Dos mitades iguales para que el movimiento no tenga cortes
  const repeticiones = sinMovimiento ? 1 : Math.max(3, Math.ceil(9 / recientes.length));
  for (let mitad = 0; mitad < (sinMovimiento ? 1 : 2); mitad += 1) {
    for (let vuelta = 0; vuelta < repeticiones; vuelta += 1) {
      const grupo = document.createElement('div');
      grupo.className = 'novedades__grupo';
      if (mitad || vuelta) grupo.setAttribute('aria-hidden', 'true');
      grupo.append(...recientes.map(tarjeta));
      cinta.append(grupo);
    }
  }
  cinta.style.setProperty('--duracion', recientes.length * repeticiones * 6 + 's');
  novedades.hidden = false;
  if (location.hash === '#nuevos') novedades.scrollIntoView();
  const pausa = novedades.querySelector('.novedades__pausa');
  pausa.hidden = sinMovimiento;
  pausa.addEventListener('click', () => {
    const detenida = novedades.classList.toggle('novedades--pausa');
    pausa.setAttribute('aria-pressed', detenida);
    pausa.textContent = detenida ? 'Reanudar' : 'Pausar';
  });
} else {
  document.querySelector('.enlace-nuevos').hidden = true;
}

// ---------- Mapa de tiendas ----------
const mapa = document.getElementById('mapa');
const pie = document.querySelector('.mapa figcaption');
const botonesMapa = todos('.ver-mapa');
botonesMapa.forEach((boton) => {
  boton.hidden = false;
  boton.setAttribute('aria-pressed', 'false');
  boton.addEventListener('click', () => {
    mapa.src = 'https://www.google.com/maps?q=' + boton.dataset.destino + '&hl=es&z=16&output=embed';
    mapa.title = 'Mapa de Google: ' + boton.dataset.nombre;
    pie.textContent = 'En el mapa: ' + boton.dataset.nombre;
    botonesMapa.forEach((b) => b.setAttribute('aria-pressed', b === boton));
    mapa.closest('.mapa').scrollIntoView({ block: 'nearest', behavior: sinMovimiento ? 'auto' : 'smooth' });
  });
});

// ---------- Buscador de tiendas ----------
const sinTildes = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const locales = todos('.locales li');
const vacio = document.querySelector('.sin-resultados');
document.querySelector('.buscador').hidden = false;
document.getElementById('busqueda').addEventListener('input', (e) => {
  const buscado = sinTildes(e.target.value.trim());
  let visibles = 0;
  locales.forEach((l) => {
    l.hidden = !sinTildes(l.querySelector('h3').textContent + ' ' + l.querySelector('p').textContent).includes(buscado);
    if (!l.hidden) visibles += 1;
  });
  vacio.textContent = visibles ? '' : 'No encontramos esa tienda en la lista. Pide la ubicación por WhatsApp.';
  document.querySelector('.cuenta-tiendas').textContent = buscado ? visibles + ' de ' + locales.length + ' tiendas' : locales.length + ' tiendas en Guayaquil';
  document.querySelector('.locales').scrollTop = 0;
});

// ---------- Formularios que se envían desde el WhatsApp de la persona ----------
function formularioWhatsApp(selector, obligatorios, armarLineas, aviso) {
  const formulario = document.querySelector(selector);
  const estado = formulario.querySelector('[role="status"]');
  formulario.hidden = false;
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const dato = (campo) => formulario.elements[campo].value.trim();
    const vacio = obligatorios.find((campo) => !dato(campo));
    if (vacio) {
      estado.textContent = 'Escribe ' + (vacio === 'producto' ? 'el ' : 'tu ') + vacio + ' para continuar.';
      formulario.elements[vacio].focus();
      return;
    }
    const lineas = armarLineas(dato).filter(Boolean);
    const enlace = 'https://wa.me/593990000000?text=' + encodeURIComponent(lineas.join('\n'));
    window.open(enlace, '_blank', 'noopener');
    const respaldo = document.createElement('a');
    respaldo.href = enlace;
    respaldo.target = '_blank';
    respaldo.rel = 'noopener';
    respaldo.textContent = 'ábrelo desde aquí';
    estado.replaceChildren(aviso + ' Si no se abrió, ', respaldo, '.');
  });
}

formularioWhatsApp('.postulacion', ['nombre', 'sector'], (dato) => [
  'Hola Tiendas TiTu, quiero postular a un puesto de trabajo.',
  'Nombre: ' + dato('nombre'),
  'Sector: ' + dato('sector'),
  'Puesto: ' + dato('puesto'),
  dato('experiencia') && 'Experiencia: ' + dato('experiencia'),
], 'Envía el mensaje en WhatsApp para completar tu postulación.');

formularioWhatsApp('.sugerencia__form', ['producto'], (dato) => [
  'Hola Tiendas TiTu, quiero sugerir un producto que no encuentro.',
  'Producto: ' + dato('producto'),
  dato('detalle') && 'Marca o tamaño: ' + dato('detalle'),
  dato('sector') && 'Sector: ' + dato('sector'),
], 'Envía el mensaje en WhatsApp para que recibamos tu sugerencia.');

// La lista de tiendas de la encuesta sale de la sección de tiendas: se actualiza en un solo lugar
const selectorTienda = document.getElementById('e-tienda');
// Las tiendas se agrupan por zona para encontrarlas rápido
todos('.locales li').forEach((l) => {
  let grupo = selectorTienda.querySelector('optgroup[label="' + l.dataset.zona + '"]');
  if (!grupo) {
    grupo = document.createElement('optgroup');
    grupo.label = l.dataset.zona;
    selectorTienda.append(grupo);
  }
  const nombre = l.querySelector('h3').textContent;
  grupo.append(new Option(nombre + ': ' + l.querySelector('p').textContent));
});

// Indicador de avance: tienda y siete preguntas con opciones
const encuesta = document.querySelector('.encuesta');
function contarAvance() {
  const grupos = Array.from(encuesta.querySelectorAll('fieldset'));
  const hechas = grupos.filter((g) => g.querySelector('input:checked')).length + (selectorTienda.value ? 1 : 0);
  const total = grupos.length + 1;
  encuesta.querySelector('progress').value = hechas;
  encuesta.querySelector('.avance__texto').textContent = hechas + ' de ' + total + ' preguntas obligatorias respondidas';
}
encuesta.addEventListener('change', contarAvance);
contarAvance();

formularioWhatsApp('.encuesta', [], (dato) => [
  'Hola Tiendas TiTu, esta es mi opinión sobre la atención.',
  'Tienda: ' + dato('tienda'),
  'Atención del personal: ' + dato('atencion'),
  'Amabilidad: ' + dato('amabilidad'),
  'Ayuda del personal: ' + dato('ayuda'),
  'Encontró los productos: ' + dato('productos'),
  'Espera en caja: ' + dato('espera'),
  'Limpieza y orden: ' + dato('limpieza'),
  'Volvería: ' + dato('regreso'),
  dato('faltante') && 'Producto que faltó: ' + dato('faltante'),
  dato('comentario') && 'Sugerencia o comentario: ' + dato('comentario'),
], 'Envía el mensaje en WhatsApp para que recibamos tu opinión.');

// ---------- Menú activo y botón flotante ----------
// En el orden en que aparecen las secciones, aunque el menú tenga otro orden
const seccionDe = (a) => document.querySelector(a.getAttribute('href'));
const enlaces = todos('.menu a').sort((a, b) =>
  seccionDe(a).compareDocumentPosition(seccionDe(b)) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
const vitrina = document.querySelector('.vitrina');
const flotante = document.querySelector('.flotante');
let pendiente = false;
function alDesplazar() {
  const activo = enlaces.filter((a) => document.querySelector(a.getAttribute('href')).getBoundingClientRect().top < window.innerHeight / 3).pop();
  enlaces.forEach((a) => (a === activo ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  flotante.classList.toggle('flotante--oculto', !(window.scrollY > 80 && vitrina.getBoundingClientRect().bottom < window.innerHeight / 3));
  pendiente = false;
}
window.addEventListener('scroll', () => {
  if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); }
}, { passive: true });
alDesplazar();

// ---------- Aparición suave al bajar ----------
if (!sinMovimiento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add('revelar--visible');
      observador.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  todos('.titular, .producto, .sellos li, .tiendas > *, .negocios, .encuesta__tarjeta, .empleo > *, .sugerencia, details, .final .ancho').forEach((el) => {
    el.classList.add('revelar');
    observador.observe(el);
  });
}
