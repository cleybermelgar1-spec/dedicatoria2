// Fecha de tu aniversario: 1 de junio de 2026
const fechaAniversario = new Date("Jun 1, 2026 00:00:00").getTime();

const countdown = document.getElementById("countdown");

setInterval(() => {
  const ahora = new Date().getTime();
  const diferencia = fechaAniversario - ahora;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  countdown.innerHTML = `${dias} días ${horas}h ${minutos}m ${segundos}s`;

  if (diferencia < 0) {
    countdown.innerHTML = "🎉 ¡Feliz aniversario, mi amor! 🎉";
    document.querySelector(".mensaje").innerHTML = "Hoy celebramos nuestro primer año juntos 💜";
  }
}, 1000);

// Mostrar mensaje oculto con animación
document.getElementById("sorpresa").addEventListener("click", () => {
  const mensaje = document.getElementById("mensajeOculto");
  mensaje.style.display = "block";
  mensaje.style.animation = "aparecer 1s ease forwards";
});