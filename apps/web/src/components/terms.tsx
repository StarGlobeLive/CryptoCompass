'use client';

import { linkTerms, termBySlug, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { useDepth } from './frame';

/** Renders text with the first occurrence of each known term turned into a popover link. Pass one `used` set per section. */
export function Linked({ locale, text, used, skip }: { locale: Locale; text: string; used?: Set<string>; skip?: string }) {
  const segments = linkTerms(text, used ?? new Set(), skip);
  return (
    <>
      {segments.map((seg, i) => (seg.slug ? <TermLink key={i} locale={locale} slug={seg.slug} label={seg.text} /> : <span key={i}>{seg.text}</span>))}
    </>
  );
}

function TermLink({ locale, slug, label }: { locale: Locale; slug: string; label: string }) {
  const depth = useDepth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();
  const entry = termBySlug(slug);
  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);
  if (!entry) return <span>{label}</span>;
  return (
    <span ref={ref} className="relative inline" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        className="cursor-help border-b border-dotted border-[#f7931a] text-inherit hover:text-[#f7931a]"
      >
        {label}
      </button>
      {open ? (
        <span id={id} role="tooltip" className="panel absolute left-0 top-full z-40 mt-2 block w-72 rounded-2xl p-4 text-left text-sm leading-relaxed text-[#f6f1e8] shadow-2xl">
          <span className="display block text-xl text-[#f7931a]">{tx(locale, entry.term)}</span>
          <span className="mt-2 block">{tx(locale, depth === 'pro' ? entry.pro : entry.simple)}</span>
          <Link href={`/${locale}/dictionary/${entry.slug}`} className="mt-3 block text-[#f7931a] underline-offset-4 hover:underline">
            {tx(locale, ui.dictOpen)} →
          </Link>
        </span>
      ) : null}
    </span>
  );
}
