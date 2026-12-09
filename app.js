// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// 
// =============================================================================
"use strict";

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";


// -----------------------------------------------------------------------------
// 1.1 · Objetos literales
// Reto: representar la factura principal con sus datos, su socio y su
// emisor; consultar y actualizar propiedades y mostrar la ficha.
// -----------------------------------------------------------------------------

// 1. Objeto configuración congelado con IVA (21 %) y moneda
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€",
});

// Si descomentas la siguiente línea, aparecerá un TypeError:
// configuracion.iva = 0.10;

// 2. Objeto del emisor
const nombre = "Aura Fit";
const cif = "B12345678";
const ciudad = "Jaén";

const emisor = { nombre, cif, ciudad };

// 3. Factura principal: datos simples y objetos anidados (cliente, socio y emisor)
const factura = {
    numero: "F-2026-0001",
    fecha: "2026-01-15",

    cliente: {
        nombre: "Juan Pérez",
        nif: "12345678A",
        email: "juan.perez@ejemplo.com",
        ciudad: "Jaén",
    },

    socio: {
        numeroSocio: "SOC-042",
        tarifa: "completa",
    },

    emisor,
    concepto: "Cuota mensual",
    unidades: 1,
    precioUnitario: 30,
    pagada: true,
    observaciones: "Domiciliación activa",
};

// 4. Lectura de propiedades con punto y corchetes
console.log("Número (punto):", factura.numero);
console.log("Socio / cliente (punto):", factura.cliente.nombre);
console.log("Número de socio:", factura.socio.numeroSocio);
console.log("Tarifa:", factura.socio.tarifa);
console.log("Concepto (corchetes):", factura["concepto"]);

const campo = "concepto";

console.log("factura.campo:", factura.campo);
console.log("factura[campo]:", factura[campo]);

// 5. Modificar, añadir y eliminar propiedades
factura.pagada = false;
factura.metodoPago = "Tarjeta";
delete factura.observaciones;

// 6. Calcular el importe y pintar la ficha principal
const importe = factura.unidades * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
    Fecha: factura.fecha,
    Estado: factura.pagada ? "Pagada" : "Pendiente",
    "Método de pago": factura.metodoPago,
    Emisor: `${factura.emisor.nombre} (${factura.emisor.cif}) - ${factura.emisor.ciudad}`,
    "Socio / socia": `${factura.cliente.nombre} (${factura.cliente.nif})`,
    "Número de socio": factura.socio.numeroSocio,
    Tarifa: factura.socio.tarifa,
    Concepto: factura.concepto,
    Meses: factura.unidades,
    "Precio unitario": `${factura.precioUnitario.toFixed(2)} ${configuracion.moneda}`,
    IVA: `${(configuracion.iva * 100).toFixed(0)} %`,
    Importe: `${importe.toFixed(2)} ${configuracion.moneda}`,
});


// -----------------------------------------------------------------------------
// 1.2 · Referencias y copia
// Reto: crear la factura F-2026-0002 para el mismo socio a partir de la
// primera, sin modificar la original, y mostrarla en #oferta.
// -----------------------------------------------------------------------------

// Asignar NO copia: alias y factura son el mismo objeto.
const alias = factura;
console.log(alias === factura); // true

// La copia superficial crea otro objeto exterior, pero comparte los anidados.
const copiaSuperficial = { ...factura, numero: "F-2026-0002" };
console.log(copiaSuperficial === factura);                 // false: objetos distintos
console.log(copiaSuperficial.cliente === factura.cliente); // true: el cliente es compartido
console.log(copiaSuperficial.socio === factura.socio);     // true: el socio es compartido

//structuredClone() copia también los objetos anidados.
const duplicado = structuredClone(factura);
duplicado.numero = "F-2026-0002";
duplicado.unidades = 2;
duplicado.cliente.email = "juan.perez.jaen@ejemplo.com";

console.log(factura.cliente.email);   // juan.perez@ejemplo.com: la original no cambia
console.log(duplicado.cliente.email); // juan.perez.jaen@ejemplo.com

// Mostrar el duplicado en la página (#oferta).
pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    Concepto: duplicado.concepto,
    Unidades: duplicado.unidades,
    Importe: `${duplicado.unidades * duplicado.precioUnitario} ${configuracion.moneda}`,
});