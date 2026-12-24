import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const IMG_DIR = path.resolve('public/images');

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

/**
 * Remove stray detached white cutout pixels/slivers from existing alpha cutouts
 * (e.g. bottom-right floor sliver and enclosed white pocket near pallu on hero-crimson).
 */
async function cleanHeroCutout(fileName, extraBoxes = []) {
  const fullPath = path.join(IMG_DIR, fileName);
  const srcBytes = fs.readFileSync(fullPath);
  const { data, info } = await sharp(srcBytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const buf = Buffer.from(data);
  const { width, height } = info;

  // Erase explicit stray artifact regions (normalized boxes [x0, y0, x1, y1])
  for (const [x0, y0, x1, y1] of extraBoxes) {
    const sx = Math.max(0, Math.floor(x0 * width));
    const ex = Math.min(width, Math.ceil(x1 * width));
    const sy = Math.max(0, Math.floor(y0 * height));
    const ey = Math.min(height, Math.ceil(y1 * height));
    for (let y = sy; y < ey; y++) {
      for (let x = sx; x < ex; x++) {
        const i = (y * width + x) * 4;
        const r = buf[i], g = buf[i + 1], b = buf[i + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        // Clear near-white neutral pixels in targeted pocket/floor boxes
        if (minC > 195 && maxC - minC < 38) {
          buf[i + 3] = 0;
        }
      }
    }
  }

  // Also strip isolated bottom-row neutral slivers outside the sandals
  const floorY = Math.floor(height * 0.88);
  for (let y = floorY; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (buf[i + 3] === 0) continue;
      const r = buf[i], g = buf[i + 1], b = buf[i + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      if (minC > 215 && maxC - minC < 26) buf[i + 3] = 0;
    }
  }

  // Remove any tiny white fringe pixels directly touching transparent background
  const alphaCopy = new Uint8Array(width * height);
  for (let p = 0; p < width * height; p++) alphaCopy[p] = buf[p * 4 + 3];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (alphaCopy[p] === 0) continue;
      const touchZero =
        alphaCopy[p - 1] === 0 ||
        alphaCopy[p + 1] === 0 ||
        alphaCopy[p - width] === 0 ||
        alphaCopy[p + width] === 0;
      if (!touchZero) continue;
      const i = p * 4;
      const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2];
      const spread = Math.max(buf[i], buf[i + 1], buf[i + 2]) - Math.min(buf[i], buf[i + 1], buf[i + 2]);
      if (lum > 195 && spread < 40) {
        buf[i + 3] = 0;
      }
    }
  }

  const outBuf = await sharp(buf, { raw: { width, height, channels: 4 } })
    .webp({ quality: 90 })
    .toBuffer();
  fs.writeFileSync(fullPath, outBuf);
}

/**
 * Smooth artifact-free hue rotation preserving wooden hanger at top.
 */
async function recolorRackSmooth(srcFile, outFile, hueDeg, sat = 1.0, bright = 1.0) {
  const meta = await sharp(path.join(IMG_DIR, srcFile)).metadata();
  const hangerH = Math.floor((meta.height ?? 767) * 0.28);

  const hangerCrop = await sharp(path.join(IMG_DIR, srcFile))
    .extract({ left: 0, top: 0, width: meta.width, height: hangerH })
    .toBuffer();

  const bodyShift = await sharp(path.join(IMG_DIR, srcFile))
    .extract({ left: 0, top: hangerH, width: meta.width, height: meta.height - hangerH })
    .modulate({ hue: hueDeg, saturation: sat, brightness: bright })
    .toBuffer();

  await sharp({
    create: { width: meta.width, height: meta.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: hangerCrop, top: 0, left: 0 },
      { input: bodyShift, top: hangerH, left: 0 },
    ])
    .webp({ quality: 88 })
    .toFile(path.join(IMG_DIR, outFile));
}

function makeLightGradientSvg(w, h, stops, radials = []) {
  const stopXml = stops
    .map((s) => `<stop offset="${s.offset}" stop-color="${s.color}" stop-opacity="${s.opacity}"/>`)
    .join('');
  const radialXml = radials
    .map(
      (r, idx) => `
      <defs>
        <radialGradient id="rg${idx}" cx="${r.cx}" cy="${r.cy}" r="${r.r}">
          <stop offset="0%" stop-color="${r.color}" stop-opacity="${r.opacity}"/>
          <stop offset="100%" stop-color="${r.color}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#rg${idx})"/>`,
    )
    .join('');

  return Buffer.from(`
    <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">${stopXml}</linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#lg)"/>
      ${radialXml}
    </svg>
  `);
}

function makeGroundShadowSvg(w, h, rx, ry, opacity = 0.55) {
  return Buffer.from(`
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#120704" stop-opacity="${opacity}"/>
          <stop offset="70%" stop-color="#120704" stop-opacity="${(opacity * 0.35).toFixed(2)}"/>
          <stop offset="100%" stop-color="#120704" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="${Math.round(w / 2)}" cy="${Math.round(h / 2)}" rx="${rx}" ry="${ry}" fill="url(#sh)"/>
    </svg>
  `);
}

async function buildHeroShowroom() {
  const W = 1920;
  const H = 1080;

  // Keep the gorgeous carved South Indian temple corridor warm, atmospheric, and architectural
  const bg = await sharp(path.join(IMG_DIR, 'bridal-corridor.webp'))
    .resize(W, H, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 1.08, saturation: 1.24, hue: -3 })
    .toBuffer();

  // Subtle golden sanctuary glow from far down the colonnade + warm bronze vignette
  const lightingOverlay = makeLightGradientSvg(
    W,
    H,
    [
      { offset: '0%', color: '#240906', opacity: 0.62 },
      { offset: '46%', color: '#38160d', opacity: 0.28 },
      { offset: '100%', color: '#1b0907', opacity: 0.44 },
    ],
    [
      { cx: '56%', cy: '36%', r: '42%', color: '#ffcf76', opacity: 0.36 },
      { cx: '78%', cy: '48%', r: '34%', color: '#f3b35c', opacity: 0.28 },
      { cx: '20%', cy: '74%', r: '34%', color: '#5c0e1a', opacity: 0.36 },
    ],
  );

  // Foreground right dominant bridal silk figure — clear breathing room below floating pill nav
  const fgCrimson = await sharp(path.join(IMG_DIR, 'hero-crimson.webp'))
    .resize({ height: 875 })
    .modulate({ brightness: 0.94, saturation: 1.08 })
    .toBuffer({ resolveWithObject: true });

  // Softly recessed teal silk silhouette in background colonnade for editorial depth
  const midEmerald = await sharp(path.join(IMG_DIR, 'hero-teal.webp'))
    .resize({ height: 590 })
    .modulate({ brightness: 0.64, saturation: 0.85 })
    .blur(2.8)
    .toBuffer();

  const shadowFg = makeGroundShadowSvg(420, 96, 170, 26, 0.72);
  const shadowMid = makeGroundShadowSvg(260, 62, 105, 18, 0.52);

  // Bottom warm floor shadow & left text scrim for guaranteed white-text legibility
  const scrims = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="leftScrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1a0605" stop-opacity="0.80"/>
          <stop offset="44%" stop-color="#220906" stop-opacity="0.48"/>
          <stop offset="70%" stop-color="#220906" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#1a0605" stop-opacity="0.22"/>
        </linearGradient>
        <linearGradient id="topScrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1c0805" stop-opacity="0.46"/>
          <stop offset="28%" stop-color="#1c0805" stop-opacity="0"/>
          <stop offset="76%" stop-color="#1c0805" stop-opacity="0"/>
          <stop offset="100%" stop-color="#160604" stop-opacity="0.72"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#leftScrim)"/>
      <rect width="${W}" height="${H}" fill="url(#topScrim)"/>
    </svg>
  `);

  // Soft warm golden light wash over the right foreground so she belongs naturally in the hall
  const goldenRim = makeLightGradientSvg(W, H, [{ offset: '0%', color: '#000', opacity: 0 }], [
    { cx: '78%', cy: '44%', r: '26%', color: '#ffd996', opacity: 0.16 },
  ]);

  await sharp(bg)
    .composite([
      { input: lightingOverlay, top: 0, left: 0 },
      { input: shadowMid, top: 825, left: 1030 },
      { input: midEmerald, top: 290, left: 1060 },
      { input: shadowFg, top: 970, left: 1325 },
      { input: fgCrimson.data, top: 158, left: 1385 },
      { input: goldenRim, top: 0, left: 0 },
      { input: scrims, top: 0, left: 0 },
    ])
    .webp({ quality: 88 })
    .toFile(path.join(IMG_DIR, 'hero-showroom.webp'));
}

async function buildMoodCard(outFile, modelFile, bgColors, modelHeight = 840, offsetX = 0, offsetY = 95, flip = false) {
  const W = 720;
  const H = 960;

  const archBase = await sharp(path.join(IMG_DIR, 'bridal-corridor.webp'))
    .resize(W, H, { fit: 'cover', position: 'center' })
    .blur(12)
    .modulate({ brightness: 0.78, saturation: 0.9 })
    .toBuffer();

  const tint = makeLightGradientSvg(
    W,
    H,
    [
      { offset: '0%', color: bgColors[0], opacity: 0.78 },
      { offset: '55%', color: bgColors[1], opacity: 0.62 },
      { offset: '100%', color: bgColors[2], opacity: 0.88 },
    ],
    [{ cx: '50%', cy: '34%', r: '48%', color: bgColors[3] ?? '#ffe2a6', opacity: 0.42 }],
  );

  let m = sharp(path.join(IMG_DIR, modelFile)).resize({ height: modelHeight });
  if (flip) m = m.flop();
  const modelBuf = await m.toBuffer({ resolveWithObject: true });
  const left = Math.round((W - modelBuf.info.width) / 2 + offsetX);
  const sh = makeGroundShadowSvg(modelBuf.info.width + 80, 68, Math.round(modelBuf.info.width * 0.42), 20, 0.48);

  await sharp(archBase)
    .composite([
      { input: tint, top: 0, left: 0 },
      { input: sh, top: Math.min(H - 68, offsetY + modelBuf.info.height - 46), left: Math.max(0, left - 40) },
      { input: modelBuf.data, top: offsetY, left },
    ])
    .webp({ quality: 86 })
    .toFile(path.join(IMG_DIR, outFile));
}

async function buildMuseFilmStill() {
  const W = 1600;
  const H = 900;

  const bg = await sharp(path.join(IMG_DIR, 'bridal-corridor.webp'))
    .resize(W, H, { fit: 'cover', position: 'center' })
    .blur(7)
    .modulate({ brightness: 1.04, saturation: 1.12 })
    .toBuffer();

  const warmFilmWash = makeLightGradientSvg(
    W,
    H,
    [
      { offset: '0%', color: '#5c3c22', opacity: 0.34 },
      { offset: '50%', color: '#9c7349', opacity: 0.16 },
      { offset: '100%', color: '#2b130a', opacity: 0.56 },
    ],
    [
      { cx: '52%', cy: '36%', r: '44%', color: '#ffdfa0', opacity: 0.42 },
      { cx: '20%', cy: '22%', r: '32%', color: '#fff3d1', opacity: 0.25 },
    ],
  );

  const modelFull = await sharp(path.join(IMG_DIR, 'hero-crimson.webp'))
    .resize({ height: 1580 })
    .toBuffer({ resolveWithObject: true });

  const cropH = Math.min(H, modelFull.info.height);
  const modelCrop = await sharp(modelFull.data)
    .extract({ left: 0, top: 0, width: modelFull.info.width, height: cropH })
    .modulate({ brightness: 1.02, saturation: 1.06 })
    .toBuffer({ resolveWithObject: true });

  const sideAmberMeta = await sharp(path.join(IMG_DIR, 'hero-amber.webp'))
    .resize({ height: 1320 })
    .toBuffer({ resolveWithObject: true });

  const sideAmber = await sharp(sideAmberMeta.data)
    .extract({ left: 0, top: 0, width: sideAmberMeta.info.width, height: Math.min(H, sideAmberMeta.info.height) })
    .modulate({ brightness: 0.72, saturation: 0.9 })
    .blur(5.5)
    .toBuffer();

  const left = Math.round((W - modelCrop.info.width) / 2);

  await sharp(bg)
    .composite([
      { input: warmFilmWash, top: 0, left: 0 },
      { input: sideAmber, top: 20, left: 1030 },
      { input: modelCrop.data, top: 10, left },
    ])
    .webp({ quality: 88 })
    .toFile(path.join(IMG_DIR, 'muse-film.webp'));
}

async function run() {
  if (!fs.existsSync(path.join(IMG_DIR, 'bridal-corridor.webp'))) {
    throw new Error('Missing base assets in public/images/');
  }

  console.log('1/4 Cleaning stray white cutout slivers on hero portraits...');
  await cleanHeroCutout('hero-crimson.webp', [
    [0.62, 0.38, 0.96, 0.74], // Enclosed white pocket behind left elbow/hip/pallu
    [0.60, 0.86, 1.00, 0.98], // Horizontal white floor artifact bottom-right
  ]);
  await cleanHeroCutout('hero-emerald.webp', [
    [0.05, 0.54, 0.16, 0.61], // Tiny white speck near hand
  ]);
  await cleanHeroCutout('hero-amber.webp', [
    [0.05, 0.54, 0.16, 0.61],
  ]);

  console.log('2/4 Generating smooth artifact-free rack colorways...');
  // Remove previous threshold-speckled outputs if present
  for (const f of ['rack-ruby.webp', 'rack-emerald.webp', 'rack-sapphire.webp', 'rack-teal.webp', 'rack-plum.webp', 'rack-saffron.webp', 'rack-brocade-gold.webp', 'rack-brocade-maroon.webp', 'rack-brocade-forest.webp', 'rack-brocade-indigo.webp']) {
    const p = path.join(IMG_DIR, f);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  await Promise.all([
    recolorRackSmooth('rack-1.webp', 'rack-smooth-ruby.webp', -14, 1.06, 0.98),
    recolorRackSmooth('rack-1.webp', 'rack-smooth-amber.webp', 36, 1.05, 1.04),
    recolorRackSmooth('rack-2.webp', 'rack-smooth-emerald.webp', -88, 0.92, 1.02),
    recolorRackSmooth('rack-6.webp', 'rack-smooth-teal.webp', 15, 1.05, 1.04),
    recolorRackSmooth('rack-4.webp', 'rack-smooth-plum.webp', -28, 0.96, 0.94),
    recolorRackSmooth('rack-5.webp', 'rack-smooth-saffron.webp', -22, 1.12, 1.02),
  ]);

  console.log('3/4 Compositing hero showroom...');
  await buildHeroShowroom();

  console.log('4/4 Building Six Moods, Bridal editorial backdrops & Muse film still...');
  await Promise.all([
    buildMoodCard('mood-edit-1.webp', 'hero-crimson.webp', ['#f5ebd9', '#dec3a3', '#8c694d', '#fff6e5'], 860, 0, 82),
    buildMoodCard('mood-edit-2.webp', 'hero-magenta.webp', ['#c9bfb0', '#9f9482', '#52493f', '#f4ead8'], 855, 6, 85, true),
    buildMoodCard('mood-edit-3.webp', 'hero-cobalt.webp', ['#431932', '#2b132b', '#160916', '#c59256'], 865, -8, 78),
    buildMoodCard('mood-edit-4.webp', 'hero-amber.webp', ['#586b42', '#474c24', '#232410', '#f6ca78'], 855, 0, 85),
    buildMoodCard('mood-edit-5.webp', 'hero-emerald.webp', ['#133c32', '#1b2b20', '#0b150e', '#d6a45b'], 860, 4, 80, true),
    buildMoodCard('mood-edit-6.webp', 'hero-rani.webp', ['#7b2334', '#4e1b18', '#220b0a', '#e8b672'], 860, 0, 84),
    buildMoodCard('bridal-arch-1.webp', 'hero-crimson.webp', ['#f0e1c4', '#c9a678', '#755331', '#fff4d6'], 860, 0, 88),
    buildMoodCard('bridal-arch-2.webp', 'hero-rani.webp', ['#e4d2d1', '#b48a89', '#5a3235', '#ffe7e2'], 855, 0, 90),
    buildMoodCard('bridal-arch-3.webp', 'hero-amber.webp', ['#f5e7c9', '#d2b274', '#6f5120', '#fff7d8'], 855, 0, 88, true),
    buildMoodCard('bridal-arch-4.webp', 'hero-magenta.webp', ['#e8d8df', '#ab859b', '#4d2a42', '#fae7f0'], 855, 0, 90),
    buildMoodCard('bridal-arch-5.webp', 'hero-teal.webp', ['#d9e4e2', '#7ba19d', '#2b4d49', '#e8f7f5'], 860, 0, 88),
    buildMoodCard('bridal-arch-6.webp', 'hero-emerald.webp', ['#e3e8da', '#8d9b79', '#3a462b', '#f2f7e8'], 855, 0, 88, true),
    buildMoodCard('bridal-arch-7.webp', 'hero-ivory.webp', ['#efe7d4', '#c9b794', '#6b5a3c', '#fff9eb'], 860, 0, 86),
    buildMuseFilmStill(),
  ]);

  console.log('Done! Generated clean NOOLAM-style showroom assets.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
