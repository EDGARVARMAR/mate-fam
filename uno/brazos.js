/* Los modelos 3D son de una sola pieza: brazos pegados a la ropa. Con giros grandes la malla se estira (el abrigo de
   Garín y la ropa de Morita se deformaban). Aquí se reduce cada giro a una fracción del original, por personaje:
   brazo/antebrazo izquierdo (I) y derecho (D), torso (giro de cadera y pecho) y piernas. 0 = quieto, 1 = como antes.
   construir.py llama a mfSuavizar al final de cada pose, en los 9 juegos. */
window.mfSuavizar = (P, modelo) => {
  const F = {
    garin:  { brazoI: 0.12, anteI: 0.35, brazoD: 0, anteD: 0, torso: 0.25, pierna: 0.65 },   // abrigo largo y libreta pegada
    morita: { brazoI: 0.25, anteI: 0.25, brazoD: 0.25, anteD: 0.25, torso: 0.35, pierna: 0.9 },
    leo:    { brazoI: 0.6, anteI: 0.6, brazoD: 0.6, anteD: 0.6, torso: 0.5, pierna: 1 },
    mar:    { brazoI: 0.6, anteI: 0.6, brazoD: 0.6, anteD: 0.6, torso: 0.6, pierna: 1 },
  }[modelo.replace(/^.*\/|\.glb$/g, "")];
  if (!F) return;
  const bajar = (hueso, f) => { if (P[hueso]) for (let i = 0; i < 3; i++) P[hueso][i] *= f; };
  bajar("armL", F.brazoI); bajar("foreL", F.anteI); bajar("armR", F.brazoD); bajar("foreR", F.anteD);
  bajar("hips", F.torso); bajar("chest", F.torso);
  bajar("thighL", F.pierna); bajar("thighR", F.pierna); bajar("shinL", F.pierna); bajar("shinR", F.pierna);
};
