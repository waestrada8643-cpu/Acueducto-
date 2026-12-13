import type { Medidor } from '../types/dominio';

const MEDIDORES: Medidor[] = [
  {
    id: 'MED-001',
    nombre: 'Pedro Gomez',
    direccion: 'Calle 3 # 4-12',
    lecturaAnterior: 125,
  },
  {
    id: 'MED-002',
    nombre: 'Ana Lopez',
    direccion: 'Carrera 2 # 8-20',
    lecturaAnterior: 208,
  },
  {
    id: 'MED-003',
    nombre: 'Luis Martinez',
    direccion: 'Calle 5 # 1-06',
    lecturaAnterior: 76,
  },
];

export async function buscarMedidor(id: string): Promise<Medidor | null> {
  const codigo = id.trim().toUpperCase();
  return MEDIDORES.find((medidor) => medidor.id === codigo) ?? null;
}
