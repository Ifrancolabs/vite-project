import './style.css'
const vistaInicio = document.getElementById('vista-inicio');
const vistaSobreMi = document.getElementById('vista-sobre-mi');
const btnSobreMi = document.getElementById('btn-sobre-mi');
const btnInicio = document.getElementById('btn-inicio');
const btnVolver = document.getElementById('btn-volver');

function cambiarVista(actual, siguiente) {
  if (actual.classList.contains('hidden')) return;

  // 1. Anima la salida de la vista actual
  actual.classList.remove('vista-visible');
  actual.classList.add('vista-oculta');

  // 2. Espera a que termine la transición (350ms) para cambiarlas
  setTimeout(() => {
    actual.classList.add('hidden');
    siguiente.classList.remove('hidden');

    // Pequeño respiro para que el navegador aplique la animación de entrada
    requestAnimationFrame(() => {
      siguiente.classList.remove('vista-oculta');
      siguiente.classList.add('vista-visible');
    });
  }, 350);
}

btnSobreMi?.addEventListener('click', (e) => {
  e.preventDefault();
  cambiarVista(vistaInicio, vistaSobreMi);
});

[btnInicio, btnVolver].forEach((btn) => {
  btn?.addEventListener('click', (e) => {
    e.preventDefault();
    cambiarVista(vistaSobreMi, vistaInicio);
  });
});