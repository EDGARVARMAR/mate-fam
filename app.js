/* Menú de Mate Fam. Pantallas: portada (#/), categorías (#/menu) y juegos (#/g/<categoría>). */
const $ = s => document.querySelector(s);
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

const ajustes = Object.assign({ sonido: true, vibracion: true, idioma: "es", jugador: "morita" }, leer("mf.ajustes", {}));
const musicaOn = () => { try { return localStorage.getItem("musica") !== "no"; } catch (_) { return true; } };   // misma clave que usan los juegos

const T = {
  es: { iniciar: "INICIAR", elige: "¿Qué quieres jugar?", atras: "Atrás", perfil: "Mi perfil", ayuda: "Cómo jugar", ajustes: "Ajustes", cerrar: "Cerrar",
    sonido: "Sonido y voces", musica: "Música", vibracion: "Vibración", idioma: "Idioma", si: "SÍ", no: "NO",
    notaIdioma: "El idioma cambia el menú y los nueve juegos: lo que se lee y lo que dicen los personajes.", notaVibra: "iPhone y iPad no permiten vibrar desde esta aplicación.",
    sinInternet: "Jugar sin internet", descargar: "Descargar todos los juegos", bajando: "Descargando", listo: "✔ Listo para jugar sin internet", fallo: "No se pudo descargar. Inténtalo otra vez.",
    quien: "¿Quién juega?", estrellas: "estrellas", racha: "días de racha", partidas: "partidas", insignias: "Insignias", completado: "Completado",
    reglas: ["Toca INICIAR y elige un tipo de juego.", "Elige el juego. Dentro, escoge personaje y dificultad.", "Escucha la indicación. Con 🔊 se repite.", "Toca o arrastra para responder. Si fallas, inténtalo de nuevo.", "Al terminar la partida ganas 5 estrellas.", "Con 🏠 vuelves al menú del juego, y ahí con «Mate Fam» regresas aquí."],
    porTipo: "Los juegos", desc: { cuenta: "Cuenta los objetos y elige el número correcto (en el de 30, guárdalos contando).", antecesor: "Completa la serie: ¿qué número va antes y cuál después?", horizontal: "Resuelve sumas y restas escritas en una línea, con ayuda de objetos.", vertical: "Resuelve en columna: primero las unidades y después las decenas, centenas y millares." },
    medallas: ["Primera partida", "Gran contador", "Antes y después", "Maestro horizontal", "Maestro vertical", "Racha de 3 días", "50 estrellas", "Explorador total"] },
  en: { iniciar: "START", elige: "What do you want to play?", atras: "Back", perfil: "My profile", ayuda: "How to play", ajustes: "Settings", cerrar: "Close",
    sonido: "Sound and voices", musica: "Music", vibracion: "Vibration", idioma: "Language", si: "ON", no: "OFF",
    notaIdioma: "Language changes the menu and all nine games: what you read and what the characters say.", notaVibra: "iPhone and iPad do not allow vibration from this app.",
    sinInternet: "Play offline", descargar: "Download all games", bajando: "Downloading", listo: "✔ Ready to play offline", fallo: "Download failed. Please try again.",
    quien: "Who is playing?", estrellas: "stars", racha: "day streak", partidas: "games", insignias: "Badges", completado: "Completed",
    reglas: ["Tap START and choose a kind of game.", "Choose a game. Inside it, pick a character and difficulty.", "Listen to the instruction. 🔊 repeats it.", "Tap or drag to answer. If you miss, try again.", "Finish a round to win 5 stars.", "🏠 goes to the game's menu; there, “Mate Fam” brings you back."],
    porTipo: "The games", desc: { cuenta: "Count the objects and pick the right number (in the 30 game, put them away as you count).", antecesor: "Complete the series: which number comes before and after?", horizontal: "Solve additions and subtractions written in a line, helped by objects.", vertical: "Solve in columns: ones first, then tens, hundreds and thousands." },
    medallas: ["First game", "Great counter", "Before and after", "Horizontal master", "Vertical master", "3-day streak", "50 stars", "Full explorer"] },
  pt: { iniciar: "INICIAR", elige: "O que você quer jogar?", atras: "Voltar", perfil: "Meu perfil", ayuda: "Como jogar", ajustes: "Ajustes", cerrar: "Fechar",
    sonido: "Som e vozes", musica: "Música", vibracion: "Vibração", idioma: "Idioma", si: "SIM", no: "NÃO",
    notaIdioma: "O idioma muda o menu e os nove jogos: o que se lê e o que os personagens dizem.", notaVibra: "iPhone e iPad não permitem vibrar neste aplicativo.",
    sinInternet: "Jogar sem internet", descargar: "Baixar todos os jogos", bajando: "Baixando", listo: "✔ Pronto para jogar sem internet", fallo: "Não foi possível baixar. Tente de novo.",
    quien: "Quem está jogando?", estrellas: "estrelas", racha: "dias seguidos", partidas: "partidas", insignias: "Medalhas", completado: "Concluído",
    reglas: ["Toque em INICIAR e escolha um tipo de jogo.", "Escolha o jogo. Dentro dele, escolha o personagem e a dificuldade.", "Ouça a instrução. Com 🔊 ela se repete.", "Toque ou arraste para responder. Se errar, tente de novo.", "Ao terminar a partida, você ganha 5 estrelas.", "Com 🏠 você volta ao menu do jogo, e lá, com «Mate Fam», volta para cá."],
    porTipo: "Os jogos", desc: { cuenta: "Conte os objetos e escolha o número certo (no de 30, guarde-os contando).", antecesor: "Complete a sequência: qual número vem antes e qual vem depois?", horizontal: "Resolva somas e subtrações escritas em uma linha, com a ajuda de objetos.", vertical: "Resolva em colunas: primeiro as unidades e depois as dezenas, centenas e milhares." },
    medallas: ["Primeira partida", "Grande contador", "Antes e depois", "Mestre horizontal", "Mestre vertical", "3 dias seguidos", "50 estrelas", "Explorador total"] },
  fr: { iniciar: "COMMENCER", elige: "À quoi veux-tu jouer ?", atras: "Retour", perfil: "Mon profil", ayuda: "Comment jouer", ajustes: "Réglages", cerrar: "Fermer",
    sonido: "Son et voix", musica: "Musique", vibracion: "Vibration", idioma: "Langue", si: "OUI", no: "NON",
    notaIdioma: "La langue change le menu et les neuf jeux : ce qu'on lit et ce que disent les personnages.", notaVibra: "L'iPhone et l'iPad ne permettent pas de vibrer depuis cette application.",
    sinInternet: "Jouer sans internet", descargar: "Télécharger tous les jeux", bajando: "Téléchargement", listo: "✔ Prêt à jouer sans internet", fallo: "Le téléchargement a échoué. Réessaie.",
    quien: "Qui joue ?", estrellas: "étoiles", racha: "jours d'affilée", partidas: "parties", insignias: "Badges", completado: "Terminé",
    reglas: ["Touche COMMENCER et choisis un type de jeu.", "Choisis le jeu. Dedans, choisis le personnage et la difficulté.", "Écoute la consigne. Avec 🔊 elle se répète.", "Touche ou fais glisser pour répondre. Si tu te trompes, réessaie.", "À la fin de la partie, tu gagnes 5 étoiles.", "Avec 🏠 tu reviens au menu du jeu, et là, avec « Mate Fam », tu reviens ici."],
    porTipo: "Les jeux", desc: { cuenta: "Compte les objets et choisis le bon nombre (dans celui de 30, range-les en comptant).", antecesor: "Complète la suite : quel nombre vient avant et lequel vient après ?", horizontal: "Résous des additions et des soustractions écrites sur une ligne, avec l'aide d'objets.", vertical: "Résous en colonnes : d'abord les unités, puis les dizaines, les centaines et les milliers." },
    medallas: ["Première partie", "Grand compteur", "Avant et après", "Maître horizontal", "Maître vertical", "3 jours d'affilée", "50 étoiles", "Grand explorateur"] }
};
/* Apodo, área para padres, privacidad y créditos. Mate Fam no pide datos personales: el apodo es opcional y,
   como el progreso, se guarda solo en el dispositivo (localStorage "mf.apodos"). */
const FUENTES = "La tipografía (Baloo 2) se descarga de Google Fonts";
Object.assign(T.es, {
  apodo: "Apodo (opcional)", apodoNota: "Solo se guarda en este dispositivo. Usa un apodo, no tu nombre completo.",
  padres: "Área para padres", candado: (a, b) => `Solo para adultos. ¿Cuánto es ${a} × ${b}?`, entrar: "Entrar", mal: "Respuesta incorrecta.",
  informe: "Avance de cada jugador", sinPartidas: "Todavía no ha jugado.", dias: "días jugados", mejor: "mejor racha", ultimo: "Último día",
  borrar: "Borrar el avance de este jugador", seguro: n => `¿Borrar el avance de ${n}? No se puede deshacer.`,
  privacidad: "Privacidad", creditos: "Créditos",
  textoPrivacidad: ["Mate Fam no pide nombre, correo ni ningún otro dato personal, y no tiene cuentas de usuario.",
    "El avance (estrellas, partidas y apodos) se guarda solo en este dispositivo. No se envía a ningún servidor ni se comparte con nadie.",
    "No hay anuncios, compras dentro de la aplicación ni herramientas de seguimiento o análisis.",
    "La aplicación usa internet solo para descargar los juegos, las voces y la música. " + FUENTES + ", que puede recibir la dirección IP del dispositivo, como cualquier página web.",
    "Para borrar todo, usa «Borrar el avance» en esta área o borra los datos de la aplicación o del navegador.", "Contacto: soporte@varvarfam.com"],
  textoCreditos: ["Juegos de matemáticas con Morita, Leo, Mar, Garín y Loky.", "Autor del juego: Edgar Vargas.", "Diseño de personajes: Edgar Vargas.", "Voces de los personajes creadas con ElevenLabs.", "Idiomas: español, inglés, portugués de Brasil y francés de Francia.",
    "Este proyecto contó con apoyo de herramientas de inteligencia artificial para el diseño y desarrollo (Claude), la generación de bases visuales de personajes (Meta AI) y la síntesis de voces (ElevenLabs), junto con dirección creativa, revisión y adaptación del proyecto."] });
Object.assign(T.en, {
  apodo: "Nickname (optional)", apodoNota: "It is saved only on this device. Use a nickname, not your full name.",
  padres: "Parents' area", candado: (a, b) => `Adults only. What is ${a} × ${b}?`, entrar: "Enter", mal: "Wrong answer.",
  informe: "Each player's progress", sinPartidas: "No games yet.", dias: "days played", mejor: "best streak", ultimo: "Last played",
  borrar: "Delete this player's progress", seguro: n => `Delete ${n}'s progress? This can't be undone.`,
  privacidad: "Privacy", creditos: "Credits",
  textoPrivacidad: ["Mate Fam does not ask for a name, email or any other personal information, and it has no user accounts.",
    "Progress (stars, games and nicknames) is saved only on this device. It is not sent to any server or shared with anyone.",
    "There are no ads, no in-app purchases and no tracking or analytics tools.",
    "The app uses the internet only to download the games, voices and music. The font (Baloo 2) is downloaded from Google Fonts, which may receive the device's IP address, like any web page.",
    "To delete everything, use “Delete this player's progress” in this area, or clear the app's or browser's data.", "Contact: soporte@varvarfam.com"],
  textoCreditos: ["Math games with Morita, Leo, Mar, Garín and Loky.", "Game by Edgar Vargas.", "Character design: Edgar Vargas.","Character voices made with ElevenLabs.", "Languages: Spanish, English, Brazilian Portuguese and French.",
    "This project was supported by artificial intelligence tools for design and development (Claude), the generation of visual bases for the characters (Meta AI) and voice synthesis (ElevenLabs), together with creative direction, review and adaptation of the project."] });
Object.assign(T.pt, {
  apodo: "Apelido (opcional)", apodoNota: "Fica salvo só neste aparelho. Use um apelido, não o nome completo.",
  padres: "Área dos pais", candado: (a, b) => `Só para adultos. Quanto é ${a} × ${b}?`, entrar: "Entrar", mal: "Resposta errada.",
  informe: "Progresso de cada jogador", sinPartidas: "Ainda não jogou.", dias: "dias jogados", mejor: "melhor sequência", ultimo: "Último dia",
  borrar: "Apagar o progresso deste jogador", seguro: n => `Apagar o progresso de ${n}? Não dá para desfazer.`,
  privacidad: "Privacidade", creditos: "Créditos",
  textoPrivacidad: ["O Mate Fam não pede nome, e-mail nem nenhum outro dado pessoal, e não tem contas de usuário.",
    "O progresso (estrelas, partidas e apelidos) fica salvo só neste aparelho. Não é enviado a nenhum servidor nem compartilhado com ninguém.",
    "Não há anúncios, compras no aplicativo nem ferramentas de rastreamento ou análise.",
    "O aplicativo usa a internet só para baixar os jogos, as vozes e a música. A fonte (Baloo 2) é baixada do Google Fonts, que pode receber o endereço IP do aparelho, como qualquer página da web.",
    "Para apagar tudo, use «Apagar o progresso» nesta área ou apague os dados do aplicativo ou do navegador.", "Contato: soporte@varvarfam.com"],
  textoCreditos: ["Jogos de matemática com Morita, Leo, Mar, Garín e Loky.", "Autor do jogo: Edgar Vargas.", "Design dos personagens: Edgar Vargas.","Vozes dos personagens criadas com ElevenLabs.", "Idiomas: espanhol, inglês, português do Brasil e francês.",
    "Este projeto contou com o apoio de ferramentas de inteligência artificial para o design e o desenvolvimento (Claude), a geração de bases visuais dos personagens (Meta AI) e a síntese de vozes (ElevenLabs), junto com direção criativa, revisão e adaptação do projeto."] });
Object.assign(T.fr, {
  apodo: "Surnom (facultatif)", apodoNota: "Il est enregistré seulement sur cet appareil. Utilise un surnom, pas ton nom complet.",
  padres: "Espace parents", candado: (a, b) => `Réservé aux adultes. Combien font ${a} × ${b} ?`, entrar: "Entrer", mal: "Mauvaise réponse.",
  informe: "Progrès de chaque joueur", sinPartidas: "Pas encore joué.", dias: "jours joués", mejor: "meilleure série", ultimo: "Dernier jour",
  borrar: "Effacer les progrès de ce joueur", seguro: n => `Effacer les progrès de ${n} ? C'est définitif.`,
  privacidad: "Confidentialité", creditos: "Crédits",
  textoPrivacidad: ["Mate Fam ne demande ni nom, ni e-mail, ni aucune autre donnée personnelle, et n'a pas de comptes utilisateur.",
    "Les progrès (étoiles, parties et surnoms) sont enregistrés seulement sur cet appareil. Ils ne sont envoyés à aucun serveur ni partagés avec personne.",
    "Il n'y a ni publicité, ni achats intégrés, ni outils de suivi ou de statistiques.",
    "L'application utilise internet seulement pour télécharger les jeux, les voix et la musique. La police (Baloo 2) est téléchargée depuis Google Fonts, qui peut recevoir l'adresse IP de l'appareil, comme n'importe quelle page web.",
    "Pour tout effacer, utilise « Effacer les progrès » dans cet espace, ou efface les données de l'application ou du navigateur.", "Contact : soporte@varvarfam.com"],
  textoCreditos: ["Jeux de maths avec Morita, Leo, Mar, Garín et Loky.", "Auteur du jeu : Edgar Vargas.", "Création des personnages : Edgar Vargas.","Voix des personnages créées avec ElevenLabs.", "Langues : espagnol, anglais, portugais du Brésil et français de France.",
    "Ce projet a bénéficié de l'aide d'outils d'intelligence artificielle pour la conception et le développement (Claude), la création de bases visuelles des personnages (Meta AI) et la synthèse vocale (ElevenLabs), avec une direction créative, une révision et une adaptation du projet."] });
/* Niveles que se desbloquean (puente.js guarda el avance): textos del menú y del área para padres */
Object.assign(T.es, { falta: n => `🔒 Primero termina «${n}»`, libre: "Todos los niveles abiertos", notaLibre: "Con SÍ se puede jugar cualquier juego y nivel. Con NO se abren en orden: hay que terminar un nivel para pasar al siguiente, y todos los niveles de un juego para abrir el que sigue." });
Object.assign(T.en, { falta: n => `🔒 First finish “${n}”`, libre: "All levels open", notaLibre: "ON lets children play any game and level. OFF opens them in order: finish a level to open the next one, and every level of a game to open the next game." });
Object.assign(T.pt, { falta: n => `🔒 Primeiro termine «${n}»`, libre: "Todos os níveis liberados", notaLibre: "Com SIM dá para jogar qualquer jogo e nível. Com NÃO eles abrem em ordem: é preciso terminar um nível para passar ao próximo, e todos os níveis de um jogo para abrir o seguinte." });
Object.assign(T.fr, { falta: n => `🔒 Termine d'abord « ${n} »`, libre: "Tous les niveaux ouverts", notaLibre: "OUI permet de jouer à n'importe quel jeu et niveau. NON les ouvre dans l'ordre : il faut finir un niveau pour passer au suivant, et tous les niveaux d'un jeu pour ouvrir le jeu suivant." });
Object.assign(T.es, { guia: "Instructivo para padres" });
Object.assign(T.en, { guia: "Parents' guide" });
Object.assign(T.pt, { guia: "Guia para os pais" });
Object.assign(T.fr, { guia: "Guide pour les parents" });
const t = () => T[ajustes.idioma] || T.es;
const botonGuia = () => `<div class="opcion"><span>📘 ${t().guia}</span><a class="accion" href="instructivo.html?l=${ajustes.idioma}">📖 ${t().guia}</a></div>`;
const apodos = () => leer("mf.apodos", {});
const nombreDe = k => apodos()[k] || PERSONAJES[k];   // el apodo si lo hay; si no, el nombre del personaje

const PERSONAJES = { morita: "Morita", leo: "Leo", mar: "Mar", garin: "Garín", loky: "Loky" };

/* Progreso por jugador: { <personaje>: { juegos: {id: veces}, dias: ["2026-01-31", ...] } } (lo escribe puente.js) */
function progreso(jugador = ajustes.jugador) {
  const p = leer("mf.progreso", {})[jugador] || {};
  const juegos = p.juegos || {}, dias = p.dias || [];
  const partidas = Object.values(juegos).reduce((a, b) => a + b, 0);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const d = new Date(); let racha = 0;
  if (!dias.includes(iso(d))) d.setDate(d.getDate() - 1);   // la racha sigue viva si ayer se jugó
  while (dias.includes(iso(d))) { racha++; d.setDate(d.getDate() - 1); }
  return { juegos, dias, partidas, racha, estrellas: partidas * 5, niveles: p.niveles || {} };
}
/* Un juego está terminado cuando se completó su último nivel. En cada tipo, el primer juego siempre está abierto y
   cada uno de los siguientes se abre al terminar el anterior (salvo con "Todos los niveles abiertos"). */
const terminado = (p, id) => { const n = p.niveles[id]; return !!n && (n.completo ?? n.hecho >= n.total - 1); };
function anterior(j) {
  const lista = CATALOGO.juegos.filter(x => x.cat === j.cat), i = lista.indexOf(j);
  return i > 0 ? lista[i - 1] : null;
}
const cerrado = (p, j) => !ajustes.libre && !!anterior(j) && !terminado(p, anterior(j).id);
function medallas(p) {
  const todos = cat => CATALOGO.juegos.filter(j => !cat || j.cat === cat).every(j => p.juegos[j.id]);
  const logros = [p.partidas > 0, todos("cuenta"), todos("antecesor"), todos("horizontal"), todos("vertical"), mejorRacha(p.dias) >= 3, p.estrellas >= 50, todos()];
  const iconos = ["🌱", "🔢", "↔️", "➕", "🏛️", "🔥", "⭐", "🏆"];
  return logros.map((ok, i) => ({ ok, icono: iconos[i], nombre: t().medallas[i] }));
}
function mejorRacha(dias) {
  const n = dias.map(d => Math.round(Date.parse(d) / 864e5)).sort((a, b) => a - b);
  let mejor = 0, seguidos = 0;
  n.forEach((v, i) => { seguidos = i && v - n[i - 1] === 1 ? seguidos + 1 : 1; mejor = Math.max(mejor, seguidos); });
  return mejor;
}

/* ---------- pantallas ---------- */
function pintar() {
  const ruta = location.hash.slice(2).split("/");
  const cat = ruta[0] === "g" && CATALOGO.categorias.find(c => c.id === ruta[1]);
  const interior = ruta[0] === "menu" || !!cat;
  const L = ajustes.idioma, p = progreso();
  document.documentElement.lang = L;
  document.body.classList.toggle("interior", interior);
  $("#b-atras").hidden = !interior;
  $("#b-oir").hidden = !puedeNarrar();
  $("#b-oir").setAttribute("aria-label", { es: "Escuchar las opciones", en: "Listen to the options", pt: "Ouvir as opções", fr: "Écouter les options" }[L] || "Escuchar las opciones");
  $("#avatar").src = `img/rostro-${ajustes.jugador}.jpg`;
  $("#resumen").textContent = `${apodos()[ajustes.jugador] ? apodos()[ajustes.jugador] + "  " : ""}⭐ ${p.estrellas}  🔥 ${p.racha}`;
  for (const [id, txt] of [["#b-atras", t().atras], ["#b-perfil", t().perfil], ["#b-ayuda", t().ayuda], ["#b-ajustes", t().ajustes], ["#b-cerrar", t().cerrar]]) $(id).setAttribute("aria-label", txt);

  const v = $("#vista");
  if (cat) {
    const lista = CATALOGO.juegos.filter(j => j.cat === cat.id);
    v.innerHTML = `<h2 class="titulo letrero">${cat[L]}</h2><div class="rejilla juegos" style="--n:${lista.length}">` +
      lista.map(j => cerrado(p, j)
        ? `<a class="tarjeta cerrada" href="${j.url}" aria-disabled="true" data-falta="${anterior(j).id}" style="--color:${cat.color}"><img class="previa" src="img/previa-${j.id}${L === "es" ? "" : "-" + L}.jpg" alt=""><strong>${j[L]}</strong><small class="aviso-cerrado" hidden></small></a>`
        : `<a class="tarjeta" href="${j.url}" style="--color:${cat.color}"><img class="previa" src="img/previa-${j.id}${L === "es" ? "" : "-" + L}.jpg" alt=""><strong>${j[L]}</strong>${p.juegos[j.id] ? `<small>⭐ ${t().completado} ×${p.juegos[j.id]}</small>` : ""}</a>`).join("") + "</div>";
    v.querySelectorAll(".tarjeta.cerrada").forEach(a => a.onclick = e => {
      e.preventDefault();
      const previo = CATALOGO.juegos.find(x => x.id === +a.dataset.falta), aviso = a.querySelector(".aviso-cerrado");
      aviso.textContent = t().falta(previo[L]); aviso.hidden = false;
      a.classList.remove("sacude"); void a.offsetWidth; a.classList.add("sacude");
      if (ajustes.vibracion) navigator.vibrate?.([30, 40, 30]);
    });
  } else if (interior) {
    v.innerHTML = `<h2 class="titulo letrero">${t().elige}</h2><div class="rejilla categorias">` +
      CATALOGO.categorias.map(c => `<a class="tarjeta" href="#/g/${c.id}" style="--color:${c.color}"><img class="personaje" src="img/${c.personaje}.png" alt="${PERSONAJES[c.personaje]}"><strong>${c[L]}</strong></a>`).join("") + "</div>";
  } else {
    v.innerHTML = `<div class="portada"><h1 class="letrero">Mate Fam</h1><button id="b-iniciar">▶ ${t().iniciar}</button></div>`;
    $("#b-iniciar").onclick = () => { location.hash = "#/menu"; };
  }
  v.scrollTop = 0;
}

/* ---------- narración: cada pantalla describe sus opciones y resalta la que está nombrando ---------- */
const voz = new Audio();
let turno = 0;
const puedeNarrar = () => ajustes.sonido;   // grabaciones en audio/ (español) y audio/en/ (inglés)
function callar() {
  turno++; voz.pause();
  document.querySelectorAll(".sonando").forEach(e => e.classList.remove("sonando"));
  $("#b-oir").setAttribute("aria-pressed", "false");
}
function guion() {
  const ruta = location.hash.slice(2).split("/");
  const cat = ruta[0] === "g" && CATALOGO.categorias.find(c => c.id === ruta[1]);
  if (cat) return [["cat-" + cat.id, ".titulo"], ...CATALOGO.juegos.filter(j => j.cat === cat.id).map(j => ["juego-" + j.id, `.tarjeta[href="${j.url}"]`])];
  if (ruta[0] === "menu") return [["elige", ".titulo"], ...CATALOGO.categorias.map(c => ["cat-" + c.id, `.tarjeta[href="#/g/${c.id}"]`])];
  return [["bienvenida", "#b-iniciar"]];
}
async function narrar() {
  callar();
  if (!puedeNarrar() || $("#dialogo").open) return;
  const mio = turno;
  $("#b-oir").setAttribute("aria-pressed", "true");
  for (const [clip, donde] of guion()) {
    const el = $(donde);
    voz.src = `audio/${ajustes.idioma === "es" ? "" : ajustes.idioma + "/"}${clip}.mp3`;
    // si el navegador no deja sonar sin un toque previo (al abrir la app), queda el botón 🔊
    try { await voz.play(); } catch (_) { break; }
    if (mio !== turno) return;
    el?.classList.add("sonando");
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await new Promise(ok => { voz.onended = voz.onerror = voz.onpause = ok; });
    if (mio !== turno) return;
    el?.classList.remove("sonando");
  }
  if (mio === turno) callar();
}

/* ---------- música de fondo: la misma de los juegos; baja mientras narran (Ajustes → Música, clave "musica") ---------- */
const musica = new Audio("j/assets/audio/musica.mp3");
musica.loop = true; musica.volume = 0;
const sonarMusica = () => { if (musicaOn() && ajustes.sonido && !document.hidden) musica.play().catch(() => {}); else musica.pause(); };
setInterval(() => {
  const meta = voz.paused ? 0.16 : 0.04;
  musica.volume = Math.max(0, Math.min(1, musica.volume + Math.sign(meta - musica.volume) * Math.min(0.03, Math.abs(meta - musica.volume))));
}, 50);
document.addEventListener("pointerdown", sonarMusica, { once: true, capture: true });   // el navegador deja sonar tras el primer toque
addEventListener("pagehide", () => musica.pause());
addEventListener("pageshow", e => { if (e.persisted) sonarMusica(); });

/* ---------- ventanas ---------- */
let abierta = null;
function abrir(cual) { callar(); abierta = cual;({ perfil: vPerfil, ayuda: vAyuda, ajustes: vAjustes, candado: vCandado, padres: vPadres, privacidad: vPrivacidad })[cual](); if (!$("#dialogo").open) $("#dialogo").showModal(); }
function cambiar(clave, valor) { ajustes[clave] = valor; guardar("mf.ajustes", ajustes); pintar(); abrir(abierta); sonarMusica(); }

function vPerfil() {
  const p = progreso();
  $("#contenido").innerHTML = `<h2>${t().perfil}</h2><h3>${t().quien}</h3><div class="avatares">` +
    Object.entries(PERSONAJES).map(([k, n]) => `<button data-j="${k}" aria-pressed="${k === ajustes.jugador}"><img src="img/rostro-${k}.jpg" alt="">${n}${apodos()[k] ? `<small class="apodo"></small>` : ""}</button>`).join("") +
    `</div><div class="opcion"><label for="p-apodo">${t().apodo}</label><input id="p-apodo" maxlength="12" autocomplete="off" spellcheck="false"></div><p class="nota">${t().apodoNota}</p>` +
    `<h3></h3><div class="marcador"><div><b>${p.estrellas}</b>⭐ ${t().estrellas}</div><div><b>${p.racha}</b>🔥 ${t().racha}</div><div><b>${p.partidas}</b>🎮 ${t().partidas}</div></div>` +
    `<h3>${t().insignias}</h3><div class="insignias">${medallas(p).map(m => `<div class="${m.ok ? "" : "falta"}"><b>${m.icono}</b>${m.nombre}</div>`).join("")}</div>`;
  $("#contenido").querySelectorAll("[data-j]").forEach(b => {
    b.onclick = () => cambiar("jugador", b.dataset.j);
    const s = b.querySelector(".apodo"); if (s) s.textContent = apodos()[b.dataset.j];   // texto, no HTML
  });
  const campo = $("#p-apodo");
  campo.value = apodos()[ajustes.jugador] || "";
  campo.onchange = () => {
    const todos = apodos(), v = campo.value.replace(/\s+/g, " ").trim().slice(0, 12);
    if (v) todos[ajustes.jugador] = v; else delete todos[ajustes.jugador];
    guardar("mf.apodos", todos); pintar(); abrir("perfil");
  };
}

/* ---------- área para padres: detrás de una pregunta que un niño pequeño no suele saber ---------- */
let reto = null;
function vCandado() {
  reto = [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)];
  $("#contenido").innerHTML = `<h2>👪 ${t().padres}</h2><form id="f-candado" class="candado"><label for="c-resp">${t().candado(...reto)}</label>` +
    `<input id="c-resp" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off"><button class="accion">${t().entrar}</button><p class="nota" id="c-mal" hidden>${t().mal}</p></form>`;
  $("#c-resp").focus();
  $("#f-candado").onsubmit = e => {
    e.preventDefault();
    if (+$("#c-resp").value === reto[0] * reto[1]) abrir("padres");
    else { $("#c-mal").hidden = false; setTimeout(() => abrir("candado"), 900); }
  };
}

function vPadres() {
  const ult = d => d ? new Date(d + "T12:00").toLocaleDateString(ajustes.idioma, { day: "numeric", month: "long", year: "numeric" }) : "—";
  const L = ajustes.idioma;
  $("#contenido").innerHTML = `<h2>👪 ${t().padres}</h2>` + botonGuia() + `<h3>${t().informe}</h3>` +
    Object.keys(PERSONAJES).map(k => {
      const p = progreso(k), dias = [...p.dias].sort();
      const lista = CATALOGO.juegos.filter(j => p.juegos[j.id]).map(j => `<li>${j[L]} — ${p.juegos[j.id]} × 🎮</li>`).join("");
      return `<details class="informe"><summary><img src="img/rostro-${k}.jpg" alt=""><span data-nombre="${k}"></span><b>⭐ ${p.estrellas}</b></summary>` +
        (p.partidas ? `<p>🎮 ${p.partidas} ${t().partidas} · 📅 ${dias.length} ${t().dias} · 🔥 ${mejorRacha(p.dias)} ${t().mejor}<br>${t().ultimo}: ${ult(dias[dias.length - 1])}</p><ul>${lista}</ul>`
          : `<p>${t().sinPartidas}</p>`) +
        `<button class="accion peligro" data-borrar="${k}">🗑 ${t().borrar}</button></details>`;
    }).join("") +
    `<h3>🔓 ${t().libre}</h3><div class="opcion"><span>${t().libre}</span><button class="interruptor" role="switch" aria-checked="${!!ajustes.libre}" aria-label="${t().libre}" id="s-libre">${ajustes.libre ? t().si : t().no}</button></div><p class="nota">${t().notaLibre}</p>` +
    `<h3>${t().privacidad} · ${t().creditos}</h3><div class="opcion"><button class="accion" id="b-privacidad">🔒 ${t().privacidad}</button></div>`;
  $("#contenido").querySelectorAll("[data-nombre]").forEach(s => { s.textContent = nombreDe(s.dataset.nombre); });
  $("#contenido").querySelectorAll("[data-borrar]").forEach(b => {
    b.onclick = () => {
      const k = b.dataset.borrar;
      if (!confirm(t().seguro(nombreDe(k)))) return;
      const todo = leer("mf.progreso", {}); delete todo[k]; guardar("mf.progreso", todo);
      const a = apodos(); delete a[k]; guardar("mf.apodos", a);
      pintar(); abrir("padres");
    };
  });
  $("#b-privacidad").onclick = () => abrir("privacidad");
  $("#s-libre").onclick = () => cambiar("libre", !ajustes.libre);
}

function vPrivacidad() {
  $("#contenido").innerHTML = `<h2>🔒 ${t().privacidad}</h2>${t().textoPrivacidad.map(x => `<p>${x}</p>`).join("")}` +
    `<h3>${t().creditos}</h3>${t().textoCreditos.map(x => `<p>${x}</p>`).join("")}` +
    // redes sociales: solo aquí, dentro del área para padres (detrás de la pregunta para adultos)
    `<h3>${{ es: "Redes sociales", en: "Social media", pt: "Redes sociais", fr: "Réseaux sociaux" }[ajustes.idioma] || "Redes sociales"}</h3>` +
    [["Facebook", "https://www.facebook.com/profile.php?id=61597616122651"],
     ["YouTube", "https://www.youtube.com/@VARVARFAM"],
     ["TikTok", "https://www.tiktok.com/@varvarfam"]]
      .map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" style="display:inline-block;margin:0 14px 10px 0;font-weight:800;vertical-align:middle"><img src="img/redes/${n.toLowerCase()}.png" alt="${n}" style="display:block;height:48px;width:auto"></a>`).join("") +
    `<p class="nota"><a href="${enApp ? "https://juego.varvarfam.com/" : ""}privacidad.html" target="_blank" rel="noopener">privacidad.html</a></p>` +
    `<div class="opcion"><button class="accion" id="b-volver-padres">◀ ${t().padres}</button></div>`;
  $("#b-volver-padres").onclick = () => abrir("padres");
}

function vAyuda() {
  const L = ajustes.idioma;
  $("#contenido").innerHTML = `<h2>${t().ayuda}</h2><ol>${t().reglas.map(r => `<li>${r}</li>`).join("")}</ol><h3>${t().porTipo}</h3>` +
    CATALOGO.categorias.map(c => `<p><b>${c[L]}</b><br>${t().desc[c.id]}</p>`).join("") + botonGuia();
}

// dentro de la aplicación de Android los juegos ya vienen instalados: no hace falta descargarlos
const enApp = window.Capacitor?.isNativePlatform?.() === true;

function vAjustes() {
  const sw = (id, on, txt) => `<div class="opcion"><span>${txt}</span><button class="interruptor" role="switch" aria-checked="${on}" aria-label="${txt}" id="${id}">${on ? t().si : t().no}</button></div>`;
  $("#contenido").innerHTML = `<h2>${t().ajustes}</h2>` + sw("s-sonido", ajustes.sonido, t().sonido) + sw("s-musica", musicaOn(), t().musica) + sw("s-vibra", ajustes.vibracion, t().vibracion) +
    (navigator.vibrate ? "" : `<p class="nota">${t().notaVibra}</p>`) +
    `<div class="opcion"><label for="s-idioma">${t().idioma}</label><select id="s-idioma"><option value="es">Español</option><option value="en">English</option><option value="pt">Português</option><option value="fr">Français</option></select></div><p class="nota">${t().notaIdioma}</p>` +
    (!enApp && "serviceWorker" in navigator && window.caches ? `<div class="opcion"><span>${t().sinInternet}</span><button class="accion" id="s-bajar">${t().descargar}</button></div>` : "") +
    `<div class="opcion"><span>👪 ${t().padres}</span><button class="accion" id="s-padres">🔒 ${t().entrar}</button></div>`;
  $("#s-padres").onclick = () => abrir("candado");
  $("#s-sonido").onclick = () => cambiar("sonido", !ajustes.sonido);
  $("#s-vibra").onclick = () => { if (!ajustes.vibracion) navigator.vibrate?.(60); cambiar("vibracion", !ajustes.vibracion); };
  $("#s-musica").onclick = () => { try { localStorage.setItem("musica", musicaOn() ? "no" : "si"); } catch (_) {} abrir("ajustes"); sonarMusica(); };
  $("#s-idioma").value = ajustes.idioma;
  $("#s-idioma").onchange = e => cambiar("idioma", e.target.value);
  const bajar = $("#s-bajar");
  if (bajar) bajar.onclick = () => descargarTodo(bajar);
}

async function descargarTodo(boton) {
  boton.disabled = true;
  try {
    await navigator.serviceWorker.ready;
    const { version, archivos } = await (await fetch("archivos.json", { cache: "no-store" })).json();
    const cache = await caches.open("matefam-" + version);
    let hechos = 0;
    const cola = [...archivos];
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (cola.length) {
        const url = cola.shift();
        if (!await cache.match(url)) await cache.add(new Request(url, { cache: "reload" }));
        boton.textContent = `${t().bajando} ${Math.round(++hechos / archivos.length * 100)}%`;
      }
    }));
    boton.textContent = t().listo;
  } catch (_) { boton.textContent = t().fallo; boton.disabled = false; }
}

$("#b-perfil").onclick = () => abrir("perfil");
$("#b-ayuda").onclick = () => abrir("ayuda");
$("#b-ajustes").onclick = () => abrir("ajustes");
$("#b-cerrar").onclick = () => $("#dialogo").close();
$("#dialogo").onclick = e => { if (e.target === $("#dialogo")) $("#dialogo").close(); };
$("#b-atras").onclick = () => { location.hash = location.hash.startsWith("#/g/") ? "#/menu" : "#/"; };
document.addEventListener("pointerdown", e => { if (ajustes.vibracion && e.target.closest("button, a")) navigator.vibrate?.(15); });
$("#b-oir").onclick = () => { $("#b-oir").getAttribute("aria-pressed") === "true" ? callar() : narrar(); };
addEventListener("hashchange", () => { pintar(); narrar(); });
addEventListener("pageshow", e => { if (e.persisted) { pintar(); narrar(); } });   // al volver de un juego, se actualizan las estrellas
addEventListener("pagehide", callar);
document.addEventListener("visibilitychange", () => { if (document.hidden) callar(); });   // al minimizar, la narración se detiene
if (!enApp && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
pintar();
narrar();
