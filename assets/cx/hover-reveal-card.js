/* Hover to Reveal Card · uso: <article data-cx="hover-reveal-card"><div>frente</div><div>verso</div></article> */
(function () {
  function preparar(el) {
    var o = el.dataset, f = el.children[0], v = el.children[1]; if (!f || !v) return;
    el.classList.add("cx-hover-reveal-card"); el.tabIndex = 0;
    if (o.corVerso) el.style.setProperty("--cx-hr-cor", o.corVerso); if (o.corTextoVerso) el.style.setProperty("--cx-hr-texto", o.corTextoVerso);
    [f, v].forEach(function (c, k) {
      c.classList.add("cx-hr-camada", k ? "cx-hr-verso" : "cx-hr-frente"); var s = c.querySelector("span"); if (s) s.classList.add("cx-hr-selo");
      if (o.rotulo || o.numero) c.insertAdjacentHTML("beforeend", '<footer class="cx-hr-rodape"><span>' + (o.rotulo || "") + "</span><span>" + (o.numero || "") + "</span></footer>");
    });
    el.addEventListener("click", function () { if (!matchMedia("(hover: hover)").matches) el.classList.toggle("is-aberto"); });
  }
  function iniciar() { document.querySelectorAll('[data-cx="hover-reveal-card"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
