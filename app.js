/* ============================================================
   BRENNO GURGEL · mídia kit · configuração
   Para atualizar: troque só os dados abaixo.
   ============================================================ */
const CONFIG = {
  email: "djbrennogurgel@hotmail.com",
  agencia: "https://www.instagram.com/myhouseagency/",
  presskit: "https://drive.google.com/drive/folders/1cio_JK8DqlI3gYmbgidWFYTyZxyogm7a?usp=sharing",
  instagram: "https://www.instagram.com/djbrennogurgel/",
  spotify: "https://open.spotify.com/artist/46YStZu1lAVRHHvciHIM7e",
  soundcloud: "https://soundcloud.com/brenno-gurgel",
  youtube: "https://www.youtube.com/@brennogurgeloficial",
  beatport: "https://www.beatport.com/pt/artist/brenno-gurgel/1109021",
  goback: "https://www.beatport.com/pt/release/go-back/7720325",
  gobackCapa: "assets/capas/go-back.webp",
};

/* Spotify · últimos lançamentos (mais novo primeiro). id = código da faixa no link do Spotify */
const SPOTIFY = [
  { faixa: "Go Back (Radio Edit)", artistas: "Brenno Gurgel", selo: "", data: "dez 2026", capa: "go-back", id: "5SclWpLaHtMoTeETKBsRF8" },
  { faixa: "This Is House", artistas: "Brenno Gurgel", selo: "Trancoso Recordings", data: "out 2026", capa: "this-is-house", id: "6hXNPfPgbM7nTB321lBIBe" },
  { faixa: "No Rules", artistas: "Veltron, Brenno Gurgel", selo: "Loop Play Records", data: "set 2026", capa: "no-rules", id: "7e0PnrAC1zK22Zug86fPA5" },
  { faixa: "Chase The Night", artistas: "Veltron, Brenno Gurgel", selo: "", data: "jul 2026", capa: "chase-the-night", id: "3Ia1PBUn7nKCP19LwqCKH0" },
  { faixa: "Dreams", artistas: "Veltron, Brenno Gurgel", selo: "Loop Play Records", data: "jul 2026", capa: "dreams", id: "6rOYvCpvnZWuxUqNv16Eao" },
  { faixa: "Rock With You", artistas: "Brenno Gurgel, Edu Brown", selo: "Loop Play Records", data: "jun 2026", capa: "rock-with-you", id: "7DI2uFrX9LUSSLGtpuvhvR" },
  { faixa: "Summer Lover", artistas: "Brenno Gurgel", selo: "Loop Play Records", data: "mar 2026", capa: "summer-lover-radio-edit", id: "0lIfgl4xCz3KaZEGkJQkcE" },
  { faixa: "Electric Love (Radio VIP Mix)", artistas: "Veltron, Brenno Gurgel", selo: "Loop Play Records", data: "jan 2026", capa: "electric-love-radio-vip-mix", id: "7GTbu0OwBP5cbHvXE181VL" },
  { faixa: "Grooving House", artistas: "Brenno Gurgel, Sidney Brandino, Sagui", selo: "", data: "dez 2025", capa: "grooving-house", id: "2E9fTrqF9mLbjJ5In13Kju" },
];

/* SoundCloud · últimas faixas públicas (mais nova primeiro) */
const SOUNDCLOUD = [
  { faixa: "Short Dick Man", credito: "20 Fingers · Brenno Gurgel Remix", data: "jul 2026", url: "https://soundcloud.com/brenno-gurgel/20-fingers-short-dick-man", capa: "https://i1.sndcdn.com/artworks-GnwPTPZXHaQ4zK3P-k9VmyA-t500x500.png", duracao: "5:02" },
  { faixa: "Show Me Love", credito: "Robin S · Brenno Gurgel Bootleg", data: "jul 2025", url: "https://soundcloud.com/brenno-gurgel/robin-s-show-me-love-brenno", capa: "https://i1.sndcdn.com/artworks-m9H0pyM3Faeb66xQ-a4WylQ-t500x500.jpg", duracao: "7:07" },
  { faixa: "Piano Pop", credito: "Brenno Gurgel", data: "mai 2025", url: "https://soundcloud.com/brenno-gurgel/brenno-gurgel-piano-pop-master", capa: "https://i1.sndcdn.com/artworks-FPTNocbj1PlcNKMf-iI0p7Q-t500x500.png", duracao: "6:04" },
  { faixa: "Lollastheme 2025", credito: "The Shapeshifters · Brenno Gurgel Bootleg", data: "jan 2025", url: "https://soundcloud.com/brenno-gurgel/the-shapeshifters-lollastheme", capa: "https://i1.sndcdn.com/artworks-pdVjsEYESsv7SA65-JUIGsA-t500x500.png", duracao: "6:08" },
];

/* Vídeos curtos (arquivos em assets/videos) */
const CLIPES = [
  { titulo: "Na cabine", src: "v1-curto" },
  { titulo: "Ao vivo · bar", src: "v2-bar" },
  { titulo: "B2B · pista cheia", src: "v3-sd-b2b" },
  { titulo: "Laser e pista", src: "v4-sd-pista" },
];

/* Play House BR · episódios com o Brenno no line (id do YouTube) */
const PLAYHOUSE = [
  { ep: 55, convidado: "Benicci", id: "NLKeun-NHDo", duracao: "1h54" },
  { ep: 54, convidado: "Double C", id: "QjhFc_OIg2A", duracao: "2h04" },
  { ep: 53, convidado: "Fe Moraes", id: "uUCK1X0F1e8", duracao: "2h12" },
  { ep: 52, convidado: "Edu Brown", id: "aYlLa0TQBlg", duracao: "2h05" },
  { ep: 51, convidado: "Adriano Biko", id: "Mrgwcnyg2nU", duracao: "2h08" },
  { ep: 49, convidado: "Marcos Freitas", id: "hQkELhoCQyQ", duracao: "1h54" },
  { ep: 48, convidado: "Sidney Brandino", id: "3keZkb3-fm0", duracao: "2h05" },
  { ep: 46, convidado: "Doctor C", id: "ofBYaGpksC0", duracao: "2h04" },
  { ep: 45, convidado: "Alex RDV", id: "dOTxu3sL4qM", duracao: "2h11" },
  { ep: 44, convidado: "Douglas Beat", id: "SkYJOsHXX8w", duracao: "2h07" },
];

/* Clubes e eventos (do mídia kit atual) */
const PALCOS = ["Cafe Hotel Bar", "Highline Bar", "Old 99 · Carat", "Magnólia Pocket Club", "Gioia", "Bar Aurora",
  "Bonita Bar e Cozinha", "Les Deux Magots Brasil", "Telefone Speakeasy", "Urus", "Nômade Bar e Restaurante", "Vila Medí CJ"];

/* Redes */
const REDES = [
  { nome: "Instagram", usuario: "@djbrennogurgel", link: "instagram", cor: "#1248aa", icone: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" class="cheio"/>' },
  { nome: "Spotify", usuario: "Brenno Gurgel", link: "spotify", cor: "#3a72d8", icone: '<circle cx="12" cy="12" r="9"/><path d="M7.5 9.5c3-1 6.5-.7 9 .8M8 12.6c2.5-.7 5.2-.4 7.3.8M8.6 15.4c2-.5 4-.3 5.6.6"/>' },
  { nome: "SoundCloud", usuario: "brenno-gurgel", link: "soundcloud", cor: "#1248aa", icone: '<path d="M3 15v3M6 12v6M9 10v8M12 8v10M12 8a5 5 0 0 1 5 5 3 3 0 0 1 0 5h-5"/>' },
  { nome: "YouTube", usuario: "@brennogurgeloficial", link: "youtube", cor: "#3a72d8", icone: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" class="cheio"/>' },
  { nome: "Beatport", usuario: "brenno-gurgel", link: "beatport", cor: "#1248aa", icone: '<circle cx="12" cy="14" r="5.5"/><path d="M12 3v5.5"/>' },
  { nome: "Presskit", usuario: "Fotos, logos e vídeos", link: "presskit", cor: "#3a72d8", destaque: true, icone: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10v6m-3-3 3 3 3-3"/>' },
];

/* ============================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Links */
const linkDe = (t) => (t === "email" ? `mailto:${CONFIG.email}?subject=${encodeURIComponent("Booking · Brenno Gurgel")}` : CONFIG[t] || null);
const textoDe = { email: () => CONFIG.email, agencia: () => "@myhouseagency" };
function aplicarLinks(raiz = document) {
  $$("[data-link]", raiz).forEach((a) => {
    const url = linkDe(a.dataset.link);
    if (url) a.href = url;
    if (a.dataset.texto && textoDe[a.dataset.texto]) a.textContent = textoDe[a.dataset.texto]();
  });
}

/* Letreiro de clubes (duplicado para o loop contínuo) */
const pista = PALCOS.map((p) => `<span>${p}</span><i aria-hidden="true">/</i>`).join("");
$("#letreiro").innerHTML = `<div>${pista}</div><div aria-hidden="true">${pista}</div>`;

/* Spotify: capas no coverflow + player da faixa em foco */
const capas = $("#spotify-capas");
capas.innerHTML = SPOTIFY.map((s) =>
  `<img data-item src="assets/capas/${s.capa}.webp" alt="${s.faixa}" data-texto="${s.data}" loading="lazy">`).join("");
const spIframe = $("#spotify-iframe"), spInfo = $("#spotify-info");
let spTimer = null, spAtual = -1;
function spotifyEm(i) {
  if (i === spAtual) return; spAtual = i;
  const s = SPOTIFY[i];
  spInfo.innerHTML = `<b>${s.faixa}</b><span>${s.artistas}</span><span>${[s.selo, s.data].filter(Boolean).join(" · ")}</span>`;
  clearTimeout(spTimer);
  spTimer = setTimeout(() => { spIframe.src = `https://open.spotify.com/embed/track/${s.id}?utm_source=generator&theme=0`; }, 350);
}
capas.addEventListener("cx-slide", (e) => spotifyEm(e.detail.indice), true); // o evento nasce num filho e não borbulha
spotifyEm(0);

/* SoundCloud: lista + player da faixa escolhida */
const scIframe = $("#sc-iframe");
const scSrc = (url, auto) => `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%231248aa&auto_play=${auto}&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`;
$("#sc-lista").innerHTML = SOUNDCLOUD.map((t, i) => `
  <li>
    <button type="button" class="sc-faixa${i === 0 ? " ativa" : ""}" data-i="${i}" aria-pressed="${i === 0}">
      <span class="sc-num mono">${String(i + 1).padStart(2, "0")}</span>
      <img src="${t.capa}" alt="" loading="lazy" width="64" height="64">
      <span class="sc-txt"><b>${t.faixa}</b><span>${t.credito}</span></span>
      <span class="sc-meta mono">${t.data}<br>${t.duracao}</span>
      <span class="sc-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
    </button>
  </li>`).join("");
scIframe.src = scSrc(SOUNDCLOUD[0].url, false);
$$(".sc-faixa").forEach((b) => b.addEventListener("click", () => {
  $$(".sc-faixa").forEach((x) => { x.classList.remove("ativa"); x.setAttribute("aria-pressed", "false"); });
  b.classList.add("ativa"); b.setAttribute("aria-pressed", "true");
  scIframe.src = scSrc(SOUNDCLOUD[+b.dataset.i].url, true);
}));

/* Vídeos curtos */
$("#videos-clipes").innerHTML = CLIPES.map((v) =>
  `<video data-item src="assets/videos/${v.src}.mp4" poster="assets/videos/${v.src}.jpg" title="${v.titulo}" playsinline muted loop preload="metadata"></video>`).join("");

/* Play House: trilho de episódios; o clique abre o vídeo no modal */
const ph = $("#playhouse");
ph.innerHTML = PLAYHOUSE.map((p) => `
  <button type="button" class="ph-card" data-yt="${p.id}" aria-label="Assistir Play House episódio ${p.ep}">
    <span class="ph-thumb"><img src="https://i.ytimg.com/vi/${p.id}/hq720.jpg" alt="" loading="lazy"><span class="ph-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><span class="ph-dur mono">${p.duracao}</span></span>
    <span class="ph-ep mono">EP ${p.ep}</span>
    <span class="ph-nome">Brenno Gurgel <em>&amp;</em> ${p.convidado}</span>
  </button>`).join("");
$$("[data-rolar]").forEach((b) => b.addEventListener("click", () =>
  ph.scrollBy({ left: +b.dataset.rolar * ph.clientWidth * 0.8, behavior: "smooth" })));

const modal = $("#modal"), modalVideo = $("#modal-video");
let focoAntes = null;
function abrirModal(id) {
  focoAntes = document.activeElement;
  modalVideo.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Play House no YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  modal.hidden = false; document.body.classList.add("travado");
  $(".modal-fechar").focus();
}
function fecharModal() {
  modal.hidden = true; modalVideo.innerHTML = ""; document.body.classList.remove("travado");
  if (focoAntes) focoAntes.focus();
}
$$(".ph-card").forEach((c) => c.addEventListener("click", () => abrirModal(c.dataset.yt)));
$(".modal-fechar").addEventListener("click", fecharModal);
modal.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) fecharModal(); });

/* Redes */
$("#redes-grade").innerHTML = REDES.map((r, i) => `
  <a data-card data-cor="${r.cor}" class="rede${r.destaque ? " rede--destaque" : ""}" data-link="${r.link}" href="#" target="_blank" rel="noopener">
    <span class="rede-num mono">${String(i + 1).padStart(2, "0")}</span>
    <svg class="rede-icone" viewBox="0 0 24 24" aria-hidden="true">${r.icone}</svg>
    <span class="rede-nome">${r.nome}</span>
    <span class="rede-user mono">${r.usuario}</span>
    <span class="rede-seta" aria-hidden="true">↗</span>
  </a>`).join("");

aplicarLinks();
if (CONFIG.gobackCapa) $("#goback-capa").innerHTML = `<img src="${CONFIG.gobackCapa}" alt="" loading="lazy">`;

/* Release: copiar texto */
const btnCopiar = $("#copiar-release");
btnCopiar.addEventListener("click", async () => {
  const bio = $$(".release-bio p").map((p) => p.textContent.trim()).join("\n\n");
  const texto = `BRENNO GURGEL · Release\n\n${bio}\n\nPassagens: ${PALCOS.join(", ")}.\n\nBooking: ${CONFIG.email} · Agência: @myhouseagency\nPresskit: ${CONFIG.presskit}`;
  try { await navigator.clipboard.writeText(texto); }
  catch {
    const ta = Object.assign(document.createElement("textarea"), { value: texto });
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
  }
  const rot = $("span", btnCopiar);
  btnCopiar.classList.add("ok"); rot.textContent = "Release copiado";
  setTimeout(() => { btnCopiar.classList.remove("ok"); rot.textContent = "Copiar release"; }, 2400);
});

/* Cabeçalho ao rolar */
const topo = $("#topo");
const aoRolar = () => topo.classList.toggle("rolado", scrollY > 40);
addEventListener("scroll", aoRolar, { passive: true }); aoRolar();

/* Menu mobile */
const btnMenu = $(".topo-menu");
btnMenu.addEventListener("click", () => {
  const aberto = topo.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
  btnMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
$$("#menu a").forEach((a) => a.addEventListener("click", () => {
  topo.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", false);
}));

/* Entradas discretas */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
$$(".revela").forEach((el) => io.observe(el));

/* Menu ativo */
const links = $$("#menu a");
$$("main section[id]").forEach((s) => new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((l) => l.classList.toggle("ativo", l.hash === "#" + s.id));
}), { rootMargin: "-45% 0px -50% 0px" }).observe(s));

$("#ano").textContent = new Date().getFullYear();

/* Release: no toque, alterna entre o pontilhado e a foto original */
const fotoRel = $(".release-foto");
if (matchMedia("(hover: none)").matches) $("figcaption", fotoRel).textContent = "Toque · foto original";
fotoRel.addEventListener("click", () => fotoRel.classList.toggle("real"));

/* Números: contam do zero quando aparecem */
const fmt = (n, el) => (el.dataset.milhar ? n.toLocaleString("pt-BR") : String(n)) + (el.dataset.sufixo || "");
const ioNum = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  ioNum.unobserve(e.target);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.target, ate = +el.dataset.ate, t0 = performance.now(), dur = 1600;
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / dur), q = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(ate * q), el);
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}), { threshold: 0.4 });
$$(".conta").forEach((el) => ioNum.observe(el));
