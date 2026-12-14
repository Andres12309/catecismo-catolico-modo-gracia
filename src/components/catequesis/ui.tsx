import { type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Palette } from '@/constants/palette';
import { sentir } from '@/lib/sentir';

const backIcon = { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' } as const;
const closeIcon = { ios: 'xmark', android: 'close', web: 'close' } as const;
const nextIcon = { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' } as const;

type ScreenProps = {
  children: ReactNode;
  tabBar?: boolean;
  footer?: ReactNode;
  header?: ReactNode;
};

export function Screen({ children, tabBar = false, footer, header }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const horizontal = width > height;
  return (
    <View style={styles.screen}>
      {header}
      <ScrollView
        contentContainerStyle={{
          paddingTop: header ? 8 : insets.top + (horizontal ? 10 : 16),
          paddingHorizontal: horizontal ? 24 : 20,
          paddingBottom: (footer ? 24 : tabBar ? 96 : 36) + insets.bottom,
          gap: horizontal ? 10 : 14,
          width: '100%',
          maxWidth: 1080,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      {footer ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>{footer}</View>
      ) : null}
    </View>
  );
}

export function AppBar({
  title,
  subtitle,
  light = false,
  icon = 'back',
}: {
  title?: string;
  subtitle?: string;
  light?: boolean;
  icon?: 'back' | 'close';
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.appBar, { paddingTop: insets.top + 8 }, light && styles.appBarLight]}>
      <IconButton label={icon === 'close' ? 'Cerrar' : 'Volver'} light={light} icon={icon} onPress={() => router.back()} />
      <View style={styles.appBarText}>
        {subtitle ? (
          <Text style={[styles.appBarSub, light && styles.onDarkSoft]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
        {title ? (
          <Text style={[styles.appBarTitle, light && styles.onDark]} numberOfLines={1}>
            {title}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export function EquiposPicker({
  value,
  onChange,
  color,
}: {
  value: number;
  onChange: (equipos: number) => void;
  color: string;
}) {
  const grupos = value > 1;
  return (
    <View style={styles.equipos}>
      <View style={styles.equiposRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            sentir('toque');
            onChange(1);
          }}
          style={[styles.equipo, !grupos && { backgroundColor: color }]}>
          <Text style={[styles.equipoText, !grupos && styles.equipoTextOn]}>Individual</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            sentir('toque');
            onChange(grupos ? value : 2);
          }}
          style={[styles.equipo, grupos && { backgroundColor: color }]}>
          <Text style={[styles.equipoText, grupos && styles.equipoTextOn]}>Grupos</Text>
        </Pressable>
      </View>
      {grupos ? (
        <View style={styles.equiposRow}>
          {[2, 3, 4].map((cantidad) => {
            const on = value === cantidad;
            return (
              <Pressable
                key={cantidad}
                accessibilityRole="button"
                onPress={() => {
                  sentir('toque');
                  onChange(cantidad);
                }}
                style={[styles.equipo, on && { backgroundColor: color }]}>
                <Text style={[styles.equipoText, on && styles.equipoTextOn]}>{cantidad}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

export function IconButton({
  onPress,
  label,
  light = false,
  icon = 'back',
}: {
  onPress: () => void;
  label: string;
  light?: boolean;
  icon?: 'back' | 'close';
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.iconButton,
        light ? styles.iconButtonLight : styles.iconButtonDark,
        pressed && styles.pressed,
      ]}>
      <SymbolView
        name={icon === 'close' ? closeIcon : backIcon}
        size={22}
        tintColor={light ? Palette.white : Palette.ink}
      />
    </Pressable>
  );
}

export function Chevron({ color = Palette.muted }: { color?: string }) {
  return <SymbolView name={nextIcon} size={18} tintColor={color} />;
}

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <Text style={[styles.eyebrow, light && styles.onDarkSoft]}>{children}</Text>;
}

export function Title({ children }: { children: string }) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Body({ children, light = false }: { children: string; light?: boolean }) {
  return <Text style={[styles.body, light && styles.onDark]}>{children}</Text>;
}

export function Card({ children, accent }: { children: ReactNode; accent?: string }) {
  return (
    <View style={[styles.card, accent ? { borderLeftColor: accent, borderLeftWidth: 5 } : null]}>
      {children}
    </View>
  );
}

export function Button({
  label,
  onPress,
  tone = 'primary',
}: {
  label: string;
  onPress: () => void;
  tone?: 'primary' | 'ghost' | 'gold';
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        sentir('toque');
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        tone === 'primary' ? styles.primary : tone === 'gold' ? styles.gold : styles.ghost,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.buttonLabel, tone === 'ghost' ? styles.ghostLabel : null]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: Palette.cream,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Palette.line,
  },
  appBar: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Palette.cream,
  },
  appBarLight: {
    backgroundColor: 'transparent',
  },
  appBarText: {
    flex: 1,
    gap: 1,
  },
  appBarSub: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  appBarTitle: {
    color: Palette.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonDark: {
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
  },
  iconButtonLight: {
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  onDark: {
    color: Palette.white,
  },
  onDarkSoft: {
    color: Palette.goldSoft,
  },
  eyebrow: {
    color: Palette.gold,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 34,
    lineHeight: 40,
  },
  body: {
    color: Palette.muted,
    fontSize: 16,
    lineHeight: 24,
  },
  card: {
    backgroundColor: Palette.paper,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
    padding: 16,
    gap: 8,
    shadowColor: '#1C2434',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  button: {
    minHeight: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primary: {
    backgroundColor: Palette.navy,
  },
  gold: {
    backgroundColor: Palette.gold,
  },
  ghost: {
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
  },
  pressed: {
    opacity: 0.82,
  },
  buttonLabel: {
    color: Palette.white,
    fontSize: 16,
    fontWeight: '700',
  },
  ghostLabel: {
    color: Palette.navy,
  },
  equipos: {
    gap: 8,
  },
  equiposRow: {
    flexDirection: 'row',
    gap: 8,
  },
  equipo: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
  },
  equipoText: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 15,
  },
  equipoTextOn: {
    color: Palette.white,
  },
});
