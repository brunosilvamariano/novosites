const fs = require('node:fs');

// The stems follow the upper-right and lower-left curves of the portrait mask.
const curves = [
  [[430, 50], [560, 20], [690, 10], [820, 60]],
  [[820, 60], [950, 110], [980, 180], [940, 330]],
  [[460, 950], [320, 980], [250, 990], [130, 920]],
  [[130, 920], [10, 850], [40, 750], [60, 620]],
];
const stems = ['M430 50C560 20 690 10 820 60C950 110 980 180 940 330',
  'M460 950C320 980 250 990 130 920C10 850 40 750 60 620'];
let foliage = '';
for (const [index, [a, b, c, d]] of curves.entries()) {
  for (let j = 0; j < 7; j++) {
    const t = (j + .65) / 7.5;
    const u = 1 - t;
    const x = u ** 3 * a[0] + 3 * u ** 2 * t * b[0] + 3 * u * t ** 2 * c[0] + t ** 3 * d[0];
    const y = u ** 3 * a[1] + 3 * u ** 2 * t * b[1] + 3 * u * t ** 2 * c[1] + t ** 3 * d[1];
    const dx = 3 * u ** 2 * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t ** 2 * (d[0] - c[0]);
    const dy = 3 * u ** 2 * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t ** 2 * (d[1] - c[1]);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    const side = (j + index) % 2 ? -1 : 1;
    const size = .72 + .24 * Math.sin(t * Math.PI) + .06 * Math.cos(j * 2.4);
    const lean = 5 * Math.sin(j * 1.8 + index);
    foliage += `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${size.toFixed(2)} ${side * size.toFixed(2)})">`;
    foliage += `<path d="M0 0Q8 -5 12 -12" fill="none" stroke="#377E7E" stroke-opacity=".7" stroke-width="1.1"/>`;
    foliage += `<g transform="translate(10 -9) rotate(${lean.toFixed(2)})"><path d="M0 0C-2 -17 9 -36 25 -47C29 -27 20 -8 0 0Z" fill="url(#leaf-${j % 2})" stroke="#377E7E" stroke-opacity=".32" stroke-width=".7"/>`;
    foliage += '<path d="M1 -2Q14 -20 24 -44" fill="none" stroke="#F4FAF9" stroke-opacity=".65" stroke-width=".8"/>';
    foliage += '<path d="M9 -14L7 -24M14 -23L23 -28" fill="none" stroke="#F4FAF9" stroke-opacity=".3" stroke-width=".55"/></g></g>';
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 1120 1120" preserveAspectRatio="none"><defs>
<linearGradient id="leaf-0" x1="0" y1="0" x2="25" y2="-47" gradientUnits="userSpaceOnUse"><stop stop-color="#377E7E" stop-opacity=".82"/><stop offset=".48" stop-color="#6EADAA" stop-opacity=".9"/><stop offset="1" stop-color="#A6CDCA" stop-opacity=".8"/></linearGradient>
<linearGradient id="leaf-1" x1="0" y1="0" x2="25" y2="-47" gradientUnits="userSpaceOnUse"><stop stop-color="#199393" stop-opacity=".78"/><stop offset=".55" stop-color="#8ABDB8" stop-opacity=".85"/><stop offset="1" stop-color="#C0DDDA" stop-opacity=".8"/></linearGradient></defs>
${stems.map(d => `<path d="${d}" fill="none" stroke="#377E7E" stroke-opacity=".55" stroke-width="1.35" stroke-linecap="round"/>`).join('')}${foliage}</svg>`;
fs.writeFileSync('public/brand/carol-durando/hero-botanicals.svg', svg);
