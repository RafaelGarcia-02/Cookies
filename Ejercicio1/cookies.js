// Creado por Nelson
function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    // Convertimos los días a milisegundos y se los sumamos a la fecha actual
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

// Creado por Pablo
function getCookie(cname) {
    let name = cname + "=";
    // Decodificamos las cookies por si contienen caracteres especiales
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        // Limpiamos los espacios en blanco iniciales
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        // Si encontramos la cookie, devolvemos su valor
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return ""; // Si no existe, devuelve cadena vacía
}

// Creado por Juan Jose
function removeCookie(cname) {
    // Para borrarla, le asignamos una fecha de expiración en el pasado (-1 días)
    setCookie(cname, "", -1);
}