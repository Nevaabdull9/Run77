import { Pressable, StyleSheet } from 'react-native';

import { fonts, radius, space, useTheme } from '@/theme';

import { Text } from './Text';

export type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

/** Pill-shaped filter or option. */
export function Chip({ label, selected = false, onPress }: ChipProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={4}
      onPress={onPress}
      style={[
        styles.chip,
        selected
          ? { backgroundColor: colors.primary }
          : { backgroundColor: colors.surface, borderColor: colors.borderStrong, borderWidth: 1 },
      ]}
    >
      <Text
        color={selected ? 'onPrimary' : 'text'}
        style={{ fontFamily: selected ? fonts.bodyBold : fonts.bodySemiBold, fontSize: 12 }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: space.sm,
    borderRadius: radius.pill,
  },
});
