import { Image, StyleSheet, Text, View } from 'react-native';

import { M3_BASE_FACTURABLE } from '../services/tarifas';
import type { DetalleServicio, Medidor, Recibo } from '../types/dominio';

type Props = {
  medidor: Medidor;
  recibo: Recibo;
};

function valorPesos(valor: number | null) {
  if (valor === null) return 'Pendiente';

  return   valor.toLocaleString('es-CO', {
    maximumFractionDigits: 0,
  });
}

function valorLectura(valor: number) {
  return  valor.toLocaleString('es-CO', {
    maximumFractionDigits: 3,
  });
}

function mostrarFecha(fecha: string) {
  const [anio, mes, dia] = fecha.split('-');
  return dia ? `${dia}/${mes}/${anio}` : fecha;
}

function mostrarPeriodo(periodo: string) {
  const [anio, mes] = periodo.split('-');
  const meses = [
    'ENERO',
    'FEBRERO',
    'MARZO',
    'ABRIL',
    'MAYO',
    'JUNIO',
    'JULIO',
    'AGOSTO',
    'SEPTIEMBRE',
    'OCTUBRE',
    'NOVIEMBRE',
    'DICIEMBRE',
  ];
  const nombreMes = meses[Number(mes) - 1];

  return nombreMes ? `${nombreMes} / ${anio}` : periodo;
}

function SeccionServicio({
  titulo,
  detalle,
}: {
  titulo: string;
  detalle: DetalleServicio;
}) {
  return (
    <View style={styles.servicio}>
      <View style={styles.encabezadoServicio}>
        <Text style={styles.tituloServicio}>{titulo}</Text>
        <Text style={styles.valorServicio}>
          {valorLectura(detalle.m3Base + detalle.m3Excedente)} m³
        </Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.concepto}>
          Consumo facturado (mínimo {M3_BASE_FACTURABLE} m³)
        </Text>
        <Text style={styles.valor}>
          {valorLectura(detalle.m3Base + detalle.m3Excedente)} m³
        </Text>
      </View>
      <View style={[styles.fila, styles.totalServicio]}>
        <Text style={styles.concepto}>Subtotal estimado</Text>
        <Text style={styles.valor}>{valorPesos(detalle.valorTotal)}</Text>
      </View>
    </View>
  );
}

export function VistaRecibo({ medidor, recibo }: Props) {
  return (
    <View style={styles.papel} accessibilityLabel="Vista previa del recibo">
      <Image
        source={require('../../assets/images/logo-transparente.png')}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Logo de EMPOANDES"
      />
      <Text style={styles.empresa}>
        EMPRESA DE SERVICIOS PÚBLICOS DE ACUEDUCTO,
      </Text>
      <Text style={styles.empresa}>
        ALCANTARILLADO Y ASEO DE LOS ANDES
      </Text>
      <Text style={styles.razonSocial}>EMPOANDES S.A.S. E.S.P.</Text>
      <Text style={styles.detalleEmpresa}>NIT: 901.879.536-7</Text>

      <Text style={styles.detalleEmpresa}>VIGILADO POR LA SUPERINTENDENCIA DE SERVICIOS PÚBLICOS DOMICILIARIOS</Text>

      <View style={styles.divisor} />
      <View style={styles.cabeceraFactura}>
        <Text style={styles.etiqueta}>FACTURA DE SERVICIOS PÚBLICOS</Text>
        <Text style={styles.numeroFactura}>N.º PENDIENTE</Text>
      </View>
      <Text style={styles.tituloSeccion}>INFORMACIÓN GENERAL</Text>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Nombre</Text>
        <Text style={styles.valor}>{medidor.nombre}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Dirección</Text>
        <Text style={styles.valor}>{medidor.direccion}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Código</Text>
        <Text style={styles.valor}>{medidor.id}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Estrato</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Uso</Text>
        <Text style={styles.valor}>RESIDENCIAL</Text>
      </View>

      <Text style={styles.tituloSeccion}>INFORMACIÓN DE MEDICIÓN</Text>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Medidor N°</Text>
        <Text style={styles.valor}>{recibo.medidorId}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Diámetro medidor</Text>
        <Text style={styles.valor}>1/2&quot;</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Lectura anterior</Text>
        <Text style={styles.valor}>{valorLectura(recibo.lecturaAnterior)}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Lectura actual</Text>
        <Text style={styles.valor}>{valorLectura(recibo.lecturaActual)}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Consumo registrado (m³)</Text>
        <Text style={styles.valor}>{valorLectura(recibo.consumo)} m³</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Consumos últimos seis meses</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>

      <Text style={styles.tituloSeccion}>DETALLE DE SERVICIOS</Text>
      <SeccionServicio
        titulo="ACUEDUCTO"
        detalle={recibo.acueducto}
      />
      <SeccionServicio
        titulo="ALCANTARILLADO"
        detalle={recibo.alcantarillado}
      />
      <View style={styles.servicio}>
        <View style={styles.encabezadoServicio}>
          <Text style={styles.tituloServicio}>ASEO</Text>
          <Text style={styles.valorServicio}>Valores fijos</Text>
        </View>
        <View style={styles.filaAseo}>
          <Text style={[styles.columnaAseo, styles.encabezadoTablaAseo]}>
            CONCEPTO
          </Text>
          <Text style={[styles.columnaAseoValor, styles.encabezadoTablaAseo]}>
            TOTAL
          </Text>
          <Text style={[styles.columnaAseoValor, styles.encabezadoTablaAseo]}>
            SUBSIDIO
          </Text>
          <Text style={[styles.columnaAseoValor, styles.encabezadoTablaAseo]}>
            A PAGAR
          </Text>
        </View>
        {recibo.aseo.map((concepto) => (
          <View key={concepto.concepto} style={styles.filaAseo}>
            <Text style={styles.columnaAseo}>{concepto.concepto}</Text>
            <Text style={styles.columnaAseoValor}>
              {valorPesos(concepto.valorTotal)}
            </Text>
            <Text style={styles.columnaAseoValor}>
              {valorPesos(concepto.subsidio)}
            </Text>
            <Text style={styles.columnaAseoValor}>
              {valorPesos(concepto.valorPagar)}
            </Text>
          </View>
        ))}
        <View style={[styles.filaAseo, styles.totalServicio]}>
          <Text style={styles.columnaAseo}>Subtotal aseo</Text>
          <Text style={styles.columnaAseoValor}>
            {valorPesos(
              recibo.aseo.reduce(
                (total, concepto) => total + concepto.valorTotal,
                0
              )
            )}
          </Text>
          <Text style={styles.columnaAseoValor}>
            {valorPesos(
              recibo.aseo.reduce(
                (total, concepto) => total + concepto.subsidio,
                0
              )
            )}
          </Text>
          <Text style={styles.columnaAseoValor}>
            {valorPesos(recibo.totalAseo)}
          </Text>
        </View>
      </View>

      <Text style={styles.tituloSeccion}>INFORMACIÓN DE PAGO</Text>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Período facturado</Text>
        <Text style={styles.valor}>{mostrarPeriodo(recibo.periodo)}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Factura expedida</Text>
        <Text style={styles.valor}>{mostrarFecha(recibo.emision)}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Fecha límite de pago</Text>
        <Text style={styles.valor}>{mostrarFecha(recibo.vencimiento)}</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Saldo anterior</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Valor del último pago</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Fecha del último pago</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>
      <View style={styles.fila}>
        <Text style={styles.etiqueta}>Facturas en mora</Text>
        <Text style={styles.valor}>Pendiente</Text>
      </View>

      <View style={styles.totalGeneral}>
        <Text style={styles.tituloTotal}>TOTAL ESTIMADO</Text>
        <Text style={styles.valorTotal}>${valorPesos( recibo.totalEstimado)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  papel: {
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5D5D5',
    padding: 16,
  },
  logo: {
    width: 90,
    height: 70,
    alignSelf: 'center',
    marginBottom: 4,
  },
  empresa: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  razonSocial: {
    color: '#111111',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 2,
  },
  detalleEmpresa: {
    color: '#333333',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 2,
  },
  divisor: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#555555',
    marginVertical: 10,
  },
  cabeceraFactura: {
    alignItems: 'center',
  },
  etiqueta: {
    flex: 1,
    color: '#333333',
    fontSize: 10,
    fontWeight: '600',
  },
  numeroFactura: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 3,
  },
  marcaPrueba: {
    color: '#555555',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  tituloSeccion: {
    color: '#FFFFFF',
    backgroundColor: '#376F91',
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 6,
    paddingVertical: 4,
    marginTop: 8,
    marginBottom: 5,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 2,
  },
  valor: {
    flexShrink: 1,
    color: '#111111',
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'right',
  },
  servicio: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    marginBottom: 6,
    paddingHorizontal: 7,
    paddingBottom: 4,
  },
  encabezadoServicio: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8EFF2',
    marginHorizontal: -7,
    marginBottom: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  tituloServicio: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '800',
  },
  valorServicio: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '700',
  },
  concepto: {
    flex: 1,
    color: '#333333',
    fontSize: 9,
  },
  filaAseo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#E1E1E1',
    paddingVertical: 4,
  },
  columnaAseo: {
    flex: 2.2,
    color: '#333333',
    fontSize: 8,
  },
  columnaAseoValor: {
    flex: 1,
    color: '#111111',
    fontSize: 7,
    textAlign: 'right',
  },
  encabezadoTablaAseo: {
    color: '#222222',
    fontSize: 7,
    fontWeight: '800',
  },
  totalServicio: {
    borderTopWidth: 1,
    borderColor: '#D5D5D5',
    marginTop: 2,
    paddingTop: 4,
  },
  totalGeneral: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C99B35',
    backgroundColor: '#F7E9B7',
    marginTop: 10,
    padding: 9,
  },
  tituloTotal: {
    color: '#111111',
    fontSize: 11,
    fontWeight: '800',
  },
  valorTotal: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 3,
  },
  pie: {
    color: '#333333',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 10,
  },
});
