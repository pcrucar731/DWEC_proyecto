
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// =============================================================================
"use strict";

import { pintarFicha, mostrarEstado } from "./ui.js";

console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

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

// 3. Objeto factura con cliente, emisor y socio
const factura = {
    numero: "2026-001",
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

// 6. Calcular el importe
const importe = factura.unidades * factura.precioUnitario;

// 7. Preparar los datos para pintar la ficha
const titulo = `Recibo de cuota · ${factura.numero}`;

const datos = {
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
};

// 8. Pintar la ficha en el HTML
pintarFicha("#ficha-principal", titulo, datos);
