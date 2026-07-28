mport * as fs from "fs";
import * as path from "path";
import { Gasto } from "./types";
 
// El archivo de datos vive junto al ejecutable, en la raíz del proyecto.
const RUTA_DATOS = path.join(process.cwd(), "gastos.json");
 
export function cargarGastos(): Gasto[] {
  if (!fs.existsSync(RUTA_DATOS)) {
    return [];
  }
  try {
    const contenido = fs.readFileSync(RUTA_DATOS, "utf-8");
    if (!contenido.trim()) return [];
    return JSON.parse(contenido) as Gasto[];
  } catch (error) {
    console.error(" No se pudo leer gastos.json, se ignorará el archivo corrupto.");
    return [];
  }
}
 
export function guardarGastos(gastos: Gasto[]): void {
  fs.writeFileSync(RUTA_DATOS, JSON.stringify(gastos, null, 2), "utf-8");
}
 
export function siguienteId(gastos: Gasto[]): number {
  if (gastos.length === 0) return 1;
  return Math.max(...gastos.map((g) => g.id)) + 1;
}
 
/** Devuelve el mes de una fecha ISO en formato "YYYY-MM". */
export function mesDeFecha(fechaISO: string): string {
  return fechaISO.slice(0, 7);
}
 
/** Mes actual en formato "YYYY-MM". */
export function mesActual(referencia: Date = new Date()): string {
  const year = referencia.getFullYear();
  const month = String(referencia.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}
 