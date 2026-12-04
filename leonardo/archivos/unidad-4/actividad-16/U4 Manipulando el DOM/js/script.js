/* ==========================================
   1. INICIALIZACIÓN DEL DOCUMENTO
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Portafolio de Nicolás cargado correctamente");


    /* ==========================================
       2. CONSULTAR Y MODIFICAR ATRIBUTOS
    ========================================== */

    const fotografia = document.getElementById("fotografiaPerfil");

    if (fotografia) {

        // Consultamos el atributo alt.
        const textoAlternativo = fotografia.getAttribute("alt");
        console.log("Descripción de la fotografía:", textoAlternativo);

        // Modificamos algunos atributos de la imagen.
        fotografia.setAttribute("title", "Nicolás Fernández Rojas");
        fotografia.setAttribute("decoding", "async");

        // La imagen principal se encuentra al inicio de la página.
        fotografia.setAttribute("loading", "eager");
    }


    /* ==========================================
       3. CREAR E INSERTAR ELEMENTOS
    ========================================== */

    const descripcion = document.querySelector(".hero-description");

    if (descripcion) {

        // Creamos un nuevo elemento HTML.
        const botonLeerMas = document.createElement("button");

        // Configuramos sus propiedades.
        botonLeerMas.textContent = "Leer más sobre mí";
        botonLeerMas.classList.add(
            "brutal-button",
            "button-white",
            "read-more-button"
        );

        botonLeerMas.setAttribute("type", "button");
        botonLeerMas.setAttribute("aria-expanded", "false");

        // Insertamos el botón después de la descripción.
        descripcion.insertAdjacentElement("afterend", botonLeerMas);

        // Creamos un párrafo adicional.
        const descripcionExtra = document.createElement("p");

        descripcionExtra.textContent =
            "Durante mi trayectoria profesional he trabajado " +
            "en proyectos de desarrollo web, administración de " +
            "bases de datos e integración de servicios. " +
            "Me interesa seguir aprendiendo y aplicar nuevas " +
            "tecnologías para desarrollar soluciones útiles.";

        descripcionExtra.classList.add("extra-description");

        // El contenido comienza oculto.
        descripcionExtra.hidden = true;

        // Insertamos el párrafo después del botón.
        botonLeerMas.insertAdjacentElement(
            "afterend",
            descripcionExtra
        );


        /* ==========================================
           4. EVENTO CLICK Y CAMBIO DE CONTENIDO
        ========================================== */

        botonLeerMas.addEventListener("click", function () {
            const estaOculto = descripcionExtra.hidden;

            if (estaOculto) {
                // Mostramos el contenido.
                descripcionExtra.hidden = false;
                botonLeerMas.textContent = "Leer menos";
                botonLeerMas.setAttribute("aria-expanded", "true");
                // Agregamos una clase visual.
                descripcionExtra.classList.add("description-visible");
            } else {
                // Ocultamos el contenido.
                descripcionExtra.hidden = true;
                botonLeerMas.textContent = "Leer más sobre mí";
                botonLeerMas.setAttribute("aria-expanded", "false");
                // Quitamos la clase visual.
                descripcionExtra.classList.remove("description-visible");
            }
        });
        
    }


    /* ==========================================
       5. EVENTO MOUSEOVER Y MOUSELEAVE
    ========================================== */

    const etiquetas = document.querySelectorAll(".skill-tag");

    etiquetas.forEach(function (etiqueta) {

        // Evento al colocar el cursor sobre una etiqueta.
        etiqueta.addEventListener("mouseover", function () {
            etiqueta.classList.add("skill-highlight");
        });

        // Evento al retirar el cursor.
        etiqueta.addEventListener("mouseleave", function () {
            etiqueta.classList.remove("skill-highlight");
        });
    });


    /* ==========================================
       6. EVENTOS DE MOVIMIENTO SOBRE LA FOTOGRAFÍA
    ========================================== */

    if (fotografia) {

        const marcoFotografia = fotografia.parentElement;

        // Manejador de evento mediante propiedad.
        fotografia.onmouseenter = function () {

            marcoFotografia.classList.add("image-active");

        };

        fotografia.onmouseleave = function () {

            marcoFotografia.classList.remove("image-active");

        };

    }


    /* ==========================================
       7. ANIMACIÓN DE ESTADÍSTICAS
    ========================================== */

    const estadisticas = document.querySelectorAll(".statistic-item h3");

    function animarNumero(elemento) {

        // Evitamos ejecutar la animación varias veces.
        if (elemento.dataset.animated === "true") {
            return;
        }

        elemento.dataset.animated = "true";

        // Obtenemos el número original.
        const valorOriginal = elemento.textContent;

        const numeroFinal = parseInt(valorOriginal);

        const simbolo = valorOriginal.includes("+") ? "+" : "";

        const duracion = 1500;

        const inicio = performance.now();

        function actualizarNumero(tiempoActual) {

            const progreso = Math.min(
                (tiempoActual - inicio) / duracion,
                1
            );

            const numeroActual = Math.floor(
                progreso * numeroFinal
            );

            // Cambiamos el contenido del elemento.
            elemento.textContent = numeroActual + simbolo;

            if (progreso < 1) {

                requestAnimationFrame(actualizarNumero);

            } else {

                elemento.textContent = valorOriginal;

            }

        }

        requestAnimationFrame(actualizarNumero);

    }


    /* ==========================================
       8. ANIMACIONES AL DESPLAZARSE
    ========================================== */

    const elementosAnimados = document.querySelectorAll(
        ".statistics-panel, .about-section, .contact-panel"
    );

    elementosAnimados.forEach(function (elemento) {

        elemento.classList.add("scroll-reveal");

    });


    if ("IntersectionObserver" in window) {

        const observador = new IntersectionObserver(
            function (entradas, observadorActual) {

                entradas.forEach(function (entrada) {

                    if (entrada.isIntersecting) {

                        // Agregamos una clase para mostrar el elemento.
                        entrada.target.classList.add("is-visible");

                        // Animamos los indicadores cuando aparecen.
                        if (entrada.target.classList.contains("statistics-panel")) {

                            estadisticas.forEach(function (estadistica) {

                                animarNumero(estadistica);

                            });

                        }

                        // Dejamos de observar el elemento.
                        observadorActual.unobserve(entrada.target);

                    }

                });

            },
            {
                threshold: 0.2
            }
        );


        elementosAnimados.forEach(function (elemento) {

            observador.observe(elemento);

        });

    } else {

        // Alternativa para navegadores sin IntersectionObserver.
        elementosAnimados.forEach(function (elemento) {

            elemento.classList.add("is-visible");

        });

        estadisticas.forEach(function (estadistica) {

            animarNumero(estadistica);

        });

    }


    /* ==========================================
       9. EVENTO DE TECLADO
    ========================================== */

    document.addEventListener("keydown", function (evento) {

        // La tecla Escape contrae la presentación adicional.
        if (evento.key === "Escape") {

            const botonLeerMas = document.querySelector(".read-more-button");

            if (botonLeerMas &&
                botonLeerMas.getAttribute("aria-expanded") === "true") {

                botonLeerMas.click();

            }

        }

    });
    
    
    

    
/* ==========================================
   10. ANIMACIÓN INTERACTIVA DE HABILIDADES
========================================== */

const tarjetasHabilidades = document.querySelectorAll(
    ".skill-progress-card[data-progress]"
);

tarjetasHabilidades.forEach(function (tarjeta) {

    const barra = tarjeta.querySelector(".progress");
    const barraInterna = tarjeta.querySelector(".progress-bar");
    const porcentajeTexto = tarjeta.querySelector(".skill-percentage");
    const nivelTexto = tarjeta.querySelector(".skill-level");

    const porcentaje = Number(tarjeta.getAttribute("data-progress"));

    if (!barra || !barraInterna || !porcentajeTexto || !nivelTexto) {
        return;
    }

    let activada = false;

    // Estado inicial
    barraInterna.style.setProperty("width", "0%", "important");
    porcentajeTexto.textContent = "0%";

    barra.style.cursor = "pointer";
    barra.setAttribute("tabindex", "0");
    barra.setAttribute("aria-valuenow", "0");

    function cambiarEstado() {
        activada = !activada;
        if (activada) {
            barraInterna.style.setProperty(
                "width",
                porcentaje + "%",
                "important"
            );
            porcentajeTexto.textContent = porcentaje + "%";
            nivelTexto.textContent = "Nivel Avanzado";
            barra.setAttribute("aria-valuenow", porcentaje);
            tarjeta.classList.add("is-filled");
        } else {
            barraInterna.style.setProperty(
                "width",
                "0%",
                "important"
            );
            porcentajeTexto.textContent = "0%";
            nivelTexto.textContent = "Haz click para ver el nivel";
            barra.setAttribute("aria-valuenow", "0");
            tarjeta.classList.remove("is-filled");
        }
    }

    tarjeta.addEventListener("click", cambiarEstado);

    tarjeta.addEventListener("keydown", function (evento) {

        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            cambiarEstado();
        }

    });

});


// ==========================================
// CAMBIAR ENTRE MODO CLARO Y MODO OSCURO
// ==========================================

const botonTema = document.getElementById("themeToggle");
const iconoTema = document.getElementById("themeIcon");

// Recuperar el tema guardado
let temaGuardado = localStorage.getItem("temaPortfolio");

if (temaGuardado === "oscuro") {
    document.documentElement.classList.add("dark-mode");
    document.body.classList.add("dark-mode");
}

function actualizarBotonTema() {
    if (!botonTema) return;
    const modoOscuro = document.documentElement.classList.contains("dark-mode");
    botonTema.setAttribute(
        "aria-label",
        modoOscuro ? "Activar modo claro" : "Activar modo oscuro"
    );
}

if (botonTema) {
    botonTema.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        document.documentElement.classList.toggle("dark-mode");
        const modoOscuro = document.body.classList.contains("dark-mode");
        localStorage.setItem(
            "temaPortfolio",
            modoOscuro ? "oscuro" : "claro"
        );
        actualizarBotonTema();
    });
}

// BOTÓN VOLVER ARRIBA

const botonVolverArriba = document.getElementById("btnVolverArriba");

if (botonVolverArriba) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            botonVolverArriba.classList.add("visible");
        } else {
            botonVolverArriba.classList.remove("visible");
        }
    });
    botonVolverArriba.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

});
