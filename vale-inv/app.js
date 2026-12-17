(function () {
  const cfg = window.INVITACION || {};
  const $ = (id) => document.getElementById(id);

  /* Respaldo SVG por si aún no pusiste el PNG en assets/img/ */
  const svgBarn = `<svg viewBox="0 0 160 130"><path d="M16 58L80 14l64 44v62H16z" fill="#c93226" stroke="#7d1c14" stroke-width="4" stroke-linejoin="round"/><path d="M10 62L80 10l70 52" fill="none" stroke="#fff7e8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="66" width="56" height="54" fill="#9b2319" stroke="#fff7e8" stroke-width="4"/><path d="M52 66l56 54M108 66L52 120" stroke="#fff7e8" stroke-width="4"/><rect x="68" y="34" width="24" height="18" fill="#5e3a1e" stroke="#fff7e8" stroke-width="3"/></svg>`;
  const svgTree = `<svg viewBox="0 0 120 155"><rect x="48" y="84" width="24" height="62" rx="6" fill="#a97852" stroke="#6b462a" stroke-width="3"/><circle cx="60" cy="60" r="36" fill="#68b842" stroke="#3f8222" stroke-width="3"/><circle cx="34" cy="72" r="22" fill="#78c850" stroke="#3f8222" stroke-width="3"/><circle cx="86" cy="72" r="22" fill="#78c850" stroke="#3f8222" stroke-width="3"/></svg>`;
  const svgCaballo = `<svg viewBox="0 0 110 115"><rect x="34" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><rect x="66" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><ellipse cx="52" cy="66" rx="28" ry="20" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5"/><path d="M68 54l16-24 16 8-12 24z" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5" stroke-linejoin="round"/><path d="M66 28l-8 26" stroke="#6b4b3a" stroke-width="7" stroke-linecap="round"/><circle cx="88" cy="36" r="2.8" fill="#2d241e"/></svg>`;
  const svgChanchita = `<svg viewBox="0 0 100 90"><rect x="30" y="66" width="9" height="18" rx="4" fill="#f497a9" stroke="#b85a6f" stroke-width="2.5"/><rect x="60" y="66" width="9" height="18" rx="4" fill="#f497a9" stroke="#b85a6f" stroke-width="2.5"/><ellipse cx="50" cy="52" rx="30" ry="23" fill="#ffb6c1" stroke="#b85a6f" stroke-width="3"/><ellipse cx="76" cy="52" rx="9" ry="7" fill="#ff94a8" stroke="#b85a6f" stroke-width="2.5"/><circle cx="73" cy="52" r="1.8" fill="#8a3548"/><circle cx="79" cy="52" r="1.8" fill="#8a3548"/><circle cx="64" cy="43" r="2.8" fill="#3a2410"/></svg>`;
  const svgBartolito = `<svg viewBox="0 0 100 104"><path d="M26 74L10 46l22 10z" fill="#2aa9a0" stroke="#1a7570" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="48" cy="66" rx="24" ry="18" fill="#e8742a" stroke="#9e4716" stroke-width="2.5"/><circle cx="64" cy="42" r="16" fill="#fff7e6" stroke="#c99a3c" stroke-width="2.5"/><path d="M56 26c0-8 8-8 8 0 0-8 8-8 8 0 0-8 8-8 8 0" fill="#d63a2a"/><polygon points="78,41 90,45 78,49" fill="#f5a623"/><circle cx="69" cy="40" r="2.5" fill="#2d241e"/></svg>`;
  const svgPeriquito = `<svg viewBox="0 0 70 74"><ellipse cx="35" cy="42" rx="16" ry="20" fill="#55c96b" stroke="#2d8a3e" stroke-width="2.5"/><circle cx="38" cy="22" r="11" fill="#ffe24d" stroke="#c49a12" stroke-width="2.5"/><polygon points="48,22 57,25 48,28" fill="#f59a2c"/><circle cx="41" cy="20" r="2" fill="#2d241e"/></svg>`;
  const svgVacaLola = `<svg viewBox="0 0 90 90"><rect x="26" y="64" width="8" height="18" rx="3" fill="#4f3a2c"/><rect x="56" y="64" width="8" height="18" rx="3" fill="#4f3a2c"/><ellipse cx="45" cy="50" rx="26" ry="18" fill="#fff" stroke="#4f3a2c" stroke-width="2.5"/><circle cx="38" cy="48" r="6" fill="#38291f"/><circle cx="54" cy="53" r="5" fill="#38291f"/><circle cx="66" cy="34" r="12" fill="#fff" stroke="#4f3a2c" stroke-width="2.5"/><circle cx="70" cy="32" r="2.2" fill="#2d241e"/></svg>`;
  const svgPatito = `<svg viewBox="0 0 70 74"><ellipse cx="34" cy="46" rx="18" ry="14" fill="#ffe047" stroke="#c79b12" stroke-width="2.5"/><circle cx="46" cy="28" r="11" fill="#ffe047" stroke="#c79b12" stroke-width="2.5"/><polygon points="56,28 65,31 56,34" fill="#f58a2c"/><circle cx="49" cy="26" r="2" fill="#2d241e"/></svg>`;
  const svgSunMini = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#ffd43b" stroke="#d49b13" stroke-width="2"/><path d="M20 3v5M20 32v5M3 20h5M32 20h5" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  const svgFinalGroup = `<svg viewBox="0 0 340 160"><ellipse cx="170" cy="144" rx="135" ry="10" fill="#5fb53d" opacity=".45"/><g transform="translate(45,35)"><rect x="24" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><rect x="56" y="76" width="9" height="30" rx="4" fill="#9c7a66"/><ellipse cx="42" cy="66" rx="28" ry="20" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5"/><path d="M58 54l16-24 16 8-12 24z" fill="#c8a895" stroke="#7d5e4d" stroke-width="2.5"/><circle cx="78" cy="36" r="2.8" fill="#2d241e"/></g><g transform="translate(185,48)"><ellipse cx="48" cy="66" rx="24" ry="18" fill="#e8742a" stroke="#9e4716" stroke-width="2.5"/><circle cx="64" cy="42" r="16" fill="#fff7e6" stroke="#c99a3c" stroke-width="2.5"/><path d="M56 26c0-8 8-8 8 0 0-8 8-8 8 0" fill="#d63a2a"/><polygon points="78,41 90,45 78,49" fill="#f5a623"/><circle cx="69" cy="40" r="2.5" fill="#2d241e"/></g></svg>`;

  function mountArt(el, fallbackSvg, pngPath, altText) {
    if (!el) return;
    el.innerHTML = fallbackSvg;
    if (!pngPath) return;
    const probe = new Image();
    probe.onload = () => {
      el.innerHTML = `<img src="${pngPath}" alt="${altText || ""}">`;
    };
    probe.src = pngPath;
  }

  const art = cfg.animalesImg || {};

  /* Escenario y 6 personajes de portada */
  mountArt($("artBarn"), svgBarn, art.granero || "assets/img/granero.png", "Granero");
  mountArt($("artBarnWhere"), svgBarn, art.granero || "assets/img/granero.png", "Granero");
  mountArt($("artTree"), svgTree, art.arbol || "assets/img/arbol.png", "Árbol");

  mountArt($("slotCaballo"), svgCaballo, art.caballo || "assets/img/caballo.png", "Caballo");
  mountArt($("slotChanchita"), svgChanchita, art.chanchita || art.cerdita || "assets/img/chanchita.png", "Chanchita");
  mountArt($("slotBartolito"), svgBartolito, art.bartolito || "assets/img/bartolito.png", "Bartolito");
  mountArt($("slotPeriquito"), svgPeriquito, art.periquito || "assets/img/periquito.png", "Periquito");
  mountArt($("slotVacaLola"), svgVacaLola, art.vacaLola || art.vaca || "assets/img/vaca-lola.png", "La vaca Lola");
  mountArt($("slotPatito"), svgPatito, art.patito || "assets/img/patito.png", "Patito");

  /* Mini íconos del saludo */
  mountArt($("miniPig"), svgChanchita, art.chanchita || art.cerdita || "assets/img/chanchita.png", "Chanchita");
  mountArt($("miniSun"), svgSunMini, art.sol || "assets/img/sol.png", "Sol");

  /* Regalito: oveja reemplazada por Bartolito */
  mountArt($("giftBartolito"), svgBartolito, art.bartolito || "assets/img/bartolito.png", "Bartolito");

  /* Final: una sola imagen PNG de los personajes */
  mountArt($("finalGroupBox"), svgFinalGroup, art.personajesFinal || "assets/img/personajes-final.png", "Personajes de la granja");

  /* Datos generales */
  const nombre = cfg.nombre || "Valentina";
  $("heroName").textContent = nombre.toUpperCase();
  $("galleryName").textContent = nombre;
  document.title = `${cfg.tituloPortada || "Mi Cumpleaños"} - ${nombre}`;

  const eventDate = new Date(cfg.fechaISO);
  const tz = cfg.zonaHoraria || "America/La_Paz";
  const fechaTexto = cfg.fechaLarga || cfg.fechaCorta || eventDate.toLocaleDateString("es-BO", { day: "numeric", month: "long", timeZone: tz });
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

  let mapHref = "#";
  if (lugar.mapsUrl && lugar.mapsUrl.trim()) {
    mapHref = lugar.mapsUrl.trim();
  } else if (lugar.lat != null && lugar.lng != null) {
    mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar.lat + "," + lugar.lng)}`;
  } else if (direccionCompleta) {
    mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccionCompleta)}`;
  }
  $("mapBtn").href = mapHref;
  if (lugar.textoBoton) $("mapBtn").textContent = lugar.textoBoton;

  /* Fotos de Valentina */
  const fotos = Array.isArray(cfg.fotos) && cfg.fotos.length
    ? cfg.fotos
    : [{ src: "assets/img/valentina1.jpg", leyenda: "Valentina" }];

  function makeFallbackImg(label) {
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380"><rect width="320" height="380" fill="#fff3dc"/><text x="50%" y="48%" text-anchor="middle" font-size="56">🎂</text><text x="50%" y="62%" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#8f6239">${label}</text></svg>`
    )}`;
  }

  const mainPhoto = $("mainPhoto");
  mainPhoto.src = fotos[0].src;
  mainPhoto.alt = fotos[0].leyenda || nombre;
  mainPhoto.addEventListener("error", () => {
    mainPhoto.src = makeFallbackImg(nombre);
  }, { once: true });

  const track = $("extraPhotosTrack");
  fotos.forEach((f, idx) => {
    const card = document.createElement("div");
    card.className = "extra-card";
    card.innerHTML = `
      <img src="${f.src}" alt="${f.leyenda || nombre}" loading="lazy">
      <span>${f.leyenda || `Foto ${idx + 1}`}</span>
    `;
    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      img.src = makeFallbackImg(f.leyenda || nombre);
    }, { once: true });
    card.addEventListener("click", () => {
      mainPhoto.src = f.src;
      mainPhoto.alt = f.leyenda || nombre;
    });
    track.appendChild(card);
  });

  /* Cuenta regresiva junto a la foto */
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

  /* Reproductor Bartolito */
  const audioCfg = cfg.cancion || {};
  const audio = $("bgAudio");
  const notice = $("audioNotice");

  $("plTitle").textContent = audioCfg.titulo || "Bartolito el Gallo";
  audio.src = audioCfg.archivo || "assets/audio/bartolito.mp3";
  audio.loop = audioCfg.repetir !== false;
  audio.volume = typeof audioCfg.volumenInicial === "number" ? audioCfg.volumenInicial : 0.8;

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

  function tryPlay(showErrorIfBlocked = false) {
    audio.play().then(() => {
      syncPlayerUI();
    }).catch(() => {
      syncPlayerUI();
      if (showErrorIfBlocked) {
        showNotice(audioCfg.avisoSinArchivo || "No se pudo reproducir assets/audio/bartolito.mp3");
      }
    });
  }

  tryPlay(false);

  function onFirstTouchOrScroll() {
    if (!manualPause && audio.paused) {
      tryPlay(false);
    }
    window.removeEventListener("touchstart", onFirstTouchOrScroll);
    window.removeEventListener("pointerdown", onFirstTouchOrScroll);
    $("invScroll").removeEventListener("scroll", onFirstTouchOrScroll);
  }

  window.addEventListener("touchstart", onFirstTouchOrScroll, { passive: true });
  window.addEventListener("pointerdown", onFirstTouchOrScroll, { passive: true });
  $("invScroll").addEventListener("scroll", onFirstTouchOrScroll, { passive: true });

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