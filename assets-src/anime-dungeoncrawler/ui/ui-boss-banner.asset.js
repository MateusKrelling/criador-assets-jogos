export const meta = {
  id: 'ui-boss-banner',
  name: 'Cinematic Boss & Last Attack Banner',
  category: 'ui',
  type: 'svg',
  width: 720,
  height: 120,
  animated: false,
  tags: ['ui', 'boss', 'banner', 'last-attack', 'vrmmo', 'sao', 'aincrad', 'holographic'],
  description:
    'Banner holográfico cinematográfico de entrada de Chefe e notificação de Last Attack Bonus estilo VRMMO/SAO com faixas diagonais douradas e carmesim, filigrana geométrica e núcleo translúcido.',
};

export function renderSVG(state) {
  const width = state?.width || meta.width;
  const height = state?.height || meta.height;

  // Deterministic diagonal hazard/prestige stripes on left and right wings
  const leftStripes = [];
  const rightStripes = [];
  for (let i = 0; i < 4; i++) {
    const lx = 44 + i * 16;
    leftStripes.push(
      `<polygon points="${lx},28 ${lx + 8},28 ${lx - 8},92 ${lx - 16},92" fill="#f59e0b" fill-opacity="${(0.24 - i * 0.04).toFixed(2)}" />`
    );
    const rx = 676 - i * 16;
    rightStripes.push(
      `<polygon points="${rx},28 ${rx - 8},28 ${rx + 8},92 ${rx + 16},92" fill="#f59e0b" fill-opacity="${(0.24 - i * 0.04).toFixed(2)}" />`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 120" width="${width}" height="${height}">
  <defs>
    <!-- Deep cinematic crimson-obsidian translucent backdrop -->
    <linearGradient id="banner-core-bg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#090d16" stop-opacity="0.0" />
      <stop offset="12%" stop-color="#180b14" stop-opacity="0.88" />
      <stop offset="50%" stop-color="#1f0a16" stop-opacity="0.94" />
      <stop offset="88%" stop-color="#180b14" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#090d16" stop-opacity="0.0" />
    </linearGradient>

    <!-- Center radial crimson-gold prestige sheen -->
    <radialGradient id="banner-center-glow" cx="50%" cy="50%" r="48%">
      <stop offset="0%" stop-color="#dc2626" stop-opacity="0.28" />
      <stop offset="55%" stop-color="#991b1b" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#090d16" stop-opacity="0.0" />
    </radialGradient>

    <!-- Metallic gold border gradient -->
    <linearGradient id="banner-gold-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.0" />
      <stop offset="14%" stop-color="#fbbf24" stop-opacity="0.92" />
      <stop offset="50%" stop-color="#fef08a" stop-opacity="1.0" />
      <stop offset="86%" stop-color="#fbbf24" stop-opacity="0.92" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.0" />
    </linearGradient>

    <!-- Crimson laser trim gradient -->
    <linearGradient id="banner-crimson-trim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.0" />
      <stop offset="20%" stop-color="#ef4444" stop-opacity="0.95" />
      <stop offset="50%" stop-color="#fca5a5" stop-opacity="1.0" />
      <stop offset="80%" stop-color="#ef4444" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0.0" />
    </linearGradient>

    <!-- Holographic glow filter -->
    <filter id="banner-glow" x="-6%" y="-25%" width="112%" height="150%">
      <feGaussianBlur stdDeviation="2.4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Main sweeping holographic ribbon backdrop -->
  <polygon
    points="28,22 692,22 712,60 692,98 28,98 8,60"
    fill="url(#banner-core-bg)"
  />

  <!-- Center radial crimson-gold illumination -->
  <rect x="60" y="22" width="600" height="76" fill="url(#banner-center-glow)" />

  <!-- Diagonal golden wing accents -->
  <g>
    ${leftStripes.join('\n    ')}
    ${rightStripes.join('\n    ')}
  </g>

  <!-- Upper & Lower sweeping metallic gold primary rails -->
  <path
    d="M 18,22 L 268,22 L 284,12 L 436,12 L 452,22 L 702,22"
    fill="none"
    stroke="url(#banner-gold-stroke)"
    stroke-width="2.4"
    filter="url(#banner-glow)"
  />
  <path
    d="M 18,98 L 268,98 L 284,108 L 436,108 L 452,98 L 702,98"
    fill="none"
    stroke="url(#banner-gold-stroke)"
    stroke-width="2.4"
    filter="url(#banner-glow)"
  />

  <!-- Inner precision crimson holographic laser lines -->
  <line x1="64" y1="28" x2="656" y2="28" stroke="url(#banner-crimson-trim)" stroke-width="1.3" />
  <line x1="64" y1="92" x2="656" y2="92" stroke="url(#banner-crimson-trim)" stroke-width="1.3" />

  <!-- Top & Bottom Central VRMMO Crest Filigree Diamonds -->
  <g filter="url(#banner-glow)">
    <polygon points="360,4 374,12 360,20 346,12" fill="#0f172a" stroke="#fef08a" stroke-width="1.4" />
    <polygon points="360,8 367,12 360,16 353,12" fill="#ef4444" />

    <polygon points="360,100 374,108 360,116 346,108" fill="#0f172a" stroke="#fef08a" stroke-width="1.4" />
    <polygon points="360,104 367,108 360,112 353,108" fill="#ef4444" />
  </g>

  <!-- Left & Right Geometric Wing Brackets framing the title zone -->
  <g stroke="#fbbf24" stroke-opacity="0.82" fill="none" stroke-width="1.5">
    <polyline points="128,36 112,60 128,84" />
    <polyline points="138,42 126,60 138,78" stroke="#ef4444" stroke-opacity="0.9" stroke-width="1.2" />

    <polyline points="592,36 608,60 592,84" />
    <polyline points="582,42 594,60 582,78" stroke="#ef4444" stroke-opacity="0.9" stroke-width="1.2" />
  </g>

  <!-- Subtle VRMMO holographic scanline filigree inside central text stage -->
  <line x1="156" y1="60" x2="210" y2="60" stroke="#fef08a" stroke-opacity="0.35" stroke-width="1" />
  <line x1="510" y1="60" x2="564" y2="60" stroke="#fef08a" stroke-opacity="0.35" stroke-width="1" />
  <circle cx="152" cy="60" r="2.2" fill="#fef08a" fill-opacity="0.85" />
  <circle cx="568" cy="60" r="2.2" fill="#fef08a" fill-opacity="0.85" />

  <!-- Corner holographic star flares on left and right apexes -->
  <polygon points="24,60 32,57 35,49 38,57 46,60 38,63 35,71 32,63" fill="#fef08a" fill-opacity="0.85" />
  <polygon points="674,60 682,57 685,49 688,57 696,60 688,63 685,71 682,63" fill="#fef08a" fill-opacity="0.85" />
</svg>`;
}
