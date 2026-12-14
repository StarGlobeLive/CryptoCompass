import { expoGo, isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import QRCode from 'qrcode';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  const dataUrl = expoGo.link
    ? await QRCode.toDataURL(expoGo.link, { margin: 1, width: 280, color: { dark: '#F7931A', light: '#070605' } })
    : '';
  return (
    <article className="max-w-xl">
      <h1 className="display text-6xl">{tx(safe, ui.appTitle)}</h1>
      <p className="mt-4">{tx(safe, ui.appBody)}</p>
      {expoGo.link ? (
        <div className="panel mt-6 inline-block rounded-3xl p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl} alt={expoGo.link} width={280} height={280} />
          <p className="mt-3 break-all text-sm text-[#f7931a]">{expoGo.link}</p>
          {expoGo.projectId ? <p className="mt-1 text-xs text-[#a1a1aa]">project {expoGo.projectId}</p> : null}
        </div>
      ) : (
        <p className="panel mt-6 rounded-2xl p-4 text-sm">{tx(safe, ui.appMissing)}</p>
      )}
    </article>
  );
}
