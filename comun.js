/* Marale · página web V1.5 · código común (index.html y galeria.html) */
/* ===== AJUSTES (lo único que se cambia a mano) ===== */
// Dirección del portal de clientes (la URL /exec de "Portal Marale"). Vacía = los botones llevan a Contacto.
var PORTAL_URL = 'https://script.google.com/macros/s/AKfycbzxwPooQ1sxNlZEyZf-bldH7tVaPmbnX8NFg0BTQqTuYjIRLjcK6uSWPsD68MDydlJA/exec';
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
