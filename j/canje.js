/* Sumas y restas hasta el 10,000 (horizontal). Se carga después del juego (construir.py).
   Sumas: al contar diez piezas de una columna se cambian por una de la columna siguiente. Las diez quedan en tono bajo
   y la nueva pieza lleva el color de las que se cambiaron (13 unidades = 1 decena roja y 3 unidades).
   Restas: se tocan las piezas de abajo (lo que se quita) y a la vez se tacha una de arriba. Al "cambiar", las diez
   piezas nuevas llevan el color de la columna de donde salen (millar = verdes, centena = azules, decena = amarillas). */
(() => {
  const estilo = document.createElement("style");
  estilo.textContent = `
    .piece.canjeada { opacity:.32; outline:3px dashed #4a2160; outline-offset:1px; cursor:default; }
    .piece.v0 { width:42px; height:42px; margin:8px 6px 0; border-radius:4px; background:#5fb86a; box-shadow:6px -6px 0 #3c8f4a, 3px -3px 0 #3c8f4a; }
    /* sumas: pieza nueva con el color de las diez que se cambiaron */
    .piece.v3.de4 { background:repeating-linear-gradient(#ef6a5b 0 6px, #9c2f22 6px 7.4px); }
    .piece.v2.de3 { background-color:#ffd257; background-image:linear-gradient(#8a6410 1px, transparent 1px), linear-gradient(90deg, #8a6410 1px, transparent 1px); }
    .piece.v1.de2 { background:#6db8ee; box-shadow:5px -5px 0 #2c6d9c, 3px -3px 0 #2c6d9c; }
    .piece.v0.de1 { background:#5fb86a; }
    .piece.nueva:not(.marked):not(.canjeada) { animation:mf-nueva .9s ease-in-out infinite alternate; }
    @keyframes mf-nueva { from { filter:drop-shadow(0 0 0 #ffb000); } to { filter:drop-shadow(0 0 8px #ffb000) brightness(1.15); } }
    /* restas: color de la columna de donde salió (co1 millares verde, co2 centenas azul, co3 decenas amarillo) */
    .piece.v2.co1 { background-color:#5fb86a; background-image:linear-gradient(#23602d 1px, transparent 1px), linear-gradient(90deg, #23602d 1px, transparent 1px); }
    .piece.v3.co2 { background:repeating-linear-gradient(#6db8ee 0 6px, #2c6d9c 6px 7.4px); }
    .piece.v4.co3 { background:#ffd257; }`;
  document.head.appendChild(estilo);

  const esSuma = () => game.problem.op === "suma";
  const baseArmar = buildBoard, basePintar = paintCell, baseContar = tallyOf, baseTocar = toggle, baseCambiar = swap;
  let aviso = 0;

  buildBoard = function () {
    game.canjeadas = new Set();                      // sumas: "fila:columna:posición" de las piezas ya cambiadas
    game.nuevas = PLACES.map(() => []);              // sumas: piezas que llegaron de la columna de la derecha
    game.color = PLACES.map(() => []);               // restas: columna de la que viene cada pieza de arriba
    baseArmar();
  };

  /** Piezas marcadas de la columna que todavía no se han cambiado. */
  function marcadas(i) {
    const claves = [];
    [0, 1].forEach(r => game.rows[r][i].forEach((m, k) => { if (m && !game.canjeadas.has(`${r}:${i}:${k}`)) claves.push(`${r}:${i}:${k}`); }));
    game.nuevas[i].forEach((p, k) => { if (p.marked && !game.canjeadas.has(`n:${i}:${k}`)) claves.push(`n:${i}:${k}`); });
    return claves;
  }
  tallyOf = i => (esSuma() ? marcadas(i).length : baseContar(i));

  function apagar(el) {
    el.classList.remove("marked"); el.classList.add("canjeada"); el.setAttribute("aria-disabled", "true");
  }

  function boton(clase, i, tocar) {
    const el = document.createElement("button");
    el.className = clase;
    el.setAttribute("aria-label", `1 ${PLACES[i].one}`);
    el.addEventListener("pointerdown", e => { e.preventDefault(); if (game && game.ready) { tocar(); armIdle(); } });
    el.addEventListener("click", e => { if (e.detail === 0 && game && game.ready) tocar(); });
    return el;
  }

  /** Resta: arriba lo que hay (se tacha solo); abajo lo que se quita, que es lo que se toca. */
  function pintarResta(r, i) {
    const caja = game.cells[r][i];
    caja.innerHTML = "";
    game.rows[r][i].forEach((marcada, k) => {
      const color = r === 0 ? game.color[i][k] ?? i : i;
      const clase = `piece v${i}` + (color !== i ? ` co${color}` : "") + (marcada ? " gone" : "");
      let el;
      if (r === 1) el = boton(clase, i, () => quitar(i, k));
      else { el = document.createElement("span"); el.className = clase; }
      caja.appendChild(el);
    });
    caja.classList.toggle("many", caja.children.length > 10);
  }

  /** Quita una pieza de abajo y la que le corresponde arriba (o las devuelve si ya estaba quitada). */
  function quitar(i, k) {
    const arriba = game.rows[0][i], abajo = game.rows[1][i];
    if (!abajo[k]) {
      const j = arriba.lastIndexOf(false);
      if (j < 0) return hint(MF_EN ? "Not enough: tap «trade»." : MF_PT ? "Não dá: toque em «trocar»." : MF_FR ? "Ça ne suffit pas : touche « échanger »." : "No alcanza: toca «cambiar».", "pido");
      abajo[k] = arriba[j] = true;
    } else {
      abajo[k] = false; arriba[arriba.lastIndexOf(true)] = false;
    }
    paintCell(0, i); paintCell(1, i); paintTally(); Sound.pick(); react(300 + i * 200);
    const quitadas = abajo.filter(Boolean).length;
    if (abajo[k] && quitadas <= 30) tell(String(quitadas), "num" + quitadas);
  }

  paintCell = function (r, i) {
    if (!esSuma()) return pintarResta(r, i);
    basePintar(r, i);
    const caja = game.cells[r][i];
    [...caja.children].forEach((el, k) => { if (game.canjeadas.has(`${r}:${i}:${k}`)) apagar(el); });
    if (r !== 0) return;
    game.nuevas[i].forEach((pieza, k) => {
      const el = boton(`piece v${i} de${i + 1} nueva` + (pieza.marked ? " marked" : ""), i, () => {
        if (game.canjeadas.has(`n:${i}:${k}`)) return;
        pieza.marked = !pieza.marked;
        paintCell(0, i); paintTally(); Sound.pick(); react(300 + i * 200);
        if (pieza.marked) tell(String(tallyOf(i)), "num" + tallyOf(i));
        if (canjear(i)) avisar(i);
      });
      if (game.canjeadas.has(`n:${i}:${k}`)) apagar(el);
      caja.appendChild(el);
    });
    caja.classList.toggle("many", caja.children.length > 10);
  };

  /** Pieza que saldrá de la columna (la última sin tachar). Si queda una del color propio de la columna, sale esa. */
  function elegir(de) {
    const arriba = game.rows[0][de], color = k => game.color[de][k] ?? de, ultima = arriba.lastIndexOf(false);
    const propia = arriba.reduce((hallada, tachada, k) => (!tachada && color(k) === de ? k : hallada), -1);
    if (propia >= 0 && propia !== ultima) { game.color[de][propia] = color(ultima); game.color[de][ultima] = de; }
    return ultima;
  }

  /** Después de un cambio: las diez piezas nuevas de la columna i llevan el color de la columna de la izquierda. */
  function colorear(i, posicion, antes) {
    const de = i - 1, colores = Array.from({ length: antes }, (_, k) => game.color[de][k] ?? de);
    colores.splice(posicion, 1);
    game.color[de] = colores;
    const total = game.rows[0][i].length;
    for (let k = total - 10; k < total; k++) game.color[i][k] = de;
    paintCell(0, de); paintCell(0, i);
  }

  swap = function (i) {
    const de = game.rows[0][i - 1], posicion = elegir(i - 1), antes = de.length;
    baseCambiar(i);                                   // revisa que se pueda, mueve la pieza y avisa
    if (de.length < antes) colorear(i, posicion, antes);
  };

  /** Si la columna llegó a diez, las cambia por una pieza de la columna de la izquierda. */
  function canjear(i, sinContador) {
    const claves = marcadas(i);
    if (claves.length < 10 || i === 0) return false;
    claves.slice(0, 10).forEach(c => game.canjeadas.add(c));
    game.nuevas[i - 1].push({ marked: false });
    [0, 1].forEach(r => { paintCell(r, i); });
    paintCell(0, i - 1);
    if (!sinContador) paintTally();
    return true;
  }

  toggle = function (r, i, k) {
    if (!esSuma()) return baseTocar(r, i, k);
    if (game.canjeadas.has(`${r}:${i}:${k}`)) return;
    baseTocar(r, i, k);
    if (canjear(i)) avisar(i);
  };

  /** "Diez unidades forman una decena", escrito, con la voz de "y llevo uno". Espera a que se oiga el "diez". */
  function avisar(i) {
    const problema = game.problem, de = PLACES[i], a = PLACES[i - 1], varias = de.name.toLowerCase();
    const masculino = ["millar", "millier", "milhar"].includes(a.one);
    const texto = MF_EN ? `Ten ${varias} make one ${a.one}.`
      : MF_PT ? `Dez ${varias} formam ${masculino ? "um" : "uma"} ${a.one}.`
      : MF_FR ? `Dix ${varias} font ${masculino ? "un" : "une"} ${a.one}.`
      : `Diez ${varias} forman ${masculino ? "un" : "una"} ${a.one}.`;
    clearTimeout(aviso);
    aviso = setTimeout(() => { if (game && game.problem === problema && game.ready) hint(texto, "llevo"); }, 900);
  }

  /** "Contemos juntos", resta: cambia sin avisos (el texto de la explicación ya lo dice), pidiendo más a la izquierda
      si hace falta. */
  function prestar(i) {
    if (game.rows[0][i - 1].lastIndexOf(false) < 0) prestar(i - 1);
    const de = game.rows[0][i - 1], posicion = elegir(i - 1), antes = de.length;
    de.splice(posicion, 1);
    game.rows[0][i] = [...game.rows[0][i], ...Array(10).fill(false)];
    colorear(i, posicion, antes);
  }

  // "Vamos a contar juntos": al resolver una columna, el tablero muestra lo que se hizo
  window.mfColumnaResuelta = i => {
    if (esSuma()) {
      game.rows.forEach(fila => fila[i].fill(true));
      game.nuevas[i].forEach(p => { p.marked = true; });
      [0, 1].forEach(r => paintCell(r, i));
      canjear(i, true);
      return;
    }
    const abajo = game.rows[1][i], libres = fila => fila.filter(m => !m).length;
    if (libres(abajo) > libres(game.rows[0][i])) prestar(i);
    abajo.forEach((quitada, k) => {
      if (quitada) return;
      abajo[k] = true; game.rows[0][i][game.rows[0][i].lastIndexOf(false)] = true;
    });
    [0, 1].forEach(r => paintCell(r, i));
  };
})();
