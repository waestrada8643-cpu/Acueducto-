import type { ConceptoAseo } from '../types/dominio';

export const M3_BASE_FACTURABLE = 30;

// Tarifas de demostración en COP; reemplazar con las tarifas oficiales.
export const TARIFA_M3_BASE_DEMO = 1000;
export const TARIFA_M3_EXCEDENTE_DEMO = 1500;

export const CONCEPTOS_ASEO_FIJOS: ConceptoAseo[] = [
  {
    concepto: 'Comercialización',
    valorTotal: 104,
    subsidio: 42,
    valorPagar: 62,
  },
  {
    concepto: 'Recolección y transporte',
    valorTotal: 7674,
    subsidio: 3070,
    valorPagar: 4604,
  },
  {
    concepto: 'Barrido y limpieza de áreas públicas',
    valorTotal: 2305,
    subsidio: 922,
    valorPagar: 1365,
  },
  {
    concepto: 'Disposición final',
    valorTotal: 2709,
    subsidio: 1084,
    valorPagar: 1625,
  },
];
