export interface Gasto {
  id: number;
  descripcion: string;
  monto: number;
  categoria: string;
  fecha: string; // ISO string
  recurrenteId?: number; // presente si el gasto fue generado automáticamente
}

export interface Presupuesto {
  categoria: string;
  montoMensual: number;
}

export interface GastoRecurrente {
  id: number;
  descripcion: string;
  monto: number;
  categoria: string;
  diaDelMes: number; // 1-28, día en que se considera "generado" cada mes
  activo: boolean;
  ultimoMesGenerado?: string; // "YYYY-MM" del último mes en que se generó un gasto
}

export interface FiltrosFecha {
  desde?: string; // YYYY-MM-DD
  hasta?: string; // YYYY-MM-DD
}