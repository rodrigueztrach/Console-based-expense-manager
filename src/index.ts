#!/usr/bin/env node
import type { } from "node";
import { Command } from "commander";
import { cargarGastos, guardarGastos, siguienteId } from "./storage";
import { Gasto } from "./types";

const program = new Command();

program
  .name("gastos")
  .description("Gestor de gastos por consola")
  .version("1.0.0");

function formatoMoneda(valor: number): string {
  return valor.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function imprimirTabla(gastos: Gasto[]): void {
  if (gastos.length === 0) {
    console.log("No hay gastos registrados.");
    return;
  }

  const anchoDesc = Math.max(11, ...gastos.map((g) => g.descripcion.length));
  const anchoCat = Math.max(10, ...gastos.map((g) => g.categoria.length));

  const encabezado =
    "ID".padEnd(5) +
    "Descripción".padEnd(anchoDesc + 2) +
    "Categoría".padEnd(anchoCat + 2) +
    "Monto".padStart(10) +
    "  Fecha";
  console.log(encabezado);
  console.log("-".repeat(encabezado.length));

  for (const g of gastos) {
    const fecha = new Date(g.fecha).toLocaleDateString("es-ES");
    console.log(
      String(g.id).padEnd(5) +
        g.descripcion.padEnd(anchoDesc + 2) +
        g.categoria.padEnd(anchoCat + 2) +
        formatoMoneda(g.monto).padStart(10) +
        "  " + fecha
    );
  }
}

// ---- Comando: add ----
program
  .command("add <descripcion> <monto>")
  .alias("agregar")
  .description("Registra un nuevo gasto")
  .option("-c, --categoria <categoria>", "Categoría del gasto", "General")
  .action((descripcion: string, monto: string, opciones: { categoria: string }) => {
    const montoNum = Number(monto);
    if (Number.isNaN(montoNum) || montoNum <= 0) {
      console.error(" El monto debe ser un número positivo.");
      process.exit(1);
    }

    const gastos = cargarGastos();
    const nuevoGasto: Gasto = {
      id: siguienteId(gastos),
      descripcion,
      monto: montoNum,
      categoria: opciones.categoria,
      fecha: new Date().toISOString(),
    };

    gastos.push(nuevoGasto);
    guardarGastos(gastos);

    console.log(` Gasto #${nuevoGasto.id} registrado: ${descripcion} - ${formatoMoneda(montoNum)} (${nuevoGasto.categoria})`);
  });

// ---- Comando: list ----
program
  .command("list")
  .alias("listar")
  .description("Muestra todos los gastos registrados")
  .option("-c, --categoria <categoria>", "Filtra por categoría")
  .action((opciones: { categoria?: string }) => {
    let gastos = cargarGastos();

    if (opciones.categoria) {
      gastos = gastos.filter(
        (g) => g.categoria.toLowerCase() === opciones.categoria!.toLowerCase()
      );
    }

    imprimirTabla(gastos);
  });

// ---- Comando: total ----
program
  .command("total")
  .description("Muestra el total gastado (opcionalmente por categoría)")
  .option("-c, --categoria <categoria>", "Filtra por categoría")
  .action((opciones: { categoria?: string }) => {
    let gastos = cargarGastos();

    if (opciones.categoria) {
      gastos = gastos.filter(
        (g) => g.categoria.toLowerCase() === opciones.categoria!.toLowerCase()
      );
    }

    const total = gastos.reduce((acc, g) => acc + g.monto, 0);
    const etiqueta = opciones.categoria ? ` en "${opciones.categoria}"` : "";
    console.log(` Total${etiqueta}: ${formatoMoneda(total)} (${gastos.length} gasto(s))`);
  });

// ---- Comando: categorias ----
program
  .command("categorias")
  .description("Muestra un resumen de totales agrupados por categoría")
  .action(() => {
    const gastos = cargarGastos();
    if (gastos.length === 0) {
      console.log("No hay gastos registrados.");
      return;
    }

    const resumen = new Map<string, number>();
    for (const g of gastos) {
      resumen.set(g.categoria, (resumen.get(g.categoria) ?? 0) + g.monto);
    }

    console.log("Resumen por categoría:");
    console.log("-".repeat(30));
    for (const [categoria, total] of [...resumen.entries()].sort((a, b) => b[1] - a[1])) {
      console.log(`${categoria.padEnd(20)} ${formatoMoneda(total).padStart(10)}`);
    }
  });

// ---- Comando: delete ----
program
  .command("delete <id>")
  .alias("eliminar")
  .description("Elimina un gasto por su ID")
  .action((id: string) => {
    const idNum = Number(id);
    const gastos = cargarGastos();
    const indice = gastos.findIndex((g) => g.id === idNum);

    if (indice === -1) {
      console.error(` No se encontró un gasto con ID ${idNum}.`);
      process.exit(1);
    }

    const [eliminado] = gastos.splice(indice, 1);
    guardarGastos(gastos);
    console.log(` Gasto #${eliminado.id} ("${eliminado.descripcion}") eliminado.`);
  });

program.parse(process.argv);

// Si no se pasa ningún comando, muestra la ayuda
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
