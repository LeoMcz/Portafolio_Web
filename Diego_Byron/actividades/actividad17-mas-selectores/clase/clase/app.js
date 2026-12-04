
const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");
const informacion = document.getElementById("informacion");

const botonTitulo = document.getElementById("botonTitulo");
const botonInformacion = document.getElementById("botonInformacion");
const botonColor = document.getElementById("botonColor");
const botonRestaurar = document.getElementById("botonRestaurar");

// Cambiar el título
botonTitulo.addEventListener("click", function() {
    titulo.textContent = "¡Bienvenido al universo!";
});

// Cambiar información de Marte
botonInformacion.addEventListener("click", function() {
    informacion.textContent =
        "Marte tiene dos lunas: Fobos y Deimos. " +
        "Además, posee volcanes y antiguos cauces de agua.";
});

// Cambiar el color de la descripción
botonColor.addEventListener("click", function() {
    descripcion.style.color = "blue";
});

// Cambiar información de los planetas usando clases
function cambiarInformacion() {
    let planetas = document.getElementsByClassName("informacion");

    planetas[0].textContent = "Marte es un planeta rocoso y frío.";
    planetas[1].textContent = "Júpiter es un gigante gaseoso.";
    planetas[2].textContent = "Los anillos de Saturno contienen hielo y roca.";
}

// Cambiar los datos curiosos
function cambiarDatos() {
    let datos = document.getElementsByClassName("dato");

    datos[0].textContent = "La Luna influye en las mareas terrestres.";
    datos[1].textContent = "La luz del Sol tarda unos 8 minutos en llegar a la Tierra.";
    datos[2].textContent = "La Vía Láctea es la galaxia donde vivimos.";
}

// Restaurar la página
botonRestaurar.addEventListener("click", function() {
    location.reload();
});
