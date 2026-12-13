
import * as SecureStore from 'expo-secure-store';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';

const USUARIO_DEFINIDO = 'EMPOANDES2026';
const CONTRASENA_DEFINIDA = 'empoandes2026##';
const CLAVE_SESION = 'empoandes_sesion';

async function leerUsuarioGuardado(): Promise<string | null> {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') {
      throw new Error('El almacenamiento del navegador no está disponible.');
    }

    return window.localStorage.getItem(CLAVE_SESION);
  }

  return SecureStore.getItemAsync(CLAVE_SESION);
}

async function guardarUsuario(usuario: string | null): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') {
      throw new Error('El almacenamiento del navegador no está disponible.');
    }

    if (usuario === null) {
      window.localStorage.removeItem(CLAVE_SESION);
    } else {
      window.localStorage.setItem(CLAVE_SESION, usuario);
    }

    return;
  }

  if (usuario === null) {
    await SecureStore.deleteItemAsync(CLAVE_SESION);
  } else {
    await SecureStore.setItemAsync(CLAVE_SESION, usuario);
  }
}

type DatosSesion = {
  usuario: string | null;
  cargandoSesion: boolean;
  ingresar: (nombre: string, clave: string) => boolean;
  salir: () => void;
};

const ContextoSesion = createContext<DatosSesion | undefined>(undefined);

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<string | null>(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);

  // Recuperar la sesión guardada al abrir la aplicación.
  useEffect(() => {
    let activo = true;

    async function recuperarSesion() {
      try {
        const usuarioGuardado = await leerUsuarioGuardado();

        if (activo && usuarioGuardado === USUARIO_DEFINIDO) {
          setUsuario(usuarioGuardado);
        }
      } catch (error) {
        console.error('No se pudo recuperar la sesión:', error);
      } finally {
        if (activo) {
          setCargandoSesion(false);
        }
      }
    }

    recuperarSesion();

    return () => {
      activo = false;
    };
  }, []);

  // Guardar o borrar la sesión cuando cambia el usuario.
  useEffect(() => {
    if (cargandoSesion) {
      return;
    }

    async function guardarSesion() {
      try {
        await guardarUsuario(usuario);
      } catch (error) {
        console.error('No se pudo guardar la sesión:', error);
      }
    }

    guardarSesion();
  }, [usuario, cargandoSesion]);

  function ingresar(nombre: string, clave: string): boolean {
    const usuarioCorrecto = nombre.trim() === USUARIO_DEFINIDO;
    const contrasenaCorrecta = clave === CONTRASENA_DEFINIDA;

    if (!usuarioCorrecto || !contrasenaCorrecta) {
      return false;
    }

    setUsuario(USUARIO_DEFINIDO);
    return true;
  }

  function salir() {
    setUsuario(null);
  }

  return (
    <ContextoSesion.Provider
      value={{ usuario, cargandoSesion, ingresar, salir }}
    >
      {children}
    </ContextoSesion.Provider>
  );
}

export function useSesion(): DatosSesion {
  const contexto = useContext(ContextoSesion);

  if (contexto === undefined) {
    throw new Error('La pantalla debe estar dentro de ProveedorSesion.');
  }

  return contexto;
}
