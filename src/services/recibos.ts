import type { DatosLectura, DetalleServicio, Recibo } from '../types/dominio';
import {
  CONCEPTOS_ASEO_FIJOS,
  M3_BASE_FACTURABLE,
  TARIFA_M3_BASE_DEMO,
  TARIFA_M3_EXCEDENTE_DEMO,
} from './tarifas';

function calcularServicio(consumo: number): DetalleServicio {
  const m3Excedente = Math.max(0, consumo - M3_BASE_FACTURABLE);
  const valorBase = Math.round(M3_BASE_FACTURABLE * TARIFA_M3_BASE_DEMO);
  const valorExcedente = Math.round(
    m3Excedente * TARIFA_M3_EXCEDENTE_DEMO
  );

  return {
    m3Base: M3_BASE_FACTURABLE,
    m3Excedente,
    valorBase,
    valorExcedente,
    valorTotal: valorBase + valorExcedente,
  };
}

export function calcularRecibo(datos: DatosLectura): Recibo {
  const consumo = Math.round(
    (datos.lecturaActual - datos.lecturaAnterior) * 1000
  ) / 1000;
  const consumoExcedente = Math.max(0, consumo - M3_BASE_FACTURABLE);
  const acueducto = calcularServicio(consumo);
  const alcantarillado = calcularServicio(consumo);
  const aseo = CONCEPTOS_ASEO_FIJOS.map((concepto) => ({ ...concepto }));
  const totalAseo = aseo.reduce((total, concepto) => total + concepto.valorPagar, 0);

  return {
    ...datos,
    consumo,
    consumoFacturado: M3_BASE_FACTURABLE + consumoExcedente,
    consumoExcedente,
    acueducto,
    alcantarillado,
    aseo,
    totalAseo,
    totalEstimado:
      acueducto.valorTotal + alcantarillado.valorTotal + totalAseo,
  };
}
