// Seleccionar elementos por su atributo name
const opcionesPlaneta = document.getElementsByName("planeta");

const btnTitulo = document.getElementsByName("btnTitulo");
const btnInfo = document.getElementsByName("btnInfo");
const btnColor = document.getElementsByName("btnColor");
const btnRestaurar = document.getElementsByName("btnRestaurar");

// Seleccionar títulos y párrafos por etiqueta
const titulos = document.getElementsByTagName("h1");
const subtitulos = document.getElementsByTagName("h2");
const parrafos = document.getElementsByTagName("p");

// Cambiar el título
btnTitulo[0].addEventListener("click", function() {
    titulos[0].textContent = "¡Bienvenido al universo!";
});

// Mostrar información del planeta seleccionado
btnInfo[0].addEventListener("click", function() {
    let planetaSeleccionado = "";

    for (let i = 0; i < opcionesPlaneta.length; i++) {
        if (opcionesPlaneta[i].checked) {
            planetaSeleccionado = opcionesPlaneta[i].value;
        }
    }

    if (planetaSeleccionado === "marte") {
        subtitulos[0].textContent = "El planeta Marte";
        parrafos[1].textContent =
            "Marte tiene dos lunas: Fobos y Deimos. " +
            "Es conocido por su superficie rojiza.";

    } else if (planetaSeleccionado === "jupiter") {
        subtitulos[0].textContent = "El planeta Júpiter";
        parrafos[1].textContent =
            "Júpiter es el planeta más grande del sistema solar " +
            "y tiene numerosas lunas.";

    } else if (planetaSeleccionado === "saturno") {
        subtitulos[0].textContent = "El planeta Saturno";
        parrafos[1].textContent =
            "Saturno destaca por sus grandes anillos " +
            "formados principalmente por hielo y roca.";

    } else if (planetaSeleccionado === "tierra") {
        subtitulos[0].textContent = "El planeta Tierra";
        parrafos[1].textContent =
            "La Tierra es nuestro hogar y el único planeta " +
            "con vida conocido hasta ahora.";
    }
});

// Cambiar el color de la descripción
btnColor[0].addEventListener("click", function() {
    parrafos[0].style.color = "blue";
});

// Restaurar la página
btnRestaurar[0].addEventListener("click", function() {
    titulos[0].textContent = "Explorando el universo";

    subtitulos[0].textContent = "El planeta Marte";

    parrafos[0].textContent =
        "Descubre los misterios del espacio y los planetas " +
        "de nuestro sistema solar.";

    parrafos[1].textContent =
        "Marte es conocido como el planeta rojo debido " +
        "al óxido de hierro presente en su superficie.";

    parrafos[0].style.color = "#d6e4ff";

    opcionesPlaneta[0].checked = true;
});