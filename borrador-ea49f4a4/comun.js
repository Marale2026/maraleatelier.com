/* BORRADOR (no público) · Marale · página web V1.8 · código común (index.html y galeria.html) */
/* ===== AJUSTES (lo único que se cambia a mano) ===== */
// Dirección del portal de clientes (la URL /exec de "Portal Marale"). Vacía = los botones llevan a Contacto.
var PORTAL_URL = 'https://maraleatelier.com/portal/';
var CORREO = 'info@maraleatelier.com';
/* =================================================== */
if (PORTAL_URL) document.querySelectorAll('a.portal').forEach(function(a){ a.href = PORTAL_URL; a.target = '_blank'; a.rel = 'noopener'; });
document.getElementById('anio').textContent = new Date().getFullYear();
var lg = 'es';
function ponerIdioma(nuevo){
  lg = nuevo;
  document.documentElement.lang = lg;
  document.querySelectorAll('[data-' + lg + ']').forEach(function(el){ el.textContent = el.getAttribute('data-' + lg); });
  document.getElementById('lgES').innerHTML = lg === 'es' ? '<b>ES</b> · EN' : 'ES · <b>EN</b>';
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
/* Google Analytics: cuenta clics importantes (se ven en Analytics › Informes › Eventos). */
document.addEventListener('click', function(e){
  if (!window.gtag || !e.target.closest) return;
  var a = e.target.closest('a'); if (!a) return;
  var ev = a.classList.contains('portal') ? 'acceso_clientes'
    : /boutique/i.test(a.getAttribute('data-es') || '') ? 'quiero_boutique'
    : a.classList.contains('ig') ? 'instagram'
    : /galeria\.html/.test(a.getAttribute('href') || '') ? 'ver_galeria' : '';
  if (ev) gtag('event', ev);
}, true);
