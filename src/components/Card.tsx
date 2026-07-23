import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, space, useTheme } from '@/theme';

export type CardTone = 'default' | 'primary' | 'accent';

export type CardProps = {
  children: ReactNode;
  tone?: CardTone;
  style?: StyleProp<ViewStyle>;
};

/** Rounded surface for grouped content. "primary" is you, "accent" is an opponent. */
export function Card({ children, tone = 'default', style }: CardProps) {
  const { colors } = useTheme();
  const toneStyle: ViewStyle =
    tone === 'primary'
      ? { backgroundColor: colors.primarySoft, borderColor: colors.primary, borderWidth: 1.5 }
      : tone === 'accent'
        ? { backgroundColor: colors.accentSoft, borderColor: colors.accent, borderWidth: 1.5 }
        : { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 };
  return <View style={[styles.card, toneStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: space.md,
    gap: space.sm,
  },
});
