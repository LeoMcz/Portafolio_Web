// Seleccionar elementos por nombre de etiqueta
const titulos = document.getElementsByTagName("h1");
const subtitulos = document.getElementsByTagName("h2");
const parrafos = document.getElementsByTagName("p");
const botones = document.getElementsByTagName("button");

// Botón 1: cambiar el título
botones[0].addEventListener("click", function() {
    titulos[0].textContent = "¡Bienvenido al universo!";
});

// Botón 2: mostrar información adicional
botones[1].addEventListener("click", function() {
    parrafos[1].textContent =
        "Marte tiene dos lunas: Fobos y Deimos. " +
        "Además, posee volcanes y antiguos cauces de agua.";
});

// Botón 3: cambiar el color de la descripción
botones[2].addEventListener("click", function() {
    parrafos[0].style.color = "blue";
});

// Botón 4: restaurar la página
botones[3].addEventListener("click", function() {
    titulos[0].textContent = "Explorando el universo";

    subtitulos[0].textContent = "El planeta Marte";

    parrafos[0].textContent =
        "Descubre los misterios del espacio y los planetas " +
        "de nuestro sistema solar.";

    parrafos[1].textContent =
        "Marte es conocido como el planeta rojo debido " +
        "al óxido de hierro presente en su superficie.";

    parrafos[0].style.color = "#d6e4ff";
});