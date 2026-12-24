import './style.css'

const vistaInicio = document.getElementById('vista-inicio');
const vistaSobreMi = document.getElementById('vista-sobre-mi');
const btnSobreMi = document.getElementById('btn-sobre-mi');
const btnInicio = document.getElementById('btn-inicio');

function actualizarVistas() {
  const scrollActual = window.scrollY;
  const umbral = window.innerHeight * 0.35; // punto donde hace el cambio

  if (scrollActual > umbral) {
    vistaInicio.classList.remove('vista-visible');
    vistaInicio.classList.add('vista-oculta');

    vistaSobreMi.classList.remove('vista-oculta');
    vistaSobreMi.classList.add('vista-visible');
  } else {
    vistaInicio.classList.remove('vista-oculta');
    vistaInicio.classList.add('vista-visible');

    vistaSobreMi.classList.remove('vista-visible');
    vistaSobreMi.classList.add('vista-oculta');
  }
}

window.addEventListener('scroll', actualizarVistas);
actualizarVistas();

// Navegación suave desde los botones del nav
btnSobreMi?.addEventListener('click', (e) => {
  e.preventDefault();
  vistaSobreMi.scrollIntoView({ behavior: 'smooth' });
});

btnInicio?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});