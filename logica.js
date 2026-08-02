// Seleccionar los elementos HTML.
const input = document.getElementById('ingresar-tarea');
const boton = document.querySelector('button');
const listaDeTareas = document.getElementById('lista-de-tareas');
const contador = document.getElementById('contador');
const mensajeVacio = document.getElementById('mensaje-vacio');

boton.addEventListener('click', agregarTarea);
input.addEventListener('keydown', (e) => {
  if (e.key == 'Enter') {
    agregarTarea();
  }
});

// Crear y agregar una tarea a la lista de tareas
// en el DOM.
function agregarTarea() {
  if (input.value) {
    // Crear tarea.
    let tareaNueva = document.createElement('div');
    tareaNueva.classList.add('tarea');

    // Texto ingresado por el usuario.
    let texto = document.createElement('p');
    texto.innerText = input.value;
    tareaNueva.appendChild(texto);

    // Crear y agregar contenedor de los iconos
    let iconos = document.createElement('div');
    iconos.classList.add('iconos');
    tareaNueva.appendChild(iconos);

    // Crear y agregar iconos.
    let completar = document.createElement('i');
    completar.classList.add('bi', 'bi-check-circle-fill', 'icono-completar');
    completar.addEventListener('click', completarTarea);

    let editar = document.createElement('i');
    editar.classList.add('bi', 'bi-pencil-fill', 'icono-editar');
    editar.addEventListener('click', editarTarea);

    let eliminar = document.createElement('i');
    eliminar.classList.add('bi', 'bi-trash3-fill', 'icono-eliminar');
    eliminar.addEventListener('click', eliminarTarea);

    iconos.append(completar, editar, eliminar);

    // Agregar la tarea a la lista.
    listaDeTareas.appendChild(tareaNueva);

    // Limpiar el input despues de agregar la tarea.
    input.value = '';
    input.focus();

    actualizarEstado();
  } else {
    alert('Por favor ingresa una tarea.');
  }
}

// Actualiza el contador de tareas pendientes y muestra
// u oculta el mensaje de "lista vacia".
function actualizarEstado() {
  let todasLasTareas = document.querySelectorAll('.tarea');
  let pendientes = document.querySelectorAll('.tarea:not(.completada)');

  if (todasLasTareas.length === 0) {
    mensajeVacio.style.display = 'block';
    contador.innerText = 'No tienes tareas pendientes';
  } else {
    mensajeVacio.style.display = 'none';
    contador.innerText = `${pendientes.length} tarea(s) pendiente(s) de ${todasLasTareas.length} en total`;
  }
}

// Marcar una tarea como completada (tachar).
function completarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  tarea.classList.toggle('completada');
  actualizarEstado();
}

// Editar el texto de una tarea existente.
function editarTarea(e) {
  let icono = e.target;
  let tarea = icono.parentNode.parentNode;
  let texto = tarea.querySelector('p');

  // Si el icono todavia dice "lapiz", entramos en modo edicion.
  if (icono.classList.contains('bi-pencil-fill')) {
    texto.contentEditable = true;
    texto.classList.add('editando');
    texto.focus();

    // Poner el cursor al final del texto.
    let rango = document.createRange();
    rango.selectNodeContents(texto);
    rango.collapse(false);
    let seleccion = window.getSelection();
    seleccion.removeAllRanges();
    seleccion.addRange(rango);

    // Cambiar el icono de lapiz por un check para guardar.
    icono.classList.remove('bi-pencil-fill');
    icono.classList.add('bi-check-lg');
  } else {
    // Ya esta en modo edicion, entonces guardamos los cambios.
    guardarEdicion(texto, icono);
  }
}

// Guarda el texto editado y vuelve al modo normal.
function guardarEdicion(texto, icono) {
  // Evitar que quede una tarea vacia.
  if (texto.innerText.trim() === '') {
    alert('La tarea no puede quedar vacia.');
    texto.focus();
    return;
  }

  texto.contentEditable = false;
  texto.classList.remove('editando');

  icono.classList.remove('bi-check-lg');
  icono.classList.add('bi-pencil-fill');
}

// Eliminar una tarea del DOM.
function eliminarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  tarea.remove();
  actualizarEstado();
}

// Mostrar el mensaje de "lista vacia" correctamente al cargar la pagina.
actualizarEstado();