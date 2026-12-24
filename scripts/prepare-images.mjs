import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const ARTIFACTS = 'C:/Users/sunny/.gemini/antigravity/brain/a8544777-1aa0-4c9b-8a04-e71f57a6fc39';
const OUT_DIR = path.resolve('public/images');
fs.mkdirSync(OUT_DIR, { recursive: true });

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

function removeWhiteBg(data, width, height, threshold = 232, maxDiff = 26) {
  const n = width * height;
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0, tail = 0;

  const isBgLike = (idx) => {
    const o = idx * 4;
    const r = data[o], g = data[o + 1], b = data[o + 2];
    const mn = Math.min(r, g, b);
    const mx = Math.max(r, g, b);
    return mn >= threshold && (mx - mn) <= maxDiff;
  };

  const push = (idx) => {
    if (!visited[idx] && isBgLike(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    push(y * width);
    push(y * width + width - 1);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;
    data[idx * 4 + 3] = 0;
    if (x > 0) push(idx - 1);
    if (x < width - 1) push(idx + 1);
    if (y > 0) push(idx - width);
    if (y < height - 1) push(idx + width);
  }

  const alphaCopy = new Uint8Array(n);
  for (let i = 0; i < n; i++) alphaCopy[i] = data[i * 4 + 3];

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (alphaCopy[idx] === 0) continue;
      const hasZeroNeighbor =
        alphaCopy[idx - 1] === 0 ||
        alphaCopy[idx + 1] === 0 ||
        alphaCopy[idx - width] === 0 ||
        alphaCopy[idx + width] === 0;
      if (!hasZeroNeighbor) continue;
      const o = idx * 4;
      const r = data[o], g = data[o + 1], b = data[o + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const spread = Math.max(r, g, b) - Math.min(r, g, b);
      if (lum > 195 && spread < 36) {
        const factor = Math.max(0, Math.min(1, (242 - lum) / 48));
        data[o + 3] = Math.round(data[o + 3] * factor);
      }
    }
  }
}

async function loadCutout(srcFile, { maxH = 1120, threshold = 230, maxDiff = 26, trim = true } = {}) {
  const img = sharp(path.join(ARTIFACTS, srcFile)).resize({ height: maxH, withoutEnlargement: true }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const buf = Buffer.from(data);
  removeWhiteBg(buf, info.width, info.height, threshold, maxDiff);

  // Also clean faint studio floor shadow around sandals (bottom 11% neutral-bright pixels)
  const floorStartY = Math.floor(info.height * 0.88);
  for (let y = floorStartY; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const idx = y * info.width + x;
      const o = idx * 4;
      if (buf[o + 3] === 0) continue;
      const r = buf[o], g = buf[o + 1], b = buf[o + 2];
      const mn = Math.min(r, g, b);
      const mx = Math.max(r, g, b);
      if (mn > 186 && (mx - mn) < 28) {
        buf[o + 3] = 0;
      }
    }
  }

  let out = sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } });
  if (trim) out = out.trim({ threshold: 10 });
  return out;
}

function transformPixels(buf, fn) {
  const out = Buffer.from(buf);
  for (let i = 0; i < out.length; i += 4) {
    if (out[i + 3] === 0) continue;
    const [nr, ng, nb] = fn(out[i], out[i + 1], out[i + 2], i / 4);
    out[i] = nr; out[i + 1] = ng; out[i + 2] = nb;
  }
  return out;
}

async function saveRecolored(baseSharp, outName, fn) {
  const { data, info } = await baseSharp.clone().raw().toBuffer({ resolveWithObject: true });
  const modified = transformPixels(data, (r, g, b, px) => {
    const x = px % info.width;
    const y = (px - x) / info.width;
    return fn(r, g, b, x / info.width, y / info.height);
  });
  await sharp(modified, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(path.join(OUT_DIR, outName.replace(/\.png$/, '.webp')));
  console.log('Saved', outName.replace(/\.png$/, '.webp'), `${info.width}x${info.height}`);
}

async function main() {
  console.log('Cutting out 4 hero models...');
  const teal = await loadCutout('hero_teal_1798119619249.jpg', { maxH: 1120, threshold: 230, maxDiff: 26 });
  const crimson = await loadCutout('hero_crimson_1798119637586.jpg', { maxH: 1120, threshold: 230, maxDiff: 26 });
  const cobalt = await loadCutout('hero_cobalt_1798119617844.jpg', { maxH: 1120, threshold: 214, maxDiff: 28 });
  const emerald = await loadCutout('hero_emerald_1798119629939.jpg', { maxH: 1120, threshold: 222, maxDiff: 26 });

  const copyId = (r, g, b) => [r, g, b];
  await saveRecolored(teal, 'hero-teal.png', copyId);
  await saveRecolored(crimson, 'hero-crimson.png', copyId);
  await saveRecolored(cobalt, 'hero-cobalt.png', copyId);
  await saveRecolored(emerald, 'hero-emerald.png', copyId);

  // Magenta Shot Silk (blue fabric shifted to magenta <-> violet!)
  await saveRecolored(cobalt, 'hero-magenta.png', (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (h >= 198 && h <= 275 && s > 0.16 && l > 0.06 && l < 0.85) {
      const targetH = 318 - (h - 225) * 0.65;
      return hslToRgb(targetH, Math.min(0.86, s * 1.18), Math.min(0.68, l * 1.24));
    }
    return [r, g, b];
  });

  // Rani Rose Brocade (blue fabric shifted to vibrant rose-pink)
  await saveRecolored(cobalt, 'hero-rani.png', (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (h >= 198 && h <= 275 && s > 0.16 && l > 0.06 && l < 0.85) {
      const targetH = 338 + (h - 230) * 0.35;
      return hslToRgb(targetH, Math.min(0.84, s * 1.14), Math.min(0.7, l * 1.28));
    }
    return [r, g, b];
  });

  // Marigold Amber Temple Silk (emerald fabric shifted to saffron-gold)
  await saveRecolored(emerald, 'hero-amber.png', (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (h >= 102 && h <= 185 && s > 0.14 && l > 0.05 && l < 0.82) {
      const targetH = 31 + (h - 140) * 0.2;
      return hslToRgb(targetH, Math.min(0.9, s * 1.32), Math.min(0.68, l * 1.52));
    }
    return [r, g, b];
  });

  // Nilavu Tissue Ivory (teal fabric lifted to luminous ivory kasavu gold)
  await saveRecolored(teal, 'hero-ivory.png', (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (h >= 158 && h <= 212 && s > 0.12 && l > 0.08 && l < 0.88) {
      return hslToRgb(43, 0.24, Math.min(0.88, 0.42 + l * 0.62));
    }
    return [r, g, b];
  });

  console.log('Cutting out & recoloring 6 rack sarees on hangers...');
  const rackBase = await loadCutout('rack_1_1798119638200.jpg', { maxH: 900, threshold: 234, maxDiff: 22 });
  const isWoodHanger = (h, s, l, ny) => ny < 0.255 || (ny < 0.295 && h >= 12 && h <= 44 && s < 0.68 && l < 0.52);

  await saveRecolored(rackBase, 'rack-1.png', copyId);

  // Smooth continuous silk tinting (zero hard hue jumps!)
  await saveRecolored(rackBase, 'rack-2.png', (r, g, b, _nx, ny) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (isWoodHanger(h, s, l, ny)) return [r, g, b];
    // Preserve warm antique gold zari smoothly via luminance + yellow-hue blend
    const isGold = Math.max(0, 1 - Math.abs(h - 46) / 16) * Math.max(0, (l - 0.34) / 0.28);
    const [br, bg, bb] = hslToRgb(224 + (s - 0.4) * 14, Math.min(0.84, s * 1.1), Math.max(0.12, l * 0.88));
    return [
      Math.round(br * (1 - isGold) + r * isGold),
      Math.round(bg * (1 - isGold) + g * isGold),
      Math.round(bb * (1 - isGold) + b * isGold),
    ];
  });

  await saveRecolored(rackBase, 'rack-3.png', (r, g, b, _nx, ny) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (isWoodHanger(h, s, l, ny)) return [r, g, b];
    return hslToRgb(42, Math.min(0.24, s * 0.28), Math.min(0.92, 0.5 + l * 0.46));
  });

  await saveRecolored(rackBase, 'rack-4.png', (r, g, b, _nx, ny) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (isWoodHanger(h, s, l, ny)) return [r, g, b];
    const isGold = Math.max(0, 1 - Math.abs(h - 46) / 16) * Math.max(0, (l - 0.36) / 0.26);
    const [br, bg, bb] = hslToRgb(312 - (s - 0.4) * 28, Math.min(0.86, s * 1.12), Math.min(0.68, l * 0.96));
    return [
      Math.round(br * (1 - isGold) + r * isGold),
      Math.round(bg * (1 - isGold) + g * isGold),
      Math.round(bb * (1 - isGold) + b * isGold),
    ];
  });

  await saveRecolored(rackBase, 'rack-5.png', (r, g, b, _nx, ny) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (isWoodHanger(h, s, l, ny)) return [r, g, b];
    return hslToRgb(44, Math.min(0.76, 0.32 + s * 0.52), Math.min(0.72, 0.16 + l * 0.94));
  });

  await saveRecolored(rackBase, 'rack-6.png', (r, g, b, _nx, ny) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    if (isWoodHanger(h, s, l, ny)) return [r, g, b];
    const isGold = Math.max(0, 1 - Math.abs(h - 46) / 16) * Math.max(0, (l - 0.38) / 0.26);
    const shifted = (h + 195) % 360;
    const [br, bg, bb] = hslToRgb(shifted, Math.min(0.72, s * 0.92), l * 0.92);
    return [
      Math.round(br * (1 - isGold) + r * isGold),
      Math.round(bg * (1 - isGold) + g * isGold),
      Math.round(bb * (1 - isGold) + b * isGold),
    ];
  });

  console.log('Composing editorial dark-room & mood backdrops...');
  const makeEditorial = async (cutoutSharp, bgSvg, outName) => {
    const W = 720, H = 960;
    const bgBuf = await sharp(Buffer.from(bgSvg)).resize(W, H).png().toBuffer();
    const fgBuf = await cutoutSharp.clone().resize({ height: Math.round(H * 0.94), fit: 'inside' }).png().toBuffer();
    const fgMeta = await sharp(fgBuf).metadata();
    await sharp(bgBuf)
      .composite([{
        input: fgBuf,
        top: Math.max(20, H - (fgMeta.height || H) + 8),
        left: Math.round((W - (fgMeta.width || W)) / 2),
      }])
      .webp({ quality: 86 })
      .toFile(path.join(OUT_DIR, outName));
    console.log('Saved', outName);
  };

  await makeEditorial(
    crimson,
    `<svg width="720" height="960" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="38%" r="72%"><stop offset="0%" stop-color="#3f1918"/><stop offset="60%" stop-color="#1a0b09"/><stop offset="100%" stop-color="#0b0504"/></radialGradient></defs><rect width="720" height="960" fill="url(#g)"/></svg>`,
    'muse-wine.webp',
  );
  await makeEditorial(
    emerald,
    `<svg width="720" height="960" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="34%" r="72%"><stop offset="0%" stop-color="#513c1a"/><stop offset="58%" stop-color="#1e140a"/><stop offset="100%" stop-color="#0a0704"/></radialGradient></defs><rect width="720" height="960" fill="url(#g)"/></svg>`,
    'muse-gold.webp',
  );
  await makeEditorial(
    teal,
    `<svg width="720" height="960" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe3ca"/><stop offset="48%" stop-color="#d8be92"/><stop offset="100%" stop-color="#9e7442"/></linearGradient><radialGradient id="sun" cx="62%" cy="22%" r="48%"><stop offset="0%" stop-color="#fff8e3" stop-opacity="0.9"/><stop offset="100%" stop-color="#fff8e3" stop-opacity="0"/></radialGradient></defs><rect width="720" height="960" fill="url(#g)"/><rect width="720" height="960" fill="url(#sun)"/></svg>`,
    'mood-courtyard.webp',
  );
  await makeEditorial(
    crimson,
    `<svg width="720" height="960" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ebd5b8"/><stop offset="52%" stop-color="#c99f72"/><stop offset="100%" stop-color="#7c5234"/></linearGradient></defs><rect width="720" height="960" fill="url(#g)"/></svg>`,
    'mood-palace.webp',
  );

  // Bridal corridor background copy as crisp optimized webp too
  await sharp(path.join(ARTIFACTS, 'bridal_corridor_1798119620224.jpg'))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(path.join(OUT_DIR, 'bridal-corridor.webp'));
  console.log('Saved bridal-corridor.webp');
  console.log('All images prepared successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
