/**
 * HEAD-check every timeline source URL and print failures.
 * Does not rewrite facts. A 200 does not prove the sentence is still current.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const text = readFileSync(path.join(root, 'packages/content/src/sources.ts'), 'utf8');
const urls = [...text.matchAll(/https:\/\/[^'")\s]+/g)].map((match) => match[0]);
let failed = 0;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (!res.ok) {
      failed += 1;
      console.log(res.status, url);
    }
  } catch (error) {
    failed += 1;
    console.log('ERR', url, error instanceof Error ? error.message : error);
  }
}
console.log(`checked ${urls.length}, failed ${failed}`);
process.exitCode = failed ? 1 : 0;
