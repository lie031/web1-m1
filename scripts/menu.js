import { eliminarProducto, agregarProducto, buscarProducto, listarProductos } from "./productos.js";

export function menu() {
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