const ADMINISTRADOR = "Juan Perez";
const CONTRASENA = "Juan123@";
let flag = true;

function acceso() {
    for (let intento = 0; intento < 3; intento++) {
        let usuarioIngresado = prompt("ingrese su usuario");
        let contrasenaIngresada = prompt("ingrese su contraseña");

        if (esAdmin(usuarioIngresado, contrasenaIngresada)) {
            return true;
        }
    }

    return false;
}

function esAdmin(usuarioIngresado, contrasenaIngresada) {
    return usuarioIngresado === ADMINISTRADOR && contrasenaIngresada === CONTRASENA;
}


