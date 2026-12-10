import test from 'node:test';
import assert from 'node:assert/strict';

import {
  validateAsset,
  createFrameState,
  renderSVGFrame,
  build3DAsset,
  getMeshStats,
} from '../src/index.js';

import * as slimeAsset from '../../assets-src/slime-idle.asset.js';
import * as crystalAsset from '../../assets-src/crystal-badge.asset.js';
import * as turretAsset from '../../assets-src/floating-turret.asset.js';

test('validateAsset valida corretamente os 3 assets de exemplo', () => {
  const slime = validateAsset(slimeAsset, 'slime-idle.asset.js');
  assert.equal(slime.meta.id, 'slime-idle');
  assert.equal(slime.meta.type, '2d');
  assert.equal(slime.meta.pixelArt, true);
  assert.equal(slime.meta.animated, true);
  assert.equal(slime.meta.frames, 6);

  const crystal = validateAsset(crystalAsset, 'crystal-badge.asset.js');
  assert.equal(crystal.meta.id, 'crystal-badge');
  assert.equal(crystal.meta.type, 'svg');
  assert.equal(crystal.meta.animated, false);

  const turret = validateAsset(turretAsset, 'floating-turret.asset.js');
  assert.equal(turret.meta.id, 'floating-turret');
  assert.equal(turret.meta.type, '3d');
  assert.equal(turret.meta.animated, true);
  assert.equal(turret.meta.frames, 24);
});

test('createFrameState é determinístico e gera loop perfeito em t [0, 1)', () => {
  const slime = validateAsset(slimeAsset, 'slime-idle.asset.js');
  const s0a = createFrameState(slime.meta, 0);
  const s0b = createFrameState(slime.meta, 0);
  const s3 = createFrameState(slime.meta, 3);

  assert.equal(s0a.t, 0);
  assert.equal(s3.t, 0.5);
  assert.equal(s0a.rng(), s0b.rng());
});

test('renderSVGFrame retorna SVG válido e normalizado', () => {
  const crystal = validateAsset(crystalAsset, 'crystal-badge.asset.js');
  const svg = renderSVGFrame(crystal, 0);
  assert.ok(svg.startsWith('<svg'));
  assert.ok(svg.includes('xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.includes('viewBox="0 0 256 256"'));
});

test('build3DAsset constrói hierarquia, faz baking da animação e calcula estatísticas de malha', () => {
  const turret = validateAsset(turretAsset, 'floating-turret.asset.js');
  const { root, clips } = build3DAsset(turret);

  assert.equal(root.name, 'floating-turret');
  assert.equal(clips.length, 1);
  assert.equal(clips[0].name, 'floating-turret_loop');
  assert.ok(clips[0].tracks.length >= 4, 'Deve gerar KeyframeTracks para os nós animados');

  const stats = getMeshStats(root);
  assert.ok(stats.meshes >= 8);
  assert.ok(stats.triangles > 100);
});

test('validateAsset e createFrameState suportam múltiplos clips (idle, walk, attack, hit)', () => {
  const multiClipAsset = validateAsset(
    {
      meta: {
        id: 'hero-multiclip',
        name: 'Hero MultiClip',
        type: '2d',
        width: 128,
        height: 128,
        clips: {
          idle: { frames: 8, fps: 10 },
          walk: { frames: 8, fps: 14 },
          attack: { frames: 6, fps: 16 },
          hit: { frames: 4, fps: 12 },
        },
      },
      render2D() {},
    },
    'hero-multiclip.asset.js'
  );

  assert.equal(multiClipAsset.meta.animated, true);
  assert.equal(multiClipAsset.meta.clips.idle.row, 0);
  assert.equal(multiClipAsset.meta.clips.walk.row, 1);
  assert.equal(multiClipAsset.meta.clips.attack.row, 2);
  assert.equal(multiClipAsset.meta.clips.hit.row, 3);

  const stAttack = createFrameState(multiClipAsset.meta, 3, 'attack');
  assert.equal(stAttack.clip, 'attack');
  assert.equal(stAttack.totalFrames, 6);
  assert.equal(stAttack.fps, 16);
  assert.equal(stAttack.t, 0.5);
});
