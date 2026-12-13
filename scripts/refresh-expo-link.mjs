/**
 * Write the Expo Go link after `eas update --json`.
 *
 *   cd apps/mobile
 *   pnpm dlx eas-cli update --branch production --message "CryptoClarity" --json --non-interactive > /tmp/eas-update.json
 *   node scripts/refresh-expo-link.mjs /tmp/eas-update.json
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = JSON.parse(readFileSync(path.join(root, 'apps/mobile/app.json'), 'utf8'));
const projectId = app.expo?.extra?.eas?.projectId;
if (!projectId) {
  console.error('No EAS project id in apps/mobile/app.json. Run eas init first.');
  process.exit(1);
}
const raw = readFileSync(process.argv[2] || 0, 'utf8');
const parsed = JSON.parse(raw);
const groupId = parsed.group || parsed.id || parsed[0]?.group || parsed[0]?.id;
if (!groupId) {
  console.error('Could not find a group id in the eas update JSON.');
  process.exit(1);
}
const link = `exp://u.expo.dev/${projectId}/group/${groupId}`;
const file = `/** Filled by scripts/refresh-expo-link.mjs after \`eas update\`. */
export const expoGo = {
  projectId: ${JSON.stringify(projectId)},
  groupId: ${JSON.stringify(groupId)},
  link: ${JSON.stringify(link)},
  updatedAt: ${JSON.stringify(new Date().toISOString())},
  runtimeVersion: 'sdk',
};
`;
writeFileSync(path.join(root, 'packages/content/src/expo-go.ts'), file);
console.log(link);
