/**
 * Helpers de modelagem 3D modular por ossos e primitivas suaves (Lathe, Extrude, Limbs, Toon/Outline).
 * Elimina geometrias desconexas e facilita modelos 3D estilizados e consistentes.
 */

/**
 * Cria o conjunto de helpers 3D injetado em `build3D(THREE, root, state, helpers3D)`.
 * @param {typeof import('three')} THREE
 */
export function create3DHelpers(THREE) {
  return {
    /**
     * Cria um osso (THREE.Group) nomeado e anexado ao pai na posição da junta.
     * Ideal para hierarquias animadas que serão baked automaticamente no .glb.
     */
    createBone3D(name, parent, [x = 0, y = 0, z = 0] = []) {
      const bone = new THREE.Group();
      bone.name = name;
      bone.position.set(x, y, z);
      if (parent) parent.add(bone);
      return bone;
    },

    /**
     * Cria um membro contínuo e arredondado (braço, perna, cauda, tronco)
     * com pivô exato na extremidade superior (y = 0) estendendo-se para baixo (-length).
     */
    createLimb3D({
      name = 'Limb',
      length = 0.6,
      radiusTop = 0.12,
      radiusBottom = 0.09,
      material,
      radialSegments = 12,
    }) {
      const pts = [];
      const capSteps = 4;
      // Tampo inferior arredondado
      for (let i = 0; i <= capSteps; i++) {
        const a = (i / capSteps) * (Math.PI / 2);
        pts.push(new THREE.Vector2(Math.sin(a) * radiusBottom, -length + (1 - Math.cos(a)) * radiusBottom));
      }
      // Tampo superior arredondado (pivô em y=0)
      for (let i = 0; i <= capSteps; i++) {
        const a = (i / capSteps) * (Math.PI / 2);
        pts.push(new THREE.Vector2(Math.cos(a) * radiusTop, -radiusTop + Math.sin(a) * radiusTop));
      }
      const geom = new THREE.LatheGeometry(pts, radialSegments);
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(geom, material);
      mesh.name = name;
      return mesh;
    },

    /**
     * Cria uma malha orgânica por revolução (LatheGeometry) a partir de pontos [raio, altura].
     * Excelente para corpos, cabeças, capacetes, vasos, cogumelos, árvores e lâminas.
     */
    createLathePart(profilePoints, material, { name = 'LathePart', segments = 16 } = {}) {
      const vecs = profilePoints.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
      const geom = new THREE.LatheGeometry(vecs, segments);
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(geom, material);
      mesh.name = name;
      return mesh;
    },

    /**
     * Cria uma peça extrudada com chanfro (bevel) suave a partir de um contorno 2D [[x, y], ...].
     * Ideal para espadas, escudos, asas, orelhas, chifres e placas de armadura.
     */
    createExtrudedPart(
      points2D,
      material,
      {
        name = 'ExtrudedPart',
        depth = 0.12,
        bevelThickness = 0.03,
        bevelSize = 0.025,
        bevelSegments = 2,
        centerZ = true,
      } = {}
    ) {
      const shape = new THREE.Shape();
      points2D.forEach(([x, y], idx) => {
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
      shape.closePath();

      const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: bevelThickness > 0 && bevelSize > 0,
        bevelThickness,
        bevelSize,
        bevelSegments,
      });
      if (centerZ) {
        geom.translate(0, 0, -depth / 2);
      }
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(geom, material);
      mesh.name = name;
      return mesh;
    },

    /**
     * Cria um material PBR estilizado ou Toon pré-calibrado (evita aparência plástica).
     */
    createMaterial(color, { style = 'pbr', metalness = 0.15, roughness = 0.55, emissive = 0x000000, emissiveIntensity = 0 } = {}) {
      if (style === 'toon') {
        return new THREE.MeshToonMaterial({ color, emissive, emissiveIntensity });
      }
      return new THREE.MeshStandardMaterial({
        color,
        metalness,
        roughness,
        emissive,
        emissiveIntensity,
      });
    },

    /**
     * Adiciona contorno estilo anime / cel-shading / Cult of the Lamb 3D (inverted hull).
     */
    addOutlineMesh(mesh, { thickness = 1.045, color = 0x0f172a } = {}) {
      const outlineMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.BackSide,
      });
      const outline = new THREE.Mesh(mesh.geometry, outlineMat);
      outline.name = `${mesh.name}_Outline`;
      outline.scale.setScalar(thickness);
      mesh.add(outline);
      return outline;
    },
  };
}
