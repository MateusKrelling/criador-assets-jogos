export const meta = {
  id: 'ui-skill-node-frame',
  name: 'VRMMO Skill Node Hex Frame',
  category: 'ui',
  type: 'svg',
  width: 64,
  height: 64,
  animated: false,
  tags: ['ui', 'skill-tree', 'node', 'hex', 'frame', 'vrmmo', 'sao', 'aincrad', 'holographic'],
  description:
    'Moldura hexagonal holográfica VRMMO para nós da árvore de habilidades com chanfros internos, filigrana geométrica e brilho ciano/dourado sutil.',
};

export function renderSVG(state) {
  const width = state?.width || meta.width;
  const height = state?.height || meta.height;

  // Deterministic regular pointy-top hexagon point generator
  const hexPoints = (cx, cy, r) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = ((60 * i - 90) * Math.PI) / 180;
      const x = (cx + r * Math.cos(angle)).toFixed(2);
      const y = (cy + r * Math.sin(angle)).toFixed(2);
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  };

  // Vertex filigree diamond pips at the 6 vertices of the mid ring
  const vertexPips = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 90) * Math.PI) / 180;
    const vx = 32 + 25.5 * Math.cos(angle);
    const vy = 32 + 25.5 * Math.sin(angle);
    const isMajor = i === 0 || i === 3;
    const fill = isMajor ? '#fde68a' : '#7dd3fc';
    const r = isMajor ? 2.1 : 1.4;
    vertexPips.push(
      `<circle cx="${vx.toFixed(2)}" cy="${vy.toFixed(2)}" r="${r}" fill="${fill}" stroke="#0f172a" stroke-width="0.6" />`
    );
  }

  // Subtle geometric edge ticks centered on each of the 6 hex sides
  const edgeNotches = [];
  for (let i = 0; i < 6; i++) {
    const midAngle = ((60 * i - 60) * Math.PI) / 180;
    const x1 = 32 + 22.2 * Math.cos(midAngle);
    const y1 = 32 + 22.2 * Math.sin(midAngle);
    const x2 = 32 + 25.8 * Math.cos(midAngle);
    const y2 = 32 + 25.8 * Math.sin(midAngle);
    edgeNotches.push(
      `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#fbbf24" stroke-opacity="0.65" stroke-width="1.1" stroke-linecap="round" />`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${width}" height="${height}">
  <defs>
    <!-- Dark translucent VRMMO glass core -->
    <linearGradient id="snf-glass-bg" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stop-color="#132238" stop-opacity="0.94" />
      <stop offset="50%" stop-color="#0b1526" stop-opacity="0.90" />
      <stop offset="100%" stop-color="#070d18" stop-opacity="0.96" />
    </linearGradient>

    <!-- Diagonal holographic sheen -->
    <linearGradient id="snf-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.24" />
      <stop offset="38%" stop-color="#22d3ee" stop-opacity="0.06" />
      <stop offset="58%" stop-color="#ffffff" stop-opacity="0.0" />
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.14" />
    </linearGradient>

    <!-- Outer cyan-gold metallic border -->
    <linearGradient id="snf-outer-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#a5f3fc" />
      <stop offset="35%" stop-color="#22d3ee" />
      <stop offset="70%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#fde68a" />
    </linearGradient>

    <!-- Inner golden-cyan filigree stroke -->
    <linearGradient id="snf-filigree-stroke" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.75" />
      <stop offset="50%" stop-color="#fbbf24" stop-opacity="0.82" />
      <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.75" />
    </linearGradient>

    <!-- Recessed socket radial depth -->
    <radialGradient id="snf-socket-core" cx="50%" cy="42%" r="58%">
      <stop offset="0%" stop-color="#1e3a5f" stop-opacity="0.45" />
      <stop offset="68%" stop-color="#0a1322" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#040811" stop-opacity="0.96" />
    </radialGradient>

    <!-- Subtle holographic glow -->
    <filter id="snf-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Soft outer holographic hex aura -->
  <polygon
    points="${hexPoints(32, 32, 29.2)}"
    fill="none"
    stroke="#22d3ee"
    stroke-opacity="0.34"
    stroke-width="2.4"
    filter="url(#snf-glow)"
  />

  <!-- Main outer chamfered hex chassis -->
  <polygon
    points="${hexPoints(32, 32, 28.5)}"
    fill="url(#snf-glass-bg)"
    stroke="url(#snf-outer-stroke)"
    stroke-width="1.6"
    stroke-linejoin="round"
  />

  <!-- Holographic surface reflection -->
  <polygon
    points="${hexPoints(32, 32, 27.2)}"
    fill="url(#snf-sheen)"
  />

  <!-- Geometric filigree mid-ring -->
  <polygon
    points="${hexPoints(32, 32, 25.2)}"
    fill="none"
    stroke="url(#snf-filigree-stroke)"
    stroke-width="0.85"
    stroke-dasharray="5 2.5"
    stroke-opacity="0.85"
  />

  <!-- Recessed inner chamfered bevel -->
  <polygon
    points="${hexPoints(32, 32, 22.0)}"
    fill="url(#snf-socket-core)"
    stroke="#38bdf8"
    stroke-opacity="0.52"
    stroke-width="1.05"
  />

  <!-- Precision inner hairline ring -->
  <polygon
    points="${hexPoints(32, 32, 19.6)}"
    fill="none"
    stroke="#e0f2fe"
    stroke-opacity="0.16"
    stroke-width="0.65"
  />

  <!-- Subtle compass crosshairs inside socket -->
  <g stroke="#38bdf8" stroke-opacity="0.14" stroke-width="0.6">
    <line x1="32" y1="14" x2="32" y2="18.5" />
    <line x1="32" y1="45.5" x2="32" y2="50" />
    <line x1="15" y1="32" x2="19.5" y2="32" />
    <line x1="44.5" y1="32" x2="49" y2="32" />
  </g>

  <!-- Edge gold filigree ticks -->
  <g>
    ${edgeNotches.join('\n    ')}
  </g>

  <!-- Top & bottom crown accent chevrons -->
  <path
    d="M 27.5,7.2 L 32,4.6 L 36.5,7.2"
    fill="none"
    stroke="#fde68a"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    filter="url(#snf-glow)"
  />
  <path
    d="M 27.5,56.8 L 32,59.4 L 36.5,56.8"
    fill="none"
    stroke="#fde68a"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    filter="url(#snf-glow)"
  />

  <!-- Vertex diamond rivets -->
  <g>
    ${vertexPips.join('\n    ')}
  </g>
</svg>`;
}
