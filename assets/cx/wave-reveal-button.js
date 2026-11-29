/* Wave Reveal Button · uso: <a data-cx="wave-reveal-button" href="#">Texto</a> */
(function () {
  var IC = {"seta": "M5 12h14M13 6l6 6-6 6"};
  function svg(n, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (IC[n] || IC[Object.keys(IC)[0]]) + '"/></svg>'; }
  function preparar(el) {
    var o = el.dataset, st = el.style; el.classList.add("cx-wave-reveal-button");
    if (o.cor) st.setProperty("--cx-wr-fundo", o.cor); if (o.corTexto) st.setProperty("--cx-wr-texto", o.corTexto);
    if (o.corOnda) st.setProperty("--cx-wr-onda", o.corOnda); if (o.corTextoHover) st.setProperty("--cx-wr-texto-hover", o.corTextoHover);
    el.innerHTML = '<span class="cx-wr-onda" aria-hidden="true"><svg viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M0 12 Q25 0 50 12 T100 12 T150 12 T200 12 V100 H0Z"/></svg></span>' +
      '<span class="cx-wr-rotulo">' + el.innerHTML + '</span><span class="cx-wr-setas" aria-hidden="true">' + svg("seta") + svg("seta") + "</span>";
  }
  function iniciar() { document.querySelectorAll('[data-cx="wave-reveal-button"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
