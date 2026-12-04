
"use strict";

// ==========================================
// SELECTOR 1: getElementById()
// ==========================================

// Seleccionamos elementos mediante su atributo id.
const tituloPrincipal = document.getElementById("tituloPrincipal");
const descripcion = document.getElementById("descripcion");
const btnTitulo = document.getElementById("btnTitulo");
const btnDescripcion = document.getElementById("btnDescripcion");

btnTitulo.addEventListener("click", function () {
    tituloPrincipal.textContent = "¡Atrápalos a todos!";
});

btnDescripcion.addEventListener("click", function () {
    descripcion.textContent =
        "¡Explora el mundo Pokémon y descubre nuevas criaturas!";
});


// ==========================================
// SELECTOR 2: getElementsByClassName()
// ==========================================

// Seleccionamos todas las tarjetas con la clase "pokemon".
const pokemones = document.getElementsByClassName("pokemon");
const btnClase = document.getElementById("btnClase");
const estadoClase = document.getElementById("estadoClase");

let estiloAplicado = false;

btnClase.addEventListener("click", function () {
    // Recorremos todos los elementos encontrados.
    for (let i = 0; i < pokemones.length; i++) {
        pokemones[i].classList.toggle("tarjeta-destacada");
    }

    estiloAplicado = !estiloAplicado;

    estadoClase.textContent = estiloAplicado
        ? "Se aplicó el estilo a todas las tarjetas."
        : "Se restauró el estilo de las tarjetas.";
});


// ==========================================
// SELECTOR 3: getElementsByTagName()
// ==========================================

// Seleccionamos todos los encabezados h3 de la página.
const encabezados = document.getElementsByTagName("h3");
const btnEtiqueta = document.getElementById("btnEtiqueta");
const estadoEtiqueta = document.getElementById("estadoEtiqueta");

let colorAplicado = false;

btnEtiqueta.addEventListener("click", function () {
    // Cambiamos el color de cada encabezado h3.
    for (let i = 0; i < encabezados.length; i++) {
        encabezados[i].classList.toggle("encabezado-destacado");
    }

    colorAplicado = !colorAplicado;

    estadoEtiqueta.textContent = colorAplicado
        ? "Se cambió el estilo de todos los encabezados h3."
        : "Se restauró el estilo de los encabezados h3.";
});


// ==========================================
// SELECTOR 4: getElementsByName()
// ==========================================

// Seleccionamos todos los campos que comparten el mismo name.
const tiposPokemon = document.getElementsByName("tipoPokemon");
const formularioPokemon = document.getElementById("formularioPokemon");
const resultadoTipo = document.getElementById("resultadoTipo");

formularioPokemon.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let tipoSeleccionado = "";

    // Buscamos cuál de los botones de opción está seleccionado.
    for (let i = 0; i < tiposPokemon.length; i++) {
        if (tiposPokemon[i].checked) {
            tipoSeleccionado = tiposPokemon[i].value;
            break;
        }
    }

    if (tipoSeleccionado !== "") {
        resultadoTipo.textContent =
            "Tu tipo Pokémon favorito es: " + tipoSeleccionado + ".";
    } else {
        resultadoTipo.textContent =
            "Selecciona un tipo antes de confirmar.";
    }
});
