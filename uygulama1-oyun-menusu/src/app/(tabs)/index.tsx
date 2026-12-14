import { View, Text } from 'react-native';
import { router } from 'expo-router';
import MenuButton from '@/components/MenuButton';
import menuStyles from '@/styles/menuStyles';

export default function MainMenu() {
  return (
    <View style={menuStyles.mainMenu}>
      <Text style={menuStyles.gameTitle}>GÖLGE DİYARI</Text>
      {/* push: Stack'e yeni ekran ekler, Oyna sekmelerin üstüne açılır */}
      <MenuButton title="Oyna" onPress={() => router.push('/play')} />
      {/* navigate: ekran zaten varsa ona geçer, ilgili sekme seçilir */}
      <MenuButton title="Ayarlar" onPress={() => router.navigate('/settings')} />
      <MenuButton title="Hakkında" onPress={() => router.navigate('/about')} />
    </View>
  );
}
