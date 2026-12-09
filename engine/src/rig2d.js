/**
 * Sistema de Rigging 2D Hierárquico (estilo Spine2D / Cult of the Lamb).
 * Permite construir personagens em ossos (bones) pai->filho e desenhar partes
 * independentes ordenadas por zIndex, com squash-and-stretch e follow-through.
 */

/**
 * Cria um esqueleto 2D hierárquico.
 * @param {{ x?: number, y?: number, rotation?: number, scaleX?: number, scaleY?: number }} [rootOpts]
 */
export function createRig2D(rootOpts = {}) {
  /** @type {Map<string, any>} */
  const bones = new Map();

  const root = {
    id: 'root',
    parentId: null,
    baseX: rootOpts.x ?? 0,
    baseY: rootOpts.y ?? 0,
    baseRotation: rootOpts.rotation ?? 0,
    baseScaleX: rootOpts.scaleX ?? 1,
    baseScaleY: rootOpts.scaleY ?? 1,
    zIndex: 0,
    draw: null,
    pose: { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 },
  };
  bones.set('root', root);

  return {
    /**
     * Adiciona um osso filho a um osso pai existente.
     * @param {string} parentId
     * @param {{
     *   id: string,
     *   x?: number,
     *   y?: number,
     *   rotation?: number,
     *   scaleX?: number,
     *   scaleY?: number,
     *   zIndex?: number,
     *   draw?: (ctx: CanvasRenderingContext2D, helpers: any, state: any) => void
     * }} config
     */
    addBone(parentId, config) {
      if (!bones.has(parentId)) {
        throw new Error(`Rig2D: osso pai '${parentId}' não encontrado.`);
      }
      if (!config?.id) {
        throw new Error(`Rig2D: cada osso precisa de um 'id' único.`);
      }
      bones.set(config.id, {
        id: config.id,
        parentId,
        baseX: config.x ?? 0,
        baseY: config.y ?? 0,
        baseRotation: config.rotation ?? 0,
        baseScaleX: config.scaleX ?? 1,
        baseScaleY: config.scaleY ?? 1,
        zIndex: config.zIndex ?? 0,
        draw: typeof config.draw === 'function' ? config.draw : null,
        pose: { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1 },
      });
      return this;
    },

    /**
     * Aplica offsets de pose para o frame atual (ex: respiração, pulo, follow-through).
     * @param {Record<string, { x?: number, y?: number, rotation?: number, scaleX?: number, scaleY?: number }>} poses
     */
    setPose(poses = {}) {
      for (const bone of bones.values()) {
        const p = poses[bone.id];
        bone.pose = {
          x: p?.x ?? 0,
          y: p?.y ?? 0,
          rotation: p?.rotation ?? 0,
          scaleX: p?.scaleX ?? 1,
          scaleY: p?.scaleY ?? 1,
        };
      }
      return this;
    },

    /**
     * Renderiza todas as partes do esqueleto ordenadas por zIndex,
     * acumulando a cadeia de transformações de cada osso até a raiz.
     *
     * @param {CanvasRenderingContext2D} ctx
     * @param {any} helpers
     * @param {any} state
     * @param {{ pixelSnap?: boolean }} [opts]
     */
    render(ctx, helpers, state, opts = {}) {
      const { pixelSnap = false } = opts;

      // Ordena ossos desenháveis por zIndex crescente
      const drawable = Array.from(bones.values())
        .filter((b) => typeof b.draw === 'function')
        .sort((a, b) => a.zIndex - b.zIndex);

      for (const bone of drawable) {
        // Monta cadeia da raiz até o osso atual
        const chain = [];
        let curr = bone;
        while (curr) {
          chain.push(curr);
          curr = curr.parentId ? bones.get(curr.parentId) : null;
        }
        chain.reverse();

        ctx.save();
        for (const node of chain) {
          const tx = node.baseX + node.pose.x;
          const ty = node.baseY + node.pose.y;
          ctx.translate(pixelSnap ? Math.round(tx) : tx, pixelSnap ? Math.round(ty) : ty);

          const rot = node.baseRotation + node.pose.rotation;
          if (rot !== 0) ctx.rotate(rot);

          const sx = node.baseScaleX * node.pose.scaleX;
          const sy = node.baseScaleY * node.pose.scaleY;
          if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
        }

        bone.draw(ctx, helpers, state);
        ctx.restore();
      }
    },
  };
}
