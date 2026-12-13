import type { Recibo } from '../types/dominio';

export type Impresora = {
  nombre: string;
  imprimir: (recibo: Recibo) => Promise<void>;
};

export const impresoraPendiente: Impresora = {
  nombre: 'Impresora no configurada',
  async imprimir() {
    throw new Error('Todavia no se ha configurado una impresora termica.');
  },
};
