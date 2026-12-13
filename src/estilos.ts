import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#F3F7FA',
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 48,
  },
  contenedor: {
    width: '100%',
    maxWidth: 600,
  },
  logo: {
    width: '100%',
    height: 240,
    marginBottom: 20,
  },
  logoPequeno: {
    width: 300,
    height:300,
    alignSelf: 'center',
    marginBottom: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: '#285EA6',
    textAlign: 'center',
    marginBottom: 28,
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#163F50',
    marginBottom: 22,
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#163F50',
    marginBottom: 8,
  },
  campo: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#B8CCD9',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 17,
    color: '#173C4C',
    marginBottom: 18,
  },
  boton: {
    backgroundColor: '#4272BB',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 8,
  },
  botonVerde: {
    backgroundColor: '#007F98',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  desactivado: {
    opacity: 0.45,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E5EC',
    borderRadius: 18,
    padding: 22,
    marginBottom: 22,
  },
  datos: {
    backgroundColor: '#EDF7FA',
    padding: 16,
    borderRadius: 10,
    marginVertical: 20,
  },
  texto: {
    fontSize: 16,
    color: '#405C6B',
    lineHeight: 25,
    marginBottom: 6,
  },
  ayuda: {
    fontSize: 14,
    color: '#5F7280',
    lineHeight: 21,
    marginVertical: 14,
  },
  error: {
    color: '#B42318',
    fontSize: 16,
    lineHeight: 23,
    marginVertical: 12,
  },
  fila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
  },
  columna: {
    flexBasis: 210,
    flexGrow: 1,
  },
  enlaceBoton: {
    paddingVertical: 14,
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  enlace: {
    color: '#007F98',
    fontSize: 16,
    fontWeight: '700',
  },
  total: {
    fontSize: 26,
    fontWeight: '800',
    color: '#007F98',
    marginVertical: 16,
  },
});