/* "Lo hiciste muy bien": se oye después de "¡Muchas felicidades!" al completar el nivel en los juegos de Cuenta hasta el…
   Audios en audio/muybien/. garinGrave: en Cuento hasta el 30 la voz de Garín en español va 2 semitonos más baja. */
window.mfMuyBien = (personaje, garinGrave) => {
  const idioma = MF_FR ? "fr" : MF_PT ? "pt" : MF_EN ? "en" : "es";
  const grave = garinGrave && idioma === "es" && personaje === "garin" ? "-grave" : "";
  const text = { es: "¡Lo hiciste muy bien!", en: "You did really well!", pt: "Você foi muito bem!", fr: "Tu as très bien réussi !" }[idioma];
  return { url: `../audio/muybien/${idioma}-${personaje}${grave}.mp3`, text };
};
