import { StyleSheet, View } from 'react-native';

import { fonts, useTheme, type ColorToken } from '@/theme';

import { Text } from './Text';

export type AvatarStyle = 'mint' | 'ocean' | 'night';

const styleTokens: Record<AvatarStyle, { bg: ColorToken; fg: ColorToken; ring: ColorToken }> = {
  mint: { bg: 'primary', fg: 'onPrimary', ring: 'primarySoft' },
  ocean: { bg: 'accent', fg: 'onAccent', ring: 'accentSoft' },
  night: { bg: 'border', fg: 'text', ring: 'primary' },
};

/**
 * Two-letter initials from a handle: "@dre_hoops" -> "DH", "@ace.s" -> "AS",
 * "@jaybuckets" -> "JA". Falls back to "?" when there are no letters.
 */
export function initialsFor(handle: string): string {
  const words = handle
    .replace(/^@/, '')
    .split(/[^a-zA-Z]+/)
    .filter(Boolean);
  const first = words[0] ?? '';
  const second = words[1] ?? '';
  const initials = second ? `${first[0]}${second[0]}` : first.slice(0, 2);
  return initials ? initials.toUpperCase() : '?';
}

export type AvatarProps = {
  handle: string;
  avatarStyle?: AvatarStyle;
  size?: number;
};

export function Avatar({ handle, avatarStyle = 'mint', size = 52 }: AvatarProps) {
  const { colors } = useTheme();
  const { bg, fg, ring } = styleTokens[avatarStyle];
  const ringWidth = size >= 72 ? 3 : 2;
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`Avatar for ${handle}`}
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: ringWidth,
          backgroundColor: colors[bg],
          borderColor: colors[ring],
        },
      ]}
    >
      <Text color={fg} style={{ fontFamily: fonts.display, fontSize: Math.round(size * 0.32) }}>
        {initialsFor(handle)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
