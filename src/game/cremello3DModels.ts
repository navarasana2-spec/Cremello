import * as THREE from 'three';
import { ChefVariant, GelatoFlavor } from './gelatoGameLogic';

export const BRAND_HEX = {
  cocoa: 0x4b2414,
  cream: 0xfff3e3,
  warmCream: 0xfde7cf,
  caramel: 0xd9923b,
  pink: 0xe78da6,
  pistachio: 0x7a8b4a,
  brass: 0xc99a45,
  darkCacao: 0x2d1309,
  peachSkin: 0xf5c6a5,
  cheeks: 0xe87a8c,
};

export const FLAVOR_COLORS: Record<GelatoFlavor, number> = {
  pistachio: BRAND_HEX.pistachio,
  pink_berry: BRAND_HEX.pink,
  caramel: BRAND_HEX.caramel,
  cacao_croissant: BRAND_HEX.cocoa,
};

const CHEF_APRON_COLORS: Record<ChefVariant, number> = {
  pistachio: BRAND_HEX.pistachio,
  berry: BRAND_HEX.pink,
  caramel: BRAND_HEX.caramel,
};

/**
 * Procedural terrazzo marble floor color + bump maps in the official Cremello palette.
 */
export function createTerrazzoFloorTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#FFF3E3';
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#B8B8B8';
  bctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#E8D5BF';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, size - 4, size - 4);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  bctx.strokeStyle = '#606060';
  bctx.lineWidth = 5;
  bctx.strokeRect(2, 2, size - 4, size - 4);
  bctx.beginPath();
  bctx.moveTo(size / 2, 0);
  bctx.lineTo(size / 2, size);
  bctx.moveTo(0, size / 2);
  bctx.lineTo(size, size / 2);
  bctx.stroke();

  const chipColors = ['#D9923B', '#E78DA6', '#7A8B4A', '#4B2414', '#F3D8BA'];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 5.5;
    ctx.fillStyle = chipColors[i % chipColors.length];
    ctx.globalAlpha = 0.25 + rand() * 0.35;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.6 + rand() * 0.6), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    bctx.fillStyle = '#D8D8D8';
    bctx.beginPath();
    bctx.arc(x, y, r * 0.85, 0, Math.PI * 2);
    bctx.fill();
  }
  ctx.globalAlpha = 1;

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 6);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Procedural golden waffle cross-hatch texture for cones & bowls.
 */
export function createWaffleTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bctx = bump.getContext('2d')!;

  ctx.fillStyle = '#D9923B';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#A8671D';
  ctx.lineWidth = 4;
  bctx.strokeStyle = '#FFFFFF';
  bctx.lineWidth = 4;

  const step = 24;
  for (let i = -size; i < size * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.moveTo(i + size, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(i, 0);
    bctx.lineTo(i + size, size);
    bctx.moveTo(i + size, 0);
    bctx.lineTo(i, size);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Shared soft radial contact shadow disc texture.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(75, 36, 20, 0.55)');
  grad.addColorStop(0.6, 'rgba(75, 36, 20, 0.22)');
  grad.addColorStop(1, 'rgba(75, 36, 20, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Shared Pixar-style glossy catchlight eyes builder.
 */
function buildPixarEyePair(eyeY: number, eyeZ: number, spacing: number, scale = 1): THREE.Group {
  const pair = new THREE.Group();
  const scleraMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.12,
    clearcoat: 1.0,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.cocoa,
    roughness: 0.2,
  });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  [-1, 1].forEach((side) => {
    const eye = new THREE.Group();
    eye.position.set(side * spacing, eyeY, eyeZ);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.085 * scale, 12, 10), scleraMat);
    sclera.scale.set(0.95, 1.15, 0.65);
    eye.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.052 * scale, 10, 10), irisMat);
    iris.position.set(0, 0, 0.038 * scale);
    eye.add(iris);

    // Classic Pixar twin catchlight specular dots
    const glintBig = new THREE.Mesh(new THREE.SphereGeometry(0.018 * scale, 8, 8), catchlightMat);
    glintBig.position.set(0.018 * scale, 0.022 * scale, 0.075 * scale);
    eye.add(glintBig);

    const glintSmall = new THREE.Mesh(new THREE.SphereGeometry(0.009 * scale, 6, 6), catchlightMat);
    glintSmall.position.set(-0.014 * scale, -0.014 * scale, 0.075 * scale);
    eye.add(glintSmall);

    pair.add(eye);
  });

  return pair;
}

export interface PixarChefRig {
  group: THREE.Group;
  bodyPivot: THREE.Group;
  headGroup: THREE.Group;
  leftFoot: THREE.Mesh;
  rightFoot: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  stackAnchor: THREE.Group;
  auraRing: THREE.Mesh;
}

/**
 * 11-part Pixar-style Animated Gelato Chef carrying the signature Waffle Coppa!
 */
export function createPixarChefCharacter(
  variant: ChefVariant,
  waffleTextures: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  shadowTexture: THREE.CanvasTexture
): PixarChefRig {
  const group = new THREE.Group();
  const apronHex = CHEF_APRON_COLORS[variant];

  // 1. Ground contact shadow + Sugar Rush Aura Ring
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.92, 28),
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  group.add(shadowDisc);

  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.98, 0.045, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xffcf6e })
  );
  auraRing.rotation.x = Math.PI / 2;
  auraRing.position.y = 0.05;
  auraRing.visible = false;
  group.add(auraRing);

  // Articulated Body Pivot for lively squash-and-stretch & lean
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  // 2. Plump Animated Chef Shoes
  const shoeMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.35 });
  const leftFoot = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.14, 6, 10), shoeMat);
  leftFoot.rotation.x = Math.PI / 2;
  leftFoot.position.set(-0.2, 0.11, 0.04);
  leftFoot.castShadow = true;

  const rightFoot = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.14, 6, 10), shoeMat);
  rightFoot.rotation.x = Math.PI / 2;
  rightFoot.position.set(0.2, 0.11, 0.04);
  rightFoot.castShadow = true;
  bodyPivot.add(leftFoot, rightFoot);

  // 3. Cozy Tunic Torso + Rounded Apron Skirt
  const tunicMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.72 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.36, 10, 18), tunicMat);
  torso.position.set(0, 0.58, -0.05);
  torso.scale.set(1.06, 0.96, 0.95);
  torso.castShadow = true;
  bodyPivot.add(torso);

  const apronMat = new THREE.MeshStandardMaterial({ color: apronHex, roughness: 0.65 });
  const apron = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.38, 0.44, 18, 1, false, -Math.PI * 0.38, Math.PI * 0.76),
    apronMat
  );
  apron.position.set(0, 0.48, -0.02);
  bodyPivot.add(apron);

  // Brass chef buttons
  const brassMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.brass,
    roughness: 0.22,
    metalness: 0.85,
  });
  [-0.08, 0.08].forEach((bx) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), brassMat);
    btn.position.set(bx, 0.68, 0.26);
    bodyPivot.add(btn);
  });

  // 4. Expressive Pixar Head + Glossy Catchlight Eyes + Rosy Cheeks + Chef Toque
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.18, -0.02);
  bodyPivot.add(headGroup);

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: BRAND_HEX.peachSkin,
    roughness: 0.52,
    clearcoat: 0.18,
  });
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 16), skinMat);
  headSphere.scale.set(1.04, 0.96, 1.0);
  headSphere.castShadow = true;
  headGroup.add(headSphere);

  // Button nose & rosy cheeks
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), skinMat);
  nose.position.set(0, -0.02, 0.29);
  headGroup.add(nose);

  const cheekMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cheeks, roughness: 0.6 });
  [-0.17, 0.17].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), cheekMat);
    cheek.scale.set(1.2, 0.75, 0.5);
    cheek.position.set(cx, -0.06, 0.24);
    headGroup.add(cheek);
  });

  // Cheerful sculpted cocoa smile curve
  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.08, -0.09, 0.27),
    new THREE.Vector3(0, -0.13, 0.285),
    new THREE.Vector3(0.08, -0.09, 0.27),
  ]);
  const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 8, 0.014, 6, false),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.4 })
  );
  headGroup.add(smile);

  // Big expressive Pixar catchlight eyes
  headGroup.add(buildPixarEyePair(0.04, 0.24, 0.105, 1.0));

  // Chef Hat Band & Puffy Pleated Toque
  const hatBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.26, 0.14, 20),
    apronMat
  );
  hatBand.position.set(0, 0.27, -0.01);
  headGroup.add(hatBand);

  const hatPuff = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), tunicMat);
  hatPuff.scale.set(1.08, 0.78, 1.05);
  hatPuff.position.set(0, 0.46, -0.02);
  hatPuff.castShadow = true;
  headGroup.add(hatPuff);

  // 5. Outstretched Articulated Chef Arms Holding the Golden Waffle Coppa
  const buildArm = (side: -1 | 1) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.32, 0.72, 0.02);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.26, 6, 10), tunicMat);
    sleeve.rotation.x = Math.PI / 2.4;
    sleeve.rotation.z = side * -0.25;
    sleeve.position.set(side * 0.08, -0.04, 0.18);
    arm.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), skinMat);
    hand.position.set(side * 0.24, -0.06, 0.36);
    arm.add(hand);
    return arm;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  bodyPivot.add(leftArm, rightArm);

  // 6. Fluted Golden Waffle Coppa Held Out Front (Catch Bowl!)
  const coppaGroup = new THREE.Group();
  coppaGroup.position.set(0, 0.44, 0.58);
  bodyPivot.add(coppaGroup);

  const bowlPts = [
    new THREE.Vector2(0.18, 0.02),
    new THREE.Vector2(0.26, 0.12),
    new THREE.Vector2(0.35, 0.26),
    new THREE.Vector2(0.39, 0.36),
    new THREE.Vector2(0.36, 0.37),
    new THREE.Vector2(0.3, 0.25),
    new THREE.Vector2(0.17, 0.09),
  ];
  const bowl = new THREE.Mesh(
    new THREE.LatheGeometry(bowlPts, 24),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: waffleTextures.map,
      bumpMap: waffleTextures.bumpMap,
      bumpScale: 0.022,
      roughness: 0.75,
    })
  );
  bowl.castShadow = true;
  coppaGroup.add(bowl);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.375, 0.036, 10, 24),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.35 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.36;
  coppaGroup.add(rim);

  const glaze = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.21, 0.04, 20),
    new THREE.MeshPhysicalMaterial({
      color: BRAND_HEX.caramel,
      roughness: 0.14,
      clearcoat: 0.92,
    })
  );
  glaze.position.y = 0.22;
  coppaGroup.add(glaze);

  const stackAnchor = new THREE.Group();
  stackAnchor.position.y = 0.28;
  coppaGroup.add(stackAnchor);

  return {
    group,
    bodyPivot,
    headGroup,
    leftFoot,
    rightFoot,
    leftArm,
    rightArm,
    stackAnchor,
    auraRing,
  };
}

export interface PixarCustomerRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  orderDisplayAnchor: THREE.Group;
  servePadRing: THREE.Mesh;
  patienceBarMesh: THREE.Mesh;
}

/**
 * Charming 3D Pixar-style Parlour Guest waiting at a counter station with floating 3D order scoops!
 */
export function createPixarCustomerCharacter(
  outfitHex: number,
  hatHex: number,
  shadowTexture: THREE.CanvasTexture
): PixarCustomerRig {
  const group = new THREE.Group();

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 20),
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  group.add(shadowDisc);

  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  // Grounded cocoa shoes so guests stand firmly on the marble terrace
  const shoeMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.38 });
  [-0.16, 0.16].forEach((sx) => {
    const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.11, 6, 10), shoeMat);
    shoe.rotation.x = Math.PI / 2;
    shoe.position.set(sx, 0.095, 0.05);
    shoe.castShadow = true;
    bodyGroup.add(shoe);
  });

  const outfitMat = new THREE.MeshStandardMaterial({ color: outfitHex, roughness: 0.65 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.42, 8, 16), outfitMat);
  torso.position.y = 0.52;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Cheerful tucked side arms
  [-0.31, 0.31].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.2, 6, 8), outfitMat);
    arm.position.set(ax, 0.56, 0.04);
    arm.rotation.z = ax < 0 ? 0.22 : -0.22;
    bodyGroup.add(arm);
  });

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 18, 14),
    new THREE.MeshPhysicalMaterial({ color: BRAND_HEX.peachSkin, roughness: 0.5, clearcoat: 0.15 })
  );
  head.position.y = 1.06;
  head.castShadow = true;
  bodyGroup.add(head);

  // Cute beret / coastal sun cap
  const beret = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 14, 10),
    new THREE.MeshStandardMaterial({ color: hatHex, roughness: 0.72 })
  );
  beret.scale.set(1.12, 0.45, 1.12);
  beret.position.set(0.03, 1.28, -0.02);
  beret.rotation.z = -0.15;
  bodyGroup.add(beret);

  const eyes = buildPixarEyePair(1.08, 0.22, 0.095, 0.92);
  bodyGroup.add(eyes);

  // Floating 3D Order Sign Board & Anchor above Guest
  const orderDisplayAnchor = new THREE.Group();
  orderDisplayAnchor.position.set(0, 2.02, 0.15);
  group.add(orderDisplayAnchor);

  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.62, 0.08),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.4 })
  );
  plaque.castShadow = true;
  orderDisplayAnchor.add(plaque);

  const plaqueBorder = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.7, 0.04),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.5 })
  );
  plaqueBorder.position.z = -0.025;
  orderDisplayAnchor.add(plaqueBorder);

  // Live 3D Patience Progress Bar along top of plaque
  const patienceBarMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.24, 0.08, 0.04),
    new THREE.MeshBasicMaterial({ color: BRAND_HEX.pistachio })
  );
  patienceBarMesh.position.set(0, 0.23, 0.05);
  orderDisplayAnchor.add(patienceBarMesh);

  // Glowing Golden Serving Mat on floor in front of station
  const servePadRing = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.75, 28),
    new THREE.MeshBasicMaterial({
      color: BRAND_HEX.caramel,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );
  servePadRing.rotation.x = -Math.PI / 2;
  servePadRing.position.set(0, 0.025, 1.05);
  group.add(servePadRing);

  return { group, bodyGroup, orderDisplayAnchor, servePadRing, patienceBarMesh };
}

/**
 * Create a single artisanal gelato scoop (3-part composite) for falling or stacking.
 */
export function createScoopGroup(
  flavor: GelatoFlavor,
  waffleMap: THREE.CanvasTexture,
  includeWafer = true
): THREE.Group {
  const group = new THREE.Group();
  const baseColor = FLAVOR_COLORS[flavor];

  const scoopMat = new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: 0.52,
    metalness: 0.02,
  });
  const mainBall = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 16), scoopMat);
  mainBall.scale.set(1.06, 0.92, 1.06);
  mainBall.castShadow = true;
  group.add(mainBall);

  const skirt = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 8, 18), scoopMat);
  skirt.rotation.x = Math.PI / 2;
  skirt.position.y = -0.14;
  group.add(skirt);

  if (flavor === 'pistachio') {
    const nutMat = new THREE.MeshStandardMaterial({ color: 0x4b5c25, roughness: 0.72 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.3;
      const nut = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), nutMat);
      nut.position.set(Math.cos(a) * 0.16, 0.28, Math.sin(a) * 0.16);
      group.add(nut);
    }
  } else if (flavor === 'pink_berry') {
    const berryMat = new THREE.MeshStandardMaterial({ color: 0xb92b4e, roughness: 0.32 });
    const berry = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 10), berryMat);
    berry.rotation.x = Math.PI;
    berry.position.set(0.04, 0.34, 0);
    group.add(berry);
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.02, 0.05),
      new THREE.MeshStandardMaterial({ color: BRAND_HEX.pistachio, roughness: 0.6 })
    );
    leaf.position.set(0.04, 0.42, 0);
    leaf.rotation.z = 0.25;
    group.add(leaf);
  } else {
    const drizzleMat = new THREE.MeshPhysicalMaterial({
      color: 0xb86814,
      roughness: 0.14,
      clearcoat: 0.95,
    });
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 8, 18), drizzleMat);
    swirl.rotation.x = Math.PI / 2;
    swirl.position.y = 0.24;
    group.add(swirl);
  }

  if (includeWafer) {
    const waferMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: waffleMap,
      roughness: 0.8,
    });
    const wafer = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.035, 12), waferMat);
    wafer.position.set(0.18, 0.26, -0.08);
    wafer.rotation.set(0.4, 0.2, -0.55);
    group.add(wafer);
  }

  return group;
}

/**
 * Bonus Normandy Butter Croissant collectible (Triggers 2x Magnet Sugar Rush!).
 */
export function createCroissantBonusGroup(): THREE.Group {
  const group = new THREE.Group();

  const crustMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.caramel,
    roughness: 0.48,
    metalness: 0.08,
  });
  const glazeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4bd68,
    roughness: 0.22,
    clearcoat: 0.8,
  });

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 0.0, 0.16),
    new THREE.Vector3(-0.18, 0.14, -0.06),
    new THREE.Vector3(0, 0.2, -0.12),
    new THREE.Vector3(0.18, 0.14, -0.06),
    new THREE.Vector3(0.34, 0.0, 0.16),
  ]);
  const body = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.13, 10, false), crustMat);
  body.castShadow = true;
  group.add(body);

  const ridge = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), glazeMat);
  ridge.scale.set(1.3, 0.95, 1.0);
  ridge.position.set(0, 0.18, -0.08);
  group.add(ridge);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.028, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xf9cf7a })
  );
  halo.rotation.x = Math.PI / 2;
  group.add(halo);

  return group;
}

/**
 * Espresso Speed Shot Demitasse Collectible (4-part cup + saucer + crema + speed halo).
 */
export function createEspressoBoostGroup(): THREE.Group {
  const group = new THREE.Group();

  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: BRAND_HEX.cream,
    roughness: 0.18,
    clearcoat: 0.9,
  });
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.05, 18), porcelainMat);
  saucer.position.y = -0.14;
  group.add(saucer);

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.15, 0.28, 16), porcelainMat);
  cup.castShadow = true;
  group.add(cup);

  const crema = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.04, 14),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.35 })
  );
  crema.position.y = 0.13;
  group.add(crema);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.025, 8, 20),
    new THREE.MeshBasicMaterial({ color: BRAND_HEX.pistachio })
  );
  halo.rotation.x = Math.PI / 2;
  group.add(halo);

  return group;
}

/**
 * Melted Burnt-Cacao Hazard Orb (4-part composite with glowing warning ring).
 */
export function createHazardGroup(): THREE.Group {
  const group = new THREE.Group();

  const darkCoreMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.darkCacao,
    roughness: 0.35,
    metalness: 0.2,
    emissive: 0x5c140e,
    emissiveIntensity: 0.55,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), darkCoreMat);
  core.castShadow = true;
  group.add(core);

  const spikeMat = new THREE.MeshStandardMaterial({
    color: 0xd94b3b,
    roughness: 0.3,
    emissive: 0x9b2316,
    emissiveIntensity: 0.6,
  });
  for (let i = 0; i < 6; i++) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.19, 8), spikeMat);
    const angle = (i / 6) * Math.PI * 2;
    cone.position.set(Math.cos(angle) * 0.3, (i % 2 === 0 ? 1 : -1) * 0.09, Math.sin(angle) * 0.3);
    cone.lookAt(cone.position.clone().multiplyScalar(2));
    cone.rotateX(Math.PI / 2);
    group.add(cone);
  }

  const warningRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.03, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0xe6523e })
  );
  warningRing.rotation.x = Math.PI / 2;
  group.add(warningRing);

  return group;
}

/**
 * Sunlit Cremello Neelankarai Gelateria Pavilion, Bistro Parasols & Courtyard Props.
 */
export function createParlourEnvironmentGroup(
  maxAnisotropy: number
): THREE.Group {
  const env = new THREE.Group();

  // 1. Terrazzo Marble Courtyard Floor
  const { map, bumpMap } = createTerrazzoFloorTextures(maxAnisotropy);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map,
    bumpMap,
    bumpScale: 0.015,
    roughness: 0.42,
    metalness: 0.04,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  env.add(floor);

  // 2. Playable Courtyard Caramel Frame Trim
  const borderMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.caramel,
    roughness: 0.38,
    metalness: 0.12,
  });
  const arenaW = 10.2;
  const arenaD = 5.9;
  const trimThickness = 0.14;
  const northTrim = new THREE.Mesh(new THREE.BoxGeometry(arenaW, 0.04, trimThickness), borderMat);
  northTrim.position.set(0, 0.02, -arenaD / 2);
  const southTrim = new THREE.Mesh(new THREE.BoxGeometry(arenaW, 0.04, trimThickness), borderMat);
  southTrim.position.set(0, 0.02, arenaD / 2);
  const westTrim = new THREE.Mesh(new THREE.BoxGeometry(trimThickness, 0.04, arenaD), borderMat);
  westTrim.position.set(-arenaW / 2, 0.02, 0);
  const eastTrim = new THREE.Mesh(new THREE.BoxGeometry(trimThickness, 0.04, arenaD), borderMat);
  eastTrim.position.set(arenaW / 2, 0.02, 0);
  env.add(northTrim, southTrim, westTrim, eastTrim);

  // 3. Background Italian Gelateria Pavilion Counter (at Z = -4.6)
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0, -4.6);

  const counterBase = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 1.15, 1.35),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.65 })
  );
  counterBase.position.y = 0.575;
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  counterGroup.add(counterBase);

  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(9.1, 0.12, 1.55),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.25, metalness: 0.05 })
  );
  slab.position.y = 1.21;
  counterGroup.add(slab);

  // 6 Brass Pozzetti Lids + 3 Service Bells aligned with Customer Stations
  const brassMat = new THREE.MeshStandardMaterial({
    color: BRAND_HEX.brass,
    roughness: 0.2,
    metalness: 0.88,
  });
  const lidGeo = new THREE.CylinderGeometry(0.22, 0.24, 0.12, 16);
  for (let i = 0; i < 6; i++) {
    const lid = new THREE.Mesh(lidGeo, brassMat);
    lid.position.set(-2.6 + i * 0.78, 1.32, -0.15);
    counterGroup.add(lid);
  }

  // Espresso Machine on far right
  const espressoBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.75, 0.65),
    brassMat
  );
  espressoBody.position.set(3.2, 1.64, -0.1);
  espressoBody.castShadow = true;
  const espressoTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.16, 0.7),
    new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.45, metalness: 0.15 })
  );
  espressoTrim.position.set(3.2, 2.04, -0.1);
  counterGroup.add(espressoBody, espressoTrim);

  const pillarMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.6 });
  [-4.1, 4.1].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 3.8, 12), pillarMat);
    pillar.position.set(px, 1.9, -0.45);
    pillar.castShadow = true;
    counterGroup.add(pillar);
  });

  // Striped Caramel & Cream Gelateria Canopy Awning
  const stripeCount = 11;
  const stripeW = 9.0 / stripeCount;
  const caramelAwningMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.caramel, roughness: 0.72 });
  const creamAwningMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.72 });
  for (let i = 0; i < stripeCount; i++) {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(stripeW + 0.01, 0.12, 2.2),
      i % 2 === 0 ? caramelAwningMat : creamAwningMat
    );
    stripe.position.set(-4.5 + stripeW * (i + 0.5), 3.65, 0.25);
    stripe.rotation.x = 0.28;
    stripe.castShadow = true;
    counterGroup.add(stripe);
  }

  // Hanging Amber Glow Lantern Globes
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd28a,
    emissive: 0xd9923b,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  [-2.6, 0, 2.6].forEach((lx) => {
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.6, 6),
      pillarMat
    );
    cord.position.set(lx, 3.2, 0.75);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), lanternMat);
    globe.position.set(lx, 2.88, 0.75);
    counterGroup.add(cord, globe);
  });

  env.add(counterGroup);

  // 4. Bistro Café Tables + Pastel Parasols flanking Courtyard Sides
  const tablePositions: Array<[number, number, number]> = [
    [-6.1, -1.6, BRAND_HEX.pink],
    [6.1, -1.6, BRAND_HEX.pistachio],
  ];
  tablePositions.forEach(([tx, tz, parasolColor]) => {
    const bistro = new THREE.Group();
    bistro.position.set(tx, 0, tz);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.5, 8), pillarMat);
    pole.position.y = 1.25;
    bistro.add(pole);

    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.08, 18),
      new THREE.MeshStandardMaterial({ color: BRAND_HEX.cream, roughness: 0.3 })
    );
    tableTop.position.y = 0.78;
    tableTop.castShadow = true;
    bistro.add(tableTop);

    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(1.35, 0.45, 10),
      new THREE.MeshStandardMaterial({ color: parasolColor, roughness: 0.72 })
    );
    canopy.position.y = 2.55;
    canopy.castShadow = true;
    bistro.add(canopy);

    env.add(bistro);
  });

  // 5. Instanced Potted Coastal Trees framing left/right flanks & back corners
  const treeCoords: Array<[number, number, number]> = [
    [-6.2, -4.6, 1.05],
    [-6.7, -3.2, 0.96],
    [-6.4, 0.6, 1.02],
    [-6.1, 2.1, 0.9],
    [6.2, -4.6, 1.05],
    [6.7, -3.2, 0.96],
    [6.4, 0.6, 1.02],
    [6.1, 2.1, 0.9],
    [-5.3, -5.6, 1.1],
    [5.3, -5.6, 1.1],
  ];
  const perimeterCount = treeCoords.length;
  const potGeo = new THREE.CylinderGeometry(0.28, 0.2, 0.56, 12);
  const potMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.cocoa, roughness: 0.72 });
  const trunkGeo = new THREE.CylinderGeometry(0.06, 0.09, 0.85, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.85 });
  const crownGeo = new THREE.DodecahedronGeometry(0.48, 1);
  const crownMat = new THREE.MeshStandardMaterial({ color: BRAND_HEX.pistachio, roughness: 0.68 });

  const pots = new THREE.InstancedMesh(potGeo, potMat, perimeterCount);
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, perimeterCount);
  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, perimeterCount);

  const dummy = new THREE.Object3D();
  const tintColor = new THREE.Color();
  const paletteShades = [BRAND_HEX.pistachio, 0x899c55, 0x6c7c40];

  for (let i = 0; i < perimeterCount; i++) {
    const [px, pz, scale] = treeCoords[i];

    dummy.position.set(px, 0.28 * scale, pz);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();
    pots.setMatrixAt(i, dummy.matrix);

    dummy.position.set(px, 0.85 * scale, pz);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(px, 1.45 * scale, pz);
    dummy.scale.set(scale, scale * 1.15, scale);
    dummy.updateMatrix();
    crowns.setMatrixAt(i, dummy.matrix);

    tintColor.setHex(paletteShades[i % paletteShades.length]);
    crowns.setColorAt(i, tintColor);
  }
  [pots, trunks, crowns].forEach((m) => {
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    env.add(m);
  });

  return env;
}
