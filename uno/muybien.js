/* "Lo hiciste muy bien": se oye después de "¡Muchas felicidades!" al completar el nivel en los juegos de Cuenta hasta el…
   Audios en audio/muybien/. hasta30: en Cuento hasta el 30 las demás frases de Garín en español suenan más agudas
   (≈308 Hz) que la grabación nueva (≈258 Hz), así que ahí se usa la copia subida 3 semitonos (es-garin-30.mp3). */
window.mfMuyBien = (personaje, hasta30) => {
  const idioma = MF_FR ? "fr" : MF_PT ? "pt" : MF_EN ? "en" : "es";
  const variante = hasta30 && idioma === "es" && personaje === "garin" ? "-30" : "";
  const text = { es: "¡Lo hiciste muy bien!", en: "You did really well!", pt: "Você foi muito bem!", fr: "Tu as très bien réussi !" }[idioma];
  return { url: `../audio/muybien/${idioma}-${personaje}${variante}.mp3`, text };
};
