const botonId = document.getElementById("botonId");
const botonClase = document.getElementById("botonClase");
const botonEtiqueta = document.getElementById("botonEtiqueta");
const botonNombre = document.getElementById("botonNombre");
const resultado = document.getElementById("resultado");

// 1. Seleccionar por ID
botonId.addEventListener("click", function() {
    const titulo = document.getElementById("titulo");

    titulo.textContent = "¡Cuida tu salud cada día!";

    resultado.textContent =
        "Se modificó el título utilizando getElementById().";
});
// 2. Seleccionar por clase
botonClase.addEventListener("click", function() {
    const consejos =
        document.getElementsByClassName("consejo");

    for (let i = 0; i < consejos.length; i++) {
        consejos[i].style.backgroundColor = "#b7e4c7";
        consejos[i].style.border = "2px solid #276749";
    }
    resultado.textContent =
        "Se modificaron los " + consejos.length +
        " consejos utilizando getElementsByClassName().";
});
// 3. Seleccionar por etiqueta
botonEtiqueta.addEventListener("click", function() {
    const parrafos = document.getElementsByTagName("p");

    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.fontSize = "18px";
    }
    resultado.textContent =
        "Se modificaron " + parrafos.length +
        " párrafos utilizando getElementsByTagName().";
});
// 4. Seleccionar por atributo name
botonNombre.addEventListener("click", function() {
    const habitos = document.getElementsByName("habito");
    let seleccionado = "";

    for (let i = 0; i < habitos.length; i++) {
        if (habitos[i].checked) {
            seleccionado = habitos[i].value;
        }
    }
    if (seleccionado !== "") {
        resultado.textContent =
            "Elegiste mejorar el hábito de: " + seleccionado + ".";
    } else {
        resultado.textContent =
            "Primero selecciona un hábito.";
    }
});
