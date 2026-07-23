import { StyleSheet, View } from 'react-native';

import { fonts, radius, space, useTheme, type ColorToken } from '@/theme';

import { Text } from './Text';

export type BadgeTone = 'primary' | 'accent' | 'streak' | 'neutral';

const toneTokens: Record<BadgeTone, { bg: ColorToken; fg: ColorToken }> = {
  primary: { bg: 'primarySoft', fg: 'primary' },
  accent: { bg: 'accentSoft', fg: 'accentText' },
  streak: { bg: 'streakSoft', fg: 'streak' },
  neutral: { bg: 'border', fg: 'textMuted' },
};

export type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

/** Small read-only tag, like a tier or "Busy". */
export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const { colors } = useTheme();
  const { bg, fg } = toneTokens[tone];
  return (
    <View style={[styles.badge, { backgroundColor: colors[bg] }]}>
      <Text color={fg} style={{ fontFamily: fonts.bodyBold, fontSize: 12 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: space.xs + 2,
    paddingVertical: space.xxs,
    borderRadius: radius.sm,
  },
});
