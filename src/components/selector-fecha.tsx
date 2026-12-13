import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const nombresMeses = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const diasSemana = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

function leerFecha(valor: string) {
  const [anio, mes, dia] = valor.split('-').map(Number);
  return new Date(anio, mes - 1, dia);
}

function textoFecha(fecha: Date) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

function textoFechaLargo(valor: string) {
  const fecha = leerFecha(valor);
  return `${fecha.getDate()} de ${nombresMeses[fecha.getMonth()]} de ${fecha.getFullYear()}`;
}

function mismaFecha(primera: Date, segunda: Date) {
  return (
    primera.getFullYear() === segunda.getFullYear() &&
    primera.getMonth() === segunda.getMonth() &&
    primera.getDate() === segunda.getDate()
  );
}

export function SelectorFecha({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);
  const [mesVisible, setMesVisible] = useState(() => leerFecha(value));
  const fechaSeleccionada = leerFecha(value);
  const cantidadDias = new Date(
    mesVisible.getFullYear(),
    mesVisible.getMonth() + 1,
    0
  ).getDate();
  const espaciosIniciales = new Date(
    mesVisible.getFullYear(),
    mesVisible.getMonth(),
    1
  ).getDay();
  const fechasMes: (number | null)[] = [
    ...Array.from({ length: espaciosIniciales }, () => null),
    ...Array.from({ length: cantidadDias }, (_, indice) => indice + 1),
  ];
  const cantidadFilas = Math.ceil(fechasMes.length / 7);
  const mesAnterior = new Date(
    mesVisible.getFullYear(),
    mesVisible.getMonth() - 1,
    1
  );
  const mesSiguiente = new Date(
    mesVisible.getFullYear(),
    mesVisible.getMonth() + 1,
    1
  );
  const puedeIrMesAnterior = mesAnterior.getFullYear() >= 2000;
  const puedeIrMesSiguiente = mesSiguiente.getFullYear() <= 2100;
  while (fechasMes.length < cantidadFilas * 7) {
    fechasMes.push(null);
  }

  function cambiarMes(incremento: number) {
    setMesVisible((actual) =>
      new Date(actual.getFullYear(), actual.getMonth() + incremento, 1)
    );
  }

  function seleccionarDia(dia: number) {
    const fecha = new Date(
      mesVisible.getFullYear(),
      mesVisible.getMonth(),
      dia
    );
    onChange(textoFecha(fecha));
    setVisible(false);
  }

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Fecha de emisión: ${textoFechaLargo(value)}. Abrir calendario`}
        style={styles.campoFecha}
        onPress={() => {
          setMesVisible(fechaSeleccionada);
          setVisible(true);
        }}
      >
        <Text style={styles.textoFecha}>{textoFechaLargo(value)}</Text>
        <Text style={styles.iconoCalendario} accessibilityElementsHidden>
          ▦
        </Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.fondoModal}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cerrar calendario"
            style={StyleSheet.absoluteFill}
            onPress={() => setVisible(false)}
          />
          <View
            accessibilityViewIsModal
            style={styles.calendario}
          >
            <Text style={styles.titulo}>Seleccionar fecha de emisión</Text>
            <View style={styles.navegacion}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Mes anterior"
                accessibilityState={{ disabled: !puedeIrMesAnterior }}
                disabled={!puedeIrMesAnterior}
                style={[
                  styles.botonNavegacion,
                  !puedeIrMesAnterior && styles.botonNavegacionDesactivado,
                ]}
                onPress={() => cambiarMes(-1)}
              >
                <Text style={styles.textoNavegacion}>‹</Text>
              </Pressable>
              <Text style={styles.mesAnio}>
                {nombresMeses[mesVisible.getMonth()]} {mesVisible.getFullYear()}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Mes siguiente"
                accessibilityState={{ disabled: !puedeIrMesSiguiente }}
                disabled={!puedeIrMesSiguiente}
                style={[
                  styles.botonNavegacion,
                  !puedeIrMesSiguiente && styles.botonNavegacionDesactivado,
                ]}
                onPress={() => cambiarMes(1)}
              >
                <Text style={styles.textoNavegacion}>›</Text>
              </Pressable>
            </View>

            <View style={styles.filaCalendario}>
              {diasSemana.map((dia, indice) => (
                <Text
                  key={`${dia}-${indice}`}
                  style={styles.diaSemana}
                  accessibilityLabel={dia}
                >
                  {dia}
                </Text>
              ))}
            </View>

            {Array.from({ length: cantidadFilas }, (_, fila) => (
              <View key={fila} style={styles.filaCalendario}>
                {fechasMes.slice(fila * 7, fila * 7 + 7).map((dia, columna) => {
                  if (dia === null) {
                    return <View key={`vacio-${fila}-${columna}`} style={styles.celdaDia} />;
                  }

                  const fechaCelda = new Date(
                    mesVisible.getFullYear(),
                    mesVisible.getMonth(),
                    dia
                  );
                  const seleccionado = mismaFecha(
                    fechaCelda,
                    fechaSeleccionada
                  );

                  return (
                    <Pressable
                      key={dia}
                      accessibilityRole="button"
                      accessibilityLabel={`${dia} de ${nombresMeses[mesVisible.getMonth()]} de ${mesVisible.getFullYear()}`}
                      accessibilityState={{ selected: seleccionado }}
                      style={[
                        styles.celdaDia,
                        seleccionado && styles.diaSeleccionado,
                      ]}
                      onPress={() => seleccionarDia(dia)}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          seleccionado && styles.textoDiaSeleccionado,
                        ]}
                      >
                        {dia}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}

            <Pressable
              accessibilityRole="button"
              style={styles.botonCerrar}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.textoBotonCerrar}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  campoFecha: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#B8CCD9',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 18,
  },
  textoFecha: {
    color: '#173C4C',
    fontSize: 16,
    textTransform: 'capitalize',
  },
  iconoCalendario: {
    color: '#285EA6',
    fontSize: 21,
    fontWeight: '700',
  },
  fondoModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  calendario: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 20,
    elevation: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  titulo: {
    color: '#163F50',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  navegacion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  botonNavegacion: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#EDF7FA',
  },
  botonNavegacionDesactivado: {
    opacity: 0.35,
  },
  textoNavegacion: {
    color: '#163F50',
    fontSize: 28,
    lineHeight: 32,
  },
  mesAnio: {
    color: '#163F50',
    fontSize: 17,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  filaCalendario: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  diaSemana: {
    width: '13.5%',
    color: '#5F7280',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 9,
  },
  celdaDia: {
    width: '13.5%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
  },
  diaSeleccionado: {
    backgroundColor: '#007F98',
  },
  textoDia: {
    color: '#173C4C',
    fontSize: 15,
  },
  textoDiaSeleccionado: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  botonCerrar: {
    alignSelf: 'flex-end',
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textoBotonCerrar: {
    color: '#285EA6',
    fontSize: 15,
    fontWeight: '700',
  },
});
