const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const pregunta = document.getElementById("pregunta");
const teAmo = document.getElementById("teAmo");
const contenedor = document.getElementById("corazones");
const music = document.getElementById("music");

/* BOTÓN SÍ */
btnSi.addEventListener("click", () => {
    pregunta.style.display = "none";  // Oculta la pregunta
    teAmo.classList.remove("oculto"); // Muestra TE AMO
    setTimeout(() => teAmo.style.opacity = 1, 100);

    music.play();

    // Inicia la lluvia de corazones
    setInterval(crearCorazon, 250);
});

/* BOTÓN NO QUE HUYE */
btnNo.addEventListener("mouseover", () => {
    btnNo.style.position = "absolute";
    btnNo.style.left = Math.random() * 80 + "%";
    btnNo.style.top = Math.random() * 80 + "%";
});

/* CREA CORAZONES PIXELADOS */
function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");

    const corazonesPixel = ["💗", "💖", "💘", "💕"];
    corazon.textContent = corazonesPixel[Math.floor(Math.random() * corazonesPixel.length)];

    // Posición alrededor del TE AMO
    corazon.style.left = Math.random() * 100 + "%";
    corazon.style.fontSize = Math.random() * 20 + 20 + "px";

    contenedor.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 3000);
}
