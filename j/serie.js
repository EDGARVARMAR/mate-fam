/* Antecesor y Sucesor: después de colocar un número se cuenta solo mientras la serie va seguida (hasta el primer hueco),
   sin saltarse números, y se pregunta por el que falta. La serie completa se cuenta al final, como antes.
   construir.py llama a mfPreguntar desde los juegos 4 y 5. */
window.mfPreguntar = async () => {
  const s = state.s, todas = cells(), k = todas.findIndex(c => c.classList.contains("blank")), quien = first();
  if (k < 0) return;
  if (k > 0 && !await read(todas.slice(0, k))) return;
  if (state.s !== s || !playing() || !todas[k].classList.contains("blank")) return;   // el niño ya lo colocó o salió
  const marcadas = k > 0 ? [todas[k]] : [todas[0], todas[1]];
  marcadas.forEach(c => c.classList.add("hint"));
  // "¿Qué número sigue?"; si falta el primero no hay nada que contar: "Antes del 5 va…"
  let frase = [P(quien, "sigue")];
  if (k === 0) {
    const num = N(quien, +todas[1].dataset.v);      // en el juego de 1000 un número puede venir en varias partes
    frase = [P(quien, "antes"), ...(Array.isArray(num[0]) ? num : [num]), P(quien, "va")];
  }
  await say(quien, frase);
  marcadas.forEach(c => c.classList.remove("hint"));
};
