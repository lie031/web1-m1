const ADMINISTRADOR = "Juan Perez";
const CONTRASENA = "Juan123@";

function esAdmin(usuarioIngresado, contrasenaIngresada) {
    return usuarioIngresado === ADMINISTRADOR &&
           contrasenaIngresada === CONTRASENA;
}

export default function acceso() {
    for (let intento = 1; intento <= 3; intento++) {
        let usuarioIngresado = prompt("Ingrese su usuario:");

        if (usuarioIngresado === null) {
            return false;
        }

        let contrasenaIngresada = prompt("Ingrese su contraseña:");

        if (contrasenaIngresada === null) {
            return false;
        }

        if (esAdmin(usuarioIngresado, contrasenaIngresada)) {
            return true;
        }

        alert(`Credenciales incorrectas. Intento ${intento} de 3.`);
    }

    return false;
}
