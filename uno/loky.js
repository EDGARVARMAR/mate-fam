/* Juegos de contar (1, 2, 3) y de sumas y restas hasta 10,000 (7). Se carga después del juego (construir.py).
   Mientras se juega, Loky espera a la derecha en x=1800, fuera del escenario de 1600: en pantallas más anchas que
   16:9 se veía cortado por la orilla. Aquí se le acerca lo necesario para que se vea entero. */
(() => {
  const colocar = place;
  let espera = "";                                   // posición puesta aquí, para recalcularla si cambia la pantalla
  const entero = () => {
    const orilla = Math.min(1800, STAGE.w + offX / scale);     // orilla derecha visible, en medidas del escenario
    colocar(els.loky, orilla - LOKY.w / 2 - 20, 860, LOKY.w, LOKY.h);
    espera = els.loky.style.transform;
  };
  place = function (el, x, y, w, h) {
    if (el === els.loky && x === 1800) return entero();
    colocar(el, x, y, w, h);
  };
  window.addEventListener("resize", () => { if (espera && els.loky.style.transform === espera) entero(); });
})();
