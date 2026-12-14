export const colors = {
  bg: '#050506',
  panel: '#0C0C0E',
  orange: '#F7931A',
  amber: '#F5B041',
  cyan: '#8FB0F5',
  reg: '#5B8DEF',
  teal: '#2FC8C0',
  safe: '#34D399',
  ink: '#F5F5F7',
  muted: '#A1A1AA',
  dim: '#6E6E73',
  line: 'rgba(255,255,255,0.09)',
  green: '#34D399',
  red: '#FF6B6B',
};

export const fonts = {
  display: 'Manrope_800ExtraBold',
  displayHeavy: 'Manrope_800ExtraBold',
  title: 'Manrope_700Bold',
  body: 'Manrope_400Regular',
  bodyBold: 'Manrope_600SemiBold',
  mono: 'JetBrainsMono_400Regular',
  monoBold: 'JetBrainsMono_700Bold',
};

const STOPS: [number, [number, number, number]][] = [
  [40, [232, 112, 52]],
  [50, [245, 176, 65]],
  [60, [47, 200, 192]],
  [72, [52, 211, 153]],
];
/** Score colour: amber (caution) → teal (regulated, middle) → green (clear, favourable). Same scale as the web. */
export function heat(score: number): string {
  const s = Math.max(STOPS[0][0], Math.min(STOPS[STOPS.length - 1][0], score));
  let i = 0;
  while (i < STOPS.length - 2 && s > STOPS[i + 1][0]) i++;
  const [a, ca] = STOPS[i];
  const [b, cb] = STOPS[i + 1];
  const t = (s - a) / (b - a);
  const m = (k: number) => Math.round(ca[k] + (cb[k] - ca[k]) * t);
  return 'rgb(' + m(0) + ', ' + m(1) + ', ' + m(2) + ')';
}
export const NOT_COVERED = '#1C1D21';
