/* BORRADOR (no público) · Marale · página web V1.9 · código común (index.html y galeria.html) */
/* ===== AJUSTES (lo único que se cambia a mano) ===== */
// Dirección del portal de clientes (la URL /exec de "Portal Marale"). Vacía = los botones llevan a Contacto.
var PORTAL_URL = 'https://maraleatelier.com/portal/';
var CORREO = 'info@maraleatelier.com';
/* =================================================== */
if (PORTAL_URL) document.querySelectorAll('a.portal').forEach(function(a){ a.href = PORTAL_URL; a.target = '_blank'; a.rel = 'noopener'; });
var anioEl = document.getElementById('anio'); if (anioEl) anioEl.textContent = new Date().getFullYear();
var lg = 'es';
function ponerIdioma(nuevo){
  lg = nuevo;
  document.documentElement.lang = lg;
  document.querySelectorAll('[data-' + lg + ']').forEach(function(el){ el.textContent = el.getAttribute('data-' + lg); });
  var lgEl = document.getElementById('lgES'); if (lgEl) lgEl.innerHTML = lg === 'es' ? '<b>ES</b> · EN' : 'ES · <b>EN</b>';
  try { localStorage.setItem('marale.lg', lg); } catch (e) {}
  if (window.alCambiarIdioma) window.alCambiarIdioma();
}
function idioma(){ ponerIdioma(lg === 'es' ? 'en' : 'es'); }
try { if (localStorage.getItem('marale.lg') === 'en') ponerIdioma('en'); } catch (e) {}
function menu(){ var h = document.getElementById('cab'); var ab = h.classList.toggle('abierto'); h.querySelector('.hamb').setAttribute('aria-expanded', ab); }
function cerrar(){ document.getElementById('cab').classList.remove('abierto'); }
/* Al cargar o recargar, la página empieza arriba (no recuerda dónde quedó ni salta a un #ancla viejo).
   Los enlaces del menú siguen bajando a su sección, pero sin dejar el #ancla en la dirección. */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(function(){
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  if (location.hash && nav.type !== 'navigate') { history.replaceState(null, '', location.pathname + location.search); window.scrollTo(0, 0); }
  else if (location.hash) { setTimeout(function(){ history.replaceState(null, '', location.pathname + location.search); }, 50); }
  else window.scrollTo(0, 0);
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var dest = document.getElementById(a.getAttribute('href').slice(1));
    if (!dest) return;
    e.preventDefault();
    dest.scrollIntoView({behavior: 'smooth'});
  });
})();
/* Google Analytics: cuenta clics importantes (se ven en Analytics › Informes › Eventos y en la app, MEDICIONES WEB).
   V1.10 (2026-12-26): suma Dónde comprar (ver_donde_comprar).
   V1.9 (2026-12-21): suma TU PIEZA / TU LOOK, Arma tu look, Looks, Hecho a mano, Contacto, WhatsApp y el juego. */
document.addEventListener('click', function(e){
  if (!window.gtag || !e.target.closest) return;
  var ev = '', a = e.target.closest('a'), b = e.target.closest('button');
  if (a) {
    var h = a.getAttribute('href') || '';
    ev = a.classList.contains('portal') ? 'acceso_clientes'
      : /boutique/i.test(a.getAttribute('data-es') || '') ? 'quiero_boutique'
      : a.classList.contains('ig') ? 'instagram'
      : /wa\.me/.test(h) ? 'whatsapp'
      : /galeria\.html/.test(h) ? 'ver_galeria'
      : /arma-tu-look\.html/.test(h) ? 'ver_arma_tu_look'
      : /looks\.html/.test(h) ? 'ver_looks'
      : /hecho-a-mano\.html/.test(h) ? 'ver_hecho_a_mano'
      : /contacto\.html/.test(h) ? 'ver_contacto'
      : /donde-comprar\.html/.test(h) ? 'ver_donde_comprar' : '';
  } else if (b) {
    var m = b.getAttribute('data-modo'), oc = b.getAttribute('onclick') || '';
    ev = m === 'pieza' ? 'inicio_tu_pieza' : m === 'modelo' ? 'inicio_tu_look'
      : /azar\(/.test(oc) ? 'juego_sorprendeme'
      : /irPaso\(2\)/.test(oc) ? 'juego_paso2' : '';
  }
  if (ev) gtag('event', ev);
}, true);

/* V2.0: los formularios llegan solos a Marale (portal › PortalWeb.gs): se guardan en la base y avisan por correo. */
var FORM_URL = 'https://script.google.com/macros/s/AKfycbzxwPooQ1sxNlZEyZf-bldH7tVaPmbnX8NFg0BTQqTuYjIRLjcK6uSWPsD68MDydlJA/exec';
function enviarWeb(datos){
  var b = new URLSearchParams();
  Object.keys(datos).forEach(function(k){ b.append(k, datos[k] == null ? '' : String(datos[k])); });
  b.append('pagina', location.pathname.replace(/^.*\//, '') || 'index.html');
  return fetch(FORM_URL, {method: 'POST', body: b}).then(function(r){ return r.json(); }).then(function(j){ if (!j.ok) throw new Error(j.error || 'No se pudo enviar'); return j; });
}
