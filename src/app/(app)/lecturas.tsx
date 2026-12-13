import { useState } from 'react';
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SelectorFecha } from '../../components/selector-fecha';
import { VistaRecibo } from '../../components/vista-recibo';
import { estilos as s } from '../../estilos';
import { guardarLectura } from '../../services/lecturas';
import { buscarMedidor } from '../../services/medidores';
import { calcularRecibo } from '../../services/recibos';
import { useSesion } from '../../contexts/sesion';
import type { Medidor, Recibo } from '../../types/dominio';

type Resultado = Recibo & { medidor: Medidor };

function textoFecha(fecha: Date) {
  return [
    fecha.getFullYear(),
    String(fecha.getMonth() + 1).padStart(2, '0'),
    String(fecha.getDate()).padStart(2, '0'),
  ].join('-');
}

function sumarUnMes(texto: string) {
  if (!fechaValida(texto)) return texto;

  const [anio, mes, dia] = texto.split('-').map(Number);
  const nuevoMes = mes === 12 ? 1 : mes + 1;
  const nuevoAnio = mes === 12 ? anio + 1 : anio;
  const ultimoDia = new Date(nuevoAnio, nuevoMes, 0).getDate();

  return textoFecha(new Date(
    nuevoAnio,
    nuevoMes - 1,
    Math.min(dia, ultimoDia)
  ));
}

function fechasIniciales() {
  const hoy = new Date();
  const emision = textoFecha(hoy);

  return {
    periodo: textoFecha(hoy).slice(0, 7),
    emision,
    vencimiento: sumarUnMes(emision),
  };
}

function fechaValida(texto: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;

  const [anio, mes, dia] = texto.split('-').map(Number);
  if (anio < 2000 || anio > 2100) return false;

  const fecha = new Date(anio, mes - 1, dia);

  return (
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia
  );
}

export default function Lecturas() {
  const [id, setId] = useState('');
  const [medidor, setMedidor] = useState<Medidor | null>(null);
  const [actual, setActual] = useState('');
  const [fechas, setFechas] = useState(fechasIniciales);
  const [mensaje, setMensaje] = useState('');
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [guardado, setGuardado] = useState(false);
  const { usuario, salir } = useSesion();

  async function buscar() {
    const codigo = id.trim().toUpperCase();
    const encontrado = await buscarMedidor(codigo);

    setId(codigo);
    setMedidor(encontrado ?? null);
    setActual('');
    setResultado(null);
    setGuardado(false);
    setMensaje(
      encontrado
        ? ''
        : 'Medidor no encontrado. Prueba con MED-001, MED-002 o MED-003.'
    );
  }

  function cambiarFecha(campo: 'periodo' | 'emision', texto: string) {
    setFechas((anteriores) => ({
      ...anteriores,
      [campo]: texto,
      ...(campo === 'emision'
        ? { vencimiento: sumarUnMes(texto) }
        : {}),
    }));
    setResultado(null);
    setGuardado(false);
    setMensaje('');
  }

  function calcular() {
    setResultado(null);
    setMensaje('');

    if (!medidor) {
      setMensaje('Busca primero el medidor.');
      return;
    }

    const texto = actual.trim().replace(',', '.');

    if (!/^\d+(\.\d{1,3})?$/.test(texto)) {
      setMensaje('Ingresa una lectura válida. Ejemplo: 143 o 143.250.');
      return;
    }

    const lectura = Number(texto);

    if (!Number.isFinite(lectura) || lectura > 999999999) {
      setMensaje('La lectura está fuera del rango permitido.');
      return;
    }

    if (lectura < medidor.lecturaAnterior) {
      setMensaje('La lectura actual no puede ser menor que la anterior.');
      return;
    }

    if (!/^(20\d{2}|2100)-(0[1-9]|1[0-2])$/.test(fechas.periodo)) {
      setMensaje('El período debe tener formato AAAA-MM.');
      return;
    }

    if (
      !fechaValida(fechas.emision) ||
      !fechaValida(fechas.vencimiento)
    ) {
      setMensaje('Revisa las fechas. Utiliza AAAA-MM-DD.');
      return;
    }

    if (fechas.vencimiento < fechas.emision) {
      setMensaje('El vencimiento no puede ser anterior a la emisión.');
      return;
    }

    const recibo = calcularRecibo({
      medidorId: medidor.id,
      lecturaAnterior: medidor.lecturaAnterior,
      lecturaActual: lectura,
      periodo: fechas.periodo,
      emision: fechas.emision,
      vencimiento: fechas.vencimiento,
      usuario: usuario ?? 'sin-usuario',
    });

    setResultado({
      medidor: { ...medidor },
      ...recibo,
    });
  }

  async function guardar() {
    if (!resultado) return;

    await guardarLectura(resultado);
    setGuardado(true);
    setMensaje('Lectura guardada localmente. Falta conectar la base de datos.');
  }

  return (
    <KeyboardAvoidingView
      style={s.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../../../assets/images/fondo.jpeg')}
        style={styles.fondo}
        resizeMode="cover"
      >
        <View style={styles.capaFondo} />
        <ScrollView
          contentContainerStyle={[s.contenido, styles.contenido]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[s.contenedor, styles.contenedor]}>
            <ImageBackground
              source={require('../../../assets/images/fondologo.jpeg')}
              style={styles.cabeceraLogo}
              imageStyle={styles.imagenCabeceraLogo}
              resizeMode="cover"
            >
              <Image
                source={require('../../../assets/images/logo-transparente.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="Logo de EMPOANDES"
              />
            </ImageBackground>

            <Pressable
              style={[s.enlaceBoton, styles.enlaceBoton]}
              onPress={salir}
              accessibilityRole="button"
            >
              <Text style={[s.enlace, styles.enlace]}>Cerrar sesión</Text>
            </Pressable>

            <View style={s.tarjeta}>
            <Text style={s.subtitulo}>Registrar lectura</Text>

            <Text style={s.etiqueta}>ID del medidor</Text>
            <TextInput
              style={s.campo}
              placeholder="Ej. MED-001"
              placeholderTextColor="#697386"
              value={id}
              autoCapitalize="characters"
              autoCorrect={false}
              returnKeyType="search"
              onSubmitEditing={buscar}
              accessibilityLabel="ID del medidor"
              onChangeText={(texto) => {
                setId(texto);
                setMedidor(null);
                setActual('');
                setResultado(null);
                setMensaje('');
              }}
            />

            <Pressable
              style={s.boton}
              onPress={buscar}
              accessibilityRole="button"
            >
              <Text style={s.textoBoton}>Buscar</Text>
            </Pressable>

            <Text style={s.ayuda}>
              Prueba con MED-001, MED-002 o MED-003.
              Todos los usuarios son ficticios.
            </Text>

            {medidor && (
              <View style={s.datos}>
                <Text style={s.etiqueta}>{medidor.nombre}</Text>
                <Text style={s.texto}>{medidor.direccion}</Text>
                <Text style={s.texto}>
                  Lectura anterior: {medidor.lecturaAnterior} m³
                </Text>
              </View>
            )}

            <View style={s.fila}>
              <View style={s.columna}>
                <Text style={s.etiqueta}>Lectura actual (m³)</Text>
                <TextInput
                  style={s.campo}
                  placeholder="0.000"
                  placeholderTextColor="#697386"
                  value={actual}
                  editable={!!medidor}
                  keyboardType="decimal-pad"
                  accessibilityLabel="Lectura actual en metros cúbicos"
                  onChangeText={(texto) => {
                    setActual(texto);
                    setResultado(null);
                    setMensaje('');
                  }}
                />
              </View>

              <View style={s.columna}>
                <Text style={s.etiqueta}>
                  Período facturado (mes del consumo)
                </Text>
                <TextInput
                  style={s.campo}
                  value={fechas.periodo}
                  placeholder="AAAA-MM"
                  maxLength={7}
                  accessibilityLabel="Período facturado, año y mes"
                  onChangeText={(texto) =>
                    cambiarFecha('periodo', texto)
                  }
                />
                <Text style={s.ayuda}>
                  Indica el mes al que corresponde esta lectura.
                </Text>
              </View>

              <View style={s.columna}>
                <Text style={s.etiqueta}>Fecha de emisión</Text>
                <SelectorFecha
                  value={fechas.emision}
                  onChange={(texto) => cambiarFecha('emision', texto)}
                />
              </View>

              <View style={s.columna}>
                <Text style={s.etiqueta}>Fecha límite de pago</Text>
                <View style={s.datos}>
                  <Text style={s.texto}>
                    {new Date(`${fechas.vencimiento}T12:00:00`).toLocaleDateString(
                      'es-CO',
                      { year: 'numeric', month: 'long', day: 'numeric' }
                    )}
                  </Text>
                  <Text style={s.ayuda}>Un mes después de la emisión</Text>
                </View>
              </View>
            </View>
            {mensaje !== '' && (
              <Text style={s.error} accessibilityLiveRegion="polite">
                {mensaje}
              </Text>
            )}

            <Pressable
              onPress={calcular}
              disabled={!medidor}
              accessibilityRole="button"
              accessibilityState={{ disabled: !medidor }}
              style={[
                s.boton,
                s.botonVerde,
                !medidor && s.desactivado,
              ]}
            >
              <View style={styles.botonContenido}>
                <Image
                  source={require('../../../assets/images/factura.png')}
                  style={styles.iconoFactura}
                  resizeMode="contain"
                  accessibilityLabel="Factura"
                />
                <Text style={s.textoBoton}>Calcular consumo</Text>
              </View>
            </Pressable>
            </View>

            {resultado && (
              <View style={styles.tarjetaResultado}>
                <Text style={s.subtitulo}>Vista previa del recibo</Text>
                <VistaRecibo medidor={resultado.medidor} recibo={resultado} />
                <Text style={s.ayuda}>
                  Este es el formato base para imprimir. Los datos de tarifa,
                  subsidio y cobro se completarán cuando estén definidos.
                </Text>
                <Pressable
                  onPress={guardar}
                  disabled={guardado}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: guardado }}
                  style={[s.boton, guardado && s.desactivado]}
                >
                  <Text style={s.textoBoton}>
                    {guardado ? 'Lectura guardada' : 'Guardar lectura'}
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
  },
  capaFondo: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18, 48, 61, 0.2)',
  },
  contenido: {
    justifyContent: 'flex-start',
    paddingVertical: 24,
  },
  contenedor: {
    maxWidth: 750,
  },
  cabeceraLogo: {
    height: 210,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  imagenCabeceraLogo: {
    borderRadius: 14,
  },
  logo: {
    width: 360,
    height: 210,
  },
  tarjetaResultado: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E5EC',
    borderRadius: 18,
    padding: 22,
    marginBottom: 22,
  },
  enlace: {
    color: '#FFFFFF',
  },
  enlaceBoton: {
    backgroundColor: 'rgba(20, 55, 75, 0.8)',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  botonContenido: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  iconoFactura: {
    width: 28,
    height: 28,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
});
