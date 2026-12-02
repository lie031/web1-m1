import { eliminarProducto,agregarProducto,buscarProducto,listarProductos } from "./productos.js";

const ADMINISTRADOR = "Juan Perez";
const CONTRASENA = "Juan123@";

function esAdmin(usuarioIngresado, contrasenaIngresada) {
    return usuarioIngresado === ADMINISTRADOR &&
           contrasenaIngresada === CONTRASENA;
}

function acceso() {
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

function menu() {
    let opcion;

    do {
        opcion = prompt(
            "CAFÉ LEBLANC - MENÚ DE ADMINISTRADOR\n\n" +
            "1. Listar productos\n" +
            "2. Agregar producto\n" +
            "3. Buscar producto\n" +
            "4. Eliminar producto\n" +
            "5. Salir"
        );

        switch (opcion) {
            case "1":
                listarProductos();
                break;

            case "2":
                agregarProducto();
                break;

            case "3":
                buscarProducto();
                break;

            case "4":
                eliminarProducto();
                break;

            case "5":
                console.log("Saliendo del sistema...");
                break;

            default:
                console.log("Opcion no valida.");
        }

    } while (opcion !== "5" && opcion !== null);
}

alert("Bienvenido al Café Leblanc - Administrador");
alert("Ingrese sus credenciales para acceder al sistema.");

if (acceso()) {
    console.log("Acceso concedido.");
    menu();
} else {
    console.log("Acceso denegado.");
}
