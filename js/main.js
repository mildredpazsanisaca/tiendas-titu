// Menú para celulares
const boton = document.querySelector('.menu-boton');
const menu = document.getElementById('menu');

function abrirMenu(abrir) {
  menu.classList.toggle('menu--abierto', abrir);
  boton.setAttribute('aria-expanded', abrir);
  boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
}
boton.addEventListener('click', () => abrirMenu(boton.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('menu--abierto')) { abrirMenu(false); boton.focus(); }
});

// El menú también se cierra al tocar fuera de él
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !boton.contains(e.target)) abrirMenu(false);
});

// Barra de avance, sombra de la cabecera y leve movimiento de la foto de portada
const raiz = document.documentElement;
const portada = document.querySelector('.hero');
const flotante = document.querySelector('.flotante');
const cabecera = document.querySelector('.cabecera');
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let pendiente = false;
const enlacesMenu = Array.from(menu.querySelectorAll('a'));
const secciones = enlacesMenu
  .map((a) => document.querySelector(a.getAttribute('href')))
  .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

function alDesplazar() {
  const recorrido = raiz.scrollHeight - window.innerHeight;
  cabecera.style.setProperty('--avance', recorrido > 0 ? Math.min(window.scrollY / recorrido, 1) : 0);
  cabecera.classList.toggle('cabecera--sombra', window.scrollY > 8);
  if (!sinMovimiento) raiz.style.setProperty('--paralaje', Math.min(window.scrollY * 0.06, 32) + 'px');
  // El botón flotante aparece al dejar atrás la portada, donde ya hay un botón principal
  const pasoPortada = window.scrollY > 80 && portada.getBoundingClientRect().bottom < window.innerHeight / 2;
  flotante.classList.toggle('flotante--oculto', !pasoPortada);
  // Marca en el menú la sección que se está viendo
  const actual = secciones.filter((s) => s.getBoundingClientRect().top < window.innerHeight / 3).pop();
  enlacesMenu.forEach((a) => {
    if (actual && a.getAttribute('href') === '#' + actual.id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  pendiente = false;
}
function pedirActualizacion() {
  if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); }
}
window.addEventListener('scroll', pedirActualizacion, { passive: true });
window.addEventListener('resize', pedirActualizacion);
alDesplazar();

// Animaciones al hacer scroll. Sin JavaScript o con "reducir movimiento", todo se ve de una vez.
if (!sinMovimiento && 'IntersectionObserver' in window) {
  // Ejecuta una acción una sola vez, cuando el elemento aparece en pantalla
  const alEntrar = (accion, opciones) => new IntersectionObserver((entradas, observador) => {
    entradas.filter((e) => e.isIntersecting).forEach((e) => {
      accion(e.target);
      observador.unobserve(e.target);
    });
  }, opciones);

  const revelador = alEntrar((el) => el.classList.add('revelar--visible'), { threshold: 0.12 });

  document.querySelectorAll(
    '.encabezado, .tarjeta, .categorias li, .pasos li, .negocios, .tienda > *,#productos .centrado, details, .cta-final .contenedor'
  ).forEach((el) => {
    // Los elementos de una misma fila aparecen uno tras otro
    const orden = Array.from(el.parentElement.children).indexOf(el);
    el.style.setProperty('--retraso', (orden % 4) * 50 + 'ms');
    el.classList.add('revelar');
    revelador.observe(el);
  });
}
