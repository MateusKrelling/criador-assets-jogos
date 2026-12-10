# AutoAsset Studio — Guia Oficial para Agentes de IA (`AI_AGENT_GUIDE.md`)

Este guia define o **contrato determinístico**, as **técnicas profissionais de arte/animação (estilo *Cult of the Lamb*, Pixel Art avançado e 3D modular)** e o **protocolo autônomo** para que agentes de IA criem assets de jogos 2D, SVG e 3D exclusivamente via código — **sem modelos de difusão e sem intervenção humana**.

---

## 1. Regras Fundamentais

1. **Apenas código determinístico:** Canvas 2D, SVG ou Three.js. Nunca faça `fetch` externo ou dependa de imagens/URLs externas.
2. **Organização em pastas (Jogo → Subcategoria):** salve cada asset em `assets-src/<nome-do-jogo>/<subcategoria>/<id>.asset.js` usando ES Modules (`export const meta = ...`).
   - Exemplo: `assets-src/bosque-dos-esporos/personagens/gnomo-heroi.asset.js`.
   - O pipeline detecta automaticamente o **projeto/jogo** (1ª pasta) e a **subcategoria** (subpasta) e monta a árvore de pastas na galeria web. Arquivos na raiz `assets-src/` aparecem na pasta **Geral**.
3. **Sem loops infinitos:** cada script roda em sandbox isolado com timeout (padrão 25s).
4. **Loops perfeitos:** use `state.t` (que varia em `[0, 1)`) ou `state.frameIndex` (`0 .. totalFrames - 1`). Para oscilações contínuas, use `Math.sin(state.t * Math.PI * 2)` ou `helpers.sin01(state.t)`.

---

## 2. Contrato de `*.asset.js`

```js
export const meta = {
  id: 'meu-asset',          // obrigatório: kebab-case minúsculo (^[a-z0-9]+(?:-[a-z0-9]+)*$)
  name: 'Meu Asset',        // obrigatório: nome legível
  category: 'characters',   // opcional (default: 'uncategorized')
  type: '2d',               // obrigatório: '2d' | 'svg' | '3d'
  width: 256,               // 16..1024 (use 256-512 para 2D ilustrado; 16-64 para pixel art)
  height: 256,              // 16..1024
  pixelArt: false,          // true para pixel art (desativa antialiasing)
  animated: true,           // opcional (default: false)
  fps: 12,                  // 1..60 quando animated=true
  frames: 8,                // 2..120 quando animated=true
  clips: {                  // opcional: múltiplos estados em 1 única spritesheet (1 linha por clip)
    idle: { frames: 8, fps: 10 },
    walk: { frames: 8, fps: 14 },
    attack: { frames: 6, fps: 16 },
    hit: { frames: 4, fps: 12 },
  },
  tags: ['rpg', 'hero'],    // opcional
  seed: 1337,               // opcional (default: hash determinístico do id)
  description: '...'        // opcional
};
```

### Objeto `state` recebido em cada frame
`{ clip, t, frameIndex, totalFrames, fps, duration, timeSeconds, width, height, seed, rng }`
- Quando `meta.clips` é usado, `state.clip` informa o estado atual (`'idle'`, `'walk'`, `'attack'`, `'hit'`), permitindo trocar a pose do `rig2d` no mesmo arquivo.

### Paletas Compartilhadas por Projeto (`palette.js`)
Crie `assets-src/<nome-do-jogo>/palette.js` (ou `assets-src/<nome-do-jogo>/palettes/*.js`) exportando cores de nanquim, sombras e tons base, e importe nos assets com `import { PALETTE } from '../palette.js'`. Alterar a paleta invalida automaticamente o cache apenas daquele jogo.

### Validação Rápida Antes do Push
Execute `npm run validate:assets -- --changed` para validar apenas os scripts modificados em modo rápido (1 frame por clip em Playwright).

---

## 3. Passo a Passo: 2D Ilustrado por Ossos e Partes (Estilo *Cult of the Lamb*)

Para personagens e criaturas 2D de alta qualidade (não pixel art), **NUNCA desenhe tudo de uma vez como formas soltas**. Siga o fluxo de *skeletal 2D rigging* (como em *Cult of the Lamb* / Spine2D):

1. **Resolução alta:** use `width: 256` ou `512` (`pixelArt: false`) para contornos limpos.
2. **Defina o esqueleto (ossos pai → filho)** com `helpers.createRig2D({ x, y })`:
   - `root → pelvis → torso → head → ears/horns`
   - `torso → armBack` (`zIndex: -2`), `torso → cloak` (`zIndex: -1`), `torso → armFront` (`zIndex: 3`)
   - `pelvis → legBack` (`zIndex: -1`), `pelvis → legFront` (`zIndex: 1`)
3. **Desenhe cada parte com `helpers.drawInkShape(buildPath, opts)`:**
   - Gera automaticamente preenchimento + sombra cel-shaded interna clipada + brilho especular + contorno estilo tinta (`lineWidth: 4..7`, `stroke: '#141118'`).
   - Adicione sombra de contato no chão com `helpers.drawSoftShadow(cx, cy, rx, ry)`.
4. **Anime os ossos com `rig.setPose(...)` usando os princípios de animação:**
   - **Respiração / Squash-and-Stretch:** `scaleX: 1 + s * 0.04`, `scaleY: 1 - s * 0.04` no `torso`.
   - **Follow-through (atraso de fase):** passe `phase = -0.15` em `Math.sin((state.t - 0.15) * Math.PI * 2)` para orelhas, capa, cauda e armas balançarem naturalmente atrás do tronco.

```js
export const meta = {
  id: 'cult-acolyte-idle',
  name: 'Forest Acolyte (Rigged 2D)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['2d', 'rigged', 'cel-shaded', 'animated'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.6); // atraso de fase (follow-through)

  helpers.drawSoftShadow(128, 224, 44 - breath * 2, 11, 0.3);

  const rig = helpers.createRig2D({ x: 128, y: 215 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -35 })
    .addBone('pelvis', {
      id: 'cloak',
      x: 0, y: -20, zIndex: -1,
      draw: (c, h) => h.drawInkShape((p) => {
        p.moveTo(-26, 0); p.quadraticCurveTo(-42, 42, -34, 66);
        p.lineTo(34, 66); p.quadraticCurveTo(42, 42, 26, 0); p.closePath();
      }, { fill: '#dc2626', stroke: '#141118', lineWidth: 5 }),
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0, y: -15, zIndex: 1,
      draw: (c, h) => h.drawInkShape((p) => p.ellipse(0, -10, 26, 30, 0, 0, Math.PI * 2), {
        fill: '#f8fafc', stroke: '#141118', lineWidth: 5,
      }),
    })
    .addBone('torso', {
      id: 'head',
      x: 0, y: -52, zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => p.arc(0, 0, 38, 0, Math.PI * 2), {
          fill: '#fef3c7', stroke: '#141118', lineWidth: 5,
        });
        // Olhos expressivos (piscam no final do loop)
        const blink = state.t > 0.88 ? 0.15 : 1;
        c.fillStyle = '#141118';
        c.beginPath(); c.ellipse(-13, 2, 6, 8 * blink, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(13, 2, 6, 8 * blink, 0, 0, Math.PI * 2); c.fill();
      },
    })
    .addBone('head', {
      id: 'earLeft',
      x: -32, y: -18, zIndex: 1,
      draw: (c, h) => h.drawInkShape((p) => p.ellipse(-10, 0, 16, 9, -0.3, 0, Math.PI * 2), {
        fill: '#1e1b24', stroke: '#141118', lineWidth: 4,
      }),
    });

  rig.setPose({
    torso: { y: breath * 3, scaleX: 1 - breath * 0.03, scaleY: 1 + breath * 0.03 },
    head: { y: breath * 2, rotation: Math.sin(a) * 0.06 },
    earLeft: { rotation: follow * 0.18 },
    cloak: { rotation: follow * 0.07 },
  });

  rig.render(ctx, helpers, state);
}
```

---

## 4. Passo a Passo: Pixel Art de Alta Qualidade (`pixelArt: true`)

Para evitar pixel art chapado ou borrado:
1. **Use paletas com Hue-Shifting automático:** `const p = helpers.createShadedPalette('#2ecc71')` retorna `{ outline, dark, mid, light, highlight }` já com sombras mais frias e luzes mais quentes.
2. **Use `outline` automático em `drawPixelMatrix`:** passe `{ scale: 2, outline: p.outline, outlineMode: '4way' }` — o motor gera o contorno externo perfeito automaticamente.
3. **Construa em camadas/partes separadas:** desenhe sombra no chão → corpo/tronco → cabeça → olhos/acessórios (ou use `createRig2D` com `rig.render(ctx, helpers, state, { pixelSnap: true })`).
4. **Adicione textura com `helpers.drawDitherRect(...)`** em superfícies maiores (pedra, madeira, roupas).

---

## 5. Passo a Passo: Modelagem 3D Consistente (`type: '3d'`)

O motor injeta **`helpers3D`** como 4º argumento de `build3D(THREE, root, state, helpers3D)` para eliminar o visual de "blocos desconexos" e suportar qualquer estilo (Low-Poly, PBR, Toon/Anime, *Cult of the Lamb* 3D):

1. **Crie o esqueleto 3D com `helpers3D.createBone3D(name, parent, [x, y, z])`:**
   - Todos os ossos são nomeados automaticamente, garantindo **baking perfeito em `AnimationClip` no `.glb`**.
2. **Use geometrias contínuas e chanfradas (em vez de caixas puras):**
   - `helpers3D.createLimb3D({ name, length, radiusTop, radiusBottom, material })` — braços, pernas e caudas arredondados com pivô exato na junta (zero frestas!).
   - `helpers3D.createLathePart(profilePoints, material, { name, segments })` — corpos orgânicos, cabeças, capacetes, poções, cogumelos.
   - `helpers3D.createExtrudedPart(points2D, material, { name, depth, bevelThickness, bevelSize })` — espadas, escudos, asas, orelhas, chifres com chanfro real.
3. **Escolha o estilo de material:**
   - `helpers3D.createMaterial(color, { style: 'pbr' | 'toon', metalness, roughness })`
   - Para estilo cel-shaded / anime / *Cult of the Lamb* 3D, adicione contorno com `helpers3D.addOutlineMesh(mesh, { thickness: 1.05, color: 0x0f172a })`.

```js
export function build3D(THREE, root, state, helpers3D) {
  const bodyMat = helpers3D.createMaterial(0x38bdf8, { style: 'pbr', roughness: 0.45 });
  const darkMat = helpers3D.createMaterial(0x1e293b, { style: 'pbr', roughness: 0.6 });

  const pelvis = helpers3D.createBone3D('Pelvis', root, [0, 0.7, 0]);
  const torso = helpers3D.createLathePart(
    [[0.01, 0], [0.35, 0.1], [0.42, 0.45], [0.3, 0.8], [0.01, 0.85]],
    bodyMat,
    { name: 'TorsoMesh' }
  );
  pelvis.add(torso);

  const armL = helpers3D.createBone3D('ArmL', pelvis, [-0.42, 0.65, 0]);
  armL.add(helpers3D.createLimb3D({ name: 'ArmLMesh', length: 0.55, radiusTop: 0.1, radiusBottom: 0.08, material: darkMat }));
}
```

---

## 6. Protocolo de Envio via GitHub REST API & Autocorreção

Envie o arquivo para a pasta do jogo/subcategoria na branch `main`:

```bash
CONTENT_B64=$(base64 -w 0 assets-src/meu-jogo/personagens/heroi.asset.js)

curl -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/{owner}/{repo}/contents/assets-src/meu-jogo/personagens/heroi.asset.js" \
  -d "{
    \"message\": \"feat(asset): add heroi rigged 2d\",
    \"content\": \"$CONTENT_B64\",
    \"branch\": \"main\"
  }"
```
*(Se o arquivo já existir, inclua `"sha"` obtido via `GET`.)*

Após o workflow finalizar, verifique o resultado em:
```text
GET https://<owner>.github.io/<repo>/build-report.json
```
Se algum item retornar `"status": "error"`, leia `error.message` e `error.line`, corrija o script e reenvie.
