import { scoreCopy, scoreKeys, scoreLabels, scoreWeights, tx, type ConfidenceLevel, type CountryScore, type Locale } from '@cryptoclarity/content';

/**
 * Score colour scale (content colour system, separate from the BTC brand accent):
 * amber = caution · teal = regulated / middle · green = clear and favourable.
 */
const STOPS: [number, [number, number, number]][] = [
  [40, [232, 112, 52]],
  [50, [245, 176, 65]],
  [60, [47, 200, 192]],
  [72, [52, 211, 153]],
];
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
export const NOT_COVERED = '#1c1d21';

export const levelColor: Record<ConfidenceLevel, string> = { high: '#34d399', medium: '#5b8def', low: '#f5b041' };

export function ConfidenceBadge({ locale, level, confidence }: { locale: Locale; level: ConfidenceLevel; confidence: number }) {
  const c = levelColor[level];
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium" style={{ color: c, background: c + '1f' }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
      {tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels[level]).toLowerCase()} · {Math.round(confidence * 100)}%
    </span>
  );
}

/** Apple Fitness-style ring: full circle, round cap, soft glow in the score colour. */
export function Gauge({ value, size = 120, label }: { value: number; size?: number; label?: string }) {
  const stroke = Math.max(4, size * 0.075);
  const radius = (size - stroke) / 2 - 3;
  const circ = 2 * Math.PI * radius;
  const dash = circ * (value / 100);
  const color = heat(value);
  return (
    <svg width={size} height={size} viewBox={'0 0 ' + size + ' ' + size} role="img" aria-label={label ?? value + '%'} className="shrink-0 overflow-visible">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={rgbaOf(color, 0.14)} strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={dash + ' ' + circ} strokeLinecap="round" transform={'rotate(-90 ' + size / 2 + ' ' + size / 2 + ')'} style={{ filter: 'drop-shadow(0 0 ' + Math.round(size * 0.06) + 'px ' + rgbaOf(color, 0.45) + ')' }} />
      <text x="50%" y="52%" textAnchor="middle" dominantBaseline="middle" fill="#f5f5f7" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: size * 0.27, letterSpacing: '-0.04em' }}>
        {value}
        <tspan fill="#8e8e93" style={{ fontSize: size * 0.13, fontWeight: 500 }}>%</tspan>
      </text>
    </svg>
  );
}

export function rgbaOf(rgb: string, a: number) {
  return rgb.replace('rgb(', 'rgba(').replace(')', ', ' + a + ')');
}

/** iOS Stocks-style value pill. */
export function ScorePill({ value, className = '' }: { value: number; className?: string }) {
  const c = heat(value);
  return (
    <span className={'inline-flex min-w-[64px] justify-center rounded-[9px] px-2.5 py-1.5 text-[15px] font-semibold tabular-nums tracking-[-0.01em] ' + className} style={{ background: rgbaOf(c, 0.16), color: c }}>
      {value}%
    </span>
  );
}

export function ScoreBar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span className={'block h-[3px] overflow-hidden rounded-full bg-white/[0.07] ' + className}>
      <span className="block h-full rounded-full" style={{ width: value + '%', background: heat(value) }} />
    </span>
  );
}

export function SubBars({ locale, score, compact = false }: { locale: Locale; score: CountryScore; compact?: boolean }) {
  return (
    <ul className={compact ? 'space-y-2.5' : 'space-y-4'}>
      {scoreKeys.map((key) => {
        const part = score.parts.find((p) => p.key === key)!;
        const value = part.value;
        return (
          <li key={key}>
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="font-medium text-[#e5e5ea]">
                {tx(locale, scoreLabels[key])} <span className="text-[#86868b]">· {Math.round(scoreWeights[key] * 100)}%</span>
              </span>
              <span className="mono text-[13px]" style={{ color: part.certainty === 'unknown' ? '#f5b041' : part.certainty === 'partial' ? '#8fb0f5' : '#f5f5f7' }}>
                {value === null ? tx(locale, scoreCopy.certainty.unknown) : value}
                {part.certainty === 'partial' ? ' ±' : ''}
              </span>
            </div>
            <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
              {value === null ? (
                <div className="h-full w-1/2" style={{ background: 'repeating-linear-gradient(90deg, rgba(245,176,65,0.55) 0 3px, transparent 3px 7px)' }} />
              ) : (
                <div className="h-full rounded-full" style={{ width: value + '%', background: heat(value) }} />
              )}
            </div>
            {!compact ? (
              <p className="mt-1.5 text-[13px] leading-snug text-[#8e8e93]">
                {tx(locale, part.why)}
                {part.source ? (
                  <>
                    {' '}
                    <a href={part.source.url} rel="noreferrer" className="text-[#8fb0f5] hover:underline">↗ {part.source.label}</a>
                  </>
                ) : null}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function ScoreCard({ locale, score, title }: { locale: Locale; score: CountryScore; title: string }) {
  return (
    <section className="py-2">
      <p className="kicker">{tx(locale, scoreCopy.title)}</p>
      <div className="mt-3 flex flex-wrap items-center gap-5">
        <Gauge value={score.score} size={120} label={title + ': ' + score.score + '%'} />
        <div className="min-w-0">
          <p className="display text-3xl">{title}</p>
          <div className="mt-3"><ConfidenceBadge locale={locale} level={score.level} confidence={score.confidence} /></div>
        </div>
      </div>
      <div className="mt-6"><SubBars locale={locale} score={score} /></div>
      <p className="mt-5 text-[12px] leading-snug text-[#86868b]">{tx(locale, scoreCopy.note)}</p>
    </section>
  );
}
