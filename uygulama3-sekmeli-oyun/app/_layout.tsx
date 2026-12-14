// Ana layout: Tabs (alt sekmeler)
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import basarimlar from '../veri/basarimlar';

// Kendin dene: kazanılmamış başarım sayısı rozet olarak görünsün
const kazanilmamis = basarimlar.filter((b) => !b.kazanildi).length;

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2f6fed' }}>
      <Tabs.Screen
        name="(bolumler)"
        options={{
          title: 'Bölümler',
          headerShown: false, // başlığı ve geri okunu grubun Stack'i gösterir
          tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="basarimlar"
        options={{
          title: 'Başarımlar',
          tabBarBadge: kazanilmamis > 0 ? kazanilmamis : undefined,
          tabBarIcon: ({ color, size }) => <Ionicons name="trophy" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
