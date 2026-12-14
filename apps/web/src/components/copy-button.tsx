'use client';

import { useState } from 'react';

export function CopyButton({ text, label, done = '✓ Copied' }: { text: string; label: string; done?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="btn btn-ghost" onClick={() => navigator.clipboard?.writeText(text).then(() => setOk(true), () => {})}>
      {ok ? done : label}
    </button>
  );
}
