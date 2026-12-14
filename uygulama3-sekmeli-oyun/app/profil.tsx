import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import basarimlar from '../veri/basarimlar';
import styles from '../stiller';

export default function Profil() {
  const kazanilan = basarimlar.filter((b) => b.kazanildi).length;

  return (
    <View style={styles.detay}>
      <Text style={styles.detayAd}>Gölge Avcısı</Text>
      <Text style={styles.detayBilgi}>Seviye 7</Text>
      <Text style={styles.detayBilgi}>Başarımlar: {kazanilan} / {basarimlar.length}</Text>

      {/* Kendin dene: Bölümlere Git */}
      <Link href="/" style={[styles.buton, styles.butonYazi, { marginTop: 24 }]}>
        Bölümlere Git
      </Link>
    </View>
  );
}
