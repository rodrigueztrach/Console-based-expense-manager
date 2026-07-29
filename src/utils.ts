import { Gasto, FiltrosFecha } from "./types";

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/**
 * Valida que una fecha en formato YYYY-MM-DD sea válida.
 */
export function validarFechaISO(fecha: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(fecha) && !isNaN(Date.parse(fecha));
}

/**
 * Filtra gastos por rango de fechas (inclusive).
 * `desde` y `hasta` deben venir en formato YYYY-MM-DD.
 */
export function filtrarPorFecha(gastos: Gasto[], filtros: FiltrosFecha): Gasto[] {
  const { desde, hasta } = filtros;
  if (!desde && !hasta) return gastos;

  const desdeMs = desde ? new Date(`${desde}T00:00:00.000Z`).getTime() : -Infinity;
  const hastaMs = hasta ? new Date(`${hasta}T23:59:59.999Z`).getTime() : Infinity;

  return gastos.filter((g) => {
    const fechaMs = new Date(g.fecha).getTime();
    return fechaMs >= desdeMs && fechaMs <= hastaMs;
  });
}

/**
 * Filtra gastos por categoría (case-insensitive).
 */
export function filtrarPorCategoria(gastos: Gasto[], categoria?: string): Gasto[] {
  if (!categoria) return gastos;
  const normalizada = categoria.trim().toLowerCase();
  return gastos.filter((g) => g.categoria.trim().toLowerCase() === normalizada);
}

/**
 * Agrupa gastos por clave "YYYY-MM" y retorna un mapa ordenado cronológicamente
 * con el total gastado en cada mes.
 */
export function agruparPorMes(gastos: Gasto[]): Map<string, number> {
  const mapa = new Map<string, number>();
  for (const g of gastos) {
    const fecha = new Date(g.fecha);
    const clave = `${fecha.getUTCFullYear()}-${String(fecha.getUTCMonth() + 1).padStart(2, "0")}`;
    mapa.set(clave, (mapa.get(clave) ?? 0) + g.monto);
  }
  return new Map([...mapa.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

/**
 * Agrupa gastos por año y retorna un mapa ordenado con el total gastado en cada año.
 */
export function agruparPorAnio(gastos: Gasto[]): Map<string, number> {
  const mapa = new Map<string, number>();
  for (const g of gastos) {
    const anio = String(new Date(g.fecha).getUTCFullYear());
    mapa.set(anio, (mapa.get(anio) ?? 0) + g.monto);
  }
  return new Map([...mapa.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

/**
 * Agrupa gastos por categoría y retorna un mapa con el total gastado en cada una.
 */
export function agruparPorCategoria(gastos: Gasto[]): Map<string, number> {
  const mapa = new Map<string, number>();
  for (const g of gastos) {
    mapa.set(g.categoria, (mapa.get(g.categoria) ?? 0) + g.monto);
  }
  return new Map([...mapa.entries()].sort(([, a], [, b]) => b - a));
}

/**
 * Convierte una clave "YYYY-MM" a un nombre legible, ej: "Enero 2026".
 */
export function nombreMes(clave: string): string {
  const [anio, mes] = clave.split("-");
  const indice = parseInt(mes, 10) - 1;
  return `${MESES[indice] ?? mes} ${anio}`;
}

/**
 * Genera una barra ASCII proporcional al valor, con un ancho máximo fijo.
 */
export function generarBarra(valor: number, maximo: number, anchoMax = 40): string {
  if (maximo <= 0) return "";
  const longitud = Math.max(1, Math.round((valor / maximo) * anchoMax));
  return "█".repeat(longitud);
}

/**
 * Formatea un número como moneda simple (2 decimales).
 */
export function formatearMonto(monto: number): string {
  return monto.toFixed(2);
}
