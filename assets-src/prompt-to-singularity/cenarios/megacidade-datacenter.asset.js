import { PALETTE, px, drawDither, drawPixelBorder, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'megacidade-datacenter',
  name: 'Cenário: Megacidade & Data Center (Era 3)',
  category: 'backgrounds',
  type: '2d',
  width: 320,
  height: 180,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['pixel-art', 'background', 'cyberpunk', 'city', 'datacenter', 'animated'],
  description: 'Horizonte de megacidade futurista em pixel art com torres de data center brancas e aço, céu dithered, antenas e luzes piscantes.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  // Céu azul dithered em camadas (estilo referência 4)
  px(ctx, 0, 0, 320, 26, PALETTE.skyTop);
  drawDither(ctx, 0, 24, 320, 18, PALETTE.skyMid, PALETTE.skyTop, 0.5);
  px(ctx, 0, 40, 320, 22, PALETTE.skyMid);
  drawDither(ctx, 0, 60, 320, 22, PALETTE.skyLow, PALETTE.skyMid, 0.5);
  px(ctx, 0, 80, 320, 100, PALETTE.skyLow);

  // Nuvens em pixel art deslizando suavemente
  const drift = f * 2;
  const clouds = [
    { x: (24 + drift) % 340 - 20, y: 18, w: 34, h: 10 },
    { x: (140 + Math.floor(drift * 0.7)) % 340 - 20, y: 12, w: 42, h: 12 },
    { x: (245 + drift) % 340 - 20, y: 26, w: 36, h: 10 },
    { x: (85 + Math.floor(drift * 0.5)) % 340 - 20, y: 42, w: 48, h: 8 },
  ];
  for (const c of clouds) {
    px(ctx, c.x + 4, c.y, c.w - 8, c.h, PALETTE.cloud);
    px(ctx, c.x, c.y + 3, c.w, c.h - 4, PALETTE.cloud);
    px(ctx, c.x + 2, c.y + c.h - 2, c.w - 4, 2, PALETTE.cloudShade);
  }

  // Camada 1 (fundo distante): silhueta da megalópole
  for (let x = 0; x < 320; x += 7) {
    const h = 38 + ((x * 17) % 34) + (x > 110 && x < 210 ? 16 : 0);
    px(ctx, x, 118 - h, 6, h + 20, PALETTE.cityFar);
    if (x % 14 === 0) {
      px(ctx, x + 2, 110 - h, 1, 8, PALETTE.cityFar);
    }
  }

  // Camada 2 (plano médio): torres azul-aço com janelas iluminadas
  for (let x = 0; x < 320; x += 14) {
    const h = 48 + ((x * 23) % 44);
    const y = 148 - h;
    px(ctx, x, y, 12, h + 32, PALETTE.cityMid);
    px(ctx, x, y, 3, h + 32, PALETTE.steelLight);
    for (let wy = y + 4; wy < 142; wy += 5) {
      px(ctx, x + 4, wy, 6, 2, PALETTE.skyLow);
    }
  }

  // Camada 3 (primeiro plano): Torres de Data Center brancas & aço detalhadas
  const towers = [
    { x: 0, y: 78, w: 54, h: 102, style: 'white', antenna: 18 },
    { x: 52, y: 94, w: 44, h: 86, style: 'steel', antenna: 24 },
    { x: 96, y: 106, w: 48, h: 74, style: 'white', antenna: 12 },
    { x: 142, y: 72, w: 42, h: 108, style: 'dome', antenna: 22 },
    { x: 186, y: 92, w: 56, h: 88, style: 'white', antenna: 16 },
    { x: 244, y: 84, w: 36, h: 96, style: 'steel', antenna: 26 },
    { x: 276, y: 74, w: 44, h: 106, style: 'white', antenna: 14 },
  ];

  for (let i = 0; i < towers.length; i++) {
    const t = towers[i];
    // Antena no topo com farol piscante
    const ax = t.x + Math.floor(t.w / 2);
    px(ctx, ax, t.y - t.antenna, 2, t.antenna, PALETTE.steelDark);
    const beaconOn = (f + i) % 4 < 2;
    px(ctx, ax, t.y - t.antenna - 2, 2, 2, beaconOn ? PALETTE.redBright : PALETTE.redDark);

    if (t.style === 'white') {
      drawPixelBorder(ctx, t.x, t.y, t.w, t.h, PALETTE.metalWhite, PALETTE.steelDark, '#ffffff', PALETTE.steelHi);
      // Lado sombreado à direita
      px(ctx, t.x + t.w - 10, t.y + 1, 9, t.h - 2, PALETTE.steelMid);
      // Faixas de janelas de servidores
      for (let wy = t.y + 6; wy < 176; wy += 6) {
        for (let wx = t.x + 4; wx < t.x + t.w - 13; wx += 6) {
          px(ctx, wx, wy, 4, 3, PALETTE.steelDark);
          if ((wx + wy + f) % 7 === 0) {
            px(ctx, wx + 1, wy + 1, 2, 1, PALETTE.cyanBright);
          }
        }
      }
      // Faixa ciano neon horizontal
      px(ctx, t.x + 1, t.y + 2, t.w - 2, 2, PALETTE.cyanMid);
    } else if (t.style === 'dome') {
      // Torre central com cúpula de IA (inspirada no prédio central da ref 4)
      drawPixelBorder(ctx, t.x + 4, t.y, t.w - 8, 18, PALETTE.metalWhite, PALETTE.steelDark, '#ffffff');
      px(ctx, t.x + 8, t.y + 3, t.w - 16, 3, PALETTE.sunsetLow);
      drawPixelBorder(ctx, t.x, t.y + 18, t.w, t.h - 18, PALETTE.metalWhite, PALETTE.steelDark, '#ffffff', PALETTE.steelLight);
      px(ctx, t.x + t.w - 9, t.y + 19, 8, t.h - 20, PALETTE.steelDark);
      for (let wy = t.y + 24; wy < 176; wy += 7) {
        px(ctx, t.x + 4, wy, t.w - 16, 3, PALETTE.steelMid);
        px(ctx, t.x + 6, wy + 1, 6, 1, PALETTE.cyanBright);
      }
    } else {
      drawPixelBorder(ctx, t.x, t.y, t.w, t.h, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
      for (let wy = t.y + 6; wy < 176; wy += 5) {
        px(ctx, t.x + 4, wy, t.w - 8, 2, PALETTE.steelMid);
        if ((wy + f * 2) % 3 === 0) {
          px(ctx, t.x + 6 + ((wy + f * 3) % (t.w - 14)), wy, 4, 2, PALETTE.cyanBright);
        }
      }
    }
  }

  // Antenas parabólicas nas fachadas
  drawPixelCircle(ctx, 118, 134, 7, PALETTE.metalWhite, PALETTE.steelDark);
  px(ctx, 118, 134, 2, 2, PALETTE.steelDark);
  drawPixelCircle(ctx, 224, 148, 6, PALETTE.metalWhite, PALETTE.steelDark);
  px(ctx, 224, 148, 2, 2, PALETTE.steelDark);

  // Letreiro luminoso "AI" em ciano/laranja
  px(ctx, 60, 108, 26, 9, PALETTE.ink);
  px(ctx, 63, 110, 20, 5, f % 2 === 0 ? PALETTE.cyanBright : PALETTE.cyanMid);
  px(ctx, 65, 112, 16, 1, PALETTE.ink);
}
