let preguntaActual = 1;
function iniciar() {
    for (let i = 2; i <= 10; i++) {
        document.getElementById("pregunta" + i).classList.add("oculto");
    }

    document.getElementById("btnRetroceder").disabled = true;
}
function validarNombre() {
    let nombre = document.getElementById("nombre").value.trim();

    if (nombre.length < 3) {
        return false;
    }
    for (let i = 0; i < nombre.length; i++) {
        let letra = nombre[i];
        if (
            !((letra >= "A" && letra <= "Z") ||
            (letra >= "a" && letra <= "z") ||
            letra === " " ||
            letra === "á" || letra === "é" || letra === "í" ||
            letra === "ó" || letra === "ú" || letra === "ñ" ||
            letra === "Á" || letra === "É" || letra === "Í" ||
            letra === "Ó" || letra === "Ú" || letra === "Ñ")
        ) {
            return false;
        }
    }
    return true;
}
function validarRaza() {
    return document.getElementById("raza").value !== "";
}
function validarClase() {
    return document.getElementById("clase").value !== "";
}
function validarReino() {
    let reino = document.getElementById("reino").value.trim();
    if (reino.length < 3) {
        return false;
    }
    for (let i = 0; i < reino.length; i++) {
        let letra = reino[i];
        if (
            !((letra >= "A" && letra <= "Z") ||
            (letra >= "a" && letra <= "z") ||
            letra === " " ||
            letra === "á" || letra === "é" || letra === "í" ||
            letra === "ó" || letra === "ú" || letra === "ñ" ||
            letra === "Á" || letra === "É" || letra === "Í" ||
            letra === "Ó" || letra === "Ú" || letra === "Ñ")
        ) {
            return false;
        }
    }
    return true;
}
function validarArma() {
    let arma = document.getElementById("arma").value.trim();
    if (arma.length < 3) {
        return false;
    }
    for (let i = 0; i < arma.length; i++) {
        let letra = arma[i];
        if (
            !((letra >= "A" && letra <= "Z") ||
            (letra >= "a" && letra <= "z") ||
            letra === " " ||
            letra === "á" || letra === "é" || letra === "í" ||
            letra === "ó" || letra === "ú" || letra === "ñ" ||
            letra === "Á" || letra === "É" || letra === "Í" ||
            letra === "Ó" || letra === "Ú" || letra === "Ñ")
        ) {
            return false;
        }
    }
    return true;
}
function validarRegistro() {
    let registro = document.getElementById("registro").value;

    if (isNaN(registro)) {
        return false;
    }
    return registro.length === 6;
}
function validarVida() {
    let vida = document.getElementById("vida").value;
    if (isNaN(vida)) {
        return false;
    }
    vida = Number(vida);
    return vida >= 1 && vida <= 999;
}
function validarBatallas() {
    let batallas = document.getElementById("batallas").value;
    if (isNaN(batallas)) {
        return false;
    }
    batallas = Number(batallas);
    return batallas >= 0;
}
function validarNacimiento() {
    let fecha = document.getElementById("nacimiento").value;
    if (fecha === "") {
        return false;
    }
    let nacimiento = new Date(fecha);
    let hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() &&
        hoy.getDate() < nacimiento.getDate())
    ) {
        edad--;
    }
    return edad >= 18;
}
function validarAventura() {
    let fecha = document.getElementById("aventura").value;

    if (fecha === "") {
        return false;
    }
    let aventura = new Date(fecha);
    let hoy = new Date();

    return aventura <= hoy;
}
function mostrarError(numero, mensaje, color) {
    document.getElementById("error" + numero).innerHTML = mensaje;
    let campo;

    if (numero === 1) campo = document.getElementById("nombre");
    if (numero === 2) campo = document.getElementById("raza");
    if (numero === 3) campo = document.getElementById("clase");
    if (numero === 4) campo = document.getElementById("reino");
    if (numero === 5) campo = document.getElementById("arma");
    if (numero === 6) campo = document.getElementById("registro");
    if (numero === 7) campo = document.getElementById("vida");
    if (numero === 8) campo = document.getElementById("batallas");
    if (numero === 9) campo = document.getElementById("nacimiento");
    if (numero === 10) campo = document.getElementById("aventura");

    campo.style.borderColor = color;
}
function bloquearCampo(numero) {
    let campo;

    if (numero === 1) campo = document.getElementById("nombre");
    if (numero === 2) campo = document.getElementById("raza");
    if (numero === 3) campo = document.getElementById("clase");
    if (numero === 4) campo = document.getElementById("reino");
    if (numero === 5) campo = document.getElementById("arma");
    if (numero === 6) campo = document.getElementById("registro");
    if (numero === 7) campo = document.getElementById("vida");
    if (numero === 8) campo = document.getElementById("batallas");
    if (numero === 9) campo = document.getElementById("nacimiento");
    if (numero === 10) campo = document.getElementById("aventura");

    campo.disabled = true;
}
function desbloquearCampo(numero) {
    let campo;

    if (numero === 1) campo = document.getElementById("nombre");
    if (numero === 2) campo = document.getElementById("raza");
    if (numero === 3) campo = document.getElementById("clase");
    if (numero === 4) campo = document.getElementById("reino");
    if (numero === 5) campo = document.getElementById("arma");
    if (numero === 6) campo = document.getElementById("registro");
    if (numero === 7) campo = document.getElementById("vida");
    if (numero === 8) campo = document.getElementById("batallas");
    if (numero === 9) campo = document.getElementById("nacimiento");
    if (numero === 10) campo = document.getElementById("aventura");

    campo.disabled = false;
}
function siguiente() {

    let valido = false;

    if (preguntaActual === 1) valido = validarNombre();
    if (preguntaActual === 2) valido = validarRaza();
    if (preguntaActual === 3) valido = validarClase();
    if (preguntaActual === 4) valido = validarReino();
    if (preguntaActual === 5) valido = validarArma();
    if (preguntaActual === 6) valido = validarRegistro();
    if (preguntaActual === 7) valido = validarVida();
    if (preguntaActual === 8) valido = validarBatallas();
    if (preguntaActual === 9) valido = validarNacimiento();
    if (preguntaActual === 10) valido = validarAventura();

    let valor = "";

    if (preguntaActual === 1) valor = document.getElementById("nombre").value;
    if (preguntaActual === 2) valor = document.getElementById("raza").value;
    if (preguntaActual === 3) valor = document.getElementById("clase").value;
    if (preguntaActual === 4) valor = document.getElementById("reino").value;
    if (preguntaActual === 5) valor = document.getElementById("arma").value;
    if (preguntaActual === 6) valor = document.getElementById("registro").value;
    if (preguntaActual === 7) valor = document.getElementById("vida").value;
    if (preguntaActual === 8) valor = document.getElementById("batallas").value;
    if (preguntaActual === 9) valor = document.getElementById("nacimiento").value;
    if (preguntaActual === 10) valor = document.getElementById("aventura").value;

    if (valor.trim() === "") {
        mostrarError(preguntaActual, "Debe completar el campo.", "gray");
        return;
    }
    if (!valido) {
        mostrarError(preguntaActual, "Dato inválido.", "red");
        return;
    }
    mostrarError(preguntaActual, "", "green");
    bloquearCampo(preguntaActual);
    if (preguntaActual < 10) {
        document.getElementById("pregunta" + preguntaActual).classList.add("oculto");
        preguntaActual++;

        document.getElementById("pregunta" + preguntaActual).classList.remove("oculto");
        document.getElementById("btnRetroceder").disabled = false;
    }
    else {
        document.getElementById("btnSiguiente").style.display = "none";
        document.getElementById("btnRetroceder").style.display = "none";
        document.getElementById("botones").children[2].style.display = "none";

        let nombre = document.getElementById("nombre").value;
        let raza = document.getElementById("raza").value;
        let clase = document.getElementById("clase").value;

        document.getElementById("final").innerHTML =
            "■■ ¡Registro exitoso, " + nombre +
            "! Tu leyenda comienza hoy. ¡Que la Gran Alianza guíe tus pasos, " +
            clase + " de raza " + raza + "! ■■";
    }
}
function retroceder() {
    if (preguntaActual > 1) {

        document.getElementById("pregunta" + preguntaActual).classList.add("oculto");
        preguntaActual--;
        document.getElementById("pregunta" + preguntaActual).classList.remove("oculto");
        desbloquearCampo(preguntaActual);
    }
    if (preguntaActual === 1) {
        document.getElementById("btnRetroceder").disabled = true;
    }
}
function reiniciar() {
    location.reload();
}