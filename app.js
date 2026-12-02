// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// =============================================================================
"use strict";

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

// 1. Objeto configuracion congelado con el IVA del ámbito (21 %) y la moneda
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€",
});

// Si quitas el comentario de la siguiente línea, la consola muestra un TypeError:
// configuracion.iva = 0.10;

// 2. Objeto del emisor (tu negocio) con propiedades abreviadas
const nombre = "Aura Fit";
const cif = "B12345678";
const ciudad = "Jaén";
const emisor = { nombre, cif, ciudad };

// 3. Factura / Recibo de cuota con cliente, emisor y objeto anidado propio "socio"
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
        tarifa: "completa", // "completa" o "mañanas"
    },
    emisor,
    concepto: "Cuota mensual",
    unidades: 1, // meses
    precioUnitario: 30, // precio de la cuota
    pagada: true,
    observaciones: "Domiciliación activa",
};

// 4. Lectura con punto, corchetes y variable "campo"
console.log("Número (punto):", factura.numero);
console.log("Socio / cliente (punto):", factura.cliente.nombre);
console.log("Número de socio (punto):", factura.socio.numeroSocio);
console.log("Tarifa (punto):", factura.socio.tarifa);
console.log("Concepto (corchetes):", factura["concepto"]);

const campo = "concepto";
console.log("factura.campo:", factura.campo); // undefined
console.log("factura[campo]:", factura[campo]); // "Cuota mensual"

// 5. Cambiar el valor de una propiedad, añadir una nueva y eliminar otra
factura.pagada = false;
factura.metodoPago = "Tarjeta";
delete factura.observaciones;

// 6. Calcular importe (unidades × precioUnitario) y pintar la ficha
const importe = factura.unidades * factura.precioUnitario;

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

pintarFicha("#ficha-principal", titulo, datos);