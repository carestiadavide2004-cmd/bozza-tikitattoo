/* TIKITATTOO · contenuti da config.js, sfondo, sipario, stili, galleria, lightbox, modulo WhatsApp, mappa al clic. */
(() => {
  'use strict';
  const C = window.CONFIG, S = C.studio, D = document, H = D.documentElement;
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const MOTO = H.classList.contains('moto');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wa = (t) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
  const SALUTO = 'Ciao Tikitattoo! Vorrei informazioni per un tatuaggio.';
  const artista = (id) => C.artisti.find((a) => a.id === id);

  /* ---------- Contatti ---------- */
  $$('[data-tel]').forEach((a) => { a.href = `tel:${S.telefonoLink}`; a.textContent = S.telefono; });
  $$('[data-ig]').forEach((a) => { a.href = `https://www.instagram.com/${S.instagram}/`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Instagram'; });
  const L = C.legale, daInserire = (v, t) => (v ? esc(v) : `<span class="da-inserire">${t}</span>`);
  $$('[data-legale]').forEach((e) => {
    e.innerHTML = L.ragioneSociale && L.piva ? `${esc(L.ragioneSociale)} · P.IVA ${esc(L.piva)} · ${esc(L.sede)}`
      : `${esc(S.nome)} · <span class="da-inserire">Dati legali da inserire: ragione sociale, P.IVA, sede</span>`;
  });
  $$('[data-l]').forEach((e) => { e.innerHTML = daInserire(L[e.dataset.l], e.textContent); });

  const barra = $('[data-barra]');
  if (barra) barra.innerHTML = `
    <a href="tel:${S.telefonoLink}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.500 1.500 0 0 1-1.600 1.500A16 16 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z"/></svg>Chiama</a>
    <a href="${esc(wa(SALUTO))}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="${$('#consulenza') ? '' : 'index.html'}#consulenza">Consulenza</a>`;

  /* ---------- Menu del telefono ---------- */
  const menu = $('[data-menu]'), bMenu = $('[data-menu-apri]'), testata = $('[data-testata]');
  if (menu && bMenu) {
    const apri = (si) => { menu.hidden = !si; bMenu.setAttribute('aria-expanded', si); H.style.overflow = si ? 'hidden' : ''; stato(); };
    bMenu.addEventListener('click', () => apri(menu.hidden));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) apri(false); });
    D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { apri(false); bMenu.focus(); } });
    matchMedia('(min-width: 1181px)').addEventListener('change', () => { if (!menu.hidden) apri(false); });
  }

  /* ---------- Testata e barra: compaiono dopo la prima schermata ---------- */
  const hero = $('[data-hero]');
  function stato() {
    if (!hero) return;
    const oltre = scrollY > innerHeight * .62, menuAperto = menu && !menu.hidden;
    testata.classList.toggle('is-piena', scrollY > innerHeight * .17 || menuAperto);
    barra.classList.toggle('is-nascosta', !oltre || menuAperto);
  }
  if (hero) { let att = false; addEventListener('scroll', () => { if (!att) { att = true; requestAnimationFrame(() => { att = false; stato(); }); } }, { passive: true }); stato(); }
  if (!hero) return; // le altre pagine finiscono qui

  /* ---------- Sfondo fermo: la luce cambia da una sezione all'altra ---------- */
  const fondo = $('.fondo'), LUCI = [['.piede', 5], ['#contatti', 2], ['#domande', 3], ['#consulenza', 1], ['#artisti', 2], ['#lavori', 3], ['#servizi', 2]].map(([s, n]) => [$(s), n]);
  function luce() {
    const meta = innerHeight * .55, qui = LUCI.find(([e]) => e.getBoundingClientRect().top < meta);
    // durante il sipario lo sfondo resta avorio puro: compare quando la storia e' aperta
    const n = String(qui ? qui[1] : MOTO && !hero.classList.contains('is-aperto') ? 0 : 1);
    if (fondo.dataset.luce !== n) fondo.dataset.luce = n;
  }
  { let att = false; addEventListener('scroll', () => { if (!att) { att = true; requestAnimationFrame(() => { att = false; luce(); }); } }, { passive: true }); }

  /* ---------- Foto che si aprono ---------- */
  const occhio = 'IntersectionObserver' in window ? new IntersectionObserver((v) => v.forEach((x) => { if (x.isIntersecting) { $$('.rivela', x.target).forEach((e) => e.classList.add('is-vista')); occhio.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: .1 }) : null;
  const osserva = (r) => $$('.rivela:not(.is-vista)', r).forEach((e) => (occhio ? occhio.observe(e.parentElement) : e.classList.add('is-vista'))); // si osserva il contenitore: una foto tutta ritagliata non risulta mai visibile

  const entrate = $$('.testa > h2, .testa > p, .consulenza__lato > *, .domande > h2, .contatti h2, .recapiti');
  if ('IntersectionObserver' in window) {
    const o3 = new IntersectionObserver((v) => v.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-vista'); o3.unobserve(x.target); } }), { rootMargin: '0px 0px -6% 0px' });
    entrate.forEach((e) => { e.classList.add('entra'); o3.observe(e); });
  }

  /* ---------- Lavori: righe che riempiono la larghezza, foto intere ---------- */
  const mosaico = $('[data-mosaico]'), bAltri = $('[data-altri]'), conta = $('[data-conta]');
  let filtro = 'tutti', tutti = false;
  const src = (l) => `src="assets/img/${l.foto}.webp"${l.piccola ? ` srcset="assets/img/${l.foto}-${l.piccola}.webp ${l.piccola}w, assets/img/${l.foto}.webp ${l.w}w"` : ''}`;
  function righe(lista, W, meta, gap) {
    const n = lista.length, a = lista.map((l) => l.w / l.h), best = Array(n + 1).fill(Infinity), da = Array(n + 1).fill(0); best[0] = 0;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j <= n; j++) {
        const s = a.slice(i, j).reduce((x, y) => x + y, 0), h = (W - gap * (j - i - 1)) / s;
        if (h < meta * .5) break;
        const costo = j === n && h > meta * 1.3 ? .35 : ((h - meta) / meta) ** 2;
        if (best[i] + costo < best[j]) { best[j] = best[i] + costo; da[j] = i; }
      }
    }
    const out = []; for (let j = n; j > 0; j = da[j]) out.unshift(lista.slice(da[j], j));
    return out;
  }
  const galleria = () => C.lavori.filter((l) => !l.soloStile && (filtro === 'tutti' || l.tipi.includes(filtro)));
  function disegna() {
    const W = mosaico.clientWidth, meta = W < 560 ? 236 : W < 1000 ? 250 : 262, tel = W < 560;
    const lista = galleria();
    const soglia = tel ? 8 : W < 1000 ? 9 : 11, limite = !tutti && lista.length > soglia + 1 ? soglia : lista.length, viste = lista.slice(0, limite);
    let k = 0;
    mosaico.innerHTML = righe(viste, W, meta, 6).map((r) => {
      const s = r.reduce((x, l) => x + l.w / l.h, 0), h = (W - 6 * (r.length - 1)) / s, vuoto = h > meta * 1.3 ? (W / (meta * 1.15)) - s : 0;
      return `<div class="mosaico__riga">${r.map((l) => `<button type="button" class="rivela" style="--a:${(l.w / l.h).toFixed(4)};--r:${(k++ % 5) * 70}ms" data-foto="${l.foto}" aria-label="Ingrandisci: ${esc(l.titolo)}"><img ${src(l)} sizes="${Math.round((l.w / l.h) * Math.min(h, meta * 1.15))}px" width="${l.w}" height="${l.h}" alt="${esc(l.titolo)}${l.artista ? `, di ${esc(artista(l.artista).nome)}` : ''}" loading="lazy" decoding="async"></button>`).join('')}${vuoto > .05 ? `<i style="--a:${vuoto.toFixed(4)}"></i>` : ''}</div>`;
    }).join('');
    bAltri.hidden = limite === lista.length;
    conta.textContent = `${lista.length} lavori`;
    osserva(mosaico);
  }
  const boxFiltri = $('[data-filtri]');
  boxFiltri.innerHTML = C.filtri.map(([id, n]) => `<button type="button" data-f="${id}" aria-pressed="${id === filtro}">${esc(n)}</button>`).join('');
  boxFiltri.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b || b.dataset.f === filtro) return;
    filtro = b.dataset.f; tutti = false;
    $$('button', boxFiltri).forEach((x) => x.setAttribute('aria-pressed', x === b));
    if (boxFiltri.scrollWidth > boxFiltri.clientWidth) boxFiltri.scrollTo({ left: b.offsetLeft - 24, behavior: MOTO ? 'smooth' : 'auto' });
    mosaico.classList.add('is-cambio');
    setTimeout(() => { disegna(); mosaico.classList.remove('is-cambio'); aggiorna(); }, MOTO ? 220 : 0);
  });
  bAltri.addEventListener('click', () => { const n = $$('button', mosaico).length; tutti = true; disegna(); $$('button', mosaico).slice(0, n).forEach((b) => b.classList.add('is-vista')); $$('button', mosaico)[n]?.focus({ preventScroll: true }); aggiorna(); });
  mosaico.addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]'); if (!b) return;
    apriLb(galleria(), b.dataset.foto);
  });
  let larghezza = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== larghezza) { larghezza = innerWidth; disegna(); $$('.rivela', mosaico).forEach((e) => e.classList.add('is-vista')); if (vista.open) riempiLavori(); } }); // la tastiera cambia solo l'altezza: non si ricalcola

  /* ---------- Lightbox ---------- */
  const lb = $('[data-lb]'), lbImg = $('[data-lb-img]');
  let serie = [], qui = 0;
  function mostra(i) {
    qui = (i + serie.length) % serie.length; const l = serie[qui];
    lbImg.classList.remove('is-entra'); void lbImg.offsetWidth; lbImg.classList.add('is-entra');
    lbImg.src = `assets/img/${l.foto}.webp`; lbImg.width = l.w; lbImg.height = l.h; lbImg.alt = l.titolo; lbImg.style.setProperty('--w', `${l.w}px`);
    $('[data-lb-titolo]').textContent = l.titolo;
    $('[data-lb-artista]').textContent = l.artista ? artista(l.artista).nome : '';
    $('[data-lb-num]').textContent = `${qui + 1} / ${serie.length}`;
    $('.lb__comandi').style.visibility = serie.length > 1 ? '' : 'hidden';
  }
  function apriLb(s, foto) { serie = s; mostra(Math.max(0, s.findIndex((l) => l.foto === foto))); lb.showModal(); H.style.overflow = 'hidden'; }
  lb.addEventListener('close', () => { if (vista.open) { if (history.state?.lb) history.back(); } else H.style.overflow = ''; });
  $('[data-lb-chiudi]').addEventListener('click', () => lb.close());
  $('[data-lb-prec]').addEventListener('click', () => mostra(qui - 1));
  $('[data-lb-succ]').addEventListener('click', () => mostra(qui + 1));
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') mostra(qui - 1); if (e.key === 'ArrowRight') mostra(qui + 1); });
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') lb.close(); });
  let tx = null;
  lb.addEventListener('touchstart', (e) => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (tx === null || serie.length < 2) return; const d = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(d) > 46) mostra(qui + (d < 0 ? 1 : -1)); }, { passive: true });

  /* ---------- Stili: 9 riquadri, ognuno si apre in una vista a tutto schermo ---------- */
  const griglia = $('[data-stili]'), vista = $('[data-vista]'), palco = $('[data-vista-palco]'), vLavori = $('[data-vista-lavori]');
  const lavoro = (f) => C.lavori.find((l) => l.foto === f), nomeFoto = (l) => `${l.titolo}${l.artista ? `, di ${artista(l.artista).nome}` : ''}`;
  griglia.innerHTML = C.stili.map((s, i) => { const l = lavoro(s.copertina); return `<button type="button" class="stile" data-stile="${s.id}" aria-haspopup="dialog"><span class="stile__foto rivela" style="--r:${(i % 3) * 80}ms"><img ${src(l)} sizes="240px" width="${l.w}" height="${l.h}" style="object-position:${s.pos}" alt="" loading="lazy" decoding="async"></span><span class="stile__nome"><span>${esc(s.nome)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span></button>`; }).join('')
    + '<p class="stili__dubbio">Non sai quale scegliere? <a class="link" href="#consulenza">Parlane con noi</a></p>';
  let stile = null, vai = false;
  const riquadro = () => $(`[data-stile="${stile.id}"] img`, griglia), testaFoto = () => $(`[data-foto="${stile.copertina}"] img`, palco);
  const foto = (l, sizes, extra = '') => `<button type="button" data-foto="${l.foto}" style="--a:${(l.w / l.h).toFixed(4)}" aria-label="Ingrandisci: ${esc(nomeFoto(l))}"><img ${src(l)} sizes="${sizes}" width="${l.w}" height="${l.h}" alt="${esc(nomeFoto(l))}" decoding="async">${extra}</button>`;
  // larghezza massima di una riga: nessuna foto supera la sua misura vera
  const tetto = (r, alto) => { const h = Math.min(alto, ...r.map((l) => l.h)); return Math.floor(h * r.reduce((x, l) => x + l.w / l.h, 0) + 6 * (r.length - 1)); };
  function riempiLavori() {
    vLavori.hidden = !stile.altri.length; // prima si mostra, poi si misura
    const lista = stile.altri.map(lavoro), W = vLavori.clientWidth - parseFloat(getComputedStyle(vLavori).paddingLeft) * 2, tel = W < 560;
    vLavori.innerHTML = ''; if (!lista.length) return;
    vLavori.innerHTML = righe(lista, W, tel ? 250 : 430, 6).map((r) => `<div class="vista__riga" style="max-width:${tetto(r, tel ? 520 : 600)}px">${r.map((l) => foto(l, `${Math.round(Math.min(l.w, (W * l.w / l.h) / r.reduce((x, y) => x + y.w / y.h, 0)))}px`)).join('')}</div>`).join('');
  }
  function riempi() {
    const t = stile.testa.map(lavoro), s = t.reduce((x, l) => x + l.w / l.h, 0);
    vista.classList.toggle('vista--sola', !stile.altri.length);
    $('[data-vista-nome]').textContent = stile.nome; $('[data-vista-frase]').textContent = stile.frase;
    palco.innerHTML = `<div class="vista__riga" style="--s:${s.toFixed(4)};--max:${tetto(t, 9999)}px">${t.map((l, i) => foto(l, '(min-width: 900px) 40vw, 90vw', stile.segni ? `<span class="segno">${stile.segni[i]}</span>` : '')).join('')}</div>`;
  }
  // stesso movimento senza View Transitions: la foto parte dal riquadro e arriva in testata
  function daRiquadro(img, box) {
    const a = box.getBoundingClientRect(), b = img.getBoundingClientRect(), k = Math.max(a.width / b.width, a.height / b.height), [px, py] = stile.pos.split(' ').map((v) => parseFloat(v) / 100);
    const ox = (a.width - b.width * k) * px, oy = (a.height - b.height * k) * py;
    return { transformOrigin: '0 0', transform: `translate(${a.left + ox - b.left}px, ${a.top + oy - b.top}px) scale(${k})`, clipPath: `inset(${-oy / k}px ${b.width - (a.width - ox) / k}px ${b.height - (a.height - oy) / k}px ${-ox / k}px)` };
  }
  const FERMA = { transformOrigin: '0 0', transform: 'none', clipPath: 'inset(0px 0px 0px 0px)' }, CURVA = { duration: 560, easing: 'cubic-bezier(.22,.7,.2,1)' };
  const inVista = (e) => { const r = e.getBoundingClientRect(); return r.bottom > 60 && r.top < innerHeight; };
  let anim = Promise.resolve();
  async function passa(cambia, prima, dopo, morbido) {
    if (!morbido || !D.startViewTransition) return cambia();
    const p = prima(); if (p) p.style.viewTransitionName = 'stile-foto';
    const vt = D.startViewTransition(async () => { if (p) p.style.viewTransitionName = ''; await cambia(); const d = p && dopo(); if (d) d.style.viewTransitionName = 'stile-foto'; });
    try { await vt.finished; } catch { /* transizione saltata: la vista e' comunque al suo posto */ }
    [riquadro(), testaFoto()].forEach((e) => { if (e) e.style.viewTransitionName = ''; });
  }
  async function apriStile(id, morbido) {
    stile = C.stili.find((s) => s.id === id); if (!stile || vista.open) return;
    riempi();
    const mostraVista = async () => {
      vista.showModal(); H.style.overflow = 'hidden'; vista.scrollTop = 0; riempiLavori(); $('[data-vista-nome]').focus({ preventScroll: true });
      await Promise.race([testaFoto().decode().catch(() => {}), new Promise((r) => setTimeout(r, 300))]);
    };
    await passa(mostraVista, riquadro, testaFoto, morbido);
    if (morbido && !D.startViewTransition && vista.animate) {
      vista.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
      await testaFoto().animate([daRiquadro(testaFoto(), riquadro()), FERMA], CURVA).finished;
    }
  }
  async function chiudiStile(morbido) {
    const y = scrollY, dopo = vai; vai = false;
    const nascondi = () => {
      vista.close(); H.style.overflow = ''; history.scrollRestoration = 'auto';
      if (dopo) { $('#consulenza-titolo').focus({ preventScroll: true }); $('#consulenza').scrollIntoView({ behavior: 'instant' }); luce(); }
      else { if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: 'instant' }); $(`[data-stile="${stile.id}"]`).focus({ preventScroll: true }); }
    };
    const vola = !dopo && inVista(testaFoto()) && inVista(riquadro());
    if (morbido && !D.startViewTransition && vista.animate) {
      if (vola) testaFoto().animate([FERMA, daRiquadro(testaFoto(), riquadro())], { ...CURVA, duration: 460, fill: 'forwards' });
      await vista.animate([{ opacity: 1 }, { opacity: 1, offset: vola ? .55 : 0 }, { opacity: 0 }], { duration: vola ? 460 : 240, fill: 'forwards' }).finished;
      nascondi(); vista.getAnimations().forEach((a) => a.cancel()); return;
    }
    await passa(nascondi, () => (vola ? testaFoto() : null), riquadro, morbido);
  }
  const coda = (f) => { anim = anim.then(f, f); };
  griglia.addEventListener('click', (e) => {
    const b = e.target.closest('[data-stile]'); if (!b || vista.open || history.state?.stile) return;
    history.scrollRestoration = 'manual'; // la posizione la rimettiamo noi alla chiusura
    history.pushState({ stile: b.dataset.stile }, ''); coda(() => apriStile(b.dataset.stile, MOTO));
  });
  // ogni chiusura passa dalla cronologia: pulsante, Esc, Indietro e swipe fanno la stessa cosa
  let inUscita = false;
  const esci = () => { if (inUscita || !history.state?.stile) return; inUscita = true; history.go(history.state.lb ? -2 : -1); };
  if (history.state?.stile) history.replaceState(null, '');
  addEventListener('popstate', (e) => {
    const s = e.state || {}, morbido = MOTO && !e.hasUAVisualTransition; inUscita = false;
    if (lb.open && !s.lb) lb.close();
    if (s.stile) coda(() => apriStile(s.stile, morbido)); else coda(() => (vista.open ? chiudiStile(morbido) : null));
  });
  vista.addEventListener('cancel', (e) => { if (e.target === vista) { e.preventDefault(); esci(); } });
  vista.addEventListener('close', (e) => { if (e.target === vista && history.state?.stile) { H.style.overflow = ''; esci(); } });
  $('[data-vista-chiudi]').addEventListener('click', esci);
  $('[data-vista-consulenza]').addEventListener('click', (e) => { e.preventDefault(); F.stile.value = stile.nome; vai = true; esci(); });
  vista.addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]'); if (!b) return;
    history.pushState({ stile: stile.id, lb: 1 }, ''); apriLb([...stile.testa, ...stile.altri].map(lavoro), b.dataset.foto);
  });

  /* ---------- Artisti ---------- */
  $('[data-artisti]').innerHTML = C.artisti.map((a, i) => {
    const suoi = C.lavori.filter((l) => l.artista === a.id), l = suoi.find((x) => x.foto === a.foto), nome = a.nome.split(' ')[0];
    return `<article class="artista"><div class="artista__foto rivela" style="--r:${i * 90}ms"><button type="button" data-suoi="${a.id}" aria-label="Guarda i lavori di ${esc(a.nome)}"><img ${src(l)} sizes="(min-width: 900px) 30vw, 200px" width="${l.w}" height="${l.h}" alt="${esc(a.alt)}" loading="lazy" decoding="async"><span class="segno">${suoi.length > 1 ? `${suoi.length} lavori` : '1 lavoro'}</span></button></div>
      <div><h3>${esc(a.nome)}</h3>${a.stile ? `<p>${esc(a.stile)}</p>` : ''}
      <a class="link" href="#consulenza" data-scegli="${a.id}" aria-label="Chiedi una consulenza a ${esc(nome)}">Chiedi una consulenza</a></div></article>`;
  }).join('');
  $('[data-artisti]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-suoi]'), s = e.target.closest('[data-scegli]');
    if (b) { const id = b.dataset.suoi; apriLb(C.lavori.filter((l) => l.artista === id), artista(id).foto); }
    if (s) { const r = $(`[name="artista"][value="${artista(s.dataset.scegli).nome}"]`); if (r) r.checked = true; }
  });

  /* ---------- Modulo: prepara il messaggio, non salva nulla ---------- */
  const F = $('[data-modulo]'), M = C.modulo;
  const pill = (nome, voci, tipo = 'radio', prima = -1) => voci.map((v, i) => { const [val, eti] = Array.isArray(v) ? v : [v, v]; return `<label><input type="${tipo}" name="${nome}" value="${esc(val)}"${i === prima ? ' checked' : ''}><span>${esc(eti)}</span></label>`; }).join('');
  F.innerHTML = `
    <fieldset class="campo largo"><legend>Con chi vorresti parlare?</legend><div class="scelte">${pill('artista', [['', 'Consigliatemi voi'], ...C.artisti.map((a) => [a.nome, a.nome.split(' ')[0]])], 'radio', 0)}</div></fieldset>
    <div class="campo largo"><label for="m-stile">Che lavoro hai in mente?</label><select id="m-stile" name="stile"><option value="">Non lo so ancora</option>${C.stili.map((s) => `<option>${esc(s.nome)}</option>`).join('')}</select></div>
    <div class="campo"><label for="m-zona">Zona del corpo</label><select id="m-zona" name="zona"><option value="">Scegli</option>${M.zone.map((z) => `<option>${esc(z)}</option>`).join('')}</select></div>
    <div class="campo"><label for="m-misura">Misura indicativa</label><select id="m-misura" name="misura"><option value="">Scegli</option>${M.misure.map((z) => `<option>${esc(z)}</option>`).join('')}</select></div>
    <div class="campo largo" data-c="idea"><label for="m-idea">La tua idea</label><textarea id="m-idea" name="idea" rows="3" maxlength="500" placeholder="Per esempio: una peonia sull’avambraccio, solo linee"></textarea></div>
    <div class="campo intero"><label for="m-quando">Quando preferiresti venire?</label><input id="m-quando" name="quando" type="text" autocomplete="off" maxlength="120" placeholder="Per esempio: di pomeriggio"></div>
    <div class="campo intero" data-c="nome"><label for="m-nome">Il tuo nome</label><input id="m-nome" name="nome" type="text" autocomplete="given-name" maxlength="60"></div>
    <div class="largo"><button class="btn btn--pieno" type="submit">Prepara il messaggio su WhatsApp</button></div>
    <div class="largo"><p class="nota">Non scrivere qui informazioni sulla tua salute: se servono, se ne parla di persona.</p>
    <p class="nota">I dati inviati servono solo per rispondere alla tua richiesta. <a href="privacy.html">Leggi l’informativa privacy</a>.</p></div>`;
  function messaggio() {
    const d = new FormData(F), v = (k) => String(d.get(k) || '').trim();
    return [`Ciao Tikitattoo! Sono ${v('nome')} e vorrei una consulenza.`, '',
      `Artista: ${v('artista') || 'consigliatemi voi'}`, `Stile: ${v('stile') || 'da decidere insieme'}`,
      v('zona') && `Zona: ${v('zona')}`, v('misura') && `Misura: ${v('misura')}`, `Idea: ${v('idea')}`,
      v('quando') && `Quando: ${v('quando')}`].filter((r, i) => r || i === 1).join('\n');
  }
  const errore = (k, t) => {
    const c = $(`[data-c="${k}"]`, F), f = $('input, textarea', c); c.classList.toggle('is-errore', !!t); let e = $('.errore', c);
    if (!t) { e?.remove(); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); return null; }
    if (!e) { e = D.createElement('p'); e.className = 'errore'; e.id = `e-${k}`; c.append(e); }
    e.textContent = t; f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', e.id); return f;
  };
  F.addEventListener('submit', (e) => {
    e.preventDefault();
    const male = [errore('idea', F.idea.value.trim() ? '' : 'Scrivi almeno due parole sulla tua idea.'), errore('nome', F.nome.value.trim() ? '' : 'Scrivi il tuo nome, così sappiamo a chi rispondere.')].filter(Boolean);
    if (male.length) { male[0].focus(); return; }
    const a = D.createElement('a'); a.href = wa(messaggio()); a.target = '_blank'; a.rel = 'noopener'; a.click();
  });
  F.addEventListener('input', (e) => { const c = e.target.closest('.is-errore'); if (c && e.target.value.trim()) errore(c.dataset.c, ''); });

  /* ---------- Domande ---------- */
  $('[data-domande]').innerHTML = C.domande.map(([q, r], i) => `<details name="domande"${i === 0 ? ' open' : ''}><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(r)}</p></details>`).join('');

  /* ---------- Contatti e mappa (solo al clic) ---------- */
  const dove = `${S.nome}, ${S.via}, ${S.cap} ${S.citta}`, gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dove)}`;
  $('[data-recapiti]').innerHTML = [
    ['Indirizzo', `${esc(S.via)}<br>${esc(S.cap)} ${esc(S.citta)}`],
    ['Telefono', `<a href="tel:${S.telefonoLink}">${esc(S.telefono)}</a>`],
    ['WhatsApp', `<a href="${esc(wa(SALUTO))}" target="_blank" rel="noopener">Scrivici un messaggio</a>`],
    ['Instagram', `<a href="https://www.instagram.com/${esc(S.instagram)}/" target="_blank" rel="noopener">@${esc(S.instagram)}</a>`],
    ['Orari', daInserire(S.orari, 'Da confermare con lo studio')]
  ].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
  const mappa = $('[data-mappa]');
  mappa.innerHTML = `<strong>${esc(S.via)}</strong><span>${esc(S.cap)} ${esc(S.citta)}</span><button type="button" class="btn">Mostra la mappa</button><p class="nota">Caricando la mappa, Google riceverà alcuni dati di navigazione.</p><a class="link" href="${esc(gmaps)}" target="_blank" rel="noopener">Apri in Google Maps</a>`;
  $('button', mappa).addEventListener('click', () => {
    const f = D.createElement('iframe'); f.title = `Mappa: ${S.via}, ${S.citta}`; f.referrerPolicy = 'no-referrer'; f.src = `https://www.google.com/maps?q=${encodeURIComponent(`${S.via}, ${S.cap} ${S.citta}`)}&output=embed`; mappa.append(f);
  });

  /* ---------- Mandala: sipario in apertura, metà in chiusura ---------- */
  const sipario = $('[data-sipario]'), mandala = $('.mandala', sipario), chiusura = $('[data-chiusura]');
  const copia = mandala.cloneNode(true); $('defs', copia).remove();
  $('.mandala', chiusura).innerHTML = copia.innerHTML;
  if (occhio) { const o2 = new IntersectionObserver((v) => { if (v[0].isIntersecting) { chiusura.classList.add('is-vista'); o2.disconnect(); } }, { threshold: .3 }); o2.observe(chiusura); } else chiusura.classList.add('is-vista');
  let aggiorna = () => {};
  if (MOTO && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
    const telo = (l, m) => { const t = D.createElement('div'); t.className = `telo telo--${l}`; t.append(m); return t; };
    const sx = telo('sx', mandala), dx = telo('dx', copia); sipario.append(sx, dx); sipario.style.overflow = 'visible';
    // misure intere: la giunzione dei due teli resta invisibile
    const misura = () => { hero.style.removeProperty('--m'); const m = Math.round(sx.firstChild.offsetWidth / 2) * 2; hero.style.setProperty('--m', `${m}px`); sipario.style.setProperty('--meta', `${Math.floor(sipario.clientWidth / 2)}px`); };
    misura(); let largo = innerWidth; addEventListener('resize', () => { if (innerWidth !== largo) { largo = innerWidth; misura(); } });
    const est = $$('.mandala__est', sipario), int = $$('.mandala__int', sipario), t = $$('[data-storia-t]'), corsa = () => $('.palco').offsetHeight;
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-apertura]', start: 'top top', end: () => `+=${corsa()}`, scrub: .35, invalidateOnRefresh: true, onUpdate: (s) => { hero.classList.toggle('is-aperto', s.progress > .97); luce(); } } })
      .to(est, { rotation: 26, duration: 1 }, 0).to(int, { rotation: -18, duration: 1 }, 0)
      .fromTo('[data-hero-testo]', { opacity: 1, y: 0 }, { opacity: 0, y: -26, duration: .2 }, .02)
      .fromTo('[data-hero-azioni]', { opacity: 1 }, { opacity: 0, duration: .14 }, .02)
      .fromTo('[data-storia]', { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, .015)
      .to(sx, { xPercent: -102, duration: .78, ease: 'power1.inOut' }, .16).to(dx, { xPercent: 102, duration: .78, ease: 'power1.inOut' }, .16)
      .fromTo('[data-storia-foto]', { scale: 1.22 }, { scale: 1, duration: .84 }, .16)
      .fromTo(t, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .36, stagger: .1, ease: 'power1.out' }, .4);
    gsap.fromTo('[data-fondo]', { scaleX: .93 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#lavori', start: 'top bottom', end: 'top 50%', scrub: true } });
    const giro = { ease: 'none', scrollTrigger: { trigger: chiusura, start: 'top bottom', end: 'bottom bottom', scrub: .35 } };
    gsap.fromTo($('.mandala__est', chiusura), { rotation: -24 }, { rotation: 0, ...giro }); gsap.fromTo($('.mandala__int', chiusura), { rotation: 18 }, { rotation: 0, ...giro, scrollTrigger: { ...giro.scrollTrigger } });
    gsap.fromTo('.fondo__mandala', { rotation: 0 }, { rotation: 46, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .8 } });
    aggiorna = () => ScrollTrigger.refresh();
  } else H.classList.remove('moto');

  disegna(); osserva(D); luce();
  H.classList.add('pronto');
})();
