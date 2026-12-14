import { changeHistory, xPostFor } from '@cryptoclarity/content';
import type { Metadata } from 'next';
import { CopyButton } from '@/components/copy-button';
import { liveRegister } from '@/lib/register-live';
import { siteUrl } from '@/lib/site-url';

export const revalidate = 86400;
export const metadata: Metadata = { title: 'X post drafts (internal)', robots: { index: false, follow: false } };

export default async function Page() {
  const live = await liveRegister();
  const pending = xPostFor(live.checkedAt, live.pending, siteUrl);
  const posts = [...(pending ? [{ ...pending, pending: true }] : []), ...changeHistory.posts.map((p) => ({ ...p, pending: false }))];
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-[#f5f5f7]">
      <h1 className="display text-4xl">X post drafts</h1>
      <p className="mt-3 text-sm text-[#a1a1aa]">
        Generated automatically when the ESMA register change log finds something new. Nothing is posted: there is no X account and no API key connected. Copy a text and the image link if you want to post it yourself. X counts the link as 23 characters.
      </p>
      {posts.length === 0 ? <p className="mt-10 rounded-2xl bg-white/[0.04] p-5 text-[#a1a1aa]">No drafts yet: no register changes since tracking started on {changeHistory.baseline.date}.</p> : null}
      <ol className="mt-8 space-y-8">
        {posts.map((p) => {
          const counted = p.text.replace(/https?:\/\/\S+/g, 'x'.repeat(23)).length;
          return (
            <li key={p.date + String(p.pending)} className="rounded-3xl bg-white/[0.04] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[#86868b]">{p.date}{p.pending ? ' · live, not yet in history' : ''} · {counted}/280</p>
              <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed">{p.text}</pre>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="Share image" width={1200} height={630} className="mt-4 h-auto w-full rounded-2xl" loading="lazy" />
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton text={p.text} label="Copy text" />
                <CopyButton text={p.image} label="Copy image link" />
                <a className="btn btn-ghost" href={p.image} target="_blank" rel="noreferrer">Open image</a>
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
