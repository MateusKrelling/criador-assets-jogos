export const meta = {
  id: 'ui-icon-branch-passive',
  name: 'Passives & Synergies Branch Icon',
  category: 'ui',
  type: 'svg',
  width: 48,
  height: 48,
  animated: false,
  tags: ['ui', 'icon', 'skill-tree', 'passive', 'synergy', 'shield', 'star', 'violet', 'crimson', 'vrmmo'],
  description:
    'Ícone vetorial de escudo estrelado violeta-carmesim com aura rúnica para o ramo Passivas & Sinergias.',
};

export function renderSVG(state) {
  const width = state?.width || meta.width;
  const height = state?.height || meta.height;

  // Deterministic 8-point runic halo ticks behind the shield
  const haloTicks = [];
  for (let i = 0; i < 8; i++) {
    const angle = ((i * 45) * Math.PI) / 180;
    const x1 = (24 + 18.2 * Math.cos(angle)).toFixed(2);
    const y1 = (24 + 18.2 * Math.sin(angle)).toFixed(2);
    const x2 = (24 + 21.0 * Math.cos(angle)).toFixed(2);
    const y2 = (24 + 21.0 * Math.sin(angle)).toFixed(2);
    haloTicks.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f472b6" stroke-opacity="0.65" stroke-width="1.1" stroke-linecap="round" />`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${width}" height="${height}">
  <defs>
    <!-- Violet-to-crimson heraldic shield enamel -->
    <linearGradient id="ibp-shield-bg" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6" />
      <stop offset="48%" stop-color="#be123c" />
      <stop offset="100%" stop-color="#4c0519" />
    </linearGradient>

    <!-- Shield inner diagonal highlight -->
    <linearGradient id="ibp-shield-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f5d0fe" stop-opacity="0.34" />
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.0" />
      <stop offset="100%" stop-color="#fb7185" stop-opacity="0.22" />
    </linearGradient>

    <!-- Silver-rose metallic shield rim -->
    <linearGradient id="ibp-rim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fdf4ff" />
      <stop offset="50%" stop-color="#e9d5ff" />
      <stop offset="100%" stop-color="#fda4af" />
    </linearGradient>

    <!-- Luminous central star gradient -->
    <linearGradient id="ibp-star" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="45%" stop-color="#fde68a" />
      <stop offset="100%" stop-color="#f472b6" />
    </linearGradient>

    <!-- Violet-crimson aura glow -->
    <filter id="ibp-glow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="1.7" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Runic Aura Halo Ring -->
  <circle
    cx="24"
    cy="24"
    r="18.6"
    fill="none"
    stroke="#c084fc"
    stroke-opacity="0.38"
    stroke-width="1.2"
    stroke-dasharray="3.5 2.5"
    filter="url(#ibp-glow)"
  />
  <g>
    ${haloTicks.join('\n    ')}
  </g>

  <!-- Soft outer shield glow -->
  <path
    d="M 24,6.5 L 38.2,11.6 L 36.8,25.8 C 36.1,33.2 31.2,38.4 24,42.2 C 16.8,38.4 11.9,33.2 11.2,25.8 L 9.8,11.6 Z"
    fill="none"
    stroke="#e11d48"
    stroke-opacity="0.42"
    stroke-width="2.6"
    filter="url(#ibp-glow)"
  />

  <!-- Main Heraldic VRMMO Shield -->
  <path
    d="M 24,6.5 L 38.2,11.6 L 36.8,25.8 C 36.1,33.2 31.2,38.4 24,42.2 C 16.8,38.4 11.9,33.2 11.2,25.8 L 9.8,11.6 Z"
    fill="url(#ibp-shield-bg)"
    stroke="url(#ibp-rim)"
    stroke-width="1.65"
    stroke-linejoin="round"
  />

  <!-- Shield glossy sheen -->
  <path
    d="M 24,8.2 L 36.4,12.7 L 35.2,25.4 C 34.6,31.9 30.3,36.6 24,40.0 C 17.7,36.6 13.4,31.9 12.8,25.4 L 11.6,12.7 Z"
    fill="url(#ibp-shield-sheen)"
  />

  <!-- Recessed inner shield border -->
  <path
    d="M 24,9.8 L 34.8,13.8 L 33.8,25.1 C 33.2,30.8 29.4,35.0 24,38.1 C 18.6,35.0 14.8,30.8 14.2,25.1 L 13.2,13.8 Z"
    fill="none"
    stroke="#f5d0fe"
    stroke-opacity="0.35"
    stroke-width="0.8"
  />

  <!-- Subtle diagonal synergy lines -->
  <g stroke="#fda4af" stroke-opacity="0.28" stroke-width="0.7">
    <line x1="24" y1="10.5" x2="24" y2="37.5" />
    <line x1="14.5" y1="23.5" x2="33.5" y2="23.5" />
  </g>

  <!-- Luminous Central Anime Star Emblem -->
  <g filter="url(#ibp-glow)">
    <!-- Secondary 4-point diagonal rays -->
    <polygon
      points="24,18.2 26.1,21.4 29.3,23.5 26.1,25.6 24,28.8 21.9,25.6 18.7,23.5 21.9,21.4"
      fill="#f472b6"
      fill-opacity="0.85"
      transform="rotate(45 24 23.5)"
    />
    <!-- Primary 4-point sharp star -->
    <polygon
      points="24,13.2 26.3,21.2 34.3,23.5 26.3,25.8 24,33.8 21.7,25.8 13.7,23.5 21.7,21.2"
      fill="url(#ibp-star)"
      stroke="#4c0519"
      stroke-width="0.45"
      stroke-linejoin="round"
    />
    <!-- Bright core -->
    <circle cx="24" cy="23.5" r="2.2" fill="#ffffff" />
  </g>
</svg>`;
}
