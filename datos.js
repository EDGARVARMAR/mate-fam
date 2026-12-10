/* Catálogo de la aplicación. "carpeta" es de dónde construir.py copia cada juego (relativa a JUEGO MATEMÁTICAS).
   Si cambias un juego, cambia aquí lo necesario y ejecuta: python construir.py */
const CATALOGO = {
  categorias: [
    { id: "cuenta", personaje: "leo", color: "#e0a21c", es: "CUENTA HASTA EL…", en: "COUNT UP TO…", pt: "CONTE ATÉ…", fr: "COMPTE JUSQU'À…" },
    { id: "antecesor", personaje: "morita", color: "#8a4fd0", es: "ANTECESOR Y SUCESOR", en: "BEFORE AND AFTER", pt: "ANTECESSOR E SUCESSOR", fr: "AVANT ET APRÈS" },
    { id: "horizontal", personaje: "mar", color: "#3f93c9", es: "SUMAS Y RESTAS (HORIZONTAL)", en: "ADD & SUBTRACT (HORIZONTAL)", pt: "SOMAR E SUBTRAIR (HORIZONTAL)", fr: "ADDITIONNER ET SOUSTRAIRE (EN LIGNE)" },
    { id: "vertical", personaje: "garin", color: "#7a5a3a", es: "SUMAS Y RESTAS (VERTICAL)", en: "ADD & SUBTRACT (VERTICAL)", pt: "SOMAR E SUBTRAIR (VERTICAL)", fr: "ADDITIONNER ET SOUSTRAIRE (EN COLONNES)" }
  ],
  juegos: [
    { id: 1, cat: "cuenta", url: "uno/index.html", es: "CUENTO HASTA EL 30", en: "COUNT UP TO 30", pt: "CONTE ATÉ 30", fr: "COMPTE JUSQU'À 30",
      carpeta: "RESPALDO DE JUEGOS/RESPALDOS/CUENTO_HASTA_EL_30_respaldo_2026-11-25_final/CONTEO/juego" },
    { id: 2, cat: "cuenta", url: "j/2.html", es: "CUENTA HASTA EL 100", en: "COUNT UP TO 100", pt: "CONTE ATÉ 100", fr: "COMPTE JUSQU'À 100", carpeta: "CUENTA Y ELIGE EL NÚMERO HASTA 100/juego" },
    { id: 3, cat: "cuenta", url: "j/3.html", es: "CUENTA HASTA EL 1000", en: "COUNT UP TO 1000", pt: "CONTE ATÉ 1000", fr: "COMPTE JUSQU'À 1000", carpeta: "CUENTA Y ELIGE EL NÚMERO HASTA 1000/juego" },
    { id: 4, cat: "antecesor", url: "j/4.html", es: "ANTECESOR Y SUCESOR HASTA EL 100", en: "BEFORE AND AFTER UP TO 100", pt: "ANTECESSOR E SUCESSOR ATÉ 100", fr: "AVANT ET APRÈS JUSQU'À 100", carpeta: "ANTECESOR Y SUCESOR/juego" },
    { id: 5, cat: "antecesor", url: "j/5.html", es: "ANTECESOR Y SUCESOR HASTA EL 1000", en: "BEFORE AND AFTER UP TO 1000", pt: "ANTECESSOR E SUCESSOR ATÉ 1000", fr: "AVANT ET APRÈS JUSQU'À 1000", carpeta: "ANTECESOR Y SUCESOR HASTA 1000/juego" },
    { id: 6, cat: "horizontal", url: "j/6.html", es: "SUMAS Y RESTAS HASTA EL 100 (HORIZONTAL)", en: "ADD & SUBTRACT UP TO 100 (HORIZONTAL)", pt: "SOMAR E SUBTRAIR ATÉ 100 (HORIZONTAL)", fr: "ADDITIONNER ET SOUSTRAIRE JUSQU'À 100 (EN LIGNE)", carpeta: "SUMAS Y RESTAS/juego" },
    { id: 7, cat: "horizontal", url: "j/7.html", es: "SUMAS Y RESTAS HASTA EL 10,000 (HORIZONTAL)", en: "ADD & SUBTRACT UP TO 10,000 (HORIZONTAL)", pt: "SOMAR E SUBTRAIR ATÉ 10.000 (HORIZONTAL)", fr: "ADDITIONNER ET SOUSTRAIRE JUSQU'À 10 000 (EN LIGNE)", carpeta: "CUENTA Y ELIGE HASTA 9999/juego" },
    { id: 8, cat: "vertical", url: "j/8.html", es: "SUMAS Y RESTAS HASTA EL 100 (VERTICAL – FORMA CONVENCIONAL)", en: "ADD & SUBTRACT UP TO 100 (VERTICAL)", pt: "SOMAR E SUBTRAIR ATÉ 100 (VERTICAL)", fr: "ADDITIONNER ET SOUSTRAIRE JUSQU'À 100 (EN COLONNES)", carpeta: "SUMAS Y RESTAS EN COLUMNA/juego" },
    { id: 9, cat: "vertical", url: "j/9.html", es: "SUMAS Y RESTAS HASTA EL 10,000 (VERTICAL – FORMA CONVENCIONAL)", en: "ADD & SUBTRACT UP TO 10,000 (VERTICAL)", pt: "SOMAR E SUBTRAIR ATÉ 10.000 (VERTICAL)", fr: "ADDITIONNER ET SOUSTRAIRE JUSQU'À 10 000 (EN COLONNES)", carpeta: "SUMAS Y RESTAS EN COLUMNA HASTA 9999/juego" }
  ]
};
