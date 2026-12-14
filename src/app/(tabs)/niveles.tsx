import { StyleSheet, Text, useWindowDimensions } from "react-native";

import { Tablero } from "@/components/catequesis/tablero";
import { Screen } from "@/components/catequesis/ui";
import { useGo } from "@/components/catequesis/use-go";
import { Palette } from "@/constants/palette";

export default function NivelesScreen() {
  const go = useGo();
  const { width, height } = useWindowDimensions();
  const horizontal = width > height;

  return (
    <Screen tabBar>
      <Text style={[styles.title, horizontal && styles.titleHorizontal]}>
        El camino
      </Text>
      <Text style={styles.line}>
        Del primer anuncio a la Confirmación. Toca un nivel para armar la
        partida.
      </Text>
      <Tablero onPress={go.level} variante="camino" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: {
    color: Palette.gold,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 40,
    lineHeight: 44,
    fontWeight: "800",
  },
  titleHorizontal: {
    fontSize: 32,
    lineHeight: 36,
  },
  line: {
    color: Palette.muted,
    fontSize: 15,
    lineHeight: 21,
  },
});
