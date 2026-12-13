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

function inTri(px, py, a, b, c) {
  const s = (p1, p2, p3) => (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]);
  const d1 = s([px, py], a, b);
  const d2 = s([px, py], b, c);
  const d3 = s([px, py], c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

// CryptoCompass mark: BTC-orange ring with ticks and a compass needle whose north half is orange.
function mark(x, y, size) {
  const orange = [247, 147, 26, 255];
  const dimNeedle = [90, 70, 48, 255];
  const bg = [7, 6, 5, 255];
  const c = size / 2;
  const dist = Math.hypot(x - c, y - c);
  const ringOuter = size * 0.38;
  const ringInner = size * 0.345;
  if (dist < size * 0.035) return dist < size * 0.022 ? bg : orange;
  if (dist <= ringOuter && dist >= ringInner) return orange;
  const t = size * 0.02;
  const tick = (Math.abs(x - c) < t && dist > ringOuter - size * 0.09 && dist < ringInner) || (Math.abs(y - c) < t && dist > ringOuter - size * 0.09 && dist < ringInner);
  if (tick) return orange;
  const w = size * 0.085;
  const len = size * 0.29;
  if (inTri(x, y, [c, c - len], [c + w, c], [c - w, c])) return orange;
  if (inTri(x, y, [c, c + len], [c + w, c], [c - w, c])) return dimNeedle;
  return bg;
}

const icon = png(1024, mark);
writeFileSync(path.join(dir, 'icon.png'), icon);
writeFileSync(path.join(dir, 'adaptive-icon.png'), icon);
writeFileSync(path.join(dir, 'splash-icon.png'), png(1024, (x, y, size) => (Math.hypot(x - size / 2, y - size / 2) < size * 0.42 ? mark(x, y, size) : [7, 6, 5, 255])));
writeFileSync(path.join(dir, 'favicon.png'), png(64, mark));
console.log('icons written', dir);
