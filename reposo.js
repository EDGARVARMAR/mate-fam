/* Modo reposo: al minimizar, cambiar de aplicación o apagar la pantalla, el juego se congela (voz, música, efectos y
   relojes) para no sonar ni gastar batería, y al volver sigue donde estaba. Se carga antes que todo lo demás, en el
   menú y en cada juego. La aplicación de Android también llama a mfReposo (MainActivity.java). */
(() => {
  let dormido = false, pedido = false;   // pedido: lo pidió la aplicación de Android
  const contextos = new Set(), medios = new Set(), enEspera = new Map(), sonaban = new Set(), pendientes = [];

  const ponerT = window.setTimeout.bind(window), quitarT = window.clearTimeout.bind(window), ponerI = window.setInterval.bind(window);
  // un reloj que vence durante el reposo se guarda y corre al volver
  window.setTimeout = (fn, ms, ...a) => {
    if (typeof fn !== "function") return ponerT(fn, ms, ...a);
    const id = ponerT(() => { if (dormido) enEspera.set(id, () => fn(...a)); else fn(...a); }, ms);
    return id;
  };
  window.clearTimeout = id => { enEspera.delete(id); quitarT(id); };
  window.setInterval = (fn, ms, ...a) => typeof fn !== "function" ? ponerI(fn, ms, ...a) : ponerI(() => { if (!dormido) fn(...a); }, ms);

  const Real = window.AudioContext || window.webkitAudioContext;
  let reanudar = null;
  if (Real) {
    reanudar = Real.prototype.resume;
    // mientras está en reposo, nada puede volver a encender el sonido
    Real.prototype.resume = function () { return dormido ? Promise.resolve() : reanudar.call(this); };
    const Contexto = function (...a) { const c = new Real(...a); contextos.add(c); return c; };
    Contexto.prototype = Real.prototype;
    window.AudioContext = Contexto;
    if (window.webkitAudioContext) window.webkitAudioContext = Contexto;
  }

  const tocar = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    medios.add(this);
    if (!dormido) return tocar.call(this);
    return new Promise((ok, ko) => pendientes.push(() => tocar.call(this).then(ok, ko)));
  };

  function dormir() {
    dormido = true;
    medios.forEach(m => { if (!m.paused) { sonaban.add(m); m.pause(); } });
    contextos.forEach(c => { if (c.state === "running") c.suspend().catch(() => {}); });
    try { window.speechSynthesis?.cancel(); } catch (_) {}
  }
  function despertar() {
    dormido = false;
    // primero el sonido: si los relojes corren antes, la siguiente frase saldría muda
    const listos = [...contextos].filter(c => c.state !== "closed").map(c => reanudar.call(c).catch(() => {}));
    Promise.race([Promise.all(listos), new Promise(ok => ponerT(ok, 500))]).then(() => {
      if (dormido) return;
      sonaban.forEach(m => tocar.call(m).catch(() => {})); sonaban.clear();
      pendientes.splice(0).forEach(f => f());
      const tareas = [...enEspera.values()]; enEspera.clear();
      tareas.forEach(f => f());
    });
  }
  const revisar = salida => {
    const debe = salida === true || pedido || document.hidden;
    if (debe !== dormido) debe ? dormir() : despertar();
  };
  window.mfReposo = si => { pedido = !!si; revisar(); };
  document.addEventListener("visibilitychange", () => revisar());
  addEventListener("pagehide", () => revisar(true));
  addEventListener("pageshow", () => revisar());
})();
