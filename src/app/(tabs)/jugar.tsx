import { type Href, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EquiposPicker, Screen } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { temasJuego } from '@/data/juegos-listos';
import { sentir } from '@/lib/sentir';

export default function JugarScreen() {
  const [equipos, setEquipos] = useState(1);

  return (
    <Screen tabBar>
      <Text style={styles.title}>Juegos listos</Text>
      <Text style={styles.line}>Cada tema trae sus variantes. En los mandamientos se elige la edad al entrar.</Text>
      <EquiposPicker color={Palette.navy} onChange={setEquipos} value={equipos} />
      {temasJuego.map((tema) => (
        <View key={tema.id} style={styles.card}>
          <View style={styles.band}>
            {tema.marcas.map((marca) => (
              <View key={marca.sub} style={styles.tabla}>
                <Text style={styles.tablaTexto}>{marca.texto}</Text>
                <Text style={styles.tablaSub}>{marca.sub}</Text>
              </View>
            ))}
          </View>
          <View style={styles.cuerpo}>
            <Text style={styles.juego}>{tema.titulo}</Text>
            <Text style={styles.bajada}>{tema.bajada}</Text>
            <View style={styles.variantes}>
              {tema.variantes.map((variante) => (
                <Pressable
                  key={variante.id}
                  accessibilityRole="button"
                  onPress={() => {
                    sentir('toque');
                    router.push(`${tema.ruta}?equipos=${equipos}&variacion=${variante.id}` as Href);
                  }}
                  style={({ pressed }) => [styles.variante, pressed && styles.pressed]}>
                  <Text style={styles.varianteTitulo}>{variante.etiqueta}</Text>
                  <Text style={styles.varianteDetalle}>{variante.detalle}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '800',
  },
  line: {
    color: Palette.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: -6,
  },
  card: {
    backgroundColor: Palette.paper,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Palette.line,
    overflow: 'hidden',
  },
  band: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Palette.navy,
    padding: 12,
  },
  tabla: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#3C5278',
    paddingVertical: 8,
    alignItems: 'center',
  },
  tablaTexto: {
    color: Palette.goldSoft,
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '800',
  },
  tablaSub: {
    color: '#C9D3E4',
    fontSize: 11,
    fontWeight: '700',
  },
  cuerpo: {
    padding: 14,
    gap: 8,
  },
  juego: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 26,
    lineHeight: 30,
  },
  bajada: {
    color: Palette.muted,
    fontSize: 14,
    lineHeight: 19,
  },
  variantes: {
    flexDirection: 'row',
    gap: 8,
  },
  variante: {
    flex: 1,
    backgroundColor: Palette.cream,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    gap: 2,
  },
  pressed: {
    opacity: 0.82,
  },
  varianteTitulo: {
    color: Palette.navy,
    fontSize: 15,
    fontWeight: '800',
  },
  varianteDetalle: {
    color: Palette.muted,
    fontSize: 12,
  },
});
