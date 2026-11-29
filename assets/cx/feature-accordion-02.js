/* Feature Accordion 02
   Uso:
   <div data-cx="feature-accordion-02" data-auto="5">
     <div data-item data-imagem="assets/img/1.webp" data-alt="..." data-cor="#1773e0" data-tag="Descobrir">
       <h3>Foresight</h3><p>Texto curto.</p>
     </div>
     ...
   </div>
   data-cor (no item) pinta o painel; a cor do texto (claro/escuro) é escolhida sozinha pelo contraste.
   Opções: data-auto (segundos; 0 = só setas/pontos; padrão 5), data-inicial (0). */
(function () {
  var poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function claridade(cor, el) {
    var v = /^var\((--[\w-]+)\)$/.exec(cor.trim()); if (v) cor = getComputedStyle(el).getPropertyValue(v[1]).trim();
    var c = document.createElement("canvas").getContext("2d"); c.fillStyle = cor; var f = c.fillStyle;
    if (f[0] !== "#") return .5;
    return (parseInt(f.substr(1, 2), 16) * .299 + parseInt(f.substr(3, 2), 16) * .587 + parseInt(f.substr(5, 2), 16) * .114) / 255;
  }
  function preparar(el) {
    var o = el.dataset, auto = o.auto === undefined ? 5 : parseFloat(o.auto) || 0;
    el.classList.add("cx-feature-accordion-02");
    el.setAttribute("role", "region"); el.setAttribute("aria-roledescription", "carrossel");
    if (auto) el.style.setProperty("--cx-fa2-tempo", auto + "s");
    var dados = Array.from(el.querySelectorAll(":scope > [data-item]")).map(function (f, i) {
      var h = f.querySelector("h1,h2,h3,h4,h5,h6");
      return { t: h ? h.innerHTML : "", txt: h ? h.textContent : "", corpo: Array.from(f.children).filter(function (c) { return c !== h; }).map(function (c) { return c.outerHTML; }).join(""),
        img: f.dataset.imagem || "", alt: f.dataset.alt || "", cor: f.dataset.cor || "var(--acento)", tag: f.dataset.tag || "" };
    });
    var N = dados.length;
    el.innerHTML = '<div class="cx-fa2-painel"><span class="cx-fa2-numero" aria-hidden="true"></span><span class="cx-fa2-total" aria-hidden="true">/ ' + String(N).padStart(2, "0") +
      '</span><span class="cx-fa2-marca" aria-hidden="true"></span><div class="cx-fa2-texto" aria-live="polite"></div>' +
      '<div class="cx-fa2-setas"><button type="button" aria-label="Anterior">←</button><button type="button" aria-label="Próximo">→</button></div></div>' +
      '<div class="cx-fa2-midia"><div class="cx-fa2-pontos"></div></div>';
    var painel = el.querySelector(".cx-fa2-painel"), num = el.querySelector(".cx-fa2-numero"), marca = el.querySelector(".cx-fa2-marca");
    var texto = el.querySelector(".cx-fa2-texto"), midia = el.querySelector(".cx-fa2-midia"), pontos = el.querySelector(".cx-fa2-pontos");
    var imgs = dados.map(function (d, i) {
      var im = document.createElement("img"); im.src = d.img; im.alt = d.alt; im.decoding = "async"; midia.insertBefore(im, pontos);
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Ir para " + (i + 1)); b.innerHTML = "<i></i>"; pontos.appendChild(b);
      return im;
    });
    var atual = -1, timer = null, pausado = false;
    function anima(n) { n.classList.remove("cx-fa2-anim"); void n.offsetWidth; n.classList.add("cx-fa2-anim"); }
    function ir(i) {
      i = (i + N) % N; if (i === atual) return;
      var ant = atual; atual = i; var d = dados[i];
      el.style.setProperty("--cx-fa2-cor", d.cor);
      el.style.setProperty("--cx-fa2-tinta", claridade(d.cor, el) > .6 ? "#141414" : "#ffffff");
      num.textContent = String(i + 1).padStart(2, "0");
      marca.textContent = d.txt;
      texto.innerHTML = (d.tag ? '<span class="cx-fa2-olho">' + d.tag + "</span>" : "<span></span>") + "<h3>" + d.t + '</h3><div class="cx-fa2-desc">' + d.corpo + "</div>";
      if (!poucoMovimento) { Array.from(texto.children).forEach(anima); anima(num); anima(marca); }
      imgs.forEach(function (im) { im.classList.remove("is-entrando"); });
      imgs.forEach(function (im, k) { if (k !== ant && k !== i) im.classList.remove("is-base"); });
      if (ant < 0 || poucoMovimento) { imgs.forEach(function (im) { im.classList.remove("is-base"); }); imgs[i].classList.add("is-base"); }
      else {
        imgs[ant].classList.add("is-base"); void imgs[i].offsetWidth; imgs[i].classList.add("is-entrando");
        var fim = function () { if (atual !== i) return; imgs.forEach(function (im) { im.classList.remove("is-base"); }); imgs[i].classList.remove("is-entrando"); imgs[i].classList.add("is-base"); };
        imgs[i].addEventListener("animationend", fim, { once: true }); setTimeout(fim, 1100);
      }
      Array.from(pontos.children).forEach(function (b, k) { b.classList.remove("is-ativo"); if (k === i) { void b.offsetWidth; b.classList.add("is-ativo"); } b.setAttribute("aria-current", k === i); });
      relogio();
    }
    function relogio() { clearTimeout(timer); if (auto && !poucoMovimento && !pausado) timer = setTimeout(function () { ir(atual + 1); }, auto * 1000); }
    el.querySelector('[aria-label="Anterior"]').onclick = function () { ir(atual - 1); };
    el.querySelector('[aria-label="Próximo"]').onclick = function () { ir(atual + 1); };
    pontos.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) ir(Array.from(pontos.children).indexOf(b)); });
    el.addEventListener("pointerenter", function () { pausado = true; el.classList.add("is-pausado"); clearTimeout(timer); });
    el.addEventListener("pointerleave", function () { pausado = false; el.classList.remove("is-pausado"); relogio(); });
    ir(Math.min(N - 1, parseInt(o.inicial, 10) || 0));
  }
  function iniciar() { document.querySelectorAll('[data-cx="feature-accordion-02"]').forEach(preparar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
