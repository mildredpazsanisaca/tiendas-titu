// Un solo archivo para las cuatro páginas: cada parte actúa solo si su sección existe.
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const uno = (selector) => document.querySelector(selector);
const todos = (selector) => Array.from(document.querySelectorAll(selector));
const crear = (etiqueta, atributos = {}, ...hijos) => {
  const elemento = document.createElement(etiqueta);
  Object.entries(atributos).forEach(([nombre, valor]) => elemento.setAttribute(nombre, valor));
  elemento.append(...hijos);
  return elemento;
};

// ---------- Franja deslizante de novedades ----------
// Se arma con los productos marcados con data-nuevo: basta con marcarlos en la lista
const novedades = uno('.novedades');
const recientes = todos('.producto[data-nuevo]');
if (novedades && recientes.length) {
  const cinta = novedades.querySelector('.novedades__cinta');
  const tarjeta = (producto) => {
    const foto = crear('div', { class: 'novedad__foto' });
    foto.append(...['.etiqueta-nuevo', 'img'].map((s) => producto.querySelector(s).cloneNode(true)));
    foto.querySelector('img').loading = 'eager';
    const texto = crear('div', {}, ...['h3', 'p', 'strong', 'small'].map((s) => producto.querySelector(s).cloneNode(true)));
    return crear('article', { class: 'novedad' }, foto, texto);
  };
  // Dos mitades iguales para que el movimiento no tenga cortes
  const repeticiones = sinMovimiento ? 1 : Math.max(3, Math.ceil(9 / recientes.length));
  for (let mitad = 0; mitad < (sinMovimiento ? 1 : 2); mitad += 1) {
    for (let vuelta = 0; vuelta < repeticiones; vuelta += 1) {
      const grupo = crear('div', { class: 'novedades__grupo' }, ...recientes.map(tarjeta));
      if (mitad || vuelta) grupo.setAttribute('aria-hidden', 'true');
      cinta.append(grupo);
    }
  }
  cinta.style.setProperty('--duracion', recientes.length * repeticiones * 6 + 's');
  novedades.hidden = false;
  const pausa = novedades.querySelector('.novedades__pausa');
  pausa.hidden = sinMovimiento;
  pausa.addEventListener('click', () => {
    const detenida = novedades.classList.toggle('novedades--pausa');
    pausa.setAttribute('aria-pressed', detenida);
    pausa.textContent = detenida ? 'Reanudar' : 'Pausar';
  });
}

// ---------- Filtro de productos ----------
const filtros = uno('.filtros');
if (filtros) {
  const productos = todos('.producto');
  filtros.hidden = false;
  filtros.addEventListener('click', (e) => {
    const boton = e.target.closest('button');
    if (!boton) return;
    todos('.filtros button').forEach((b) => b.setAttribute('aria-pressed', b === boton));
    const filtro = boton.dataset.filtro;
    let visibles = 0;
    productos.forEach((p) => {
      const coincide = filtro === 'nuevo' ? 'nuevo' in p.dataset : p.dataset.grupo === filtro;
      p.hidden = filtro !== 'todo' && !coincide;
      if (!p.hidden) { visibles += 1; p.classList.add('revelar--visible'); }
    });
    uno('#aviso-filtro').textContent = visibles + ' productos';
  });
}

// ---------- Tiendas: lista, mapa y buscador ----------
const TIENDAS = window.TIENDAS || [];
const lista = uno('.locales');
if (lista) {
  const mapa = uno('#mapa');
  const pieMapa = uno('.mapa figcaption');
  TIENDAS.forEach(([, nombre, direccion, destino]) => {
    const ver = crear('button', { type: 'button', class: 'ver-mapa', 'aria-pressed': 'false', 'aria-label': 'Ver en el mapa: ' + nombre }, 'Ver en el mapa');
    const llegar = crear('a', {
      class: 'como-llegar', target: '_blank', rel: 'noopener',
      href: 'https://www.google.com/maps/dir/?api=1&destination=' + destino,
      'aria-label': 'Cómo llegar a ' + nombre + ' con Google Maps',
    }, 'Cómo llegar');
    ver.addEventListener('click', () => {
      mapa.src = 'https://www.google.com/maps?q=' + destino + '&hl=es&z=16&output=embed';
      mapa.title = 'Mapa de Google: ' + nombre;
      pieMapa.textContent = 'En el mapa: ' + nombre;
      todos('.ver-mapa').forEach((b) => b.setAttribute('aria-pressed', b === ver));
      mapa.closest('.mapa').scrollIntoView({ block: 'nearest', behavior: sinMovimiento ? 'auto' : 'smooth' });
    });
    lista.append(crear('li', {},
      crear('h3', {}, nombre), crear('p', {}, direccion), crear('span', {}, '08:00 a 21:00'),
      crear('div', { class: 'locales__acciones' }, ver, llegar)));
  });

  const sinTildes = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const locales = todos('.locales li');
  const vacio = uno('.sin-resultados');
  const cuenta = uno('.cuenta-tiendas');
  uno('.buscador').hidden = false;
  uno('#busqueda').addEventListener('input', (e) => {
    const buscado = sinTildes(e.target.value.trim());
    let visibles = 0;
    locales.forEach((l) => {
      l.hidden = !sinTildes(l.querySelector('h3').textContent + ' ' + l.querySelector('p').textContent).includes(buscado);
      if (!l.hidden) visibles += 1;
    });
    vacio.textContent = visibles ? '' : 'No encontramos esa tienda en la lista. Pide la ubicación por WhatsApp.';
    cuenta.textContent = buscado ? visibles + ' de ' + locales.length + ' tiendas' : locales.length + ' tiendas en Guayaquil';
    lista.scrollTop = 0;
  });
}

// ---------- Formularios que se envían desde el WhatsApp de la persona ----------
function formularioWhatsApp(selector, obligatorios, armarLineas, aviso) {
  const formulario = uno(selector);
  if (!formulario) return;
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
    const enlace = 'https://wa.me/593990000000?text=' + encodeURIComponent(armarLineas(dato).filter(Boolean).join('\n'));
    window.open(enlace, '_blank', 'noopener');
    const respaldo = crear('a', { href: enlace, target: '_blank', rel: 'noopener' }, 'ábrelo desde aquí');
    estado.replaceChildren(aviso + ' Si no se abrió, ', respaldo, '.');
  });
}

// Encuesta: las tiendas salen de datos-tiendas.js, agrupadas por zona
const encuesta = uno('.encuesta');
if (encuesta) {
  const selector = uno('#e-tienda');
  TIENDAS.forEach(([zona, nombre, direccion]) => {
    let grupo = selector.querySelector('optgroup[label="' + zona + '"]');
    if (!grupo) {
      grupo = crear('optgroup', { label: zona });
      selector.append(grupo);
    }
    grupo.append(new Option(nombre + ': ' + direccion));
  });
  const contarAvance = () => {
    const grupos = Array.from(encuesta.querySelectorAll('fieldset'));
    const hechas = grupos.filter((g) => g.querySelector('input:checked')).length + (selector.value ? 1 : 0);
    encuesta.querySelector('progress').value = hechas;
    encuesta.querySelector('.avance__texto').textContent = hechas + ' de ' + (grupos.length + 1) + ' preguntas obligatorias respondidas';
  };
  encuesta.addEventListener('change', contarAvance);
  contarAvance();
}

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

// ---------- Menú activo (en el inicio) y botón flotante ----------
const enlacesSeccion = todos('.menu a[href^="#"]').sort((a, b) =>
  uno(a.getAttribute('href')).compareDocumentPosition(uno(b.getAttribute('href'))) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
const cabeza = uno('.portada, .encabezado-pagina');
// Sin encabezado, el botón flotante depende solo de cuánto se haya bajado
const flotante = uno('.flotante');
let pendiente = false;
function alDesplazar() {
  const activo = enlacesSeccion.filter((a) => uno(a.getAttribute('href')).getBoundingClientRect().top < window.innerHeight / 3).pop();
  enlacesSeccion.forEach((a) => (a === activo ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const pasoCabeza = !cabeza || cabeza.getBoundingClientRect().bottom < window.innerHeight / 3;
  flotante.classList.toggle('flotante--oculto', !(window.scrollY > 80 && pasoCabeza));
  pendiente = false;
}
window.addEventListener('scroll', () => {
  if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); }
}, { passive: true });
alDesplazar();
// Al llegar desde otra página a una sección, se ajusta cuando todo ya está armado
if (location.hash && uno(location.hash)) window.addEventListener('load', () => uno(location.hash).scrollIntoView());

// ---------- Aparición suave al bajar ----------
if (!sinMovimiento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add('revelar--visible');
      observador.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  todos('.titular, .producto, .razones li, .accesos li, .negocios, .sugerencia, details, .final .ancho').forEach((el) => {
    el.classList.add('revelar');
    observador.observe(el);
  });
}
