export const colors = {
  gold: '#c9a96e',
  goldBright: '#e6c878',

  void: '#000000',
  carbon: '#0a0a0a',
  leather: '#1c1815',
  leather2: '#252019',

  cream: '#f4ecd8',
  whisper: 'rgba(244, 236, 216, 0.55)',
  chrome: '#b8b0a2',

  tachRed: '#8b1a1a',
} as const;

export const radius = {
  pillSmall: 4,
  pill: 6,
  button: 8,
  card: 12,
  sheet: 24,
  circle: 999,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 8,
  },
  startButton: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.75,
    shadowRadius: 28,
    elevation: 14,
  },
  gaugeBezel: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 22 },
    shadowOpacity: 0.7,
    shadowRadius: 44,
    elevation: 22,
  },
  goldGlow: {
    shadowColor: '#c9a96e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 6,
  },
} as const;

export type ColorToken = keyof typeof colors;
export type RadiusToken = keyof typeof radius;
export type ShadowToken = keyof typeof shadows;
