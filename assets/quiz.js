// Widget de quiz compartido. Uso:
// <div class="quiz" data-correcta="1">
//   <p class="preg">¿Pregunta?</p>
//   <button>Opción A</button><button>Opción B</button>
//   <div class="fb"></div>
// </div>
document.querySelectorAll('.quiz').forEach(function (q) {
  var correcta = parseInt(q.getAttribute('data-correcta'), 10);
  var botones = q.querySelectorAll('button');
  var fb = q.querySelector('.fb');
  botones.forEach(function (b, i) {
    b.addEventListener('click', function () {
      botones.forEach(function (x) { x.classList.remove('bien', 'mal'); });
      if (i === correcta) {
        b.classList.add('bien');
        if (fb) fb.textContent = '✓ Correcto.';
      } else {
        b.classList.add('mal');
        botones[correcta].classList.add('bien');
        if (fb) fb.textContent = '✗ La respuesta correcta está marcada en verde.';
      }
    });
  });
});
