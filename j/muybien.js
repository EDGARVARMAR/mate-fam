/* "Lo hiciste muy bien": se oye después de "¡Muchas felicidades!" al completar el nivel en los juegos de Cuenta hasta el…
   Audios en audio/muybien/, tal como salieron de ElevenLabs. La de Garín se usa sin ajustar el tono: el usuario comparó
   de oído y la prefirió así (las versiones con el tono cambiado le sonaron feas). */
window.mfMuyBien = personaje => {
  const idioma = MF_FR ? "fr" : MF_PT ? "pt" : MF_EN ? "en" : "es";
  const text = { es: "¡Lo hiciste muy bien!", en: "You did really well!", pt: "Você foi muito bem!", fr: "Tu as très bien réussi !" }[idioma];
  return { url: `../audio/muybien/${idioma}-${personaje}.mp3`, text };
};
