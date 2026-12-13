import { Stack } from 'expo-router';
import { ProveedorSesion } from '../contexts/sesion';

export default function LayoutPrincipal() {
  return (
    <ProveedorSesion>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(app)" />
      </Stack>
    </ProveedorSesion>
  );
}