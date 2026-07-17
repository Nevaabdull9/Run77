/** Spacing scale in points. Layouts step in 4s. */
export const space = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

/** Corner radii, matched to the prototype. */
export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

/** Type scale: font size and line height for each text style. */
export const typeScale = {
  display: { fontSize: 44, lineHeight: 48 },
  title: { fontSize: 28, lineHeight: 36 },
  heading: { fontSize: 20, lineHeight: 26 },
  body: { fontSize: 15, lineHeight: 22 },
  caption: { fontSize: 13, lineHeight: 18 },
  label: { fontSize: 12, lineHeight: 16 },
} as const;

/** Smallest touch target, per platform accessibility guidelines. */
export const minTouchTarget = 44;
