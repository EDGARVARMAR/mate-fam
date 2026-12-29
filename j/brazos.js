/* Los modelos 3D son de una sola pieza: brazos pegados a la ropa. Con giros grandes la malla se estira (el abrigo de
   Garín y la ropa de Morita se deformaban). Aquí se reduce cada giro a una fracción del original, por personaje:
   brazo/antebrazo izquierdo (I) y derecho (D), torso (giro de cadera y pecho) y piernas. 0 = quieto, 1 = como antes.
   construir.py llama a mfSuavizar al final de cada pose y a mfSuavizarPesos al armar cada modelo, en los 9 juegos. */

/* Los pesos de la malla se calculan solo por distancia a cada hueso y cambiaban de golpe entre huesos vecinos: al
   caminar, la orilla del pantalón de Morita se estiraba. Aquí cada vértice promedia sus pesos con los de sus vecinos
   varias veces, así la transición es gradual. Se calcula una sola vez por modelo. */
window.mfSuavizarPesos = (() => {
  const VUELTAS = 14, hechos = new Map();
  return (geo, modelo, huesos) => {
    const nombre = modelo.replace(/^.*\/|\.glb$/g, "");
    if (!["garin", "morita", "leo", "mar"].includes(nombre) || !geo.index) return;
    const pos = geo.attributes.position, idx = geo.index.array, si = geo.attributes.skinIndex.array, sw = geo.attributes.skinWeight.array, n = pos.count;
    const listo = hechos.get(nombre);
    if (listo && listo.si.length === si.length) { si.set(listo.si); sw.set(listo.sw); return; }
    // vértices repetidos en el mismo lugar (costuras de textura) cuentan como uno, para que no se abran
    const vistos = new Map(), id = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const k = pos.getX(i).toFixed(4) + "," + pos.getY(i).toFixed(4) + "," + pos.getZ(i).toFixed(4);
      if (!vistos.has(k)) vistos.set(k, vistos.size);
      id[i] = vistos.get(k);
    }
    const m = vistos.size, vecinos = Array.from({ length: m }, () => new Set());
    for (let t = 0; t < idx.length; t += 3) {
      const a = id[idx[t]], b = id[idx[t + 1]], c = id[idx[t + 2]];
      vecinos[a].add(b).add(c); vecinos[b].add(a).add(c); vecinos[c].add(a).add(b);
    }
    const listas = vecinos.map(s => Int32Array.from(s));
    let W = new Float32Array(m * huesos), N = new Float32Array(m * huesos);
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
      const k = id[i] * huesos + si[i * 4 + j];
      W[k] = Math.max(W[k], sw[i * 4 + j]);
    }
    for (let vuelta = 0; vuelta < VUELTAS; vuelta++) {
      for (let v = 0; v < m; v++) {
        const a = listas[v];
        for (let k = 0; k < huesos; k++) {
          let s = 0;
          for (let u = 0; u < a.length; u++) s += W[a[u] * huesos + k];
          N[v * huesos + k] = a.length ? 0.4 * W[v * huesos + k] + 0.6 * s / a.length : W[v * huesos + k];
        }
      }
      [W, N] = [N, W];
    }
    for (let i = 0; i < n; i++) {
      const mejores = [];
      for (let k = 0; k < huesos; k++) if (W[id[i] * huesos + k] > 1e-4) mejores.push([k, W[id[i] * huesos + k]]);
      mejores.sort((a, b) => b[1] - a[1]);
      mejores.length = Math.min(4, mejores.length);
      const suma = mejores.reduce((s, x) => s + x[1], 0);
      for (let j = 0; j < 4; j++) { si[i * 4 + j] = mejores[j] ? mejores[j][0] : 0; sw[i * 4 + j] = mejores[j] ? mejores[j][1] / suma : 0; }
    }
    hechos.set(nombre, { si: si.slice(), sw: sw.slice() });
  };
})();

window.mfSuavizar = (P, modelo) => {
  const F = {
    garin:  { brazoI: 0.12, anteI: 0.35, brazoD: 0, anteD: 0, torso: 0.25, pierna: 0.65 },   // abrigo largo y libreta pegada
    // Morita: brazos y torso fijos. Aun con giros pequeños, de perfil el brazo pegado al overol cambiaba de forma.
    morita: { brazoI: 0, anteI: 0, brazoD: 0, anteD: 0, torso: 0, pierna: 0.9 },
    leo:    { brazoI: 0.6, anteI: 0.6, brazoD: 0.6, anteD: 0.6, torso: 0.5, pierna: 1 },
    mar:    { brazoI: 0.6, anteI: 0.6, brazoD: 0.6, anteD: 0.6, torso: 0.6, pierna: 1 },
  }[modelo.replace(/^.*\/|\.glb$/g, "")];
  if (!F) return;
  const bajar = (hueso, f) => { if (P[hueso]) for (let i = 0; i < 3; i++) P[hueso][i] *= f; };
  bajar("armL", F.brazoI); bajar("foreL", F.anteI); bajar("armR", F.brazoD); bajar("foreR", F.anteD);
  bajar("hips", F.torso); bajar("chest", F.torso);
  bajar("thighL", F.pierna); bajar("thighR", F.pierna); bajar("shinL", F.pierna); bajar("shinR", F.pierna);
};
