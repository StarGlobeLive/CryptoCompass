import { scoreCopy, scoreKeys, scoreLabels, scoreWeights, tx, type ConfidenceLevel, type CountryScore, type Locale } from '@cryptoclarity/content';

/** Heat colour for a score: deep ember → BTC orange → hot amber-white. */
export function heat(score: number): string {
  const t = Math.max(0, Math.min(1, (score - 42) / (78 - 42)));
  const stops: [number, number, number][] = [
    [46, 22, 8],
    [128, 58, 10],
    [247, 147, 26],
    [255, 214, 150],
  ];
  const seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
  const local = t * (stops.length - 1) - seg;
  const [a, b] = [stops[seg], stops[seg + 1]];
  const mix = (i: number) => Math.round(a[i] + (b[i] - a[i]) * local);
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`;
}

const levelColor: Record<ConfidenceLevel, string> = { high: '#3ff3a0', medium: '#5ef2e6', low: '#ff9b6b' };

export function ConfidenceBadge({ locale, level, confidence }: { locale: Locale; level: ConfidenceLevel; confidence: number }) {
  return (
    <span className="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]" style={{ borderColor: levelColor[level] + '66', color: levelColor[level] }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: levelColor[level], boxShadow: `0 0 8px ${levelColor[level]}` }} />
      {tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels[level])} · {Math.round(confidence * 100)}%
    </span>
  );
}

export function Gauge({ value, size = 120, label }: { value: number; size?: number; label?: string }) {
  const stroke = Math.max(6, size * 0.075);
  const radius = (size - stroke) / 2 - 4;
  const circ = 2 * Math.PI * radius;
  const arc = 0.78;
  const dash = circ * arc * (value / 100);
  const id = `g${size}${value}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `${value}%`} className="shrink-0">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#8a3d07" />
          <stop offset="0.6" stopColor="#f7931a" />
          <stop offset="1" stopColor="#ffd696" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${90 + (360 * (1 - arc)) / 2} ${size / 2} ${size / 2})`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(247,147,26,0.12)" strokeWidth={stroke} strokeDasharray={`${circ * arc} ${circ}`} strokeLinecap="round" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={`url(#${id})`} strokeWidth={stroke} strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px rgba(247,147,26,0.6))' }} />
        <circle cx={size / 2} cy={size / 2} r={radius - stroke * 1.2} fill="none" stroke="rgba(94,242,230,0.25)" strokeWidth={1} strokeDasharray="2 6" />
      </g>
      <text x="50%" y="52%" textAnchor="middle" dominantBaseline="middle" fill="#fff4e4" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: size * 0.26 }}>
        {value}
        <tspan fill="#f7931a" style={{ fontSize: size * 0.13 }}>%</tspan>
      </text>
    </svg>
  );
}

export function SubBars({ locale, score, compact = false }: { locale: Locale; score: CountryScore; compact?: boolean }) {
  return (
    <ul className={compact ? 'space-y-2' : 'space-y-3'}>
      {scoreKeys.map((key) => {
        const part = score.parts.find((p) => p.key === key)!;
        const value = part.value;
        return (
          <li key={key}>
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="mono uppercase tracking-[0.12em] text-[#d9d1c5]">
                {tx(locale, scoreLabels[key])} <span className="text-[#6f685f]">· {Math.round(scoreWeights[key] * 100)}%</span>
              </span>
              <span className="mono" style={{ color: part.certainty === 'unknown' ? '#ff9b6b' : part.certainty === 'partial' ? '#5ef2e6' : '#fff4e4' }}>
                {value === null ? tx(locale, scoreCopy.certainty.unknown) : value}
                {part.certainty === 'partial' ? ' ±' : ''}
              </span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[rgba(247,147,26,0.1)]">
              {value === null ? (
                <div className="h-full w-1/2" style={{ background: 'repeating-linear-gradient(135deg, rgba(255,155,107,0.5) 0 4px, transparent 4px 8px)' }} />
              ) : (
                <div className="h-full rounded-full" style={{ width: `${value}%`, background: 'linear-gradient(90deg, #8a3d07, #f7931a 70%, #ffd696)', boxShadow: '0 0 12px rgba(247,147,26,0.55)' }} />
              )}
            </div>
            {!compact ? (
              <p className="mt-1 text-xs leading-snug text-[#8f887e]">
                {tx(locale, part.why)}
                {part.source ? (
                  <>
                    {' '}
                    <a href={part.source.url} rel="noreferrer" className="text-[#f7931a] hover:underline">↗ {part.source.label}</a>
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
    <section className="panel hud rounded-3xl p-5 sm:p-6">
      <p className="kicker">{tx(locale, scoreCopy.title)}</p>
      <div className="mt-3 flex items-center gap-5">
        <Gauge value={score.score} size={128} label={`${title}: ${score.score}%`} />
        <div>
          <p className="display text-3xl">{title}</p>
          <div className="mt-3"><ConfidenceBadge locale={locale} level={score.level} confidence={score.confidence} /></div>
        </div>
      </div>
      <div className="mt-5"><SubBars locale={locale} score={score} /></div>
      <p className="mt-4 text-[11px] leading-snug text-[#7d766c]">{tx(locale, scoreCopy.note)}</p>
    </section>
  );
}
