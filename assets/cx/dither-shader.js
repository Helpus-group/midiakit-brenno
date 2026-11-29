/* Dither Shader
   Uso: <div data-cx="dither-shader" data-src="assets/img/foto.webp" style="height:24rem"></div>
        (o tamanho vem do site; a foto cobre a área como object-fit: cover)
   Opções: data-grade (2: tamanho do "pixel" em px), data-modo (bayer|ruido|difusao),
           data-cores (duas-cores|original), data-cor1 (escuro, padrão --fundo), data-cor2 (claro, padrão --texto),
           data-limiar (0.5), data-inverter (sim|nao), data-animado (sim|nao), data-velocidade (0.02),
           data-alt (texto alternativo da foto). */
(function () {
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return (v + .5) / 16; });
  var poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rgb(cor, el) {
    var v = /^var\((--[\w-]+)\)$/.exec(cor.trim());
    if (v) cor = getComputedStyle(el).getPropertyValue(v[1]).trim() || "#000";
    var c = document.createElement("canvas").getContext("2d");
    c.fillStyle = cor; var f = c.fillStyle;
    if (f[0] === "#") return [parseInt(f.substr(1, 2), 16), parseInt(f.substr(3, 2), 16), parseInt(f.substr(5, 2), 16)];
    var m = f.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2]] : [0, 0, 0];
  }

  function preparar(el) {
    el.classList.add("cx-dither-shader");
    var o = el.dataset;
    var grade = Math.max(1, parseFloat(o.grade) || 2), modo = o.modo || "bayer", original = o.cores === "original";
    var limiar = isNaN(parseFloat(o.limiar)) ? .5 : parseFloat(o.limiar), inverter = o.inverter === "sim";
    var animado = o.animado === "sim" && !poucoMovimento, vel = parseFloat(o.velocidade) || .02;
    if (o.alt) { el.setAttribute("role", "img"); el.setAttribute("aria-label", o.alt); }

    var tela = document.createElement("canvas"), ctx = tela.getContext("2d", { willReadFrequently: true });
    el.appendChild(tela);
    var img = new Image(); img.crossOrigin = "anonymous"; img.decoding = "async";
    var w = 0, h = 0, base = null, t = 0, visivel = false, rodando = false, c1, c2;

    function cores() {
      var cs = getComputedStyle(el);
      c1 = rgb(o.cor1 || cs.getPropertyValue("--fundo").trim() || "#000", el);
      c2 = rgb(o.cor2 || cs.getPropertyValue("--texto").trim() || "#f5f5f5", el);
    }
    function medir() {
      if (!img.naturalWidth) return;
      w = Math.max(1, Math.round(el.clientWidth / grade)); h = Math.max(1, Math.round(el.clientHeight / grade));
      tela.width = w; tela.height = h;
      // desenha a foto em "cover" na resolução da grade e guarda os pixels
      var esc = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      var dw = img.naturalWidth * esc, dh = img.naturalHeight * esc;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      try { base = ctx.getImageData(0, 0, w, h); } catch (e) { base = null; console.warn("Dither: a imagem precisa ser do mesmo site ou permitir CORS."); return; }
      cores(); desenhar();
    }
    function desenhar() {
      if (!base) return;
      var src = base.data, out = ctx.createImageData(w, h), d = out.data;
      var lum = new Float32Array(w * h), i, x, y;
      for (i = 0; i < w * h; i++) {
        var l = (src[i * 4] * .299 + src[i * 4 + 1] * .587 + src[i * 4 + 2] * .114) / 255;
        lum[i] = inverter ? 1 - l : l;
      }
      var desloc = animado ? Math.sin(t) * .12 : 0;
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x;
        var v = lum[i], lim;
        if (modo === "ruido") lim = Math.random();
        else if (modo === "difusao") lim = limiar;
        else lim = BAYER[(y & 3) * 4 + ((x + (animado ? Math.floor(t * 4) : 0)) & 3)];
        lim += (modo === "difusao" ? 0 : limiar - .5) + desloc;
        var on = v > lim ? 1 : 0;
        if (modo === "difusao") {
          var err = v - on;
          if (x + 1 < w) lum[i + 1] += err * 7 / 16;
          if (y + 1 < h) {
            if (x > 0) lum[i + w - 1] += err * 3 / 16;
            lum[i + w] += err * 5 / 16;
            if (x + 1 < w) lum[i + w + 1] += err / 16;
          }
        }
        var p = i * 4;
        if (original) {
          d[p] = on ? src[p] : c1[0]; d[p + 1] = on ? src[p + 1] : c1[1]; d[p + 2] = on ? src[p + 2] : c1[2];
        } else {
          var c = on ? c2 : c1; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2];
        }
        d[p + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
    }
    function laco() {
      if (!visivel || document.hidden) { rodando = false; return; }
      t += vel * 6; if ((t * 100 | 0) % 50 === 0) cores();
      desenhar(); requestAnimationFrame(laco);
    }
    function ligar() { if (animado && visivel && !rodando) { rodando = true; requestAnimationFrame(laco); } }

    img.onload = medir;
    img.src = o.src;
    var tt; new ResizeObserver(function () { clearTimeout(tt); tt = setTimeout(medir, 150); }).observe(el);
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; if (visivel && !animado) { cores(); desenhar(); } ligar(); }).observe(el);
    document.addEventListener("visibilitychange", ligar);
  }

  function iniciar() { document.querySelectorAll('[data-cx="dither-shader"]').forEach(preparar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
