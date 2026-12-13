import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'apps/mobile/assets');
mkdirSync(dir, { recursive: true });

function crc32(buf) {
  let c = ~0;
  for (const b of buf) {
    c ^= b;
    for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(12 + body.length);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), 8 + body.length);
  return out;
}

function png(size, paint) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = paint(x, y, size);
      const i = row + 1 + x * 4;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
      raw[i + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function mark(x, y, size) {
  const cx = size / 2;
  const cy = size / 2;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.hypot(dx, dy);
  const outer = size * 0.34;
  const inner = size * 0.2;
  const angle = Math.atan2(dy, dx);
  const gap = angle > -0.7 && angle < 0.7;
  const ring = dist < outer && dist > inner && !gap;
  const square = x > cx + size * 0.18 && x < cx + size * 0.32 && y > cy - size * 0.07 && y < cy + size * 0.07;
  if (ring || square) return [247, 147, 26, 255];
  return [7, 6, 5, 255];
}

const icon = png(1024, mark);
writeFileSync(path.join(dir, 'icon.png'), icon);
writeFileSync(path.join(dir, 'adaptive-icon.png'), icon);
writeFileSync(path.join(dir, 'splash-icon.png'), png(1024, (x, y, size) => (Math.hypot(x - size / 2, y - size / 2) < size * 0.42 ? mark(x, y, size) : [7, 6, 5, 255])));
writeFileSync(path.join(dir, 'favicon.png'), png(64, mark));
console.log('icons written', dir);
