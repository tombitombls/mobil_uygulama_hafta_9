import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Bölümler' }} />
      {/* Detay ekranının başlığını ekranın kendisi belirler (bolum/[id].tsx) */}
    </Stack>
  );
}
