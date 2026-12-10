/* Une cada juego con Mate Fam sin tocar su código: ajustes de sonido y vibración, botón para regresar,
   aviso de girar el teléfono y registro de partidas terminadas. Se carga antes que el juego. */
(() => {
  const { juego, cat } = document.currentScript.dataset;
  const leer = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (_) { return {}; } };
  const ajustes = Object.assign({ sonido: true, vibracion: true, idioma: "es", jugador: "morita" }, leer("mf.ajustes"));
  const vibrar = p => { if (ajustes.vibracion) try { navigator.vibrate?.(p); } catch (_) {} };
  // los juegos traducidos (traducir.py) leen MF_EN y MF_PT para elegir textos y voces en inglés o portugués
  window.MF_EN = ajustes.idioma === "en";
  window.MF_PT = ajustes.idioma === "pt";
  window.MF_FR = ajustes.idioma === "fr";   // francés: los juegos que aún no lo tienen siguen en español
  if (ajustes.idioma !== "es") document.documentElement.lang = ajustes.idioma;

  /* Pantalla. Los juegos dibujan una escena de 1600 × 900 (16:9) y la escalan para que quepa.
     1) Todos usan el ancho real del teléfono (Cuento hasta el 30, Cuenta hasta el 100 y 1000 y Sumas y restas hasta
        el 100 no lo pedían: en iPhone se veían como en una pantalla de computadora achicada) y sin zoom de doble toque.
     2) Se vuelven a acomodar cuando cambia lo visible (girar, barra del navegador que aparece o se oculta).
     3) En pantallas más anchas o más altas que 16:9, la imagen de fondo de la escena llega hasta los bordes en lugar
        de dejar franjas vacías; botones, textos y personajes se quedan donde estaban. */
  const VISTA = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";
  const vista = document.createElement("meta");
  vista.name = "viewport"; vista.content = VISTA;
  document.head.appendChild(vista);
  const estiloPantalla = document.createElement("style");
  estiloPantalla.textContent = `
    html { touch-action:manipulation; }
    #stage, #stage .screen { overflow:visible !important; border-radius:0 !important; }
    #stage .screen > img.mf-fondo { left:calc(-1 * var(--mf-l, 0px)) !important; top:calc(-1 * var(--mf-t, 0px)) !important;
      right:auto !important; bottom:auto !important; max-width:none !important; object-fit:cover !important;
      width:calc(100% + var(--mf-l, 0px) + var(--mf-r, 0px)) !important; height:calc(100% + var(--mf-t, 0px) + var(--mf-b, 0px)) !important; }`;
  document.head.appendChild(estiloPantalla);
  function ajustarFondo() {
    const st = document.getElementById("stage");
    if (!st) return;
    const r = st.getBoundingClientRect(), s = r.width / 1600;
    if (!(s > 0)) return;
    const raiz = document.documentElement.style, px = v => Math.max(0, Math.ceil(v / s) + 2) + "px";
    raiz.setProperty("--mf-l", px(r.left)); raiz.setProperty("--mf-r", px(innerWidth - r.right));
    raiz.setProperty("--mf-t", px(r.top)); raiz.setProperty("--mf-b", px(innerHeight - r.bottom));
    // imágenes de fondo: las que ocupan toda la escena (#home-bg, #bg, #game-bg, .bg…)
    for (const img of st.querySelectorAll(".screen > img:not(.mf-fondo)")) {
      const cs = getComputedStyle(img);
      if (cs.position === "absolute" && /^(1600px|100%|calc\(100%)/.test(cs.width)) img.classList.add("mf-fondo");
    }
  }
  let tamano = "";
  function revisarPantalla() {
    const vv = window.visualViewport;
    const t = `${innerWidth}x${innerHeight}` + (vv ? `/${Math.round(vv.width)}x${Math.round(vv.height)}` : "");
    if (t !== tamano) { tamano = t; dispatchEvent(new Event("resize")); }   // los juegos se reacomodan con "resize"
    ajustarFondo();
  }
  window.visualViewport?.addEventListener("resize", () => requestAnimationFrame(revisarPantalla));
  addEventListener("orientationchange", () => { for (const ms of [100, 400, 900]) setTimeout(revisarPantalla, ms); });
  addEventListener("resize", () => requestAnimationFrame(ajustarFondo));

  /* iPhone y iPad (Safari, y también Chrome, que allá usa el mismo motor): el audio de Web Audio puede sonar más
     lento y más grave cuando el teléfono cambió de frecuencia de muestreo (por la música del menú, otra app,
     audífonos Bluetooth…). Arreglo conocido: tocar un instante de silencio a 44,100 Hz, cerrar ese contexto y crear
     otro, que ya queda a la frecuencia real del teléfono. Los juegos crean su contexto con new AudioContext(). */
  // (mf.ios = "1" en localStorage fuerza este modo en la computadora, para probarlo)
  let esIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  try { esIOS = esIOS || localStorage.getItem("mf.ios") === "1"; } catch (_) {}
  try { localStorage.removeItem("mf.audio.modo"); } catch (_) {}   // quita la prueba de sonido (a, b, c) del 2026-12-04
  const ContextoReal = window.AudioContext || window.webkitAudioContext;
  if (ContextoReal) {
    let compartido = null;
    const crear = a => {
      let c = new ContextoReal(...a);
      if (esIOS && c.sampleRate !== 44100) {
        try {
          const s = c.createBufferSource();
          s.buffer = c.createBuffer(1, 1, 44100); s.connect(c.destination); s.start(0); s.disconnect(); c.close();
        } catch (_) {}
        c = new ContextoReal(...a);
      }
      return c;
    };
    // un solo contexto por página: el que el juego pida es el mismo que ya se preparó
    const Contexto = function (...a) {
      if (!compartido || compartido.state === "closed") compartido = crear(a);
      window.MF_CTX = compartido;   // la música de puente.js usa el mismo contexto que el juego
      return compartido;
    };
    Contexto.prototype = ContextoReal.prototype;
    window.AudioContext = Contexto;
    if (window.webkitAudioContext) window.webkitAudioContext = Contexto;
    /* iPhone: el sonido tarda un momento en arrancar, y la instrucción es lo primero que suena después de "Jugar"
       o "Empezar": llegaba tarde, cortada o no sonaba. Se prepara desde el primer toque en cualquier parte, y cada
       toque lo reactiva si el teléfono lo pausó (pantalla bloqueada, llamada…). */
    if (esIOS) {
      const despertar = () => { const c = new Contexto(); if (c.state !== "running") c.resume().catch(() => {}); };
      for (const t of ["touchend", "click"]) document.addEventListener(t, despertar, true);

      /* Si aun así el teléfono cambia de frecuencia después (44,100 ↔ 48,000 Hz), todo sonaría ~8 % más lento y grave
         (o más rápido y agudo). Se detecta comparando el reloj del sonido con el reloj real mientras suena, y cada
         grabación se reproduce a la velocidad que lo compensa. (mf.audio.prueba = razón falsa, para probarlo) */
      const fuentes = new Set();
      // la corrección se recuerda entre páginas (la falla suele seguir mientras no se cierre el navegador)
      let recordado = 1;
      try { recordado = parseFloat(sessionStorage.getItem("mf.audio.factor")) || 1; } catch (_) {}      const estado = window.MF_AUDIO = { razon: 1, factor: recordado };
      let prueba = 0;
      try { prueba = parseFloat(localStorage.getItem("mf.audio.prueba")) || 0; } catch (_) {}
      const aplicar = n => { try { n.playbackRate.value = estado.factor; } catch (_) {} };
      const empezar = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...a) {
        if (estado.factor !== 1) aplicar(this);
        fuentes.add(this); this.addEventListener("ended", () => fuentes.delete(this), { once: true });
        return empezar.apply(this, a);
      };
      const lecturas = [];
      let antes = null;
      setInterval(() => {
        const c = compartido;
        if (!c || c.state !== "running" || document.hidden) { antes = null; return; }
        const real = performance.now() / 1000, sonido = c.currentTime;
        if (!antes) { antes = { real, sonido }; return; }        const dr = real - antes.real;
        if (dr < 1) return;
        const r = prueba || (sonido - antes.sonido) / dr;
        antes = { real, sonido };
        if (dr > 3) return;   // la página estuvo detenida: no sirve como medida
        // solo las dos fallas conocidas; cualquier otra medida se toma como correcta
        const tipo = Math.abs(r - 44100 / 48000) < 0.015 ? 48000 / 44100 : Math.abs(r - 48000 / 44100) < 0.015 ? 44100 / 48000 : 1;
        lecturas.push(tipo); if (lecturas.length > 2) lecturas.shift();
        estado.razon = +r.toFixed(4);
        if (lecturas.length < 2 || lecturas[0] !== lecturas[1]) return;   // dos medidas seguidas iguales
        if (tipo !== estado.factor) {
          estado.factor = tipo; fuentes.forEach(aplicar);
          try { sessionStorage.setItem("mf.audio.factor", String(tipo)); } catch (_) {}
        }
      }, 250);
    }
  }
  /* Diagnóstico de audio: abrir un juego con ?diag=1 lo activa (queda guardado) y ?diag=0 lo quita. Muestra abajo
     a la izquierda la frecuencia del sonido, cuánto avanza su reloj frente al reloj real y la corrección aplicada. */
  try {
    const d = new URLSearchParams(location.search).get("diag");
    if (d === "1") localStorage.setItem("mf.diag", "1"); else if (d === "0") localStorage.removeItem("mf.diag");
  } catch (_) {}
  let diag = false;
  try { diag = localStorage.getItem("mf.diag") === "1"; } catch (_) {}
  if (diag) document.addEventListener("DOMContentLoaded", () => {
    const caja = document.createElement("div");
    caja.style.cssText = "position:fixed;left:4px;bottom:4px;z-index:999;background:rgba(0,0,0,.75);color:#fff;font:18px/1.3 monospace;padding:6px 10px;border-radius:6px;pointer-events:none;white-space:pre";
    document.body.appendChild(caja);
    setInterval(() => {
      const c = window.MF_CTX, a = window.MF_AUDIO || {};
      caja.textContent = `iOS:${esIOS ? "sí" : "no"} ${c ? `Hz:${c.sampleRate} ${c.state}` : "sin sonido aún"}\n` +
        `reloj:${a.razon ?? "-"} corrección:${a.factor ? (+a.factor).toFixed(3) : "-"}` +
        (c ? `\nlat:${((c.baseLatency || 0) * 1000).toFixed(0)}/${((c.outputLatency || 0) * 1000).toFixed(0)}ms` : "");
    }, 500);
  });

  // iPhone: la frase vacía con que Cuento hasta el 30 "despierta" la voz sintética cambia el modo de audio del
  // teléfono y desafina las grabaciones. Las frases reales siguen igual (solo se usan si falta una grabación).
  if (esIOS && window.speechSynthesis) {
    const decir = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = u => { if (u && String(u.text).trim()) decir(u); };
  }

  if (!ajustes.sonido) {
    // todo se sigue "reproduciendo" (el juego espera a que termine cada frase), pero sin volumen
    if (window.AudioNode) {
      const conectar = AudioNode.prototype.connect, mudos = new WeakMap();
      AudioNode.prototype.connect = function (destino, ...resto) {
        if (destino instanceof AudioDestinationNode) {
          let g = mudos.get(destino);
          if (!g) { g = this.context.createGain(); g.gain.value = 0; conectar.call(g, destino); mudos.set(destino, g); }
          destino = g;
        }
        return conectar.call(this, destino, ...resto);
      };
    }
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { this.muted = true; return play.call(this); };
    if (window.speechSynthesis) {
      const hablar = speechSynthesis.speak.bind(speechSynthesis);
      speechSynthesis.speak = u => { u.volume = 0; hablar(u); };
    }
  }

  function anotarPartida() {
    const todo = leer("mf.progreso");
    const p = todo[ajustes.jugador] || (todo[ajustes.jugador] = {});
    p.juegos = p.juegos || {}; p.dias = p.dias || [];
    p.juegos[juego] = (p.juegos[juego] || 0) + 1;
    const d = new Date(), hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!p.dias.includes(hoy)) p.dias.push(hoy);
    try { localStorage.setItem("mf.progreso", JSON.stringify(todo)); } catch (_) {}
  }

  /* Niveles que se desbloquean. Todos los juegos tienen una fila #qtys con los botones de nivel (.qty) de fácil a
     difícil: solo se puede elegir el primero y los que siguen a uno ya terminado.
     En sumas y restas, cada operación es un tramo con sus propios niveles, en este orden: Sumas → Restas → Mezcladas.
     En las verticales, además, primero todo con Sencillas y después todo con Complejas. Un tramo se abre al terminar
     todos los niveles del anterior, y el juego queda terminado al completar el último tramo.
     Se guarda por jugador de Mate Fam: mf.progreso[jugador].niveles[juego] =
       { tramos: { "<tipo>|<operación>": índice del nivel más alto terminado }, total: niveles por tramo, completo }.
     El menú usa "completo" para abrir el siguiente juego. Área para padres → "Todos los niveles abiertos" lo quita. */
  const libre = !!ajustes.libre;
  const OPS = ["suma", "resta", "mix"];
  const TRAMOS = { 6: [[""], OPS], 7: [[""], OPS], 8: [["sencilla", "compleja"], OPS], 9: [["sencilla", "compleja"], OPS] }[juego] || [[""], [""]];
  const tramos = TRAMOS[0].flatMap(k => TRAMOS[1].map(o => ({ k, o, clave: k + "|" + o })));
  const botonesNivel = () => [...document.querySelectorAll("#qtys .qty")];
  const botonesOp = () => [...document.querySelectorAll(".m-op, #ops .op")];
  const botonesTipo = () => [...document.querySelectorAll("[data-kind], [data-confirm]")];
  const opDe = b => b.dataset.v || OPS[[...document.querySelectorAll("#ops .op")].indexOf(b)] || "";
  const tipoDe = b => b.dataset.kind || b.dataset.confirm || "";
  const elegido = b => b.getAttribute("aria-pressed") === "true" || b.classList.contains("selected") || b.classList.contains("on");
  const opElegida = () => { const b = botonesOp().find(elegido); return b ? opDe(b) : null; };
  const tipoElegido = () => {
    const b = [...document.querySelectorAll("[data-confirm]")].find(elegido) || [...document.querySelectorAll("[data-kind]")].find(elegido);
    return b ? tipoDe(b) : null;
  };
  const avance = () => {
    const n = ((leer("mf.progreso")[ajustes.jugador] || {}).niveles || {})[juego];
    if (n && n.tramos) return n;
    // formato de la primera versión (sin tramos): lo hecho cuenta como el primer tramo
    return n && n.hecho !== undefined ? { tramos: { [tramos[0].clave]: n.hecho }, total: n.total } : { tramos: {}, total: 0 };
  };
  const hechoEn = (a, t) => a.tramos[t.clave] ?? -1;
  const tramoCompleto = (a, t) => a.total > 0 && hechoEn(a, t) >= a.total - 1;
  const tramoAbierto = (a, i) => libre || i === 0 || tramoCompleto(a, tramos[i - 1]);
  // el tramo que se está eligiendo (si falta la operación o el tipo, el primero que encaje)
  const tramoActual = () => {
    const k = TRAMOS[0].length > 1 ? tipoElegido() : "", o = TRAMOS[1].length > 1 ? opElegida() : "";
    const i = tramos.findIndex(t => (k === null || t.k === k) && (o === null || t.o === o));
    return Math.max(0, i);
  };
  const nivelAbierto = i => libre || i <= hechoEn(avance(), tramos[tramoActual()]) + 1;
  // una operación o un tipo está abierto si hay algún tramo abierto con él (y con lo que ya se eligió de lo otro)
  const opcionAbierta = (o, k) => libre || tramos.some((t, i) => (o === null || t.o === o) && (k === null || t.k === k) && tramoAbierto(avance(), i));
  const opAbierta = b => opcionAbierta(opDe(b), TRAMOS[0].length > 1 ? tipoElegido() : null);
  const tipoAbierto = b => opcionAbierta(b.matches("[data-confirm]") ? opElegida() : null, tipoDe(b));
  let jugado = null;
  const sacudir = (e, b) => {
    e.preventDefault(); e.stopImmediatePropagation();
    b.classList.remove("mf-sacude"); void b.offsetWidth; b.classList.add("mf-sacude"); vibrar([30, 40, 30]);
  };
  document.addEventListener("click", e => {
    const q = e.target.closest?.("#qtys .qty");
    if (q && !nivelAbierto(botonesNivel().indexOf(q))) return sacudir(e, q);
    const op = e.target.closest?.(".m-op, #ops .op");
    if (op && !opAbierta(op)) return sacudir(e, op);
    const tipo = e.target.closest?.("[data-kind], [data-confirm]");
    if (tipo && !tipoAbierto(tipo)) return sacudir(e, tipo);
    if (e.target.closest?.("#play")) {
      const i = botonesNivel().findIndex(elegido);
      if (i >= 0) jugado = { nivel: i, tramo: tramoActual() };
    }
  }, true);
  function marcar(bs, abierto) {
    let elegidoCerrado = null;
    bs.forEach(b => {
      const cerrado = !abierto(b);
      if (b.classList.contains("mf-cerrado") !== cerrado) { b.classList.toggle("mf-cerrado", cerrado); b.setAttribute("aria-disabled", String(cerrado)); }
      if (cerrado && elegido(b)) elegidoCerrado = b;
    });
    return elegidoCerrado;
  }
  function cerrarNiveles() {
    // si el juego recordó una operación o un tipo que está cerrado, se elige el primero abierto
    for (const [bs, abierto] of [[botonesTipo(), tipoAbierto], [botonesOp(), opAbierta]]) {
      const malo = marcar(bs, abierto);
      if (malo) bs.filter(b => b.matches("[data-confirm]") === malo.matches("[data-confirm]")).find(abierto)?.click();
    }
    const bs = botonesNivel();
    if (!bs.length) return;
    // si el juego dejó elegido un nivel cerrado (el de la última vez, o se cambió de operación), se elige el más alto abierto
    if (marcar(bs, b => nivelAbierto(bs.indexOf(b)))) bs[Math.min(bs.length - 1, hechoEn(avance(), tramos[tramoActual()]) + 1)].click();
  }
  // nombre visible de un botón: el texto propio (sin el ejemplo grande ni la nota pequeña); en los de nivel, "1 a 10"
  const nombreDe = b => {
    if (!b) return "";
    const propio = [...b.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(" ").trim();
    const partes = [...b.children].map(c => c.textContent.trim()).filter(Boolean);
    return b.matches(".qty") && partes.length > 1 ? partes[partes.length - 1] : propio || b.textContent.trim();
  };
  function nivelTerminado() {
    const total = botonesNivel().length;
    if (jugado === null || !total) return;
    const todo = leer("mf.progreso");
    const p = todo[ajustes.jugador] || (todo[ajustes.jugador] = {});
    const n = p.niveles = p.niveles || {};
    const a = avance(), t = tramos[jugado.tramo], antes = hechoEn(a, t);
    a.tramos[t.clave] = Math.max(antes, jugado.nivel); a.total = total;
    a.completo = tramos.every(x => tramoCompleto(a, x));
    n[juego] = a;
    try { localStorage.setItem("mf.progreso", JSON.stringify(todo)); } catch (_) {}
    if (libre || jugado.nivel <= antes) return;
    // aviso de lo que se acaba de abrir
    const L = ajustes.idioma, siguiente = botonesNivel()[jugado.nivel + 1], otro = tramos[jugado.tramo + 1];
    let texto;
    if (siguiente) texto = ({ en: "New level unlocked: ", pt: "Novo nível liberado: ", fr: "Nouveau niveau débloqué : " }[L] || "¡Nuevo nivel desbloqueado: ") + nombreDe(siguiente) + (L === "es" ? "!" : "");
    else if (otro) {
      const nombres = [];
      if (otro.k !== t.k) nombres.push(nombreDe(botonesTipo().find(b => tipoDe(b) === otro.k)));
      nombres.push(nombreDe(botonesOp().find(b => opDe(b) === otro.o)));
      texto = ({ en: "Now unlocked: ", pt: "Agora liberado: ", fr: "Maintenant débloqué : " }[L] || "¡Ya puedes jugar: ") + nombres.filter(Boolean).join(" · ") + (L === "es" ? "!" : "");
    } else texto = { en: "You finished every level! The next game is unlocked.", pt: "Você terminou todos os níveis! O próximo jogo foi liberado.", fr: "Tu as fini tous les niveaux ! Le jeu suivant est débloqué." }[L] || "¡Terminaste todos los niveles! Se desbloqueó el siguiente juego.";
    const aviso = document.createElement("div");
    aviso.id = "mf-aviso"; aviso.textContent = "🔓 " + texto;
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 6000);
  }
  const estiloNiveles = document.createElement("style");
  estiloNiveles.textContent = `
    .mf-cerrado { position:relative; filter:grayscale(1); opacity:.45; cursor:not-allowed; }
    .mf-cerrado::after { content:"🔒"; position:absolute; right:-6px; top:-8px; font-size:22px; line-height:1; filter:none; }
    .mf-sacude { animation:mf-sacude .4s; }
    @keyframes mf-sacude { 20%,60% { transform:translateX(-6px); } 40%,80% { transform:translateX(6px); } }
    #mf-aviso { position:fixed; left:50%; top:max(12px, env(safe-area-inset-top)); transform:translateX(-50%); z-index:200; max-width:90vw;
      padding:10px 22px; border-radius:30px; background:#4a2160; border:4px solid #fff; color:#ffe14d; text-align:center;
      font:800 clamp(16px, 3vmin, 28px)/1.3 "Baloo 2", system-ui, sans-serif; box-shadow:0 6px 0 #2a0f3a; animation:mf-entra .5s; }
    @keyframes mf-entra { from { transform:translate(-50%, -30px); opacity:0; } }`;
  document.head.appendChild(estiloNiveles);

  document.addEventListener("DOMContentLoaded", () => {
    // el juego puede traer su propia instrucción de pantalla después de la nuestra: queda solo la nuestra
    for (const m of document.querySelectorAll('meta[name="viewport"]')) if (m !== vista) m.remove();
    vista.content = VISTA;
    revisarPantalla();
    setInterval(revisarPantalla, 500);
    const en = ajustes.idioma === "en";
    const estilo = document.createElement("style");
    estilo.textContent = `
      #mf-volver { position:fixed; left:max(8px, env(safe-area-inset-left)); top:max(8px, env(safe-area-inset-top)); z-index:100; padding:6px 14px; border-radius:30px; background:#fff8ea; border:3px solid #4a2160; color:#4a2160; font:800 clamp(13px, 2.2vmin, 22px)/1.4 "Baloo 2", system-ui, sans-serif; text-decoration:none; box-shadow:0 4px 0 #2a0f3a; }
      #mf-girar { position:fixed; left:0; right:0; bottom:0; z-index:101; display:none; justify-content:center; align-items:center; gap:12px; padding:14px 16px calc(14px + env(safe-area-inset-bottom)); background:#4a2160; color:#fff; font:800 18px/1.3 "Baloo 2", system-ui, sans-serif; text-align:center; }
      #mf-girar button { border:0; border-radius:20px; padding:6px 14px; font:inherit; cursor:pointer; }
      @media (orientation:portrait) and (max-width:700px) { #mf-girar.activo { display:flex; } }`;
    document.head.appendChild(estilo);

    const volver = document.createElement("a");
    volver.id = "mf-volver"; volver.href = `../index.html#/g/${cat}`; volver.textContent = "◀ Mate Fam";
    document.body.appendChild(volver);

    const girar = document.createElement("div");
    girar.id = "mf-girar"; girar.className = "activo";
    girar.innerHTML = `<span>📱↻ ${en ? "Turn your phone sideways to play better" : window.MF_PT ? "Gire o celular para jogar melhor" : window.MF_FR ? "Tourne ton téléphone pour mieux jouer" : "Gira tu teléfono para jugar mejor"}</span><button type="button">OK</button>`;
    girar.querySelector("button").onclick = () => girar.classList.remove("activo");
    document.body.appendChild(girar);

    const inicio = document.getElementById("home"), fin = document.getElementById("congrats");
    let terminado = false;
    const revisar = () => {
      volver.style.display = inicio && inicio.hidden ? "none" : "";
      const ahora = !!fin && fin.getClientRects().length > 0;
      if (ahora && !terminado) { anotarPartida(); nivelTerminado(); vibrar([80, 60, 80, 60, 200]); }
      terminado = ahora;
      cerrarNiveles();
    };
    setInterval(revisar, 400);   // revisión periódica: los juegos cambian estilos en cada cuadro de animación
    revisar();
    document.addEventListener("pointerdown", e => { if (e.target.closest("button")) vibrar(15); }, true);
    if (!document.getElementById("btn-music")) ponerMusica(en);
  });

  /* Música de fondo para los juegos que no la traen (Cuento hasta el 30): la misma de los demás juegos, con su botón 🎵
     y la misma clave "musica" de Ajustes. Baja mientras hablan los personajes. */
  let hablando = 0;
  if (window.AudioBufferSourceNode) {
    // las voces son grabaciones (AudioBufferSource); los efectos son tonos cortos
    const empezar = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) {
      if (this.buffer && this.buffer.duration > 0.35 && !this.mfMusica) { hablando++; this.addEventListener("ended", () => hablando--, { once: true }); }
      return empezar.apply(this, a);
    };
  }
  function ponerMusica(en) {
    const encendida = () => { try { return localStorage.getItem("musica") !== "no"; } catch (_) { return true; } };
    const musica = new Audio("../j/assets/audio/musica.mp3");
    musica.loop = true; musica.volume = 0;
    window.MF_MUSICA = musica;   // para revisarla desde la consola
    const boton = document.createElement("button");
    boton.id = "mf-musica"; boton.type = "button"; boton.textContent = "🎵"; boton.setAttribute("aria-label", en ? "Music" : window.MF_FR ? "Musique" : "Música");
    const estilo = document.createElement("style");
    estilo.textContent = `#mf-musica { position:fixed; right:max(8px, env(safe-area-inset-right)); top:max(8px, env(safe-area-inset-top)); z-index:100;
      width:clamp(40px, 7vmin, 64px); height:clamp(40px, 7vmin, 64px); border-radius:50%; background:#fff8ea; border:3px solid #4a2160;
      font-size:clamp(18px, 3.4vmin, 30px); line-height:1; cursor:pointer; box-shadow:0 4px 0 #2a0f3a; }
      #mf-musica.off { text-decoration:line-through; opacity:.55; }
      #mf-musica.round-btn { position:absolute; right:auto; top:20px; width:92px; height:92px; font-size:44px; }`;
    document.head.appendChild(estilo);
    document.body.appendChild(boton);
    // en la partida va junto a los botones redondos del juego (🏠 🔊), para no tapar el marcador de arriba a la derecha
    const repetir = document.getElementById("btn-repeat"), inicio = document.getElementById("home");
    if (repetir && inicio) setInterval(() => {
      const jugando = inicio.hidden;
      if (jugando && boton.parentNode !== repetir.parentNode) {
        repetir.parentNode.appendChild(boton); boton.className = "round-btn";
        boton.style.left = repetir.offsetLeft + repetir.offsetWidth + 16 + "px"; pintar();
      } else if (!jugando && boton.parentNode !== document.body) {
        document.body.appendChild(boton); boton.className = ""; boton.style.left = ""; pintar();
      }
    }, 300);
    const pintar = () => boton.classList.toggle("off", !encendida());
    /* La música suena por el mismo Web Audio del juego, no con un <audio> aparte: en iPhone, mezclar los dos desafina
       las voces, y además allá no se puede bajar el volumen de un <audio>. Si el juego aún no creó su contexto, se
       espera un momento; si nunca lo crea, se usa el <audio>. */
    let ganancia = null, volumen = 0, intentos = 0;
    function conWebAudio(c) {
      ganancia = c.createGain(); ganancia.gain.value = 0; ganancia.connect(c.destination);
      fetch(musica.src).then(r => r.arrayBuffer()).then(d => new Promise((ok, ko) => c.decodeAudioData(d, ok, ko))).then(b => {
        const n = c.createBufferSource(); n.mfMusica = true; n.buffer = b; n.loop = true; n.connect(ganancia); n.start();
      }).catch(() => {});
    }
    const sonar = () => {
      if (ganancia) { window.MF_CTX?.resume?.(); return; }
      if (window.MF_CTX) return conWebAudio(window.MF_CTX);
      if (++intentos < 10) return void setTimeout(sonar, 300);
      if (encendida()) musica.play().catch(() => {}); else musica.pause();
    };
    boton.onclick = () => { try { localStorage.setItem("musica", encendida() ? "no" : "si"); } catch (_) {} pintar(); sonar(); };
    pintar();
    // el navegador deja sonar después del primer toque
    document.addEventListener("pointerdown", () => setTimeout(sonar, 0), { once: true, capture: true });
    // volumen como en los demás juegos: 0.16, y 0.04 mientras hablan
    setInterval(() => {
      const voz = hablando > 0 || window.speechSynthesis?.speaking, meta = !encendida() ? 0 : voz ? 0.04 : 0.16;
      volumen = Math.max(0, Math.min(1, volumen + Math.sign(meta - volumen) * Math.min(0.03, Math.abs(meta - volumen))));
      if (ganancia) ganancia.gain.value = volumen; else musica.volume = volumen;
    }, 50);
    addEventListener("pagehide", () => musica.pause());
    addEventListener("pageshow", e => { if (e.persisted && !ganancia) sonar(); });
  }
})();
