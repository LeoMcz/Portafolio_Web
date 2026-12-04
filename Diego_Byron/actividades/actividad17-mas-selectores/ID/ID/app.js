
// Seleccionar los elementos por su ID
const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");
const informacion = document.getElementById("informacion");

const botonTitulo = document.getElementById("botonTitulo");
const botonInformacion = document.getElementById("botonInformacion");
const botonColor = document.getElementById("botonColor");
const botonRestaurar = document.getElementById("botonRestaurar");

// Cambiar el título principal
botonTitulo.addEventListener("click", function() {
    titulo.textContent = "¡Bienvenido al universo!";
});

// Mostrar información adicional sobre Marte
botonInformacion.addEventListener("click", function() {
    informacion.textContent =
        "Marte tiene dos lunas: Fobos y Deimos. " +
        "Además, posee volcanes y antiguos cauces de agua.";
});

// Cambiar el color de la descripción
botonColor.addEventListener("click", function() {
    descripcion.style.color = "blue";
});

// Restaurar el contenido original
botonRestaurar.addEventListener("click", function() {
    titulo.textContent = "Explorando el universo";

    descripcion.textContent =
        "Descubre los misterios del espacio y los planetas " +
        "de nuestro sistema solar.";

    informacion.textContent =
        "Marte es conocido como el planeta rojo debido " +
        "al óxido de hierro presente en su superficie.";

    descripcion.style.color = "black";
});
