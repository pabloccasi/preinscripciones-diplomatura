const form = document.getElementById("logInForm");
const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbzhAlxxF2MkLkm-ta7TmyPDnl8UAk3i_tUTS1jX1__FfWRdSCEFzucq0ZZpIZbLYWTFfQ/exec";

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const datos = {
    apellido: document.getElementById("inputApellido").value,
    nombre: document.getElementById("inputNombre").value,
    email: document.getElementById("inputEmail").value,
    dni: document.getElementById("inputDni").value,
    telefono: document.getElementById("inputTelefono").value
  };

  fetch(URL_SCRIPT, {
    method: "POST",
    body: JSON.stringify(datos)
  })
    .then(function () {
      alert("¡Preinscripción enviada!");
      form.reset();
    })
    .catch(function (error) {
      alert("Hubo un error, intentá de nuevo.");
      console.error(error);
    });
});
