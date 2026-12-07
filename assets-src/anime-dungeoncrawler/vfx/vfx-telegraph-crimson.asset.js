export const meta = {
  id: 'vfx-telegraph-crimson',
  name: 'Combat Telegraph Marker (Crimson / Unblockable)',
  category: 'vfx',
  type: 'svg',
  width: 128,
  height: 128,
  animated: false,
  tags: ['vfx', 'telegraph', 'crimson', 'unblockable', 'dodge', 'danger', 'combat', 'rune'],
  description:
    'Marcador geométrico/rúnico carmesim de ataque indefensável que exige esquiva, com borda dentada de alerta, padrão diagonal interno e alto contraste.',
};

export function renderSVG(state) {
  const width = state?.width || meta.width;
  const height = state?.height || meta.height;

  // Build deterministic 24-tooth serrated hazard ring around the perimeter
  const teethCount = 24;
  const toothPoints = [];
  for (let i = 0; i < teethCount * 2; i++) {
    const angle = (i * Math.PI) / teethCount - Math.PI / 2;
    const isPeak = i % 2 === 0;
    const isCardinal = isPeak && i % 12 === 0;
    const r = isCardinal ? 62.5 : isPeak ? 58.5 : 53.2;
    const px = (64 + Math.cos(angle) * r).toFixed(2);
    const py = (64 + Math.sin(angle) * r).toFixed(2);
    toothPoints.push(`${px},${py}`);
  }

  // Diagonal 45-degree warning chevrons pointing outward (evade cue)
  const chevrons = [];
  for (let i = 0; i < 4; i++) {
    const deg = 45 + i * 90;
    chevrons.push(
      `<g transform="rotate(${deg} 64 64)">
        <polyline points="57,19 64,12 71,19" fill="none" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="59,24 64,19 69,24" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
      </g>`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="${width}" height="${height}">
  <defs>
    <!-- High-contrast crimson danger radial fill -->
    <radialGradient id="crimson-fill" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.16" />
      <stop offset="56%" stop-color="#dc2626" stop-opacity="0.30" />
      <stop offset="86%" stop-color="#ef4444" stop-opacity="0.52" />
      <stop offset="100%" stop-color="#991b1b" stop-opacity="0.68" />
    </radialGradient>

    <!-- Diagonal hazard stripe pattern for instant unblockable readability -->
    <pattern id="crimson-hazard-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="4.5" height="12" fill="#ef4444" fill-opacity="0.24" />
      <line x1="0" y1="0" x2="0" y2="12" stroke="#fca5a5" stroke-opacity="0.22" stroke-width="0.9" />
    </pattern>

    <!-- Clip path for internal hazard stripe zone -->
    <clipPath id="crimson-inner-clip">
      <circle cx="64" cy="64" r="47.5" />
    </clipPath>

    <!-- Crimson alert glow filter -->
    <filter id="crimson-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Base crimson zone fill -->
  <circle cx="64" cy="64" r="53.5" fill="url(#crimson-fill)" />

  <!-- Diagonal hazard stripes inside danger zone -->
  <rect
    x="14"
    y="14"
    width="100"
    height="100"
    fill="url(#crimson-hazard-stripes)"
    clip-path="url(#crimson-inner-clip)"
  />

  <!-- Dark contrast backing for serrated perimeter -->
  <polygon
    points="${toothPoints.join(' ')}"
    fill="none"
    stroke="#450a0a"
    stroke-opacity="0.82"
    stroke-width="4.4"
    stroke-linejoin="miter"
  />

  <!-- Serrated crimson alert boundary -->
  <polygon
    points="${toothPoints.join(' ')}"
    fill="none"
    stroke="#ef4444"
    stroke-width="2.3"
    stroke-linejoin="miter"
    filter="url(#crimson-glow)"
  />

  <!-- High-contrast inner rim ring -->
  <circle
    cx="64"
    cy="64"
    r="47.5"
    fill="none"
    stroke="#fca5a5"
    stroke-opacity="0.90"
    stroke-width="1.6"
  />
  <circle
    cx="64"
    cy="64"
    r="43"
    fill="none"
    stroke="#dc2626"
    stroke-opacity="0.85"
    stroke-width="1.2"
    stroke-dasharray="9 5"
  />

  <!-- Sharp angular danger rune (rotated hazard diamond + inner octagon) -->
  <polygon
    points="64,25 103,64 64,103 25,64"
    fill="none"
    stroke="#fca5a5"
    stroke-opacity="0.65"
    stroke-width="1.35"
  />
  <polygon
    points="48,30 80,30 98,48 98,80 80,98 48,98 30,80 30,48"
    fill="none"
    stroke="#ef4444"
    stroke-opacity="0.72"
    stroke-width="1.25"
  />

  <!-- Outward diagonal dodge chevrons -->
  ${chevrons.join('\n  ')}

  <!-- Center UNBLOCKABLE emblem (fractured diamond + crisp X warning slash) -->
  <g filter="url(#crimson-glow)">
    <polygon
      points="64,46 82,64 64,82 46,64"
      fill="#7f1d1d"
      fill-opacity="0.58"
      stroke="#fca5a5"
      stroke-width="1.8"
    />
    <!-- High-contrast X cross-slash (cannot guard) -->
    <line x1="55" y1="55" x2="73" y2="73" stroke="#fca5a5" stroke-width="2.8" stroke-linecap="round" />
    <line x1="73" y1="55" x2="55" y2="73" stroke="#fca5a5" stroke-width="2.8" stroke-linecap="round" />
    <line x1="55" y1="55" x2="73" y2="73" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.1" stroke-linecap="round" />
    <line x1="73" y1="55" x2="55" y2="73" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.1" stroke-linecap="round" />
  </g>
</svg>`;
}
