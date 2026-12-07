/**
 * Contrato oficial e validação de assets (*.asset.js) do AutoAsset Studio.
 * Garante determinismo, limites seguros e normalização de metadados.
 */

export const ASSET_TYPES = /** @type {const} */ (['2d', 'svg', '3d']);

export const LIMITS = Object.freeze({
  MIN_SIZE: 16,
  MAX_SIZE: 1024,
  MIN_FPS: 1,
  MAX_FPS: 60,
  MIN_FRAMES: 1,
  MAX_FRAMES: 120,
});

/**
 * PRNG determinístico (Mulberry32) para geração procedural reproduzível.
 * @param {number} seed
 * @returns {() => number} Função que retorna float em [0, 1)
 */
export function createSeededRng(seed = 1337) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Converte uma string (ex: asset id) em uma seed numérica determinística (FNV-1a 32-bit).
 * @param {string} str
 * @returns {number}
 */
export function hashStringToSeed(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Valida e normaliza um módulo de asset (*.asset.js).
 * Lança erro descritivo caso o contrato seja violado (útil para autocorreção de IAs).
 *
 * @param {Record<string, any>} assetModule
 * @param {string} [sourceName]
 */
export function validateAsset(assetModule, sourceName = 'unknown.asset.js') {
  if (!assetModule || typeof assetModule !== 'object') {
    throw new Error(`[${sourceName}] Módulo inválido: deve exportar um objeto ou exports nomeados.`);
  }

  const rawMeta = assetModule.meta;
  if (!rawMeta || typeof rawMeta !== 'object') {
    throw new Error(`[${sourceName}] Export obrigatório 'meta' ausente ou inválido.`);
  }

  if (typeof rawMeta.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rawMeta.id)) {
    throw new Error(
      `[${sourceName}] 'meta.id' deve ser kebab-case minúsculo (ex: "slime-idle"). Recebido: ${JSON.stringify(rawMeta.id)}`
    );
  }

  if (typeof rawMeta.name !== 'string' || rawMeta.name.trim().length === 0) {
    throw new Error(`[${sourceName}] 'meta.name' é obrigatório e deve ser uma string não vazia.`);
  }

  if (!ASSET_TYPES.includes(rawMeta.type)) {
    throw new Error(
      `[${sourceName}] 'meta.type' deve ser um de ${ASSET_TYPES.join(', ')}. Recebido: ${JSON.stringify(rawMeta.type)}`
    );
  }

  const width = Number.isFinite(rawMeta.width) ? Math.round(rawMeta.width) : 256;
  const height = Number.isFinite(rawMeta.height) ? Math.round(rawMeta.height) : 256;

  if (width < LIMITS.MIN_SIZE || width > LIMITS.MAX_SIZE) {
    throw new Error(
      `[${sourceName}] 'meta.width' (${width}) fora dos limites [${LIMITS.MIN_SIZE}, ${LIMITS.MAX_SIZE}].`
    );
  }
  if (height < LIMITS.MIN_SIZE || height > LIMITS.MAX_SIZE) {
    throw new Error(
      `[${sourceName}] 'meta.height' (${height}) fora dos limites [${LIMITS.MIN_SIZE}, ${LIMITS.MAX_SIZE}].`
    );
  }

  const animated = Boolean(rawMeta.animated);
  const fps = animated
    ? Math.max(LIMITS.MIN_FPS, Math.min(LIMITS.MAX_FPS, Math.round(rawMeta.fps ?? 12)))
    : 1;
  const frames = animated
    ? Math.max(2, Math.min(LIMITS.MAX_FRAMES, Math.round(rawMeta.frames ?? 8)))
    : 1;

  // Validação das funções de renderização conforme o tipo
  if (rawMeta.type === '2d' && typeof assetModule.render2D !== 'function') {
    throw new Error(`[${sourceName}] Assets do tipo '2d' devem exportar 'render2D(ctx, helpers, state)'.`);
  }
  if (rawMeta.type === 'svg' && typeof assetModule.renderSVG !== 'function') {
    throw new Error(`[${sourceName}] Assets do tipo 'svg' devem exportar 'renderSVG(state)'.`);
  }
  if (rawMeta.type === '3d' && typeof assetModule.build3D !== 'function') {
    throw new Error(`[${sourceName}] Assets do tipo '3d' devem exportar 'build3D(THREE, scene, state)'.`);
  }

  const meta = Object.freeze({
    id: rawMeta.id,
    name: rawMeta.name.trim(),
    category: typeof rawMeta.category === 'string' && rawMeta.category.trim() ? rawMeta.category.trim() : 'uncategorized',
    type: rawMeta.type,
    width,
    height,
    pixelArt: Boolean(rawMeta.pixelArt),
    animated,
    fps,
    frames,
    tags: Array.isArray(rawMeta.tags)
      ? rawMeta.tags.filter((t) => typeof t === 'string' && t.trim()).map((t) => t.trim().toLowerCase())
      : [],
    seed: Number.isFinite(rawMeta.seed) ? rawMeta.seed : hashStringToSeed(rawMeta.id),
    description: typeof rawMeta.description === 'string' ? rawMeta.description.trim() : '',
  });

  return {
    meta,
    render2D: assetModule.render2D ?? null,
    renderSVG: assetModule.renderSVG ?? null,
    build3D: assetModule.build3D ?? null,
    update3D: assetModule.update3D ?? null,
  };
}

/**
 * Cria o estado determinístico passado a cada frame de renderização.
 * `t` varia em [0, 1) de forma que t=0 e t=1 fechem um loop perfeito.
 *
 * @param {ReturnType<typeof validateAsset>['meta']} meta
 * @param {number} [frameIndex=0]
 */
export function createFrameState(meta, frameIndex = 0) {
  const totalFrames = Math.max(1, meta.frames);
  const clampedFrame = ((frameIndex % totalFrames) + totalFrames) % totalFrames;
  const t = totalFrames > 1 ? clampedFrame / totalFrames : 0;
  const duration = totalFrames / Math.max(1, meta.fps);

  return Object.freeze({
    t,
    frameIndex: clampedFrame,
    totalFrames,
    fps: meta.fps,
    duration,
    timeSeconds: clampedFrame / Math.max(1, meta.fps),
    width: meta.width,
    height: meta.height,
    seed: meta.seed,
    rng: createSeededRng(meta.seed + clampedFrame * 7919),
  });
}
