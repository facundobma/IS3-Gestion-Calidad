const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { procesarCompra } = require('../../src/calculadora');

let esVip, total;

Given('que un cliente es usuario VIP', function () {
    esVip = true;
});

When('realiza una compra de {int} unidades a un precio de {int}', function (cantidad, precio) {
    total = procesarCompra(precio, cantidad, esVip);
});

Then('el total final debe ser {int}', function (resultadoEsperado) {
    assert.strictEqual(total, resultadoEsperado);
});