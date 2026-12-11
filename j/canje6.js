/* Sumas y restas hasta el 100 (horizontal): en las sumas, cuando en la canasta hay diez unidades sueltas se juntan en
   una decena. Las diez quedan en tono bajo con fondo naranja y aparece una decena nueva del mismo naranja (13 = 1 decena
   y 3 unidades). El total contado no cambia. Se carga después del juego (construir.py) y no cambia las restas. */
(() => {
  const estilo = document.createElement("style");
  estilo.textContent = `
    #box .obj.canjeada { width:calc(var(--s) * .85); height:calc(var(--s) * .85); border-radius:50%; background:#ff9f45; box-shadow:0 0 0 3px #ff9f45; outline:2px dashed #7a3500; outline-offset:2px; opacity:.6; cursor:default; }
    #box .obj.canjeada b { display:none; }
    .decena-nueva { position:relative; width:52px; height:80px; box-sizing:border-box; padding:3px; display:grid; grid-template-columns:1fr 1fr; place-items:center;
      background:#ffb066; border:4px solid #d9660b; border-radius:12px; margin:0 8px 8px; animation:appear .5s cubic-bezier(.3,1.6,.5,1) both; }
    .decena-nueva > svg { width:19px; height:13px; }
    .decena-nueva > em { position:absolute; left:50%; bottom:-14px; translate:-50% 0; padding:0 8px; border-radius:12px; background:#d9660b; color:#fff;
      font-style:normal; font-weight:800; font-size:19px; line-height:24px; white-space:nowrap; }`;
  document.head.appendChild(estilo);

  const baseMover = move;
  move = function (el) {
    baseMover(el);
    if (state.p.op !== "suma") return;
    const sueltas = [...document.querySelectorAll("#box .obj:not(.ten):not(.canjeada)")];
    if (sueltas.length < 10) return;
    const diez = sueltas.slice(0, 10), paquete = document.createElement("div");
    const nombre = MF_EN ? "1 ten" : MF_PT ? "1 dezena" : MF_FR ? "1 dizaine" : "1 decena";
    paquete.className = "decena-nueva";
    paquete.setAttribute("role", "img"); paquete.setAttribute("aria-label", nombre);
    paquete.innerHTML = diez.map(o => o.querySelector("svg").outerHTML).join("") + `<em>${nombre}</em>`;
    diez.forEach(o => { o.classList.add("canjeada"); o.setAttribute("aria-disabled", "true"); });
    $("#box").insertBefore(paquete, diez[0]);
  };
})();
