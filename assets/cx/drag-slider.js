/* Drag Slider · uso: <div data-cx="drag-slider"><article data-item>...</article></div> */
(function () {
  var poucoMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lerItens(el) {
    return [].slice.call(el.querySelectorAll(":scope > [data-item]")).map(function (it) {
      var d = it.dataset, t = it.tagName;
      return { el: it, d: d, img: d.imagem || (t === "IMG" ? it.getAttribute("src") : "") || "", video: d.video || (t === "VIDEO" ? it.getAttribute("src") || (it.querySelector("source") || {}).src : "") || "",
        poster: d.poster || it.getAttribute("poster") || "", titulo: d.titulo || it.getAttribute("alt") || "", texto: d.texto || "", link: d.link || it.getAttribute("href") || "" };
    });
  }
  function midia(m, cls) {
    cls = cls ? ' class="' + cls + '"' : "";
    return m.video ? '<video' + cls + ' src="' + m.video + '"' + (m.poster || m.img ? ' poster="' + (m.poster || m.img) + '"' : "") + ' muted loop playsinline preload="metadata"></video>'
      : '<img' + cls + ' src="' + m.img + '" alt="' + (m.titulo || "").replace(/"/g, "&quot;") + '" draggable="false">';
  }
  function num(v, p) { v = parseFloat(v); return isNaN(v) ? p : v; }
  function motor(el, n, aplicar, op) {
    op = op || {};
    var loop = op.loop !== false, pos = op.inicio || 0, alvo = pos, raf = 0, k = op.suave || .12, visivel = true, sobre = false, tAuto = 0;
    var passo = op.passo || function () { return el.clientWidth / 4; };
    function lim(v) { return loop ? v : Math.max(0, Math.min(n - 1, v)); }
    function rel(i, p) { var d = i - (p === undefined ? pos : p); if (loop) { d = ((d % n) + n) % n; if (d > n / 2) d -= n; } return d; }
    function quadro() { raf = 0; var d = alvo - pos; pos = (Math.abs(d) < .0008 || poucoMov) ? alvo : pos + d * k; aplicar(pos, rel); if (pos !== alvo) raf = requestAnimationFrame(quadro); }
    function mexer() { if (poucoMov) quadro(); else if (!raf) raf = requestAnimationFrame(quadro); }
    function atual() { return ((Math.round(alvo) % n) + n) % n; }
    var ultimo = -1;
    function ir(v) { alvo = lim(v); mexer(); var a = atual(); if (a !== ultimo) { ultimo = a; if (op.mudou) op.mudou(a); el.dispatchEvent(new CustomEvent("cx-slide", { detail: { indice: a } })); } agendar(); }
    var api = { rel: rel, atual: atual, ir: ir, prox: function () { ir(Math.round(alvo) + 1); }, ant: function () { ir(Math.round(alvo) - 1); },
      irPara: function (i) { ir(Math.round(alvo) + rel(i, Math.round(alvo))); }, redesenhar: function () { aplicar(pos, rel); }, get pos() { return pos; } };
    if (op.arrastar !== false) {
      var x0 = 0, a0 = 0, ativo = false, moveu = 0, pid = 0;
      el.style.touchAction = op.vertical ? "pan-x" : "pan-y";
      el.addEventListener("pointerdown", function (e) { if (e.button || e.target.closest("button,a,input,[data-sem-arraste]")) return; ativo = true; moveu = 0; pid = e.pointerId; x0 = op.vertical ? e.clientY : e.clientX; a0 = alvo; });
      el.addEventListener("pointermove", function (e) {
        if (!ativo) return; var dx = (op.vertical ? e.clientY : e.clientX) - x0; moveu = Math.max(moveu, Math.abs(dx));
        if (moveu > 6) { if (!el.classList.contains("is-arrastando")) { el.classList.add("is-arrastando"); try { el.setPointerCapture(pid); } catch (_) {} } alvo = lim(a0 - dx / passo() * (op.forca || 1)); mexer(); }
      });
      var soltar = function () { if (!ativo) return; ativo = false; el.classList.remove("is-arrastando"); if (moveu > 6) ir(Math.round(alvo)); };
      el.addEventListener("pointerup", soltar); el.addEventListener("pointercancel", soltar);
      el.addEventListener("click", function (e) { if (moveu > 6) { e.preventDefault(); e.stopPropagation(); moveu = 0; } }, true);
    }
    if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
    el.addEventListener("keydown", function (e) {
      var a = op.vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
      if (e.key === a[0]) { e.preventDefault(); api.ant(); } else if (e.key === a[1]) { e.preventDefault(); api.prox(); }
    });
    if (op.roda) {
      var acum = 0, trava = 0;
      el.addEventListener("wheel", function (e) {
        var d = op.roda === "horizontal" ? e.deltaX : (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
        if (!d || (op.roda === "horizontal" && Math.abs(e.deltaX) < Math.abs(e.deltaY))) return;
        var proximo = Math.round(alvo) + (d > 0 ? 1 : -1); if (!loop && (proximo < 0 || proximo > n - 1)) return;
        e.preventDefault(); acum += d; var agora = Date.now();
        if (Math.abs(acum) > 30 && agora - trava > 380) { trava = agora; acum = 0; ir(proximo); }
      }, { passive: false });
    }
    function agendar() {
      clearTimeout(tAuto); if (!op.auto || poucoMov || !visivel || sobre || document.hidden) return;
      tAuto = setTimeout(function () { if (!loop && Math.round(alvo) >= n - 1) ir(0); else api.prox(); }, op.auto);
    }
    if (op.auto) {
      if (op.pausar !== false) { el.addEventListener("pointerenter", function () { sobre = true; agendar(); }); el.addEventListener("pointerleave", function () { sobre = false; agendar(); }); }
      document.addEventListener("visibilitychange", agendar);
    }
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; el.classList.toggle("is-visivel", visivel); agendar(); }, { threshold: .2 }).observe(el);
    aplicar(pos, rel); ultimo = atual(); if (op.mudou) op.mudou(ultimo);
    return api;
  }

  function preparar(el) {
    var o = el.dataset, itens = [].slice.call(el.querySelectorAll(":scope > [data-item]")), x = 0, v = 0, arr = false, x0 = 0, xa = 0, ult = 0, tUlt = 0, moveu = 0, raf = 0;
    el.classList.add("cx-drs"); el.style.setProperty("--cx-drs-gap", num(o.espaco, 20) + "px"); if (o.margem) el.style.setProperty("--cx-drs-m", o.margem + "px");
    if (o.corCursor) el.style.setProperty("--cx-drs-cc", o.corCursor); if (o.corTexto) el.style.setProperty("--cx-drs-ct", o.corTexto);
    var trilho = document.createElement("div"); trilho.className = "cx-drs-trilho"; itens.forEach(function (it) { it.classList.add("cx-drs-item"); trilho.appendChild(it); }); el.appendChild(trilho);
    var cur = null; if (o.cursor !== "nao" && matchMedia("(hover: hover)").matches) { cur = document.createElement("div"); cur.className = "cx-drs-cursor"; cur.setAttribute("aria-hidden", "true"); cur.innerHTML = "<span>‹</span><span>" + (o.texto || "Arraste") + "</span><span>›</span>"; el.appendChild(cur); el.classList.add("tem-cursor"); }
    function min() { return Math.min(0, el.clientWidth - trilho.scrollWidth); }
    function por() { trilho.style.transform = "translateX(" + x.toFixed(1) + "px)"; }
    function quadro() {
      raf = 0; if (arr) return; var mn = min();
      if (x > 0 || x < mn) { var alvo = x > 0 ? 0 : mn; x += (alvo - x) * .18; v = 0; if (Math.abs(alvo - x) < .5) x = alvo; }
      else { x += v; v *= .94; if (x > 0 || x < mn) v *= .5; }
      por(); if (Math.abs(v) > .1 || x > 0.5 || x < mn - .5) raf = requestAnimationFrame(quadro);
    }
    el.addEventListener("pointerdown", function (e) { if (e.button || e.pointerType === "touch") return; arr = true; moveu = 0; x0 = e.clientX; xa = x; ult = e.clientX; tUlt = performance.now(); v = 0; el.classList.add("is-arrastando"); });
    addEventListener("pointermove", function (e) {
      if (cur) { var r = el.getBoundingClientRect(); cur.style.transform = "translate(" + (e.clientX - r.left) + "px," + (e.clientY - r.top) + "px)"; }
      if (!arr) return; var dx = e.clientX - x0; moveu = Math.max(moveu, Math.abs(dx)); var mn = min(); x = xa + dx; if (x > 0) x *= .35; else if (x < mn) x = mn + (x - mn) * .35;
      var t = performance.now(); v = (e.clientX - ult) / Math.max(1, t - tUlt) * 16; ult = e.clientX; tUlt = t; por();
    });
    addEventListener("pointerup", function () { if (!arr) return; arr = false; el.classList.remove("is-arrastando"); if (poucoMov) v = 0; if (!raf) raf = requestAnimationFrame(quadro); });
    el.addEventListener("click", function (e) { if (moveu > 6) { e.preventDefault(); e.stopPropagation(); moveu = 0; } }, true);
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    el.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); x = Math.max(min(), Math.min(0, x - e.deltaX)); por(); }, { passive: false });
    if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
    el.addEventListener("keydown", function (e) { var p = el.clientWidth * .6; if (e.key === "ArrowRight") v = -p * .06; else if (e.key === "ArrowLeft") v = p * .06; else return; e.preventDefault(); if (!raf) raf = requestAnimationFrame(quadro); });
    el.addEventListener("pointerenter", function () { el.classList.add("is-sobre"); }); el.addEventListener("pointerleave", function () { el.classList.remove("is-sobre"); });
    addEventListener("resize", function () { x = Math.max(min(), Math.min(0, x)); por(); });
  }
  function iniciar() { document.querySelectorAll('[data-cx="drag-slider"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
