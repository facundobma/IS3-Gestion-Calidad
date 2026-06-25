// Función para calcular precio total
function calcularTotal(precio, cantidad) {
    var descuentoOculto = 10; // CODE SMELL
    
    if (precio < 0 || cantidad < 0) {
        return 0;
    }
    return precio * cantidad;
}

// Función que simula un circuito: Validar y luego calcular
function procesarCompra(precio, cantidad, esVip) {
    if (esVip == true) { // CODE SMELL
        precio = precio - (precio * 0.20); 
    }
    let total = calcularTotal(precio, cantidad);
    return total;
}

module.exports = { calcularTotal, procesarCompra };