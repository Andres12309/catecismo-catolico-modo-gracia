import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Tablero } from '@/components/catequesis/tablero';
import { Screen } from '@/components/catequesis/ui';
import { useGo } from '@/components/catequesis/use-go';
import { Palette } from '@/constants/palette';

export default function HomeScreen() {
  const go = useGo();
  const { width, height } = useWindowDimensions();
  const horizontal = width > height;

  return (
    <Screen tabBar>
      <View style={[styles.hero, horizontal && styles.heroHorizontal]}>
        <Text style={styles.kicker}>Modo Gracia</Text>
        <Text style={[styles.title, horizontal && styles.titleHorizontal]}>Arma el juego</Text>
        <Text style={styles.line}>Seis niveles. Marca los bloques o entra a Cruces: el crucigrama ya viene armado.</Text>
      </View>
      <Tablero onPress={go.level} variante="inicio" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: Palette.navy,
    borderRadius: 28,
    padding: 22,
    gap: 6,
  },
  heroHorizontal: {
    paddingVertical: 16,
    borderRadius: 22,
  },
  kicker: {
    color: Palette.goldSoft,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  title: {
    color: Palette.white,
    fontFamily: 'serif',
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '800',
  },
  titleHorizontal: {
    fontSize: 32,
    lineHeight: 36,
  },
  line: {
    color: '#E7E1D6',
    fontSize: 15,
    lineHeight: 21,
  },
});
