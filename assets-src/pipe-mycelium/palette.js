// Paleta compartilhada do projeto Pipe Mycelium (estilo Don't Starve: nanquim, pergaminho e contraste abissal)
export const PALETTE = {
  ink: '#141118',
  hatch: 'rgba(20, 17, 24, 0.18)',
  parchment: '#e9dfc9',
  parchmentShade: '#cabba0',
  beard: '#e2dac8',
  eyeWhite: '#f5efde',
  moss: '#556341',
  mossDark: '#39442b',
  hatRed: '#8b3830',
  hatRedDark: '#5b221d',
  wood: '#5c432c',
  woodDark: '#3b2919',
  iron: '#454952',
  pipeAmber: '#d98a3c',
  smoke: 'rgba(225, 220, 208, 0.55)',
  lanternCyan: '#5cd9c4',
  lanternGlow: 'rgba(92, 217, 196, 0.32)',
  abyssDark: '#232030',
  abyssPurple: '#4f3a65',
  sporeCrimson: '#a63646',
  eyeGold: '#e8b948',
};

export function drawHatch(ctx, clipFn, x0, y0, x1, y1, step = 7, cross = false) {
  ctx.save();
  ctx.beginPath();
  clipFn(ctx);
  ctx.clip();
  ctx.strokeStyle = PALETTE.hatch;
  ctx.lineWidth = 0.9;
  ctx.lineCap = 'round';
  const w = x1 - x0;
  const h = y1 - y0;
  ctx.beginPath();
  for (let d = -h; d < w + h; d += step) {
    ctx.moveTo(x0 + d, y0);
    ctx.lineTo(x0 + d - h * 0.6, y1);
  }
  ctx.stroke();
  if (cross) {
    ctx.beginPath();
    for (let d = -h; d < w + h; d += step * 1.5) {
      ctx.moveTo(x0 + d, y1);
      ctx.lineTo(x0 + d - h * 0.45, y0);
    }
    ctx.stroke();
  }
  ctx.restore();
}
