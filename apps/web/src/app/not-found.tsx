import { ui } from '@cryptoclarity/content';

export default function NotFound() {
  return (
    <main className="shell mx-auto max-w-3xl px-6 py-24">
      <h1 className="display text-6xl text-[#f7931a]">404</h1>
      <p className="mt-4 text-lg">{ui.notFound.en}</p>
    </main>
  );
}
