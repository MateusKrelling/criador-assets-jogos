export const meta = {
  id: 'vfx-telegraph-amber',
  name: 'Combat Telegraph Marker (Amber / Parryable)',
  category: 'vfx',
  type: 'svg',
  width: 128,
  height: 128,
  animated: false,
  tags: ['vfx', 'telegraph', 'amber', 'parry', 'blockable', 'combat', 'rune'],
  description:
    'Marcador geométrico/rúnico âmbar-dourado de ataque bloqueável e aparável com anel interno, setas de foco e preenchimento translúcido legível.',
};

export function renderSVG(state) {
  const width = state?.width || meta.width;
  const height = state?.height || meta.height;

  // Deterministic radial calibration ticks around the outer amber ring
  const ticks = [];
  for (let i = 0; i < 24; i++) {
    const deg = i * 15;
    if (deg % 90 === 0) continue; // reserve cardinal points for focus arrows
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 45 === 0;
    const r1 = isMajor ? 52 : 54.5;
    const r2 = 58.5;
    const x1 = (64 + Math.cos(rad) * r1).toFixed(2);
    const y1 = (64 + Math.sin(rad) * r1).toFixed(2);
    const x2 = (64 + Math.cos(rad) * r2).toFixed(2);
    const y2 = (64 + Math.sin(rad) * r2).toFixed(2);
    ticks.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isMajor ? '#fde68a' : '#f59e0b'}" stroke-opacity="${isMajor ? '0.92' : '0.68'}" stroke-width="${isMajor ? '1.8' : '1.1'}" stroke-linecap="round" />`
    );
  }

  // Diagonal 45-degree runic nodes
  const nodes = [];
  for (let i = 0; i < 4; i++) {
    const rad = ((45 + i * 90) * Math.PI) / 180;
    const nx = (64 + Math.cos(rad) * 41).toFixed(2);
    const ny = (64 + Math.sin(rad) * 41).toFixed(2);
    nodes.push(
      `<circle cx="${nx}" cy="${ny}" r="2.4" fill="#fde68a" stroke="#b45309" stroke-width="0.9" />`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="${width}" height="${height}">
  <defs>
    <!-- Translucent readable amber ground fill -->
    <radialGradient id="amber-fill" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fde68a" stop-opacity="0.10" />
      <stop offset="58%" stop-color="#f59e0b" stop-opacity="0.22" />
      <stop offset="88%" stop-color="#f59e0b" stop-opacity="0.42" />
      <stop offset="100%" stop-color="#d97706" stop-opacity="0.56" />
    </radialGradient>

    <!-- Crisp golden-amber stroke gradient -->
    <linearGradient id="amber-ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde68a" />
      <stop offset="50%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#fbbf24" />
    </linearGradient>

    <!-- Subtle amber luminescence -->
    <filter id="amber-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.1" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Translucent danger zone base disc -->
  <circle cx="64" cy="64" r="56" fill="url(#amber-fill)" />

  <!-- Dark contrast backing ring for legibility on any dungeon floor -->
  <circle cx="64" cy="64" r="56.5" fill="none" stroke="#451a03" stroke-opacity="0.65" stroke-width="4.2" />

  <!-- Primary glowing amber outer boundary -->
  <circle
    cx="64"
    cy="64"
    r="56.5"
    fill="none"
    stroke="url(#amber-ring)"
    stroke-width="2.4"
    filter="url(#amber-glow)"
  />

  <!-- Segmented inner tactical ring -->
  <circle
    cx="64"
    cy="64"
    r="48.5"
    fill="none"
    stroke="#fde68a"
    stroke-opacity="0.72"
    stroke-width="1.2"
    stroke-dasharray="14 6 4 6"
  />

  <!-- Inner solid parry-focus ring -->
  <circle
    cx="64"
    cy="64"
    r="33"
    fill="none"
    stroke="#f59e0b"
    stroke-opacity="0.88"
    stroke-width="1.6"
  />
  <circle
    cx="64"
    cy="64"
    r="30.5"
    fill="none"
    stroke="#fde68a"
    stroke-opacity="0.45"
    stroke-width="0.8"
  />

  <!-- Inscribed geometric Aincrad octagram (two rotated squares) -->
  <polygon
    points="64,23 105,64 64,105 23,64"
    fill="none"
    stroke="#fde68a"
    stroke-opacity="0.52"
    stroke-width="1.15"
  />
  <rect
    x="35"
    y="35"
    width="58"
    height="58"
    fill="none"
    stroke="#f59e0b"
    stroke-opacity="0.46"
    stroke-width="1.05"
  />

  <!-- Calibration ticks & diagonal runic nodes -->
  ${ticks.join('\n  ')}
  ${nodes.join('\n  ')}

  <!-- 4 Cardinal Inward Focus Arrows (Parry / Block timing cue) -->
  <g filter="url(#amber-glow)">
    <!-- North -->
    <polygon points="64,20 58,9 64,12.5 70,9" fill="#fde68a" stroke="#b45309" stroke-width="0.9" />
    <!-- South -->
    <polygon points="64,108 58,119 64,115.5 70,119" fill="#fde68a" stroke="#b45309" stroke-width="0.9" />
    <!-- West -->
    <polygon points="20,64 9,58 12.5,64 9,70" fill="#fde68a" stroke="#b45309" stroke-width="0.9" />
    <!-- East -->
    <polygon points="108,64 119,58 115.5,64 119,70" fill="#fde68a" stroke="#b45309" stroke-width="0.9" />
  </g>

  <!-- Central diamond focal point -->
  <g>
    <polygon
      points="64,53 75,64 64,75 53,64"
      fill="#f59e0b"
      fill-opacity="0.28"
      stroke="#fde68a"
      stroke-width="1.5"
      filter="url(#amber-glow)"
    />
    <polygon points="64,58.5 69.5,64 64,69.5 58.5,64" fill="#fde68a" fill-opacity="0.88" />
    <line x1="64" y1="45" x2="64" y2="51" stroke="#fde68a" stroke-width="1.3" stroke-linecap="round" />
    <line x1="64" y1="77" x2="64" y2="83" stroke="#fde68a" stroke-width="1.3" stroke-linecap="round" />
    <line x1="45" y1="64" x2="51" y2="64" stroke="#fde68a" stroke-width="1.3" stroke-linecap="round" />
    <line x1="77" y1="64" x2="83" y2="64" stroke="#fde68a" stroke-width="1.3" stroke-linecap="round" />
  </g>
</svg>`;
}
