'use client';

import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';

export type SegmentItem<T extends string> = { value: T; label: string };

/** iOS-style segmented control: a pill that glides to the active segment on a spring. */
export function Segmented<T extends string>({ items, value, onChange, label, size = 'md', className = '' }: { items: SegmentItem<T>[]; value: T; onChange: (v: T) => void; label: string; size?: 'sm' | 'md'; className?: string }) {
  const id = useId();
  const reduce = useReducedMotion();
  const h = size === 'sm' ? 'min-h-8 px-3 text-[13px]' : 'min-h-10 px-4 text-[14px]';
  return (
    <LayoutGroup id={id}>
      <div role="tablist" aria-label={label} className={'relative inline-flex rounded-full bg-white/[0.07] p-1 ' + className}>
        {items.map((item) => {
          const on = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(item.value)}
              className={'relative z-0 rounded-full font-medium transition-colors duration-200 ' + h + (on ? ' text-[#0a0603]' : ' text-[#c7c7cc] hover:text-white')}
            >
              {on ? (
                <motion.span
                  layoutId="seg-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-[#f5f5f7] shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 38, mass: 0.8 }}
                />
              ) : null}
              {item.label}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
