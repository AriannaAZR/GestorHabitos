const habitoInput = document.getElementById('habitoI');
const boton = document.getElementById('btnAgregar');
const habitoList = document.getElementById('habitoList');
const contadorTxt = document.getElementById('contador');

let completados = 0;

// 1. FUNCIÓN MAESTRA: Crea el hábito en la pantalla
function crearElementoHabito(texto, estaCompletado = false) {
    const listHabito = document.createElement('li');
    if (estaCompletado) {
        listHabito.classList.add('completado');
        completados++;
        actualizarContador();
    }

    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto;

    const btnCheck = document.createElement('button');
    btnCheck.textContent = '✅';
    btnCheck.onclick = function() {
        listHabito.classList.toggle('completado');
        
        // Lógica del contador
        if (listHabito.classList.contains('completado')) {
            completados++;
        } else {
            completados--;
        }
        
        actualizarContador();
        guardarEnLocalStorage(); // Guardar cambio de estado
    };

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = ' ❌ Eliminar';
    btnEliminar.onclick = function() {
        if (listHabito.classList.contains('completado')) {
            completados--;
            actualizarContador();
        }
        listHabito.remove();
        guardarEnLocalStorage(); // Guardar que se eliminó
    };

    listHabito.appendChild(spanTexto);
    listHabito.appendChild(btnCheck);
    listHabito.appendChild(btnEliminar);
    habitoList.appendChild(listHabito);
}

function guardarEnLocalStorage() {
    const todosLosHabitos = [];
    document.querySelectorAll('#habitoList li').forEach(li => {
        todosLosHabitos.push({
            texto: li.querySelector('span').textContent,
            completado: li.classList.contains('completado')
        });
    });
    localStorage.setItem('misHabitosGuardados', JSON.stringify(todosLosHabitos));
}

// 3. CARGAR: Lee lo que guardamos al refrescar la página
function cargarDeLocalStorage() {
    const datos = localStorage.getItem('misHabitosGuardados');
    if (datos) {
        const habitosRecuperados = JSON.parse(datos);
        habitosRecuperados.forEach(h => crearElementoHabito(h.texto, h.completado));
    }
}

// 4. ACTUALIZAR CONTADOR
function actualizarContador() {
    contadorTxt.innerText = completados;
}

boton.addEventListener('click', () => {
    const valor = habitoInput.value;
    if (valor === '') return alert("Escribe algo");

    crearElementoHabito(valor);
    guardarEnLocalStorage(); // Guardar el nuevo hábito
    habitoInput.value = '';
});

cargarDeLocalStorage();