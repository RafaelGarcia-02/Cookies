// =========================================================
// 1. UTILERÍAS DE COOKIES (Almacenamiento Cliente Avanzado)
// =========================================================

function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
    const name = cname + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

// =========================================================
// 2. CONTROL ASÍNCRONO (UD4 - Promises & Async/Await)
// =========================================================

function simularConexionServidor() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Conexión con el servidor y cartelera sincronizada.");
            resolve(true);
        }, 800);
    });
}

// =========================================================
// 3. LÓGICA PRINCIPAL (Asientos por película)
// =========================================================

const contenedor = document.querySelector(".contenedor");
const asientos = document.querySelectorAll(".fila .asiento:not(.ocupado)");
const numero = document.getElementById("numero");
const total = document.getElementById("total");
const peliculaSelect = document.getElementById("pelicula");

// Orquestador principal asíncrono
async function inicializarEstructura() {
    try {
        await simularConexionServidor();
        
        // 1. Lo primero es saber qué película estuvo seleccionada por última vez
        const peliculaIndexEnCookie = getCookie("peliculaSeleccionadaIndex");
        if (peliculaIndexEnCookie !== "") {
            peliculaSelect.selectedIndex = peliculaIndexEnCookie;
        }

        // 2. Ahora que sabemos la película, cargamos SUS asientos específicos
        cargarAsientosDePeliculaActual();
        
        // 3. Renderizamos totales en la interfaz
        actualizarTotales();
    } catch (error) {
        console.error("Error en la inicialización: ", error);
    }
}

// Guarda los asientos seleccionados ÚNICAMENTE para la película actual
function actualizarTotales() {
    const asientosSeleccionados = document.querySelectorAll(".fila .asiento.seleccionado");
    
    // Convertimos los asientos seleccionados a sus índices numéricos correspondientes
    const asientosIndex = [...asientosSeleccionados].map(asiento => [...asientos].indexOf(asiento));
    
    // OBTENEMOS EL NOMBRE DE LA PELÍCULA ACTUAL (para usarlo como clave única en la cookie)
    const nombrePelicula = peliculaSelect.options[peliculaSelect.selectedIndex].text.split(' ')[0];
    
    // Guardamos la cookie combinando 'asientos_' + el nombre de la película (Ej: asientos_Joker)
    setCookie(`asientos_${nombrePelicula}`, JSON.stringify(asientosIndex), 7);

    // Actualizamos el DOM del contador inferior
    const numeroAsientos = asientosSeleccionados.length;
    numero.innerText = numeroAsientos;
    
    const precioPeliculaSelected = +peliculaSelect.value;
    total.innerText = numeroAsientos * precioPeliculaSelected;
}

// Limpia el estado visual de los asientos del DOM y restaura los de la película seleccionada
function cargarAsientosDePeliculaActual() {
    // Primero, limpiamos la clase 'seleccionado' de todos los asientos del cine
    asientos.forEach(asiento => asiento.classList.remove("seleccionado"));

    // Obtenemos el nombre de la película actual para buscar su cookie específica
    const nombrePelicula = peliculaSelect.options[peliculaSelect.selectedIndex].text.split(' ')[0];
    const asientosEnCookie = getCookie(`asientos_${nombrePelicula}`);

    // Si esa película ya tiene asientos guardados previamente, los marcamos en el HTML
    if (asientosEnCookie !== "") {
        const indicesAsientos = JSON.parse(asientosEnCookie);
        asientos.forEach((asiento, index) => {
            if (indicesAsientos.indexOf(index) > -1) {
                asiento.classList.add("seleccionado");
            }
        });
    }
}

// =========================================================
// 4. CAPTURA DE EVENTOS (EVENT LISTENERS)
// =========================================================

// Cuando el usuario cambia de película en el <select>
peliculaSelect.addEventListener("change", (e) => {
    // Guardamos qué película está mirando ahora de forma global
    setCookie("peliculaSeleccionadaIndex", e.target.selectedIndex, 7);
    
    // Cambiamos el mapa de asientos visibles por los que pertenecen a esta nueva película
    cargarAsientosDePeliculaActual();
    
    // Recalculamos los precios reflejando el cambio instantáneamente
    actualizarTotales();
});

// Delegación de eventos para la selección de asientos individuales
contenedor.addEventListener("click", (e) => {
    if (e.target.classList.contains("asiento") && !e.target.classList.contains("ocupado")) {
        e.target.classList.toggle("seleccionado");
        actualizarTotales();
    }
});

// Ejecución inicial de la aplicación
inicializarEstructura();