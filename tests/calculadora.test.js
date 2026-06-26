const { calcularTotal, procesarCompra } = require('../src/calculadora');

describe('Pruebas de la Calculadora', () => {
    
    test('Debería calcular el total correctamente (10 * 2 = 20)', () => {
        expect(calcularTotal(10, 2)).toBe(20);
    });

    test('Debería devolver 0 si el precio es negativo', () => {
        expect(calcularTotal(-10, 2)).toBe(0);
    });

    test('Debería aplicar descuento del 20% si es VIP', () => {
        // Precio original 100, 2 unidades, VIP -> (100 - 20%) * 2 = 80 * 2 = 160
        expect(procesarCompra(100, 2, true)).toBe(160);
    });
});