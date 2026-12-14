import { changeHistory, registerCountsOf } from '@cryptoclarity/content';
import { liveRegister } from '@/lib/register-live';

export const revalidate = 86400;

export async function GET() {
  const live = await liveRegister();
  const entries = [...live.pending, ...changeHistory.entries].slice(0, 300);
  return Response.json(
    { baseline: changeHistory.baseline, counts: registerCountsOf(live.snapshot), live: live.live, checkedAt: live.checkedAt, pending: live.pending.length, entries, posts: changeHistory.posts.slice(0, 10) },
    { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400', 'Access-Control-Allow-Origin': '*' } },
  );
}
