import acceso from "./scripts/autenticacion.js";
import { menu } from "./scripts/menu.js";

alert("Bienvenido al Café Leblanc - Administrador");
alert("Ingrese sus credenciales para acceder al sistema.");

if (acceso()) {
    console.log("Acceso concedido.");
    menu();
} else {
    console.log("Acceso denegado.");
}
