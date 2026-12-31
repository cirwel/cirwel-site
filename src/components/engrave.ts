/* Line-engraving helpers. Everything is drawn at build time as plain paths. */
export const f = (n: number) => n.toFixed(1);

/** A guilloche rosette. Lobe count makes each one distinguishable. */
export function rosette(cx: number, cy: number, r: number, lobes: number, rings = 20, twist = 0.13) {
  return Array.from({ length: rings }, (_, j) => {
    const base = r * (0.24 + 0.64 * (j / (rings - 1)));
    const n = lobes * 14;
    const pts = Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 2;
      const q = base * (1 + 0.14 * Math.cos(lobes * t + j * twist * Math.PI));
      return `${f(cx + q * Math.sin(t))} ${f(cy - q * Math.cos(t))}`;
    });
    return `M${pts.join('L')}Z`;
  }).join('');
}

export function hex(cx: number, cy: number, r: number) {
  const pts = Array.from({ length: 6 }, (_, i) =>
    `${f(cx + r * Math.cos((i * Math.PI) / 3))} ${f(cy + r * Math.sin((i * Math.PI) / 3))}`);
  return `M${pts.join('L')}Z`;
}

/** Vertical flutes that crowd toward the edges, so a flat strip reads as a cylinder. */
export function column(cx: number, half: number, top: number, bottom: number, flutes = 15) {
  return Array.from({ length: flutes }, (_, i) => {
    const x = cx - half * Math.cos((i / (flutes - 1)) * Math.PI);
    return `M${f(x)} ${top}V${bottom}`;
  }).join('');
}

export function rings(cx: number, cy: number, r: number, step: number) {
  let d = '';
  for (let q = step; q <= r; q += step) d += `M${f(cx - q)} ${cy}a${f(q)} ${f(q)} 0 1 0 ${f(2 * q)} 0a${f(q)} ${f(q)} 0 1 0 ${f(-2 * q)} 0`;
  return d;
}
