import { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Chevron } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { type Level } from '@/data/catequesis';
import { sentir } from '@/lib/sentir';

export function LevelCard({
  level,
  onPress,
  footer,
}: {
  level: Level;
  onPress: () => void;
  footer?: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          sentir('toque');
          onPress();
        }}
        style={({ pressed }) => [pressed && styles.pressed]}>
        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: level.color }]}>
            <Text style={styles.badgeText}>{level.step.replace('Nivel ', '')}</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.kicker}>{level.step}</Text>
            <Text style={styles.title}>{level.title}</Text>
          </View>
          <Chevron color={level.color} />
        </View>
      </Pressable>
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.paper,
    borderRadius: 22,
    padding: 12,
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 16,
  },
  copy: {
    flex: 1,
    gap: 1,
  },
  kicker: {
    color: Palette.muted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  title: {
    color: Palette.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.86,
  },
});
