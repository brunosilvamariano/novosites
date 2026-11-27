const fs = require('node:fs');
// The stems share the photograph mask's Bézier coordinates (scaled to 1000).
const curves = [
  [[430,50],[560,20],[690,10],[820,60]],
  [[820,60],[950,110],[980,180],[940,330]],
  [[460,950],[320,980],[250,990],[130,920]],
  [[130,920],[10,850],[40,750],[60,620]],
];
let leaves = '';
for (const [index, points] of curves.entries()) {
  const [a,b,c,d] = points;
  for (let j=1; j<=5; j++) {
    const t=j/6, u=1-t;
    const x=u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0];
    const y=u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1];
    const dx=3*u*u*(b[0]-a[0])+6*u*t*(c[0]-b[0])+3*t*t*(d[0]-c[0]);
    const dy=3*u*u*(b[1]-a[1])+6*u*t*(c[1]-b[1])+3*t*t*(d[1]-c[1]);
    const angle=Math.atan2(dy,dx)*180/Math.PI;
    const size=.75+.25*Math.sin(t*Math.PI);
    leaves+=`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${size.toFixed(2)})">`;
    for(const side of [-1,1]) {
      leaves+=`<g transform="scale(1 ${side})"><path d="M0 0C10-10 13-27 31-35C34-18 21-3 0 0Z" fill="${(j+index)%2?'#6C8476':'#8B9E8B'}" fill-opacity=".9" stroke="#526C60" stroke-width=".7"/><path d="M1-1 25-28" stroke="#E4E7D8" stroke-width=".8"/></g>`;
    }
    leaves+='</g>';
  }
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"><g fill="none" stroke="#A28A68" stroke-width="2" stroke-linecap="round"><path d="M430 50C560 20 690 10 820 60C950 110 980 180 940 330"/><path d="M460 950C320 980 250 990 130 920C10 850 40 750 60 620"/></g>${leaves}</svg>`;
fs.writeFileSync('public/brand/giovanna-bini/hero-botanicals.svg',svg);
