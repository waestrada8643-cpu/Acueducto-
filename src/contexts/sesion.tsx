
import * as SecureStore from 'expo-secure-store';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

const USUARIO_DEFINIDO = 'EMPOANDES2026';
const CONTRASENA_DEFINIDA = 'empoandes2026##';
const CLAVE_SESION = 'empoandes_sesion';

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
        const usuarioGuardado =
          await SecureStore.getItemAsync(CLAVE_SESION);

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
        if (usuario !== null) {
          await SecureStore.setItemAsync(CLAVE_SESION, usuario);
        } else {
          await SecureStore.deleteItemAsync(CLAVE_SESION);
        }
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
