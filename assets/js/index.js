
arregloTareas = [    ]

const mostrarTareas = function() {
    const total = document.querySelector('#item');
    const id = document.querySelector('#item2');
    const tarea = document.querySelector('#item3');
    const check = document.querySelector('#item4');
    const eliminar = document.querySelector('#item5');

    let htmlId = '';
    let htmlDescripcion = '';
    let htmlCheck = '';
    let htmlEliminar = '';

    for (const indice of arregloTareas) {
        htmlId += `<li>${indice.id}</li>`;
        htmlDescripcion += `<li>${indice.descripcion}</li>`;
        htmlCheck += `<li><input onclick="terminarTarea(this,${indice.id});" type="checkbox" ${indice.completada ? 'checked' : ''}></li>`;
        htmlEliminar += `<li><button onclick="eliminarTarea(${indice.id});" type="button"><i class="fa-solid fa-x"></i></button></li>`;        
    }
    id.innerHTML = htmlId;
    tarea.innerHTML = htmlDescripcion;
    check.innerHTML = htmlCheck;
    eliminar.innerHTML = htmlEliminar;
    total.innerHTML = arregloTareas.length;

}

mostrarTareas();

let cont = 10;

const agregarTarea = function() {
    const inputTarea = document.querySelector('#input');

    

    const objetoTarea = {
        id: cont,
        descripcion: inputTarea.value,
        completada: false
    }

    arregloTareas.push(objetoTarea);
    cont++;
    mostrarTareas();
    inputTarea.value = '';

}

const botonAgregar = document.querySelector('#agregar');
botonAgregar.addEventListener('click', () => {
    const input = document.querySelector('#input');
    if (input.value.trim() === '') {
        alert('El campo de tarea no puede estar vacío');
        return;
    }
    agregarTarea();
});

const eliminarTarea = function(idposition) {
    const terminado = document.querySelector('#item1');
    const index = arregloTareas.findIndex((indice) => indice.id === idposition);
    arregloTareas.splice(index, 1);
    mostrarTareas();
    const tareasCompletadas = arregloTareas.filter(tarea => tarea.completada === true);
    terminado.innerHTML = tareasCompletadas.length;
}


const terminarTarea = function(checkElement, idposition) {
    const terminado = document.querySelector('#item1');

    const index = arregloTareas.findIndex((indice) => indice.id === idposition);
    if (checkElement.checked) {
            arregloTareas[index].completada = true;
            const tareasCompletadas = arregloTareas.filter(tarea => tarea.completada === true);
            terminado.innerHTML = tareasCompletadas.length;
        } else {
            arregloTareas[index].completada = false;
            const tareasCompletadas = arregloTareas.filter(tarea => tarea.completada === true);
            terminado.innerHTML = tareasCompletadas.length;
        }
}





