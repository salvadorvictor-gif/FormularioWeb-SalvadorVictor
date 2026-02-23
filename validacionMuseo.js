//Fallos incializados
let reservasFallidas = 0;
const MAXIMO_INTENTOS = 3;


//Variables

const formulario = document.getElementById("formReserva");
const cajaMensaje = document.getElementById("mensajeFinal");

const entradaNombre = document.getElementById("nombre");
const entradaEmail = document.getElementById("email");
const entradaVisitantes = document.getElementById("visitantes");
const entradaFecha = document.getElementById("fecha");
const entradaTipo = document.getElementById("tipoEntrada");
const entradaCarnet = document.getElementById("carnet");
const entradaIdioma = document.getElementById("idioma");
const entradaNormas = document.getElementById("terminos");



//Validar los errores mediante if

function validarReserva() {

    //validar nombre
    if (!entradaNombre.value.trim()) {
        entradaNombre.classList.add("error");
        throw "El nombre es obligatorio.";
    }

     if (entradaNombre.value.trim().length < 3) {
        entradaNombre.classList.add("error");
        throw "El nombre no cumple el formato";
    }

      //validar email
    if (!entradaEmail.value.trim()) {
        entradaNombre.classList.add("error");
        throw "El correo es obligatorio.";
    }
    if (!entradaEmail.value.includes("@")) {
        entradaEmail.classList.add("error");
        throw "Debes introducir un correo válido.";
    }
    
    //validar numero de visitantes
    const visitantes = Number(entradaVisitantes.value);

    if (visitantes < 1 || visitantes > 10) { //Concateno las condiciones en un mismo if
        entradaVisitantes.classList.add("error");
        throw "Número de visitantes inválido (1-10).";
    }

    if (!entradaFecha.value) {
        entradaFecha.classList.add("error");
        throw "Debes seleccionar una fecha.";
    }

    //constante para la fecha que ha seleccionado el usuario y la fecha actual
    const fechaSeleccionada = new Date(entradaFecha.value);
    const hoy = new Date();

    if (fechaSeleccionada < hoy) {
        entradaFecha.classList.add("error");
        throw "La fecha no puede haber pasado ya.";
    }
    //Queria hacer que los domingos no se pudiesen seleccionar y he pedido ayuda a la IA que me a proporcionado el "GetDay" que elige un dia de la semana por el número
    if (fechaSeleccionada.getDay() === 7) {
        entradaFecha.classList.add("error");
        throw "El museo está cerrado los domingos.";
    }

    if (!entradaTipo.value) {
        entradaTipo.classList.add("error");
        throw "Debes seleccionar un tipo de entrada.";
    }

    //aquí utilizo un conector logico and para que los dos valores tengan que ser true para que se ejecute el if
    if (entradaTipo.value === "estudiante" && !entradaCarnet.value.trim()) {
        entradaCarnet.classList.add("error");
        throw "Los estudiantes deben introducir carnet.";
    }

    //validar visita guiada
    const guiadaSeleccionada = document.querySelector('input[name="guiada"]:checked');

    if (!guiadaSeleccionada) {
        throw "Debe indicar si desea visita guiada.";
    }

    if (guiadaSeleccionada.value === "si" && !entradaIdioma.value) {
        entradaIdioma.classList.add("error");
        throw "Debe seleccionar idioma para visita guiada.";
    }

    if (!entradaNormas.checked) {
        entradaNormas.classList.add("error");
        throw "Debe aceptar las normas del museo.";
    }
}

//Limpieza del formulario
function limpiarErrores() {
    const campos = formulario.querySelectorAll("input, select");
    campos.forEach(campo => campo.classList.remove("error"));
}

//función para poder cargar el texto en la caja del mensaje y una clase de css
function mostrarMensaje(texto, tipoClase) {
    cajaMensaje.textContent = texto;
    cajaMensaje.className =  tipoClase;
}


//Event listener para el boton submit

formulario.addEventListener("submit", function (e) {

    e.preventDefault();
    limpiarErrores();
    // el try and catch lo que hace es ejecutar la validación y en caso de que no haya error el formulario se "enviaria", en caso de que falle se ejecutaria el catch
    try {

        validarReserva();

        mostrarMensaje("Reserva realizada correctamente.", "correcto");
        formulario.reset();

    } catch (error) {

        reservasFallidas++;

        mostrarMensaje(error, ""); 

        if (reservasFallidas >= MAXIMO_INTENTOS) {
            mostrarMensaje("Demasiados intentos fallidos. Sistema bloqueado.", "error-mensaje");
            formulario.querySelector("button").disabled = true; //deshabilito el boton para que no se pueda volver a clicar
        }
    }

});