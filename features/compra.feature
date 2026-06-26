# language: es

Característica: Procesar compra de eventos

  Escenario: Calcular total de compra para un usuario VIP
    Dado que un cliente es usuario VIP
    Cuando realiza una compra de 2 unidades a un precio de 100
    Entonces el total final debe ser 160