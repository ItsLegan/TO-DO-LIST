// =======================
// SELECCIÓN DE ELEMENTOS
// =======================

const lista = document.getElementById('lista-tareas') // contenedor donde van las tareas
const input = document.getElementById('ingresar-tarea') // input donde el usuario escribe
const boton = document.querySelector('button') // botón para crear tarea


// =======================
// FUNCIÓN PRINCIPAL
// =======================

function crearTarea(){

 let texto = input.value // obtenemos el valor del input

 // validación: evitar tareas vacías
 if (texto === "") {
    return alert("Este campo no puede estar vacio");
 }

 // =======================
 // CREACIÓN DE LA TAREA
 // =======================

 const tareaNueva = document.createElement('div') // contenedor de cada tarea
 tareaNueva.classList.add('tarea')

 const textoTarea = document.createElement('p') // elemento para el texto
 textoTarea.innerText = texto
 tareaNueva.appendChild(textoTarea)

 // agregamos la tarea a la lista
 lista.appendChild(tareaNueva)

 // limpiamos el input después de crear la tarea
 input.value = ""


 // =======================
 // CREACIÓN DE ICONOS
 // =======================

 const iconoCompletar = document.createElement('i') // icono para completar
 const iconoEliminar = document.createElement('i') // icono para eliminar

 // clases de bootstrap + tus estilos
 iconoCompletar.classList.add("bi", "bi-check-circle-fill", "icono-completar")
 iconoEliminar.classList.add("bi", "bi-trash3-fill", "icono-eliminar")


 // =======================
 // CONTENEDOR DE ICONOS
 // =======================

 const contenedorIconos = document.createElement("div") // agrupa los iconos
 contenedorIconos.classList.add("contenedor-iconos")

 // metemos los iconos dentro del contenedor
 contenedorIconos.appendChild(iconoCompletar)
 contenedorIconos.appendChild(iconoEliminar)

 // agregamos el contenedor a la tarea(div)
 tareaNueva.appendChild(contenedorIconos)


 // =======================
 // EVENTOS DE LOS ICONOS
 // =======================

 // marcar tarea como completada (toggle agrega/quita la clase)
 iconoCompletar.addEventListener("click", function(){
    tareaNueva.classList.toggle("completada")
 })

 // eliminar tarea del DOM
 iconoEliminar.addEventListener("click", function(){
    tareaNueva.remove()
 })
}


// =======================
// EVENTOS GENERALES
// =======================

// crear tarea con botón
boton.addEventListener('click', crearTarea)

// crear tarea con tecla Enter
input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
        crearTarea()
    }
})