import { View, Text, Pressable } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import bolumler from '../../../veri/bolumler';
import styles from '../../../stiller';

export default function BolumDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Adresten gelen id metindir ("2"), verideki id sayıdır (2) → Number(id)
  const bolum = bolumler.find((b) => b.id === Number(id));

  if (!bolum) {
    return <Text style={styles.detayBilgi}>Bölüm bulunamadı.</Text>;
  }

  // Kendin dene: Sonraki Bölüm (sonraki bölüm kilitliyse ya da son bölümdeysek görünmez)
  const sonraki = bolumler.find((b) => b.id === bolum.id + 1);
  const sonrakiAcik = sonraki !== undefined && !sonraki.kilitli;

  return (
    <View style={styles.detay}>
      <Stack.Screen options={{ title: bolum.ad }} />
      <Text style={styles.detayAd}>{bolum.ad}</Text>
      <Text style={styles.detayBilgi}>Bölge: {bolum.bolge}</Text>
      <Text style={styles.detayBilgi}>Zorluk: {'⭐'.repeat(bolum.zorluk)}</Text>
      <Text style={styles.detayBilgi}>Düşman sayısı: {bolum.dusman}</Text>
      <Text style={styles.aciklama}>{bolum.aciklama}</Text>

      {sonrakiAcik && (
        <Pressable style={styles.buton} onPress={() => router.push(`/bolum/${bolum.id + 1}`)}>
          <Text style={styles.butonYazi}>Sonraki Bölüm</Text>
        </Pressable>
      )}

      <Pressable style={styles.buton} onPress={() => router.back()}>
        <Text style={styles.butonYazi}>Bölümlere Dön</Text>
      </Pressable>
    </View>
  );
}
