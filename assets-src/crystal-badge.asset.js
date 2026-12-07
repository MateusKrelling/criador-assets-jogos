/**
 * Exemplo 2 (Vetor SVG): Insígnia de Cristal Arcano para UI/Inventário.
 */

export const meta = {
  id: 'crystal-badge',
  name: 'Arcane Crystal Badge',
  category: 'ui',
  type: 'svg',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['svg', 'icon', 'ui', 'crystal', 'fantasy'],
  description: 'Ícone vetorial escalável de cristal arcano com gradientes e facetas geométricas.',
};

export function renderSVG(state) {
  const { width, height } = state;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35" />
      <stop offset="70%" stop-color="#6366f1" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="crystalMain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7dd3fc" />
      <stop offset="50%" stop-color="#3b82f6" />
      <stop offset="100%" stop-color="#4338ca" />
    </linearGradient>
    <linearGradient id="crystalHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.15" />
    </linearGradient>
    <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
  </defs>

  <!-- Halo externo -->
  <circle cx="128" cy="128" r="118" fill="url(#bgGlow)" />

  <!-- Moldura hexagonal dourada -->
  <polygon
    points="128,18 220,72 220,184 128,238 36,184 36,72"
    fill="#0f172a"
    fill-opacity="0.82"
    stroke="url(#goldRim)"
    stroke-width="6"
    stroke-linejoin="round"
  />
  <polygon
    points="128,32 208,79 208,177 128,224 48,177 48,79"
    fill="none"
    stroke="#38bdf8"
    stroke-opacity="0.35"
    stroke-width="2"
  />

  <!-- Corpo do cristal -->
  <polygon points="128,44 176,104 160,192 128,214 96,192 80,104" fill="url(#crystalMain)" stroke="#e0f2fe" stroke-width="2.5" stroke-linejoin="round" />

  <!-- Facetas internas -->
  <polygon points="128,44 176,104 128,128 80,104" fill="url(#crystalHighlight)" />
  <polygon points="128,128 176,104 160,192 128,214" fill="#1e3a8a" fill-opacity="0.45" />
  <polygon points="128,128 80,104 96,192 128,214" fill="#60a5fa" fill-opacity="0.25" />

  <!-- Brilhos estelares -->
  <path d="M128 62 L131 74 L143 77 L131 80 L128 92 L125 80 L113 77 L125 74 Z" fill="#ffffff" fill-opacity="0.95" />
  <circle cx="164" cy="84" r="3" fill="#e0f2fe" />
  <circle cx="92" cy="156" r="2.5" fill="#7dd3fc" />
</svg>`;
}
