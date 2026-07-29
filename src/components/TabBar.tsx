import type { BottomTabBarProps } from 'expo-router/tabs';
import type { ComponentType } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { fonts, radius, space, useTheme } from '@/theme';

import { CourtsIcon, MeIcon, PlayIcon, RanksIcon, ScanIcon, type IconProps } from './icons';
import { Text } from './Text';

const TAB_BAR_HEIGHT = 68;
const TAB_BAR_GAP = 12;

/** Space screens leave at the bottom so content isn't hidden behind the floating bar. */
export const tabBarClearance = TAB_BAR_HEIGHT + TAB_BAR_GAP * 2;

const tabs: Record<string, { label: string; Icon: ComponentType<IconProps> }> = {
  index: { label: 'Play', Icon: PlayIcon },
  courts: { label: 'Courts', Icon: CourtsIcon },
  ranks: { label: 'Ranks', Icon: RanksIcon },
  me: { label: 'Me', Icon: MeIcon },
};

/** Floating pill tab bar: Play, Courts, a raised Scan button, Ranks, Me. */
export function TabBar({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { colors } = useTheme();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          bottom: insets.bottom + TAB_BAR_GAP,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = index === state.index;
        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        if (route.name === 'scan') {
          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityLabel="Scan opponent"
              onPress={onPress}
              style={({ pressed }) => [
                styles.scan,
                { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <ScanIcon color={colors.onPrimary} />
            </Pressable>
          );
        }

        const tab = tabs[route.name];
        if (!tab) return null;
        const { label, Icon } = tab;
        const tint = focused ? colors.primary : colors.textMuted;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: focused }}
            onPress={onPress}
            style={[styles.tab, focused && { backgroundColor: colors.primarySoft }]}
          >
            <Icon color={tint} />
            <Text
              style={{
                color: tint,
                fontFamily: focused ? fonts.bodyBold : fonts.bodySemiBold,
                fontSize: 11,
              }}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.xs,
    borderRadius: TAB_BAR_HEIGHT / 2,
    borderWidth: 1,
  },
  tab: {
    width: 62,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    borderRadius: radius.md + 2,
  },
  scan: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
