// Генерує тимчасові SVG-«фотографії» для галереї.
// Замініть файли в public/memories на справжні фото (jpg/webp) — і оновіть шляхи в src/data/events.js.
import { mkdirSync, writeFileSync } from 'node:fs'

const photos = [
  ['santa-2026', '#4338ca', '#fb7185', 'День групи 2027', '31.10.2027']
]

const makeSvg = (from, to, label, sub) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}" />
      <stop offset="1" stop-color="${to}" />
    </linearGradient>
    <radialGradient id="r1" cx="0.2" cy="0.15" r="0.7">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.45" />
      <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="r2" cx="0.85" cy="0.9" r="0.6">
      <stop offset="0" stop-color="#000000" stop-opacity="0.35" />
      <stop offset="1" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#g)" />
  <rect width="1200" height="800" fill="url(#r1)" />
  <rect width="1200" height="800" fill="url(#r2)" />
  <g fill="#ffffff" fill-opacity="0.12">
    <circle cx="180" cy="620" r="150" />
    <circle cx="1030" cy="180" r="110" />
    <circle cx="720" cy="760" r="190" />
  </g>
  <g font-family="Manrope, Segoe UI, sans-serif" fill="#ffffff">
    <text x="80" y="640" font-size="76" font-weight="800" letter-spacing="-1">${label}</text>
    <text x="82" y="700" font-size="34" font-weight="600" fill-opacity="0.75">${sub}</text>
  </g>
</svg>
`

mkdirSync('public/memories', { recursive: true })
for (const [name, from, to, label, sub] of photos) {
  writeFileSync(`public/memories/${name}.svg`, makeSvg(from, to, label, sub))
}
console.log(`Створено ${photos.length} зображень у public/memories`)