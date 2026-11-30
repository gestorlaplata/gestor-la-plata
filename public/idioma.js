/*
 * ES · EN · PT  —  la web en inglés o en portugués
 * ---------------------------------------------------------------------------
 * Un botón chico abajo a la izquierda (a la derecha está el de WhatsApp).
 * La traducción la hace el traductor de Google en el navegador del visitante:
 * no hay textos traducidos guardados acá, así que todo lo que se agregue a la
 * web sale traducido solo.
 *
 * Cómo funciona: el traductor de Google lee la cookie «googtrans»
 * (/es/en o /es/pt) y traduce la página al cargar. Elegir un idioma es
 * escribir esa cookie y recargar; volver a castellano es borrarla y
 * recargar. Recargar es lo más confiable: cambiar de idioma «en vivo» deja
 * restos a medio traducir.
 *
 * Al que ve la web en castellano (casi todos) no se le carga nada de
 * Google: el script del traductor sólo se pide si eligió otro idioma.
 *
 * React y el traductor: el traductor cambia los textos de la página por
 * otros nodos, y cuando React después quiere sacar o mover uno de los
 * suyos que ya no está, tira un error y la página se puede quedar en
 * blanco. Es un problema conocido (github.com/facebook/react/issues/11538).
 * El arreglo de abajo hace que esos dos pedidos no fallen cuando el nodo
 * ya no está donde React cree. Sólo se aplica si se está traduciendo.
 */
(function () {
  'use strict';
  if (window.__glpIdioma) return;          // por si se carga dos veces
  window.__glpIdioma = true;

  var IDIOMAS = { es: 'ES', en: 'EN', pt: 'PT' };
  var TITULO = { es: 'Ver la página en castellano', en: 'View this page in English', pt: 'Ver esta página em português' };

  function leerCookie() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
    var v = m ? decodeURIComponent(m[1]) : '';
    var l = v.split('/')[2] || '';
    return IDIOMAS[l] && l !== 'es' ? l : 'es';
  }
  // La cookie se escribe para el dominio y para el dominio con punto
  // (www y sin www), porque Google la busca en los dos.
  function dominios() {
    var h = location.hostname, out = [''];
    if (h.indexOf('.') > 0 && !/^\d+\.\d+\.\d+\.\d+$/.test(h)) {
      out.push(h);
      out.push('.' + h.replace(/^www\./, ''));
    }
    return out;
  }
  function escribirCookie(l) {
    dominios().forEach(function (d) {
      var dom = d ? '; domain=' + d : '';
      if (l === 'es') document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dom;
      else document.cookie = 'googtrans=/es/' + l + '; path=/; max-age=31536000; SameSite=Lax' + dom;
    });
  }

  var actual = leerCookie();

  // ---- El selector ----------------------------------------------------
  function dibujar() {
    // Si el prerender dejó uno dibujado en el HTML, se reemplaza: el del
    // HTML no tiene los clics conectados.
    var viejo = document.getElementById('glpIdioma');
    if (viejo) viejo.parentNode.removeChild(viejo);
    if (!document.getElementById('glpIdiomaCss')) {
    var css = document.createElement('style');
    css.id = 'glpIdiomaCss';
    css.textContent =
      '#glpIdioma{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;gap:2px;padding:3px;' +
      'background:rgba(255,255,255,.96);border:1px solid rgba(15,23,42,.12);border-radius:999px;' +
      'box-shadow:0 2px 10px rgba(15,23,42,.12);font:600 12px/1 Inter,system-ui,sans-serif}' +
      '#glpIdioma button{border:0;background:transparent;color:#475569;padding:7px 10px;border-radius:999px;cursor:pointer;letter-spacing:.03em;font:inherit}' +
      '#glpIdioma button[aria-pressed="true"]{background:#1D3557;color:#fff}' +
      '#glpIdioma button:focus-visible{outline:2px solid #1D3557;outline-offset:1px}' +
      '@media print{#glpIdioma{display:none}}' +
      // Lo que agrega Google arriba (la barra y los globitos) no se muestra:
      // ya está nuestro selector. Y que no corra la página para abajo.
      '.goog-te-banner-frame,body>.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip,' +
      '.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-yAWNEb-L7lbkb{display:none!important}' +
      'body{top:0!important;position:static!important}' +
      '.goog-text-highlight,font font{background:none!important;box-shadow:none!important}';
    document.head.appendChild(css);
    }

    var cont = document.createElement('div');
    cont.id = 'glpIdioma';
    cont.className = 'notranslate';
    cont.setAttribute('translate', 'no');
    cont.setAttribute('role', 'group');
    cont.setAttribute('aria-label', 'Idioma / Language / Idioma');
    Object.keys(IDIOMAS).forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = IDIOMAS[l];
      b.title = TITULO[l];
      b.setAttribute('lang', l);
      b.setAttribute('aria-pressed', l === actual ? 'true' : 'false');
      b.onclick = function () {
        if (l === actual) return;
        escribirCookie(l);
        try { localStorage.setItem('glp_idioma', l); } catch (e) {}
        location.reload();
      };
      cont.appendChild(b);
    });
    document.body.appendChild(cont);
  }

  // ---- El traductor (sólo si eligió inglés o portugués) ---------------
  function arreglarReact() {
    var rc = Node.prototype.removeChild, ib = Node.prototype.insertBefore;
    Node.prototype.removeChild = function (hijo) {
      if (hijo && hijo.parentNode !== this) return hijo;
      return rc.apply(this, arguments);
    };
    Node.prototype.insertBefore = function (nuevo, ref) {
      if (ref && ref.parentNode !== this) return this.appendChild(nuevo);
      return ib.apply(this, arguments);
    };
  }
  // Las marcas no se traducen: Google convierte «Gestor La Plata» en
  // «La Plata Manager» o «Gerente do La Plata». Se marcan con translate="no"
  // antes de que llegue el traductor, y otra vez cada vez que React dibuja
  // algo nuevo (al pasar de una página a otra de la web).
  var MARCAS = /(gestor\s+la\s+plata|tr[aá]mites\s+registrales\s+pba|habilitaciones\s+la\s+plata)/i;
  function marcarNoTraducir(el) {
    el.setAttribute('translate', 'no');
    if ((' ' + el.className + ' ').indexOf(' notranslate ') < 0) el.className = (el.className ? el.className + ' ' : '') + 'notranslate';
  }
  function protegerMarcas(raiz) {
    raiz = raiz || document.body;
    // 1. Elementos que son la marca entera, aunque venga partida en dos
    //    (el logo: «GESTOR» + <span>LA PLATA</span>).
    var els = raiz.querySelectorAll('a,span,b,strong,div,p,h1,h2,h3,h4,li,button');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length <= 40 && MARCAS.test(t) && t.replace(MARCAS, '').replace(/[\s·|\-–—.,]/g, '').length <= 3) marcarNoTraducir(els[i]);
    }
    // 2. La marca dentro de una frase: se envuelve sólo esas palabras.
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null, false), nodos = [], n;
    while ((n = w.nextNode())) {
      if (MARCAS.test(n.nodeValue) && n.parentNode && !(n.parentNode.closest && n.parentNode.closest('.notranslate,script,style,[translate="no"]'))) nodos.push(n);
    }
    nodos.forEach(function (tn) {
      var partes = tn.nodeValue.split(new RegExp(MARCAS.source, 'gi'));
      if (partes.length < 2) return;
      var frag = document.createDocumentFragment();
      partes.forEach(function (pz) {
        if (!pz) return;
        if (MARCAS.test(pz)) { var sp = document.createElement('span'); sp.textContent = pz; marcarNoTraducir(sp); frag.appendChild(sp); }
        else frag.appendChild(document.createTextNode(pz));
      });
      tn.parentNode.replaceChild(frag, tn);
    });
  }
  function vigilarMarcas() {
    var pendiente = false;
    new MutationObserver(function () {
      if (pendiente) return;
      pendiente = true;
      setTimeout(function () { pendiente = false; protegerMarcas(); }, 60);
    }).observe(document.body, { childList: true, subtree: true });
  }

  // El título de la pestaña: Google también lo traduce y ahí no se puede
  // marcar un pedazo. Si el título traducido perdió la marca, vuelve el
  // original en castellano (la pestaña es lo de menos; la marca, no).
  function protegerTitulo() {
    var tituloEs = MARCAS.test(document.title) ? document.title : '';
    var t = document.querySelector('title');
    if (!t) return;
    new MutationObserver(function () {
      var ahora = document.title;
      if (MARCAS.test(ahora)) tituloEs = ahora;
      else if (tituloEs && ahora !== tituloEs) document.title = tituloEs;
    }).observe(t, { childList: true, characterData: true, subtree: true });
  }

  function cargarTraductor() {
    arreglarReact();
    protegerMarcas();
    vigilarMarcas();
    protegerTitulo();
    document.documentElement.setAttribute('lang', actual);
    var donde = document.createElement('div');
    donde.id = 'glpTraductor';
    donde.style.display = 'none';
    document.body.appendChild(donde);
    window.glpTraductorListo = function () {
      try {
        new window.google.translate.TranslateElement(
          { pageLanguage: 'es', includedLanguages: 'en,pt', autoDisplay: false }, 'glpTraductor');
      } catch (e) {}
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=glpTraductorListo';
    s.async = true;
    document.body.appendChild(s);
  }

  // Si hay algo fijo abajo de todo y a lo ancho (el aviso de cookies), el
  // selector se sube por encima: si no, en el celular tapa el «Aceptar».
  // Se mira qué hay en el borde de abajo de la pantalla, en el medio: así
  // no depende de cómo se llame ese aviso en cada web.
  function acomodar() {
    var yo = document.getElementById('glpIdioma');
    if (!yo || !document.elementsFromPoint) return;
    var alto = 0, vistos = [];
    var pila = document.elementsFromPoint(Math.round(window.innerWidth / 2), window.innerHeight - 4);
    for (var i = 0; i < pila.length; i++) {
      for (var e = pila[i]; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
        if (vistos.indexOf(e) >= 0) break;
        vistos.push(e);
        if (e === yo || yo.contains(e)) break;
        var st = getComputedStyle(e);
        if (st.position === 'fixed' || st.position === 'sticky') {
          var r = e.getBoundingClientRect();
          if (r.width >= window.innerWidth * 0.6 && r.bottom >= window.innerHeight - 2 && r.height < window.innerHeight * 0.6)
            alto = Math.max(alto, window.innerHeight - r.top);
          break;
        }
      }
    }
    yo.style.bottom = (alto ? Math.round(alto) + 10 : 14) + 'px';
  }

  function arrancar() {
    dibujar();
    acomodar();
    window.addEventListener('resize', acomodar);
    document.addEventListener('click', function () { setTimeout(acomodar, 350); }, true);
    // El aviso de cookies aparece un rato después de cargar
    var n = 0, reloj = setInterval(function () { acomodar(); if (++n > 20) clearInterval(reloj); }, 500);
    // El traductor entra cuando React ya terminó de armar la página: si
    // cambia textos antes, React (que «hidrata» el HTML del prerender) no
    // reconoce lo que ve y vuelve a dibujar todo de cero.
    if (actual !== 'es') {
      var ir = function () { setTimeout(cargarTraductor, 600); };
      if (document.readyState === 'complete') ir(); else window.addEventListener('load', ir);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
