// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

"use strict";
// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

//configuracion común a todas las facturas
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€",
});

// // Datos del emisor con propiedades abreviadas: la clave coincide con la variable.
const nombre = "Aura fit";
const cif = "B12345678";
const ciudad = "Jaén";
const proovedor = { nombre, cif, ciudad };

// Factura principal: datos simples y dos objetos anidados (cliente y proveedor).
const Recibo_de_cuota = {
    numero: "2026-001",
    fecha: "2026-01-15",
    cliente: {
        nombre: "Juan Pérez",
        nif: "12345678A",
        email: "juan.perez@ejemplo.com",
        ciudad: "Jaén",
    },
    proovedor,
    concepto: "Cuota mensual de gimnasio",
    unidades: 1,
    precio: 30,
    iva: configuracion.iva,
   
};

// Datos de la cuota mensual: objeto con propiedades simples y una anidada (configuración).
const concepto = {
    concepto: "Cuota mensual de gimnasio",
    unidades: 1,
    precio: 30,
    iva: configuracion.iva,
};

const unidades = {
    tipo: "mes",
    cantidad: 1,
    precio: 30,
    iva: configuracion.iva,
} // Datos del tipo de pago
const tipoPago = {
    transeferencia: {
        nombre: "Transferencia bancaria",
        comision: 0,
        precio: 30,
    },
    tarjeta: {
        nombre: "Pago con tarjeta",
        comision: 0.02,
        precio: 30,
    },
    efectivo: {
        nombre: "Pago en efectivo",
        comision: 0,
        precio: 30,
    },
}
// Datos de los clientes
const tipo_cliente = {
   socio: {
    nombre: "Juan Pérez",
    nif: "12345678A",
    email: "juan.perez@ejemplo.com",
    ciudad: "Jaén",
    telefono: "123456789",
    fecha_alta: "2026-01-15",
    cuota_mensual: 30,
    socio: "Activo",
    numero_socio: "2026-001",
   },
   no_socio: {
    nombre: "María López",
    nif: "87654321B",
    email: "maria.lopez@ejemplo.com",
    ciudad: "Jaén",
    telefono: "987654321",
    fecha_alta: "2026-01-15",
    cuota_mensual: 20,
    socio: "Inactivo",
   
   }
}
