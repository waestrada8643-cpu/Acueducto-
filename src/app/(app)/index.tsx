import { Redirect } from 'expo-router';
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

import { useSesion } from '../../contexts/sesion';

export default function InicioSesion() {
  // Todos los hooks están antes de cualquier retorno.
  const { usuario, ingresar } = useSesion();

  const [nombre, setNombre] = useState('');
  const [clave, setClave] = useState('');
  const [mostrarClave, setMostrarClave] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // Cuando existe sesión, abre la pantalla de lecturas.
  if (usuario !== null) {
    return <Redirect href="/lecturas" />;
  }

  function validarIngreso() {
    setMensaje('');

    if (nombre.trim() === '' || clave === '') {
      setMensaje('Escribe tu usuario y tu contraseña.');
      return;
    }

    // Consulta las credenciales definidas en src/contexts/sesion.tsx.
    const accesoCorrecto = ingresar(nombre, clave);

    if (!accesoCorrecto) {
      setMensaje(
        'Usuario o contraseña incorrectos. Revisa las mayúsculas y los espacios.'
      );
      return;
    }

    setClave('');
    setMostrarClave(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../../../assets/images/fondo.jpeg')}
        style={styles.fondo}
        resizeMode="cover"
      >
        <View style={styles.capaFondo} />
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formulario}>
            <ImageBackground
              source={require('../../../assets/images/fondologo.jpeg')}
              style={styles.cabecera}
              imageStyle={styles.cabeceraImagen}
              resizeMode="cover"
            >
              <Image
                source={require('../../../assets/images/logo-transparente.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="Logo de EMPOANDES"
              />
            </ImageBackground>

            <View style={styles.cuerpo}>
              <Text style={styles.titulo}>Bienvenido a EMPOANDES</Text>

              <Text style={styles.etiqueta}>Usuario</Text>

              <View style={[styles.campo, nombre !== '' && styles.campoActivo]}>
                <Image
                  source={require('../../../assets/images/usuario.png')}
                  style={styles.iconoCampo}
                  resizeMode="contain"
                  accessibilityLabel="Icono de usuario"
                />
                <TextInput
                  style={styles.entrada}
                  placeholder="Ingresa tu usuario"
                  placeholderTextColor="#9AA1A8"
                  value={nombre}
                  onChangeText={(texto) => {
                    setNombre(texto);
                    setMensaje('');
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  accessibilityLabel="Usuario"
                />
              </View>

              <View style={styles.etiquetaFila}>
                <Text style={styles.etiqueta}>Contraseña</Text>
                <Pressable
                  style={styles.mostrar}
                  onPress={() => setMostrarClave((anterior) => !anterior)}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: mostrarClave }}
                >
                  <View style={[styles.interruptor, mostrarClave && styles.interruptorActivo]}>
                    <View style={[styles.bolaInterruptor, mostrarClave && styles.bolaInterruptorActiva]} />
                  </View>
                  <Text style={styles.textoMostrar}>Mostrar contraseña</Text>
                </Pressable>
              </View>

              <View style={styles.campo}>
                <Image
                  source={require('../../../assets/images/llave.png')}
                  style={styles.iconoCampo}
                  resizeMode="contain"
                  accessibilityLabel="Icono de contraseña"
                />
                <TextInput
                  style={styles.entrada}
                  placeholder="Ingresa tu contraseña"
                  placeholderTextColor="#9AA1A8"
                  value={clave}
                  onChangeText={(texto) => {
                    setClave(texto);
                    setMensaje('');
                  }}
                  secureTextEntry={!mostrarClave}
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  returnKeyType="done"
                  onSubmitEditing={validarIngreso}
                  accessibilityLabel="Contraseña"
                />
              </View>

              {mensaje !== '' && (
                <Text style={styles.error} accessibilityLiveRegion="polite">
                  {mensaje}
                </Text>
              )}

              <Pressable
                onPress={validarIngreso}
                accessibilityRole="button"
                style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
              >
                <Text style={styles.textoBoton}>Ingresar</Text>
                <Text style={styles.flechaBoton}>›</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
  },
  fondo: {
    flex: 1,
  },
  capaFondo: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(11, 45, 68, 0.16)',
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  formulario: {
    width: '100%',
    maxWidth: 408,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0C2534',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  cabecera: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cabeceraImagen: {
    resizeMode: 'cover',
  },
  logo: {
    width: 360,
    height: 360,
  },
  cuerpo: {
    paddingHorizontal: 29,
    paddingTop: 25,
    paddingBottom: 9,
  },
  titulo: {
    color: '#173B5B',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 27,
  },
  etiqueta: {
    color: '#34404B',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  etiquetaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  campo: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F1F3',
    borderWidth: 1,
    borderColor: '#D6D9DC',
    borderRadius: 12,
    marginBottom: 0,
  },
  campoActivo: {
    borderColor: '#73C7AD',
    backgroundColor: '#F4F5F7',
  },
  iconoCampo: {
    width: 20,
    height: 20,
    marginHorizontal: 12,
    opacity: 0.72,
  },
  entrada: {
    flex: 1,
    height: '100%',
    color: '#26313A',
    fontSize: 14,
  },
  mostrar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  textoMostrar: {
    color: '#4C8274',
    fontSize: 12,
    fontWeight: '600',
  },
  interruptor: {
    width: 30,
    height: 17,
    borderRadius: 9,
    padding: 2,
    justifyContent: 'center',
    backgroundColor: '#C6CDD0',
  },
  interruptorActivo: {
    backgroundColor: '#4BAA8D',
  },
  bolaInterruptor: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
  },
  bolaInterruptorActiva: {
    alignSelf: 'flex-end',
  },
  boton: {
    height: 47,
    backgroundColor: '#087C68',
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    shadowColor: '#2E8E7A',
    shadowOpacity: 0.28,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  botonPresionado: {
    opacity: 0.8,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  flechaBoton: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 25,
    marginLeft: 8,
    marginTop: -2,
  },
  error: {
    color: '#B42318',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
  },
  nota: {
    color: '#A4A9AE',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 17,
  },
});