const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function(evento) {

  evento.preventDefault();

  alert('Mensaje enviado correctamente 🎬');

  formulario.reset();

});
