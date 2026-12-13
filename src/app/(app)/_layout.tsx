import { Stack } from 'expo-router';
import { useSesion } from '../../contexts/sesion';

export default function AppLayout() {
  const { usuario } = useSesion();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={usuario !== null}>
        <Stack.Screen name="lecturas" />
        <Stack.Screen name="explore" />
      </Stack.Protected>
    </Stack>
  );
}