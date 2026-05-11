function mostrarSeccion(id) {
  const secciones = document.querySelectorAll('.seccion');

  secciones.forEach(sec => {
    sec.classList.remove('activa');
  });

  document.getElementById(id).classList.add('activa');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ACORDEÓN */
const items = document.querySelectorAll('.item');

items.forEach(item => {
  item.querySelector('.titulo-item').addEventListener('click', () => {

    items.forEach(i => {
      if (i !== item) i.classList.remove('activo');
    });

    item.classList.toggle('activo');
  });
});