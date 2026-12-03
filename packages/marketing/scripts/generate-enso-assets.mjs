/**
 * Assets de la home enso (#1592, spec v12 § 0) : PNG du brand kit A1 -> AVIF
 * sous `public/brand/enso/{light,dark,shared}/`. L'alpha est conservé (les
 * pinceaux servent de `mask-image`).
 *
 * Usage : node packages/marketing/scripts/generate-enso-assets.mjs "<dossier assets website du kit>"
 * Le kit est une donnée externe : ses fichiers ne sont que lus par sharp.
 */
import { mkdir } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const KIT = process.argv[2]
if (!KIT) throw new Error('Usage: generate-enso-assets.mjs <kit>')
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/brand/enso')

const HERO = 'hero-parallax/hero'
const BRUSH = 'brushes/brushes'
/** `ONLY=<nom>` : ne regénère que ce fichier (les AVIF déjà livrés restent octet pour octet). */
const ONLY = process.env.ONLY

/** `scope` : sous-dossier de sortie ; `mode` : `{mode}` du chemin source remplacé par light/dark. */
const JOBS = [
    { name: 'gold-tick', src: `${BRUSH}/gold/gold-stroke-01.png`, scope: 'shared', widths: [60, 120], extract: { left: 1800, top: 0, width: 333, height: 440 } },
    { name: 'enso-seal', src: `${BRUSH}/enso/enso-04.png`, scope: 'shared', widths: [340, 680] },
    { name: 'brush-dry', src: `${BRUSH}/violet/brushstroke-dry.png`, scope: 'shared', widths: [1200, 2133] },
    { name: 'brush-violet-04', src: `${BRUSH}/violet/brushstroke-04.png`, scope: 'shared', widths: [1200] },
    { name: 'brush-violet-07', src: `${BRUSH}/violet/brushstroke-07.png`, scope: 'shared', widths: [1200] },
    { name: 'dry-02', src: `${BRUSH}/dry-brush-02.png`, scope: 'shared', widths: [1200] },
    { name: 'dry-05', src: `${BRUSH}/dry-brush-05.png`, scope: 'shared', widths: [1200] },
    /* Bourgeon de /installation (#1622) : l'angle gauche de la branche horizontale (même ratio 440 x 306 que la maquette). */
    { name: 'sakura-corner', src: 'brushes/sakura/branches/sakura-branch-horizontal.png', scope: 'shared', widths: [220, 440], extract: { left: 176, top: 270, width: 657, height: 457 } },
    ...['light', 'dark'].flatMap(mode => [
        { name: 'cta-mountains', src: `${HERO}/${mode}/02-mountains/mountain-range-misty-${mode}.png`, scope: mode, widths: [800, 1600, 2136] },
        { name: 'cta-ridge', src: `${HERO}/${mode}/03-landscape/forest-ridge-${mode}.png`, scope: mode, widths: [800, 1600, 1983] },
        { name: 'cta-foreground', src: `${HERO}/${mode}/07-foreground/foreground-1-${mode}.png`, scope: mode, widths: [800, 1600, 1983] },
        /* En-tête de page « Vallée » (#1584) : forest-hills-wide = hero-landscape, forest-ridge = cta-ridge, foreground-1 = cta-foreground. */
        { name: 'page-foreground', src: `${HERO}/${mode}/07-foreground/foreground-2-${mode}.png`, scope: mode, widths: [800, 1600, 1983] },
        { name: 'page-temple', src: `${HERO}/${mode}/04-architecture/temple-rocks-${mode}.png`, scope: mode, widths: [300, 600] }
    ])
]

async function write (pipeline, scope, name, width, quality) {
    const dir = join(OUT, scope)
    await mkdir(dir, { recursive: true })
    const file = join(dir, `${name}-${width}.avif`)
    const info = await pipeline.resize(width).avif({ quality }).toFile(file)
    console.log(`${scope}/${name}-${width}.avif ${info.width}x${info.height} ${info.size}`)
}

for (const job of JOBS.filter(j => !ONLY || j.name === ONLY)) {
    for (const width of job.widths) {
        let img = sharp(join(KIT, job.src))
        if (job.extract) img = img.extract(job.extract)
        await write(img, job.scope, job.name, width, 50)
    }
}

/* Coucher de soleil (#1623) : trois dérivés du kit, générés seulement si `ONLY` les nomme (ou absent). */
const want = name => !ONLY || ONLY === name
const PAPER_SKY = [253, 245, 238]
const SKY = join(KIT, `${HERO}/light/01-sky/sky-sun-clouds-light.png`)

/** Alpha = écart au papier sur le canal `channel`, couleur dé-prémultipliée. */
function unpaper (data, channel, span, floor) {
    const rgba = Buffer.alloc((data.length / 3) * 4)
    for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
        let a = Math.min(1, Math.max(0, (PAPER_SKY[channel] - data[i + channel]) / span))
        a = Math.max(0, (a - floor) / (1 - floor))
        for (let k = 0; k < 3; k++) rgba[j + k] = a > 0.01 ? Math.min(255, Math.max(0, (data[i + k] - PAPER_SKY[k] * (1 - a)) / a)) : 0
        rgba[j + 3] = Math.round(a * 255)
    }
    return rgba
}

if (want('sun-set')) {
    /* Disque seul : le même détourage que `sun-disc`, puis découpe au cercle (plus aucun reste de papier). */
    const { data, info } = await sharp(SKY).extract({ left: 2950, top: 90, width: 720, height: 660 }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
    const out = unpaper(data, 2, 200, 0.04)
    const { width: W, height: H } = info
    let x0 = W, x1 = 0, y0 = H
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4
        if (out[i + 3] > 180 && out[i] > 200 && out[i + 2] < 120) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y) }
    }
    const cx = (x0 + x1) / 2, r = (x1 - x0) / 2, cy = y0 + r
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = Math.hypot(x - cx, y - cy), i = (y * W + x) * 4
        out[i + 3] = Math.round(out[i + 3] * (d <= r ? 1 : d >= r + 6 ? 0 : 1 - (d - r) / 6))
    }
    const side = Math.ceil(2 * r + 14), left = Math.max(0, Math.round(cx - side / 2)), top = Math.max(0, Math.round(cy - side / 2))
    const disc = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).extract({ left, top, width: Math.min(side, W - left), height: Math.min(side, H - top) }).resize(540).png().toBuffer()
    for (const width of [270, 540]) await write(sharp(disc), 'shared', 'sun-set', width, 70)
}

if (want('sil-mountains')) {
    /* Silhouette opaque du plan `cta-mountains` : pleine sous la crête, colonne par colonne (voisines à ±3 px), crête relevée de 3 px. */
    const { data, info } = await sharp(join(KIT, `${HERO}/light/02-mountains/mountain-range-misty-light.png`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const { width: W, height: H } = info
    const crest = new Int32Array(W).fill(H)
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (data[(y * W + x) * 4 + 3] > 8) { crest[x] = y; break }
    const out = Buffer.alloc(W * H * 4)
    for (let x = 0; x < W; x++) {
        let t = crest[x]
        for (let k = -3; k <= 3; k++) if (x + k >= 0 && x + k < W) t = Math.min(t, crest[x + k])
        for (let y = Math.max(0, t - 3); y < H; y++) out[(y * W + x) * 4 + 3] = 255
    }
    await write(sharp(out, { raw: { width: W, height: H, channels: 4 } }), 'shared', 'sil-mountains', 1600, 85)
}

if (want('cloud-1')) {
    /* Nuage de l'en-tête éditorial : le premier nuage du ciel du kit (clair), détouré sur le canal vert. */
    const { data, info } = await sharp(SKY).extract({ left: 0, top: 50, width: 1180, height: 420 }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
    const sheet = await sharp(unpaper(data, 1, 90, 0.2), { raw: { width: info.width, height: info.height, channels: 4 } }).resize(900).png().toBuffer()
    const meta = await sharp(sheet).metadata()
    const half = await sharp(sheet).extract({ left: 0, top: 0, width: 460, height: meta.height }).raw().toBuffer({ resolveWithObject: true })
    /* #1748 : le kit coupe le nuage à sa propre bordure gauche et le recadrage de droite le tranche en plein pigment ;
       l'alpha retombe donc à 0 sur RAMP px de chaque côté, puis une marge transparente borde le tout. */
    const { width: W, height: H } = half.info
    const RAMP = 70, out = Buffer.from(half.data)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const k = Math.min(1, x / RAMP, (W - 1 - x) / RAMP)
        out[(y * W + x) * 4 + 3] = Math.round(out[(y * W + x) * 4 + 3] * k)
    }
    const MARGIN = 6
    const cloud = await sharp(await sharp(out, { raw: { width: W, height: H, channels: 4 } }).trim({ threshold: 5 }).png().toBuffer())
        .extend({ top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
    for (const width of [250, 500]) await write(sharp(cloud), 'shared', 'cloud-1', width, 60)
}

if (ONLY) process.exit(0)

/* § 0.1 — disque solaire : alpha = écart au papier sur le canal bleu, couleur dé-prémultipliée. */
const PAPER = [253, 245, 238]
const { data, info } = await sharp(join(KIT, `${HERO}/light/01-sky/sky-sun-clouds-light.png`))
    .extract({ left: 2950, top: 90, width: 720, height: 660 })
    .removeAlpha().raw().toBuffer({ resolveWithObject: true })
const rgba = Buffer.alloc(info.width * info.height * 4)
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    let a = Math.min(1, Math.max(0, (PAPER[2] - data[i + 2]) / 200))
    a = Math.max(0, (a - 0.04) / 0.96)
    for (let k = 0; k < 3; k++) rgba[j + k] = a > 0.01 ? Math.min(255, Math.max(0, (data[i + k] - PAPER[k] * (1 - a)) / a)) : 0
    rgba[j + 3] = Math.round(a * 255)
}
for (const width of [270, 540]) {
    await write(sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }), 'shared', 'sun-disc', width, 70)
}
