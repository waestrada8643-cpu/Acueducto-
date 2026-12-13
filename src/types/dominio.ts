export type Medidor = {
  id: string;
  nombre: string;
  direccion: string;
  lecturaAnterior: number;
};

export type DatosLectura = {
  medidorId: string;
  lecturaAnterior: number;
  lecturaActual: number;
  periodo: string;
  emision: string;
  vencimiento: string;
  usuario: string;
};

export type DetalleServicio = {
  m3Base: number;
  m3Excedente: number;
  valorBase: number;
  valorExcedente: number;
  valorTotal: number;
};

export type ConceptoAseo = {
  concepto: string;
  valorTotal: number;
  subsidio: number;
  valorPagar: number;
};

export type Recibo = DatosLectura & {
  consumo: number;
  consumoFacturado: number;
  consumoExcedente: number;
  acueducto: DetalleServicio;
  alcantarillado: DetalleServicio;
  aseo: ConceptoAseo[];
  totalAseo: number;
  totalEstimado: number;
};
