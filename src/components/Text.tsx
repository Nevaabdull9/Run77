import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { fonts, typeScale, useTheme, type ColorToken } from '@/theme';

export type TextVariant =
  'display' | 'title' | 'heading' | 'body' | 'bodyStrong' | 'caption' | 'label' | 'number';

const variantStyles: Record<TextVariant, TextStyle> = {
  display: { fontFamily: fonts.display, ...typeScale.display },
  title: { fontFamily: fonts.display, ...typeScale.title },
  heading: { fontFamily: fonts.displaySemiBold, ...typeScale.heading },
  body: { fontFamily: fonts.body, ...typeScale.body },
  bodyStrong: { fontFamily: fonts.bodySemiBold, ...typeScale.body },
  caption: { fontFamily: fonts.body, ...typeScale.caption },
  label: {
    fontFamily: fonts.bodySemiBold,
    ...typeScale.label,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  number: { fontFamily: fonts.displaySemiBold, ...typeScale.heading },
};

const defaultColor: Partial<Record<TextVariant, ColorToken>> = {
  caption: 'textMuted',
  label: 'textMuted',
};

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  color?: ColorToken;
};

export function Text({ variant = 'body', color, style, ...rest }: TextProps) {
  const { colors } = useTheme();
  const token = color ?? defaultColor[variant] ?? 'text';
  return <RNText style={[variantStyles[variant], { color: colors[token] }, style]} {...rest} />;
}
