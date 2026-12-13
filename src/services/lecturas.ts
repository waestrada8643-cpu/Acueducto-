import type { DatosLectura, Recibo } from '../types/dominio';

const lecturasPendientes: Recibo[] = [];

export async function guardarLectura(recibo: Recibo): Promise<Recibo> {
  lecturasPendientes.push(recibo);
  return recibo;
}

export async function listarLecturasPendientes(): Promise<Recibo[]> {
  return [...lecturasPendientes];
}

export type NuevaLectura = DatosLectura;
