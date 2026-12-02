const productos = [
    {
        nombre: "Café espresso",
        cantidad: 10,
        precio: 5.5
    },
    {
        nombre: "Café americano",
        cantidad: 8,
        precio: 3.25
    },
    {
        nombre: "Cappuccino",
        cantidad: 12,
        precio: 4.75
    },
    {
        nombre: "Latte",
        cantidad: 15,
        precio: 2.5
    },
    {
        nombre: "Mocaccino",
        cantidad: 20,
        precio: 1.8
    },
    {
        nombre: "Café descafeinado",
        cantidad: 18,
        precio: 2.2
    },
    {
        nombre: "Café frío",
        cantidad: 14,
        precio: 3.1
    },
    {
        nombre: "Té negro",
        cantidad: 22,
        precio: 2.1
    },
    {
        nombre: "Té verde",
        cantidad: 16,
        precio: 1.95
    }
];

 function eliminarProducto() {
    let nombre = prompt("Ingrese el producto que desea eliminar:");

    if (nombre === null || nombre.trim() === "") {
        console.log("Eliminación cancelada.");
        return;
    }

    let indice = productos.findIndex(
        item => item.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
    );

    if (indice !== -1) {
        productos.splice(indice, 1);
        console.log("Producto eliminado correctamente.");
    } else {
        console.log("Producto no encontrado.");
    }
}


function listarProductos() {
    if (productos.length === 0) {
        console.log("No hay productos registrados.");
        return;
    }

    console.table(productos);
}

function agregarProducto() {
    let nombre = prompt("Ingrese el nombre del producto:");

    if (nombre === null || nombre.trim() === "") {
        console.log("Nombre inválido.");
        return;
    }

    let cantidad = Number(prompt("Ingrese la cantidad del producto:"));

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.log("La cantidad debe ser un número entero mayor que cero.");
        return;
    }

    let precio = Number(prompt("Ingrese el precio del producto:"));

    if (!Number.isFinite(precio) || precio <= 0) {
        console.log("El precio debe ser un número mayor que cero.");
        return;
    }

    productos.push({
        nombre: nombre.trim(),
        cantidad: cantidad,
        precio: precio
    });

    console.log("Producto agregado correctamente.");
}

function buscarProducto() {
    let nombre = prompt("Ingrese el producto que desea buscar:");

    if (nombre === null || nombre.trim() === "") {
        console.log("Búsqueda cancelada.");
        return;
    }

    let encontrado = productos.find(
        item => item.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
    );

    if (encontrado) {
        console.log("Producto encontrado:");
        console.table(encontrado);
    } else {
        console.log("Producto no encontrado.");
    }
}

export { productos, eliminarProducto, listarProductos, agregarProducto, buscarProducto };