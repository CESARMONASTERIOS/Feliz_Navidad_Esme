const boton = document.getElementById("btnMensaje");
const mensaje = document.getElementById("mensaje");
const textoEl = document.getElementById("texto");
const btnTulipanes = document.getElementById("btnTulipanes");
const music = document.getElementById("music");

const texto = `
✨ Feliz Nochebuena y Feliz Navidad 🎄🎁

Espero que estos dos días los pases muy bien 😊💫,
eres una gran persona 💖.

Me agradó conocerte en el voluntariado 🤍🌟,
espero que cumplas todos tus deseos ✨.

Recuerda que siempre contarás conmigo 🤝💌
y estaré contigo hasta que tú me lo permitas 🌹.
`;

let i = 0;

boton.addEventListener("click", () => {
  boton.style.display = "none";
  mensaje.classList.remove("hidden");
  music.play();
  escribir();
});

function escribir() {
  if (i < texto.length) {
    textoEl.innerHTML += texto[i] === "\n" ? "<br>" : texto[i];
    i++;
    setTimeout(escribir, 40);
  } else {
    btnTulipanes.classList.remove("hidden");
  }
}

btnTulipanes.addEventListener("click", () => {
  window.location.href = "scene.html";
});
