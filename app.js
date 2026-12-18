(function () {
  const cfg = window.INVITACION || {};
  const $ = (id) => document.getElementById(id);

  /* Respaldo SVG */
  const svgBarn = `<svg viewBox="0 0 160 130"><path d="M16 58L80 14l64 44v62H16z" fill="#c93226" stroke="#7d1c14" stroke-width="4" stroke-linejoin="round"/><path d="M10 62L80 10l70 52" fill="none" stroke="#fff7e8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="66" width="56" height="54" fill="#9b2319" stroke="#fff7e8" stroke-width="4"/><path d="M52 66l56 54M108 66L52 120" stroke="#fff7e8" stroke-width="4"/><rect x="68" y="34" width="24" height="18" fill="#5e3a1e" stroke="#fff7e8" stroke-width="3"/></svg>`;
  const svgCaballo = `<svg viewBox="0 0 110 115"><rect x="34" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><rect x="66" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><ellipse cx="52" cy="66" rx="28" ry="20" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5"/><path d="M68 54l16-24 16 8-12 24z" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="88" cy="36" r="2.8" fill="#2d241e"/></svg>`;
  const svgChanchita = `<svg viewBox="0 0 100 90"><rect x="30" y="66" width="9" height="18" rx="4" fill="#f497a9" stroke="#b85a6f" stroke-width="2.5"/><rect x="60" y="66" width="9" height="18" rx="4" fill="#f497a9" stroke="#b85a6f" stroke-width="2.5"/><ellipse cx="50" cy="52" rx="30" ry="23" fill="#ffb6c1" stroke="#b85a6f" stroke-width="3"/><circle cx="64" cy="43" r="2.8" fill="#3a2410"/></svg>`;
  const svgBartolito = `<svg viewBox="0 0 100 104"><ellipse cx="48" cy="66" rx="24" ry="18" fill="#e8742a" stroke="#9e4716" stroke-width="2.5"/><circle cx="64" cy="42" r="16" fill="#fff7e6" stroke="#c99a3c" stroke-width="2.5"/><path d="M56 26c0-8 8-8 8 0 0-8 8-8 8 0" fill="#d63a2a"/><polygon points="78,41 90,45 78,49" fill="#f5a623"/><circle cx="69" cy="40" r="2.5" fill="#2d241e"/></svg>`;
  const svgPeriquito = `<svg viewBox="0 0 70 74"><ellipse cx="35" cy="42" rx="16" ry="20" fill="#55c96b" stroke="#2d8a3e" stroke-width="2.5"/><circle cx="38" cy="22" r="11" fill="#ffe24d" stroke="#c49a12" stroke-width="2.5"/><circle cx="41" cy="20" r="2" fill="#2d241e"/></svg>`;
  const svgVacaLola = `<svg viewBox="0 0 90 90"><ellipse cx="45" cy="50" rx="26" ry="18" fill="#fff" stroke="#4f3a2c" stroke-width="2.5"/><circle cx="38" cy="48" r="6" fill="#38291f"/><circle cx="66" cy="34" r="12" fill="#fff" stroke="#4f3a2c" stroke-width="2.5"/></svg>`;
  const svgPatito = `<svg viewBox="0 0 70 74"><ellipse cx="34" cy="46" rx="18" ry="14" fill="#ffe047" stroke="#c79b12" stroke-width="2.5"/><circle cx="46" cy="28" r="11" fill="#ffe047" stroke="#c79b12" stroke-width="2.5"/></svg>`;
  const svgFinalGroup = `<svg viewBox="0 0 340 160"><ellipse cx="170" cy="144" rx="135" ry="10" fill="#5fb53d" opacity=".45"/><circle cx="170" cy="82" r="44" fill="#ffe9b8"/></svg>`;

  function mountArt(el, fallbackSvg, pngPath, altText) {
    if (!el) return;
    if (pngPath) {
      el.innerHTML = `<img src="${pngPath}" alt="${altText || ""}" onerror="this.outerHTML='${fallbackSvg.replace(/'/g, "\\'")}'">`;
    } else {
      el.innerHTML = fallbackSvg;
    }
  }

  const art = cfg.animalesImg || {};
  mountArt($("artBarn"), svgBarn, art.granero || "assets/img/granero.jpeg", "Granero");
  mountArt($("artBarnWhere"), svgBarn, art.granero || "assets/img/granero.jpeg", "Granero");

  mountArt($("slotCaballo"), svgCaballo, art.caballo || "assets/img/caballo.png", "Caballo");
  mountArt($("slotChanchita"), svgChanchita, art.chanchita || "assets/img/chanchita.png", "Chanchita");
  mountArt($("slotBartolito"), svgBartolito, art.bartolito || "assets/img/bartolito.png", "Bartolito");
  mountArt($("slotPeriquito"), svgPeriquito, art.periquito || "assets/img/periquito.png", "Periquito");
  mountArt($("slotVacaLola"), svgVacaLola, art.vacaLola || "assets/img/vaca-lola.png", "La vaca Lola");
  mountArt($("slotPatito"), svgPatito, art.patito || "assets/img/patito.png", "Patito");

  mountArt($("giftBartolito"), svgBartolito, art.bartolito || "assets/img/bartolito.png", "Bartolito");
  mountArt($("finalGroupBox"), svgFinalGroup, art.personajesFinal || "assets/img/personajes-final.png", "Personajes de la granja");

  /* Carga directa de fotos (portada y contador independientes) */
  const nombre = cfg.nombre || "Valentina";
  $("heroName").textContent = nombre.toUpperCase();
  $("galleryName").textContent = nombre;
  document.title = `${cfg.tituloPortada || "Mi Cumpleaños"} - ${nombre}`;

  const fotoPortada = cfg.fotoPortada || "assets/img/valentina11.jpeg";
  const fotoContador = cfg.fotoContador || "assets/img/valentina2.jpeg";
  $("heroValImg").src = fotoPortada;
  $("mainPhoto").src = fotoContador;

  const fotos = Array.isArray(cfg.fotos) && cfg.fotos.length
    ? cfg.fotos
    : [{ src: "assets/img/valentina1.jpeg", leyenda: "Mi primer añito" }];

  /* Formatear fecha y hora */
  let eventDate = new Date(cfg.fechaISO);
  if (Number.isNaN(eventDate.getTime())) {
    eventDate = new Date("2026-12-19T15:30:00-04:00");
  }
  const tz = cfg.zonaHoraria || "America/La_Paz";
  const fechaTexto = cfg.fechaLarga || eventDate.toLocaleDateString("es-BO", { day: "numeric", month: "long", timeZone: tz });
  const horaTexto = cfg.horaTexto || eventDate.toLocaleTimeString("es-BO", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz });

  $("heroDate").textContent = fechaTexto;
  $("heroTime").textContent = horaTexto;

  if (Array.isArray(cfg.mensaje) && cfg.mensaje.length) {
    $("customMsg").innerHTML = cfg.mensaje.map((linea) => `<p>${linea}</p>`).join("");
  }

  if (cfg.mimo) {
    $("giftCopy").textContent = cfg.mimo;
  }

  const lugar = cfg.lugar || {};
  const direccionCompleta = [lugar.nombre, lugar.direccion, lugar.referencia].filter(Boolean).join(", ");
  if (direccionCompleta) {
    $("addrText").textContent = direccionCompleta;
  }

  const mapHref = lugar.mapsUrl || "https://maps.app.goo.gl/nvbgNZUmu26zcaGbA";
  $("mapBtn").href = mapHref;
  if (lugar.textoBoton) $("mapBtn").textContent = lugar.textoBoton;

  /* Galería de fotos interactivas */
  const track = $("extraPhotosTrack");
  fotos.forEach((f, idx) => {
    const card = document.createElement("div");
    card.className = "extra-card";
    const lbl = f.leyenda || `Foto ${idx + 1}`;
    card.innerHTML = `
      <img src="${f.src}" alt="${lbl}" loading="lazy" onerror="this.src='${fotoContador}'">
      <span>${lbl}</span>
    `;
    card.addEventListener("click", () => {
      openLightbox(f.src, lbl);
    });
    track.appendChild(card);
  });

  /* FUNCIONALIDAD DE LIGHTBOX / VER FOTOS COMPLETAS */
  const lightbox = $("lightbox");
  const lightboxImg = $("lightboxImg");
  const lightboxCaption = $("lightboxCaption");
  const lightboxClose = $("lightboxClose");

  function closeLightbox() {
    lightbox.setAttribute("hidden", "");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.removeAttribute("src");
  }

  function openLightbox(src, caption) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || "";
    lightbox.removeAttribute("hidden");
    lightbox.setAttribute("aria-hidden", "false");
  }

  closeLightbox();

  $("heroValImg").addEventListener("click", () => openLightbox(fotoPortada, nombre));
  $("mainPhoto").addEventListener("click", () => openLightbox(fotoContador, nombre));
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-content")) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hasAttribute("hidden")) {
      closeLightbox();
    }
  });

  /* Cuenta regresiva */
  function tickCountdown() {
    const diff = eventDate.getTime() - Date.now();
    if (diff <= 0) {
      $("cdDays").textContent = "00";
      $("cdHours").textContent = "00";
      $("cdMins").textContent = "00";
      $("cdSecs").textContent = "00";
      $("cdStatus").textContent = "¡Hoy es el día! 🎉";
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    $("cdDays").textContent = String(d).padStart(2, "0");
    $("cdHours").textContent = String(h).padStart(2, "0");
    $("cdMins").textContent = String(m).padStart(2, "0");
    $("cdSecs").textContent = String(s).padStart(2, "0");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* Audio de Bartolito */
  const audioCfg = cfg.cancion || {};
  const audio = $("bgAudio");
  const notice = $("audioNotice");

  $("plTitle").textContent = audioCfg.titulo || "Bartolito el Gallo";
  audio.src = audioCfg.archivo || "assets/audio/bartolito.mp3";
  audio.loop = audioCfg.repetir !== false;
  audio.volume = typeof audioCfg.volumenInicial === "number" ? audioCfg.volumenInicial : 0.7;

  let manualPause = false;
  let noticeTimer;

  function showNotice(msg) {
    clearTimeout(noticeTimer);
    notice.textContent = msg;
    notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 4200);
  }

  function syncPlayerUI() {
    const playing = !audio.paused;
    $("plPlay").textContent = playing ? "❚❚" : "▶";
    $("plSub").textContent = playing ? "Sonando ♪" : "Toca para reproducir";
  }

  function detachUnlockListeners() {
    window.removeEventListener("touchstart", unlockAudio);
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("click", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
    $("invScroll").removeEventListener("scroll", unlockAudio);
  }

  function tryPlay(showErrorIfBlocked = false) {
    const promise = audio.play();
    if (!promise || typeof promise.then !== "function") {
      syncPlayerUI();
      return;
    }
    promise.then(() => {
      syncPlayerUI();
      detachUnlockListeners();
    }).catch(() => {
      syncPlayerUI();
      if (showErrorIfBlocked) {
        showNotice(audioCfg.avisoSinArchivo || "No se pudo reproducir assets/audio/bartolito.mp3");
      }
    });
  }

  function unlockAudio() {
    if (!manualPause && audio.paused) {
      tryPlay(false);
    }
  }

  audio.addEventListener("play", () => {
    syncPlayerUI();
    detachUnlockListeners();
  });
  audio.addEventListener("pause", syncPlayerUI);
  audio.addEventListener("error", () => {
    syncPlayerUI();
    showNotice(audioCfg.avisoSinArchivo || "¡Ups! No se pudo reproducir la canción");
  });

  tryPlay(false);

  window.addEventListener("touchstart", unlockAudio, { passive: true });
  window.addEventListener("pointerdown", unlockAudio, { passive: true });
  window.addEventListener("click", unlockAudio, { passive: true });
  window.addEventListener("keydown", unlockAudio, { passive: true });
  $("invScroll").addEventListener("scroll", unlockAudio, { passive: true });

  $("plPlay").addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      manualPause = false;
      tryPlay(true);
    } else {
      manualPause = true;
      audio.pause();
      syncPlayerUI();
    }
  });

  $("plMute").addEventListener("click", (e) => {
    e.stopPropagation();
    audio.muted = !audio.muted;
    $("plMute").textContent = audio.muted ? "🔇" : "🔊";
  });
})();
