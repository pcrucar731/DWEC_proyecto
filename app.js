// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// Estado: solución acumulada hasta el apartado 1.4
// =============================================================================
"use strict";

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";


// -----------------------------------------------------------------------------
// 1.1 · Objetos literales
// Reto: representar la factura principal con sus datos, su socio y su
// emisor; consultar y actualizar propiedades y mostrar la ficha.
// -----------------------------------------------------------------------------

const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "€"
});

const nombre = "Aura Fit";
const cif = "B12345678";
const ciudad = "Jaén";
const emisor = { nombre, cif, ciudad };

const factura = {
  numero: "F-2026-0001",
  fecha: "2026-01-15",
  cliente: {
    nombre: "Juan Pérez",
    nif: "12345678A",
    email: "juan.perez@ejemplo.com",
    ciudad: "Jaén"
  },
  socio: {
    numeroSocio: "SOC-042",
    tarifa: "completa"
  },
  emisor,
  concepto: "Cuota mensual",
  unidades: 1,
  precioUnitario: 30,
  pagada: true,
  observaciones: "Domiciliación activa"
};

console.log(factura.numero);
console.log(factura["precioUnitario"]);
console.log(factura.cliente.email);
console.log(factura.socio.numeroSocio);
console.log(factura.socio.tarifa);

const campo = "concepto";
console.log(factura[campo]);
console.log(factura.campo);

factura.pagada = false;
factura.metodoPago = "Tarjeta";
delete factura.observaciones;

// configuracion.iva = 0.10; // TypeError: el objeto está congelado.


// -----------------------------------------------------------------------------
// 1.2 · Referencias y copia
// Reto: crear la factura F-2026-0002 para el mismo socio a partir de la
// primera, sin modificar la original, y mostrarla en #oferta.
// -----------------------------------------------------------------------------

const alias = factura;
console.log(alias === factura);

const copiaSuperficial = { ...factura, numero: "F-2026-0002" };
console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.cliente === factura.cliente);
console.log(copiaSuperficial.socio === factura.socio);

const duplicado = structuredClone(factura);
duplicado.numero = "F-2026-0002";
duplicado.unidades = 2;
duplicado.socio.tarifa = "mañanas";
duplicado.cliente.email = "juan.perez.jaen@ejemplo.com";

console.log(factura.cliente.email);
console.log(duplicado.cliente.email);
console.log(factura.socio.tarifa);
console.log(duplicado.socio.tarifa);


// -----------------------------------------------------------------------------
// 1.3 · Métodos y this
// Reto: calcular la base, el descuento (si socio.tarifa es "mañanas"), el IVA
// y el total con métodos, y conectar el botón «Recalcular total».
// -----------------------------------------------------------------------------

const operaciones = {
  calcularBase() {
    return this.unidades * this.precioUnitario;
  },
  calcularDescuento() {
    return this.socio && this.socio.tarifa === "mañanas"
      ? this.calcularBase() * 0.10
      : 0;
  },
  calcularIva() {
    return (this.calcularBase() - this.calcularDescuento()) * configuracion.iva;
  },
  calcularTotal() {
    return (this.calcularBase() - this.calcularDescuento()) + this.calcularIva();
  }
};

// Se asignan después de duplicar porque structuredClone() no copia funciones.
factura.calcularBase = operaciones.calcularBase;
factura.calcularDescuento = operaciones.calcularDescuento;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularDescuento = operaciones.calcularDescuento;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

function pintarFacturas() {
  pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
    Fecha: factura.fecha,
    Estado: factura.pagada ? "Pagada" : "Pendiente",
    "Método de pago": factura.metodoPago,
    Emisor: `${factura.emisor.nombre} (${factura.emisor.cif}) - ${factura.emisor.ciudad}`,
    "Socio / socia": `${factura.cliente.nombre} (${factura.cliente.nif})`,
    "Número de socio": factura.socio.numeroSocio,
    Tarifa: factura.socio.tarifa,
    "Envío a": factura.cliente.direccion?.ciudad ?? "Sin indicar",
    Teléfono: factura.cliente.telefono ?? "Sin indicar",
    Domiciliación: factura.socio.domiciliacion?.iban ?? "Pago en recepción",
    Concepto: factura.concepto,
    Meses: factura.unidades,
    "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`,
    Base: `${factura.calcularBase()} ${configuracion.moneda}`,
    Descuento: `${factura.calcularDescuento()} ${configuracion.moneda}`,
    IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
    Total: `${factura.calcularTotal()} ${configuracion.moneda}`
  });

  pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    "Número de socio": duplicado.socio.numeroSocio,
    Tarifa: duplicado.socio.tarifa,
    "Envío a": duplicado.cliente.direccion?.ciudad ?? "Sin indicar",
    Teléfono: duplicado.cliente.telefono ?? "Sin indicar",
    Domiciliación: duplicado.socio.domiciliacion?.iban ?? "Pago en recepción",
    Concepto: duplicado.concepto,
    Unidades: duplicado.unidades,
    Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
    Descuento: `${duplicado.calcularDescuento()} ${configuracion.moneda}`,
    IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
    Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`
  });
}

const botonRecalcular = document.querySelector("#recalcular");

// Incorrecto: botonRecalcular.addEventListener("click", factura.calcularTotal);
// Falla porque el navegador llama a la función con `this` apuntando al botón
// (o `undefined` en un módulo), que no tiene calcularBase(), lanzando TypeError.

botonRecalcular.addEventListener("click", () => {
  factura.unidades += 1;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
});


// -----------------------------------------------------------------------------
// 1.4 · Encadenamiento opcional ?.
// Reto: mostrar la ficha aunque falten datos opcionales (dirección de envío,
// teléfono o domiciliación), con valores por defecto donde falte un dato.
// -----------------------------------------------------------------------------

// Comprobación de TypeError al leer una propiedad dentro de algo que no existe:
// console.log(factura.cliente.direccion.ciudad); // TypeError: direccion es undefined

console.log(factura.cliente.direccion?.ciudad ?? "Sin indicar");
console.log(factura.cliente.telefono ?? "Sin indicar");

// Añadimos una dirección de envío solo al duplicado.
duplicado.cliente.direccion = { calle: "Gran Vía 10", ciudad: "Málaga" };

// Llamada segura a un método inexistente.
factura.enviarPorEmail?.();

pintarFacturas();