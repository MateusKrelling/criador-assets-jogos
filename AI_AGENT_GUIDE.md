# AutoAsset Studio — Guia para Agentes de IA (`AI_AGENT_GUIDE.md`)

Este guia define o **contrato determinístico** e o **protocolo autônomo** para que agentes de IA criem assets de jogos 2D, pixel art, SVG e 3D exclusivamente via código, enviando scripts para `assets-src/` via GitHub API ou MCP — **sem modelos de difusão e sem intervenção humana**.

---

## 1. Regras Fundamentais

1. **Apenas código determinístico:** Canvas 2D, SVG ou Three.js. Nunca faça `fetch` externo ou dependa de imagens/URLs externas.
2. **Organização em pastas (Jogo → Subcategoria):** salve cada asset em `assets-src/<nome-do-jogo>/<subcategoria>/<id>.asset.js` usando ES Modules (`export const meta = ...`).
   - Exemplo: `assets-src/bosque-dos-esporos/personagens/gnomo-heroi.asset.js`, `assets-src/bosque-dos-esporos/plantas/cogumelo-musgo.asset.js`.
   - O pipeline detecta automaticamente o **projeto/jogo** (1ª pasta) e a **subcategoria** (subpasta) e monta a árvore de pastas na galeria web. Arquivos na raiz `assets-src/` aparecem na pasta **Geral**.
3. **Sem loops infinitos:** cada script roda em sandbox isolado com timeout (padrão 25s).
4. **Loops perfeitos:** use `state.t` (que varia em `[0, 1)`) ou `state.frameIndex` (`0 .. totalFrames - 1`). Para oscilações contínuas, use `Math.sin(state.t * Math.PI * 2)` ou `helpers.sin01(state.t)`.

---

## 2. Contrato de `*.asset.js`

```js
export const meta = {
  id: 'hero-sword',         // obrigatório: kebab-case minúsculo (^[a-z0-9]+(?:-[a-z0-9]+)*$)
  name: 'Hero Sword',       // obrigatório: nome legível
  category: 'weapons',      // opcional (default: 'uncategorized')
  type: '2d',               // obrigatório: '2d' | 'svg' | '3d'
  width: 64,                // 16..1024 (default: 256)
  height: 64,               // 16..1024 (default: 256)
  pixelArt: true,           // opcional: desativa antialiasing (default: false)
  animated: false,          // opcional (default: false)
  fps: 12,                  // 1..60 quando animated=true
  frames: 8,                // 2..120 quando animated=true
  tags: ['rpg', 'weapon'],  // opcional
  seed: 1337,               // opcional (default: hash determinístico do id)
  description: 'Espada...'  // opcional
};
```

### Objeto `state` recebido em cada frame
```js
{
  t,            // float [0, 1) — ideal para loops perfeitos
  frameIndex,   // int 0 .. totalFrames - 1
  totalFrames,  // int
  fps,          // int
  duration,     // segundos totais do loop
  timeSeconds,  // tempo atual em segundos
  width,        // meta.width
  height,       // meta.height
  seed,         // seed numérica
  rng,          // () => float [0, 1) determinístico (Mulberry32)
}
```

---

## 3. Exemplos Funcionais

### 3.1 Pixel Art 2D Animado (`type: '2d'`)
```js
export const meta = {
  id: 'coin-spin',
  name: 'Gold Coin',
  category: 'items',
  type: '2d',
  width: 16,
  height: 16,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 4,
  tags: ['pixel-art', 'coin', 'animated'],
};

const PALETTE = { '.': null, 'O': '#78350f', 'Y': '#facc15', 'H': '#fef08a' };
const FRAMES = [
  ['....OOOO....', '..OOYYYYOO..', '.OYHYYYYYYO.', '.OYYYYYYYYO.', '..OOYYYYOO..', '....OOOO....'],
  ['.....OO.....', '....OYYO....', '...OYHYYO...', '...OYYYYO...', '....OYYO....', '.....OO.....'],
  ['.....OO.....', '.....OYO....', '.....OYO....', '.....OYO....', '.....OYO....', '.....OO.....'],
  ['.....OO.....', '....OYYO....', '...OYHYYO...', '...OYYYYO...', '....OYYO....', '.....OO.....'],
];

export function render2D(ctx, helpers, state) {
  helpers.clear();
  helpers.drawPixelMatrix(FRAMES[state.frameIndex], PALETTE, { offsetX: 2, offsetY: 5, scale: 1 });
}
```

### 3.2 Vetor SVG (`type: 'svg'`)
```js
export const meta = {
  id: 'heart-icon',
  name: 'Health Heart',
  category: 'ui',
  type: 'svg',
  width: 128,
  height: 128,
  animated: false,
  tags: ['svg', 'ui', 'health'],
};

export function renderSVG(state) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="${state.width}" height="${state.height}">
    <path d="M64 112 C20 82 12 48 28 30 C42 15 58 24 64 38 C70 24 86 15 100 30 C116 48 108 82 64 112 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="6"/>
  </svg>`;
}
```

### 3.3 Modelo 3D Animado (`type: '3d'`)
Nomeie os objetos animados (`mesh.name = '...'`). O motor faz **baking automático** de `update3D` em um `THREE.AnimationClip` embutido no `.glb`:
```js
export const meta = {
  id: 'spinning-gem',
  name: 'Spinning Gem',
  category: 'props',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'gem', 'animated'],
};

export function build3D(THREE, root) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.2 });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.8, 0), mat);
  gem.name = 'Gem';
  root.add(gem);
}

export function update3D(THREE, root, state) {
  const gem = root.getObjectByName('Gem');
  if (gem) {
    gem.rotation.y = state.t * Math.PI * 2;
    gem.position.y = Math.sin(state.t * Math.PI * 2) * 0.15;
  }
}
```

---

## 4. Protocolo de Envio via GitHub REST API

Para criar ou atualizar um asset diretamente na branch `main`:

```bash
CONTENT_B64=$(base64 -w 0 assets-src/coin-spin.asset.js)

curl -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/{owner}/{repo}/contents/assets-src/coin-spin.asset.js" \
  -d "{
    \"message\": \"feat(asset): add coin-spin pixel art\",
    \"content\": \"$CONTENT_B64\",
    \"branch\": \"main\"
  }"
```
*(Se o arquivo já existir, inclua o campo `"sha"` obtido via `GET /repos/{owner}/{repo}/contents/assets-src/coin-spin.asset.js`.)*

O `push` em `assets-src/**` dispara automaticamente `.github/workflows/build-and-deploy.yml`. Também é possível disparar via webhook `repository_dispatch` (`event_type: "rebuild-assets"`).

---

## 5. Verificação e Autocorreção (`build-report.json`)

Após o workflow concluir, consulte o relatório publicado no GitHub Pages:

```text
GET https://<owner>.github.io/<repo>/build-report.json
```

Exemplo de resposta com erro estruturado:
```json
{
  "summary": { "total": 4, "rendered": 0, "cached": 3, "failed": 1 },
  "results": [
    {
      "file": "assets-src/coin-spin.asset.js",
      "id": null,
      "status": "error",
      "error": {
        "message": "[coin-spin.asset.js] 'meta.width' (8) fora dos limites [16, 1024].",
        "line": null,
        "column": null
      }
    }
  ]
}
```
Se `status === "error"`, corrija o código conforme `error.message` / `error.line` e envie um novo `PUT` com o `sha` atualizado.
