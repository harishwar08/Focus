export const fonts = {
  display: {
    light: 'CormorantGaramond_300Light',
    lightItalic: 'CormorantGaramond_300Light_Italic',
    regular: 'CormorantGaramond_400Regular',
    regularItalic: 'CormorantGaramond_400Regular_Italic',
    medium: 'CormorantGaramond_500Medium',
    mediumItalic: 'CormorantGaramond_500Medium_Italic',
    semibold: 'CormorantGaramond_600SemiBold',
    semiboldItalic: 'CormorantGaramond_600SemiBold_Italic',
  },
  ui: {
    light: 'Inter_300Light',
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
} as const;

export const typeScale = {
  display: { fontSize: 48, lineHeight: 56 },
  title: { fontSize: 28, lineHeight: 34 },
  heading: { fontSize: 20, lineHeight: 26 },
  body: { fontSize: 15, lineHeight: 22 },
  label: { fontSize: 13, lineHeight: 18 },
  caption: { fontSize: 11, lineHeight: 14 },
  micro: { fontSize: 9, lineHeight: 12, letterSpacing: 2.7 },
} as const;

export type FontFamily =
  | (typeof fonts.display)[keyof typeof fonts.display]
  | (typeof fonts.ui)[keyof typeof fonts.ui];

export type TypeScaleToken = keyof typeof typeScale;
