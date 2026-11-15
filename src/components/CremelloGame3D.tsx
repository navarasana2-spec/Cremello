import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChefVariant,
  CustomerOrder,
  GAME_CONFIG,
  GameMode,
  GamePhase,
  GelatoFlavor,
  ItemKind,
  clampPlayerPosition,
  computeCatchOutcome,
  computeMagnetPull,
  computeMovementVector,
  computeServeOrderPoints,
  computeWaveDifficulty,
  createCustomerOrder,
  doesStackFulfillOrder,
  formatGameTimer,
  resolveCatchCollision,
} from '../game/gelatoGameLogic';
import {
  BRAND_HEX,
  FLAVOR_COLORS,
  PixarChefRig,
  PixarCustomerRig,
  createContactShadowTexture,
  createCroissantBonusGroup,
  createEspressoBoostGroup,
  createHazardGroup,
  createParlourEnvironmentGroup,
  createPixarChefCharacter,
  createPixarCustomerCharacter,
  createScoopGroup,
  createWaffleTexture,
} from '../game/cremello3DModels';
import { soundSynth } from '../game/soundSynth';

interface CremelloGame3DProps {
  onExitToSite: () => void;
  autostart?: boolean;
  initialChef?: ChefVariant;
  initialMode?: GameMode;
}

type CameraPreset = 'arcade' | 'parlour' | 'overhead';
type LightingMood = 'golden' | 'noon' | 'evening';

interface ActiveFallingEntity {
  active: boolean;
  kind: ItemKind;
  flavor: GelatoFlavor;
  x: number;
  y: number;
  z: number;
  vy: number;
  radius: number;
  mesh: THREE.Group;
  telegraphRing: THREE.Mesh;
}

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  mesh: THREE.Mesh;
}

interface CustomerStationState {
  stationX: number;
  rig: PixarCustomerRig;
  order: CustomerOrder;
  happyBounceTimer: number;
}

const HIGH_SCORE_KEY = 'cremello_3d_highscore_v2';
const STATION_X_COORDS = [-2.6, 0, 2.6];

const _camDesired = new THREE.Vector3();
const _camLookTarget = new THREE.Vector3();

const CAMERA_OFFSETS: Record<CameraPreset, { pos: [number, number, number]; lookY: number }> = {
  arcade: { pos: [0, 5.6, 7.6], lookY: 0.85 },
  parlour: { pos: [0, 3.3, 8.3], lookY: 1.1 },
  overhead: { pos: [0, 9.4, 4.9], lookY: 0.3 },
};

const LIGHTING_MOODS: Record<
  LightingMood,
  { bg: number; fog: number; keyColor: number; keyInt: number; hemiSky: number; hemiInt: number }
> = {
  golden: {
    bg: 0xfde7cf,
    fog: 0xfde7cf,
    keyColor: 0xffe4b8,
    keyInt: 2.35,
    hemiSky: 0xfff5e6,
    hemiInt: 1.15,
  },
  noon: {
    bg: 0xfff3e3,
    fog: 0xfff3e3,
    keyColor: 0xfffaf0,
    keyInt: 2.55,
    hemiSky: 0xdceeff,
    hemiInt: 1.25,
  },
  evening: {
    bg: 0x4b2414,
    fog: 0x4b2414,
    keyColor: 0xffb86b,
    keyInt: 2.15,
    hemiSky: 0x99748c,
    hemiInt: 0.9,
  },
};

const FLAVOR_LABELS: Record<GelatoFlavor, { name: string; hex: string }> = {
  pistachio: { name: 'Pistachio', hex: '#7A8B4A' },
  pink_berry: { name: 'Berry', hex: '#E78DA6' },
  caramel: { name: 'Caramel', hex: '#D9923B' },
  cacao_croissant: { name: 'Croissant', hex: '#D9923B' },
};

export const CremelloGame3D: React.FC<CremelloGame3DProps> = ({
  onExitToSite,
  autostart = false,
  initialChef = 'pistachio',
  initialMode = 'order_rush',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const dashBarRef = useRef<HTMLDivElement | null>(null);
  const hitFlashRef = useRef<HTMLDivElement | null>(null);

  const [phase, setPhase] = useState<GamePhase>(autostart ? 'playing' : 'title');
  const [gameMode, setGameMode] = useState<GameMode>(initialMode);
  const [chefVariant, setChefVariant] = useState<ChefVariant>(initialChef);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [lives, setLives] = useState<number>(GAME_CONFIG.maxLives);
  const [combo, setCombo] = useState<number>(0);
  const [ordersServed, setOrdersServed] = useState<number>(0);
  const [wave, setWave] = useState<number>(1);
  const [timerSec, setTimerSec] = useState<number>(0);
  const [stackedFlavors, setStackedFlavors] = useState<GelatoFlavor[]>([]);
  const [ordersSnapshot, setOrdersSnapshot] = useState<CustomerOrder[]>([]);
  const [feverSec, setFeverSec] = useState<number>(0);
  const [speedSec, setSpeedSec] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('arcade');
  const [lightingMood, setLightingMood] = useState<LightingMood>('golden');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const simRef = useRef({
    phase: (autostart ? 'playing' : 'title') as GamePhase,
    mode: initialMode as GameMode,
    chefVariant: initialChef as ChefVariant,
    chefDirty: false,
    score: 0,
    lives: GAME_CONFIG.maxLives,
    combo: 0,
    ordersServed: 0,
    elapsed: 0,
    wave: 1,
    spawnTimer: 0.08,
    playerX: 0,
    playerZ: 0.9,
    playerYaw: 0,
    walkDistance: 0,
    dashTimer: 0,
    dashCooldownTimer: 0,
    dashDirX: 0,
    dashDirZ: 0,
    feverTimer: 0,
    speedBoostTimer: 0,
    squashY: 1,
    hitstopTimer: 0,
    trauma: 0,
    stack: [] as GelatoFlavor[],
    nextOrderId: 1,
    cameraPreset: 'arcade' as CameraPreset,
    lightingMood: 'golden' as LightingMood,
    pointerTargetX: null as number | null,
    pointerTargetZ: null as number | null,
    heldKeys: new Set<string>(),
    resetRequested: false,
    tossRequested: false,
    serveRequested: false,
    moodDirty: false,
  });

  useEffect(() => {
    simRef.current.cameraPreset = cameraPreset;
  }, [cameraPreset]);

  useEffect(() => {
    simRef.current.lightingMood = lightingMood;
    simRef.current.moodDirty = true;
  }, [lightingMood]);

  useEffect(() => {
    simRef.current.mode = gameMode;
  }, [gameMode]);

  useEffect(() => {
    if (simRef.current.chefVariant !== chefVariant) {
      simRef.current.chefVariant = chefVariant;
      simRef.current.chefDirty = true;
    }
  }, [chefVariant]);

  useEffect(() => {
    document.body.dataset.state = phase;
    return () => {
      delete document.body.dataset.state;
    };
  }, [phase]);

  const showBanner = useCallback((msg: string) => {
    setStatusBanner(msg);
  }, []);

  useEffect(() => {
    if (!statusBanner) return;
    const t = window.setTimeout(() => setStatusBanner(null), 1600);
    return () => clearTimeout(t);
  }, [statusBanner]);

  const startNewRun = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    const sim = simRef.current;
    sim.phase = 'playing';
    sim.score = 0;
    sim.lives = GAME_CONFIG.maxLives;
    sim.combo = 0;
    sim.ordersServed = 0;
    sim.elapsed = 0;
    sim.wave = 1;
    sim.spawnTimer = 0.05;
    sim.playerX = 0;
    sim.playerZ = 0.9;
    sim.playerYaw = 0;
    sim.walkDistance = 0;
    sim.dashTimer = 0;
    sim.dashCooldownTimer = 0;
    sim.feverTimer = 0;
    sim.speedBoostTimer = 0;
    sim.squashY = 1.2;
    sim.hitstopTimer = 0;
    sim.trauma = 0;
    sim.stack = [];
    sim.resetRequested = true;

    setScore(0);
    setLives(GAME_CONFIG.maxLives);
    setCombo(0);
    setOrdersServed(0);
    setWave(1);
    setTimerSec(0);
    setStackedFlavors([]);
    setFeverSec(0);
    setSpeedSec(0);
    setPhase('playing');
    soundSynth.playStartJingle();
  }, []);

  const togglePause = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    const sim = simRef.current;
    if (sim.phase === 'playing') {
      sim.phase = 'paused';
      setPhase('paused');
    } else if (sim.phase === 'paused') {
      sim.phase = 'playing';
      setPhase('playing');
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setMuted((prev) => {
      const next = !prev;
      soundSynth.setMuted(next);
      return next;
    });
  }, []);

  const triggerServeAction = useCallback(() => {
    if (simRef.current.phase === 'playing') {
      simRef.current.serveRequested = true;
    }
  }, []);

  const triggerTossAction = useCallback(() => {
    if (simRef.current.phase === 'playing') {
      simRef.current.tossRequested = true;
    }
  }, []);

  // Keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      const sim = simRef.current;

      if (sim.phase === 'title' && (code === 'Enter' || code === 'Space')) {
        e.preventDefault();
        startNewRun();
        return;
      }

      if ((sim.phase === 'gameover' || sim.phase === 'victory') && (code === 'Enter' || code === 'Space')) {
        e.preventDefault();
        startNewRun();
        return;
      }

      if (code === 'Escape' || code === 'KeyP') {
        if (sim.phase === 'playing' || sim.phase === 'paused') {
          e.preventDefault();
          togglePause();
        }
        return;
      }

      if (code === 'KeyM') {
        e.preventDefault();
        toggleMute();
        return;
      }

      if (code === 'KeyR' && sim.phase !== 'title') {
        e.preventDefault();
        startNewRun();
        return;
      }

      if (code === 'KeyH') {
        e.preventDefault();
        setDockCollapsed((prev) => !prev);
        return;
      }

      if (code === 'KeyE' && sim.phase === 'playing') {
        e.preventDefault();
        sim.serveRequested = true;
        return;
      }

      if (code === 'KeyQ' && sim.phase === 'playing') {
        e.preventDefault();
        sim.tossRequested = true;
        return;
      }

      if (code === 'Space' && sim.phase === 'playing') {
        e.preventDefault();
        if (sim.dashCooldownTimer <= 0 && sim.dashTimer <= 0) {
          let dx = 0;
          let dz = 0;
          if (sim.heldKeys.has('KeyA') || sim.heldKeys.has('ArrowLeft')) dx -= 1;
          if (sim.heldKeys.has('KeyD') || sim.heldKeys.has('ArrowRight')) dx += 1;
          if (sim.heldKeys.has('KeyW') || sim.heldKeys.has('ArrowUp')) dz -= 1;
          if (sim.heldKeys.has('KeyS') || sim.heldKeys.has('ArrowDown')) dz += 1;
          if (dx === 0 && dz === 0) dz = -1;
          const len = Math.hypot(dx, dz) || 1;
          sim.dashDirX = dx / len;
          sim.dashDirZ = dz / len;
          sim.dashTimer = GAME_CONFIG.dashDuration;
          sim.dashCooldownTimer = GAME_CONFIG.dashCooldown;
          sim.squashY = 0.72;
          soundSynth.playDashWhoosh();
        }
      }

      sim.heldKeys.add(code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      simRef.current.heldKeys.delete(e.code);
    };

    const onBlur = () => {
      simRef.current.heldKeys.clear();
      simRef.current.pointerTargetX = null;
      simRef.current.pointerTargetZ = null;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [startNewRun, toggleMute, togglePause]);

  // Isolated Three.js Mount & 60fps Pixar Character Game Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      preserveDrawingBuffer: isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialMood = LIGHTING_MOODS[simRef.current.lightingMood];
    scene.background = new THREE.Color(initialMood.bg);
    scene.fog = new THREE.FogExp2(initialMood.fog, 0.021);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      85
    );

    const hemiLight = new THREE.HemisphereLight(initialMood.hemiSky, 0x7a5c44, initialMood.hemiInt);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyInt);
    keyLight.position.set(6, 12, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 32;
      keyLight.shadow.camera.left = -9;
      keyLight.shadow.camera.right = 9;
      keyLight.shadow.camera.top = 9;
      keyLight.shadow.camera.bottom = -9;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const waffleTex = createWaffleTexture(maxAniso);
    const shadowTex = createContactShadowTexture();

    // Sunlit Neelankarai Gelateria Pavilion & Courtyard
    const parlourEnv = createParlourEnvironmentGroup(maxAniso);
    scene.add(parlourEnv);

    // Pixar-Style Gelato Chef Character Rig (swappable variant)
    let chefRig: PixarChefRig = createPixarChefCharacter(
      simRef.current.chefVariant,
      waffleTex,
      shadowTex
    );
    chefRig.group.position.set(0, 0, 0.9);
    chefRig.group.rotation.y = 0;
    scene.add(chefRig.group);

    const rebuildStackVisual = (flavorsList: GelatoFlavor[]) => {
      const anchor = chefRig.stackAnchor;
      while (anchor.children.length > 0) {
        anchor.remove(anchor.children[0]);
      }
      const visible = flavorsList.slice(0, GAME_CONFIG.maxVisibleStackScoops);
      visible.forEach((flv, idx) => {
        const scoop = createScoopGroup(flv, waffleTex.map, false);
        scoop.scale.setScalar(0.46 - idx * 0.02);
        scoop.position.set(
          (idx % 2 === 0 ? 1 : -1) * 0.035,
          idx * 0.22,
          (idx % 3 === 0 ? -0.03 : 0.03)
        );
        anchor.add(scoop);
      });
    };

    // 3 Waiting Pixar Parlour Guests along the counter front line
    const customerStyles: Array<[number, number]> = [
      [BRAND_HEX.pink, BRAND_HEX.cream],
      [BRAND_HEX.pistachio, BRAND_HEX.caramel],
      [BRAND_HEX.caramel, BRAND_HEX.cocoa],
    ];

    const customerStations: CustomerStationState[] = STATION_X_COORDS.map((sx, idx) => {
      const [outfitHex, hatHex] = customerStyles[idx % customerStyles.length];
      const rig = createPixarCustomerCharacter(outfitHex, hatHex, shadowTex);
      rig.group.position.set(sx, 0, -3.15);
      scene.add(rig.group);
      const order = createCustomerOrder(simRef.current.nextOrderId++, idx, 1);
      return {
        stationX: sx,
        rig,
        order,
        happyBounceTimer: 0,
      };
    });

    const syncOrderPlaqueVisual = (station: CustomerStationState) => {
      const anchor = station.rig.orderDisplayAnchor;
      // Children 0, 1, 2 are plaque, border, patienceBarMesh; clear scoop badges beyond index 2
      while (anchor.children.length > 3) {
        anchor.remove(anchor.children[anchor.children.length - 1]);
      }
      const flvs = station.order.flavors;
      const startX = -((flvs.length - 1) * 0.34) / 2;
      flvs.forEach((flv, i) => {
        const mini = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 10),
          new THREE.MeshStandardMaterial({ color: FLAVOR_COLORS[flv], roughness: 0.45 })
        );
        mini.position.set(startX + i * 0.34, -0.06, 0.09);
        anchor.add(mini);
      });
    };

    customerStations.forEach(syncOrderPlaqueVisual);
    setOrdersSnapshot(customerStations.map((c) => ({ ...c.order, flavors: [...c.order.flavors] })));

    // Falling Item Pool (18 entities: scoops, croissant, espresso boost, hazards)
    const flavors: GelatoFlavor[] = ['pistachio', 'pink_berry', 'caramel'];
    const fallingPool: ActiveFallingEntity[] = [];
    const ringGeo = new THREE.RingGeometry(0.32, 0.45, 24);

    for (let i = 0; i < 18; i++) {
      let kind: ItemKind = 'scoop';
      if (i >= 13) kind = 'hazard';
      else if (i === 11 || i === 12) kind = 'espresso';
      else if (i === 9 || i === 10) kind = 'bonus';

      const flavor: GelatoFlavor =
        kind === 'bonus' || kind === 'espresso'
          ? 'cacao_croissant'
          : flavors[i % flavors.length];

      const mesh =
        kind === 'hazard'
          ? createHazardGroup()
          : kind === 'bonus'
          ? createCroissantBonusGroup()
          : kind === 'espresso'
          ? createEspressoBoostGroup()
          : createScoopGroup(flavor, waffleTex.map, true);

      mesh.visible = false;
      scene.add(mesh);

      const telegraphMat = new THREE.MeshBasicMaterial({
        color:
          kind === 'hazard'
            ? 0xd93829
            : kind === 'espresso'
            ? BRAND_HEX.pistachio
            : kind === 'bonus'
            ? BRAND_HEX.caramel
            : FLAVOR_COLORS[flavor],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const telegraphRing = new THREE.Mesh(ringGeo, telegraphMat);
      telegraphRing.rotation.x = -Math.PI / 2;
      telegraphRing.position.y = 0.025;
      telegraphRing.visible = false;
      scene.add(telegraphRing);

      fallingPool.push({
        active: false,
        kind,
        flavor,
        x: 0,
        y: 6,
        z: 0,
        vy: 3.0,
        radius: kind === 'hazard' ? 0.36 : 0.42,
        mesh,
        telegraphRing,
      });
    }

    // Pooled Burst Particles (36 spheres)
    const particleGeo = new THREE.SphereGeometry(0.085, 8, 8);
    const particlePool: PooledParticle[] = [];
    for (let i = 0; i < 36; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: BRAND_HEX.caramel });
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      particlePool.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.5,
        mesh,
      });
    }

    const spawnBurst = (x: number, y: number, z: number, colorHex: number, count = 8) => {
      let spawned = 0;
      for (const p of particlePool) {
        if (!p.active) {
          p.active = true;
          p.x = x;
          p.y = y;
          p.z = z;
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 3.0;
          p.vx = Math.cos(angle) * speed;
          p.vy = 2.2 + Math.random() * 2.8;
          p.vz = Math.sin(angle) * speed;
          p.life = 0;
          p.maxLife = 0.35 + Math.random() * 0.25;
          (p.mesh.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
          p.mesh.position.set(x, y, z);
          p.mesh.visible = true;
          spawned++;
          if (spawned >= count) break;
        }
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    camera.position.set(0, 4.1, 7.2);
    camera.lookAt(0, 1.0, -0.9);
    renderer.render(scene, camera);

    // Pointer/touch steering on marble courtyard floor
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();
    let pointerDown = false;

    const updatePointerTarget = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
        const clamped = clampPlayerPosition(hitPoint.x, hitPoint.z);
        simRef.current.pointerTargetX = clamped.x;
        simRef.current.pointerTargetZ = clamped.z;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (simRef.current.phase !== 'playing') return;
      pointerDown = true;
      updatePointerTarget(e.clientX, e.clientY);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown || simRef.current.phase !== 'playing') return;
      updatePointerTarget(e.clientX, e.clientY);
    };
    const onPointerUp = () => {
      pointerDown = false;
      simRef.current.pointerTargetX = null;
      simRef.current.pointerTargetZ = null;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;
    let titleOrbitAngle = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 4);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 16);
        }
      };
      frameId = window.setTimeout(poll, 4);
    }

    function spawnFallingEntity(difficulty: ReturnType<typeof computeWaveDifficulty>) {
      const roll = Math.random();
      let desiredKind: ItemKind = 'scoop';
      if (roll < difficulty.hazardChance) desiredKind = 'hazard';
      else if (roll < difficulty.hazardChance + difficulty.bonusChance) desiredKind = 'bonus';
      else if (roll < difficulty.hazardChance + difficulty.bonusChance + difficulty.espressoChance)
        desiredKind = 'espresso';

      const slot = fallingPool.find((item) => !item.active && item.kind === desiredKind);
      if (!slot) return;

      slot.active = true;
      slot.x = (Math.random() * 2 - 1) * (GAME_CONFIG.arenaBounds.halfWidth - 0.55);
      slot.z = -1.1 + Math.random() * (GAME_CONFIG.arenaBounds.halfDepth + 0.8);
      slot.y = 4.6;
      slot.vy = (2.25 + Math.random() * 0.85) * difficulty.fallSpeedMultiplier;

      slot.mesh.position.set(slot.x, slot.y, slot.z);
      slot.mesh.visible = true;
      slot.telegraphRing.position.set(slot.x, 0.025, slot.z);
      slot.telegraphRing.scale.setScalar(0.42);
      slot.telegraphRing.visible = true;
    }

    function finishRun(outcome: 'victory' | 'gameover') {
      const sim = simRef.current;
      sim.phase = outcome;
      setPhase(outcome);
      if (outcome === 'victory') soundSynth.playVictoryFanfare();
      setHighScore((prev) => {
        const next = Math.max(prev, sim.score);
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(next));
        } catch {
          // ignore
        }
        return next;
      });
    }

    function tryDeliverMatchingOrder(forceFromButton: boolean) {
      const sim = simRef.current;
      if (sim.mode !== 'order_rush' || sim.stack.length === 0) return false;

      // Sort stations by distance to player
      const ranked = customerStations
        .map((station) => ({
          station,
          dist: Math.hypot(sim.playerX - station.stationX, sim.playerZ - (-2.1)),
          fulfilled: doesStackFulfillOrder(sim.stack, station.order.flavors),
        }))
        .sort((a, b) => a.dist - b.dist);

      for (const candidate of ranked) {
        const closeEnough = forceFromButton
          ? sim.playerZ <= -0.85 || candidate.dist <= 2.3
          : candidate.dist <= 1.25;

        if (candidate.fulfilled && closeEnough) {
          const { totalPoints, nextCombo } = computeServeOrderPoints(
            candidate.station.order,
            sim.combo,
            sim.feverTimer > 0
          );
          sim.score += totalPoints;
          sim.combo = nextCombo;
          sim.ordersServed += 1;
          sim.squashY = 1.28;
          candidate.station.happyBounceTimer = 0.85;

          // Consume matched flavors from stack (keep leftovers)
          const remaining = [...sim.stack];
          for (const req of candidate.station.order.flavors) {
            const idx = remaining.indexOf(req);
            if (idx !== -1) remaining.splice(idx, 1);
          }
          sim.stack = remaining;
          rebuildStackVisual(sim.stack);
          setStackedFlavors([...sim.stack]);

          // Celebrate with confetti particles & bell sound!
          spawnBurst(candidate.station.stationX, 1.4, -2.3, BRAND_HEX.pink, 14);
          spawnBurst(candidate.station.stationX, 1.6, -2.3, BRAND_HEX.caramel, 10);
          soundSynth.playServeBell();
          showBanner(`Order Served! +${totalPoints} pts`);

          // Replace with fresh guest order
          candidate.station.order = createCustomerOrder(
            sim.nextOrderId++,
            candidate.station.order.stationIndex,
            sim.wave
          );
          syncOrderPlaqueVisual(candidate.station);
          setOrdersSnapshot(
            customerStations.map((c) => ({ ...c.order, flavors: [...c.order.flavors] }))
          );
          setScore(sim.score);
          setCombo(sim.combo);
          setOrdersServed(sim.ordersServed);

          if (sim.score >= GAME_CONFIG.victoryScoreOrderRush) {
            finishRun('victory');
          }
          return true;
        }
      }
      return false;
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), isSoftwareGl ? 0.12 : 0.05);
      const sim = simRef.current;

      // Hot-swap Chef Apron Color when changed on Title Screen
      if (sim.chefDirty) {
        sim.chefDirty = false;
        const oldPos = chefRig.group.position.clone();
        const oldRot = chefRig.group.rotation.y;
        scene.remove(chefRig.group);
        chefRig = createPixarChefCharacter(sim.chefVariant, waffleTex, shadowTex);
        chefRig.group.position.copy(oldPos);
        chefRig.group.rotation.y = oldRot;
        scene.add(chefRig.group);
        rebuildStackVisual(sim.stack);
      }

      if (sim.moodDirty) {
        sim.moodDirty = false;
        const mood = LIGHTING_MOODS[sim.lightingMood];
        (scene.background as THREE.Color).setHex(mood.bg);
        if (scene.fog instanceof THREE.FogExp2) scene.fog.color.setHex(mood.fog);
        keyLight.color.setHex(mood.keyColor);
        keyLight.intensity = mood.keyInt;
        hemiLight.color.setHex(mood.hemiSky);
        hemiLight.intensity = mood.hemiInt;
      }

      if (sim.resetRequested) {
        sim.resetRequested = false;
        for (const item of fallingPool) {
          item.active = false;
          item.mesh.visible = false;
          item.telegraphRing.visible = false;
        }
        for (const p of particlePool) {
          p.active = false;
          p.mesh.visible = false;
        }
        sim.stack = [];
        rebuildStackVisual([]);
        customerStations.forEach((st, idx) => {
          st.order = createCustomerOrder(sim.nextOrderId++, idx, 1);
          st.happyBounceTimer = 0;
          syncOrderPlaqueVisual(st);
        });
        setOrdersSnapshot(
          customerStations.map((c) => ({ ...c.order, flavors: [...c.order.flavors] }))
        );
      }

      const isOrderRush = sim.mode === 'order_rush';
      customerStations.forEach((st) => {
        st.rig.orderDisplayAnchor.visible = isOrderRush;
        st.rig.servePadRing.visible = isOrderRush;
      });

      if (sim.hitstopTimer > 0) {
        sim.hitstopTimer -= dt;
      } else if (sim.phase === 'title') {
        titleOrbitAngle += dt * 0.28;
        const r = 7.7;
        camera.position.set(
          Math.sin(titleOrbitAngle) * r,
          4.05 + Math.sin(titleOrbitAngle * 1.3) * 0.25,
          Math.cos(titleOrbitAngle) * r - 0.55
        );
        camera.lookAt(0, 1.0, -0.9);
        chefRig.group.position.set(0, Math.abs(Math.sin(titleOrbitAngle * 3.5)) * 0.1, 0.7);
        chefRig.group.rotation.y = Math.sin(titleOrbitAngle * 1.8) * 0.45;
        chefRig.headGroup.rotation.z = Math.sin(titleOrbitAngle * 3.2) * 0.08;
        customerStations.forEach((st, idx) => {
          st.rig.bodyGroup.position.y = Math.abs(Math.sin(titleOrbitAngle * 3 + idx)) * 0.07;
        });
      } else if (sim.phase === 'playing') {
        sim.elapsed += dt;
        const difficulty = computeWaveDifficulty(sim.elapsed);
        sim.wave = difficulty.wave;

        if (sim.dashCooldownTimer > 0) {
          sim.dashCooldownTimer = Math.max(0, sim.dashCooldownTimer - dt);
        }
        if (sim.feverTimer > 0) {
          sim.feverTimer = Math.max(0, sim.feverTimer - dt);
        }
        if (sim.speedBoostTimer > 0) {
          sim.speedBoostTimer = Math.max(0, sim.speedBoostTimer - dt);
        }

        // Toss unwanted stack [Q]
        if (sim.tossRequested) {
          sim.tossRequested = false;
          if (sim.stack.length > 0) {
            sim.stack = [];
            rebuildStackVisual([]);
            setStackedFlavors([]);
            spawnBurst(sim.playerX, 1.0, sim.playerZ, BRAND_HEX.warmCream, 6);
            soundSynth.playTossClear();
          }
        }

        // Manual serve [E]
        if (sim.serveRequested) {
          sim.serveRequested = false;
          tryDeliverMatchingOrder(true);
        }

        const prevX = sim.playerX;
        const prevZ = sim.playerZ;
        const speedMult = sim.speedBoostTimer > 0 ? 1.42 : 1.0;

        if (sim.dashTimer > 0) {
          sim.dashTimer = Math.max(0, sim.dashTimer - dt);
          sim.playerX += sim.dashDirX * GAME_CONFIG.dashSpeed * dt;
          sim.playerZ += sim.dashDirZ * GAME_CONFIG.dashSpeed * dt;
          if (Math.random() < 0.7) {
            spawnBurst(sim.playerX, 0.25, sim.playerZ, BRAND_HEX.cream, 1);
          }
        } else {
          let inX = 0;
          let inZ = 0;
          if (sim.heldKeys.has('KeyA') || sim.heldKeys.has('ArrowLeft')) inX -= 1;
          if (sim.heldKeys.has('KeyD') || sim.heldKeys.has('ArrowRight')) inX += 1;
          if (sim.heldKeys.has('KeyW') || sim.heldKeys.has('ArrowUp')) inZ -= 1;
          if (sim.heldKeys.has('KeyS') || sim.heldKeys.has('ArrowDown')) inZ += 1;

          if (inX !== 0 || inZ !== 0) {
            const { vx, vz } = computeMovementVector(
              inX,
              inZ,
              GAME_CONFIG.playerMoveSpeed * speedMult
            );
            sim.playerX += vx * dt;
            sim.playerZ += vz * dt;
          } else if (sim.pointerTargetX !== null && sim.pointerTargetZ !== null) {
            const dx = sim.pointerTargetX - sim.playerX;
            const dz = sim.pointerTargetZ - sim.playerZ;
            const dist = Math.hypot(dx, dz);
            if (dist > 0.12) {
              const step = Math.min(dist, GAME_CONFIG.playerMoveSpeed * speedMult * dt);
              sim.playerX += (dx / dist) * step;
              sim.playerZ += (dz / dist) * step;
            }
          }
        }

        const clamped = clampPlayerPosition(sim.playerX, sim.playerZ);
        sim.playerX = clamped.x;
        sim.playerZ = clamped.z;

        const moveDx = sim.playerX - prevX;
        const moveDz = sim.playerZ - prevZ;
        const moveDist = Math.hypot(moveDx, moveDz);
        sim.walkDistance += moveDist;

        // Pixar Chef Gait Sync, Facing Turn & Squash-and-Stretch
        if (moveDist > 0.004) {
          const targetYaw = Math.atan2(moveDx, moveDz);
          let angleDiff = targetYaw - sim.playerYaw;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
          sim.playerYaw += angleDiff * Math.min(1, dt * 12);
        }

        const stride = Math.sin(sim.walkDistance * 5.2);
        const speedNorm = Math.min(1, moveDist / Math.max(0.001, dt * 6));
        chefRig.leftFoot.position.z = 0.04 + stride * 0.14 * speedNorm;
        chefRig.leftFoot.position.y = 0.11 + Math.max(0, stride) * 0.08 * speedNorm;
        chefRig.rightFoot.position.z = 0.04 - stride * 0.14 * speedNorm;
        chefRig.rightFoot.position.y = 0.11 + Math.max(0, -stride) * 0.08 * speedNorm;
        chefRig.bodyPivot.position.y = Math.abs(stride) * 0.055 * speedNorm;
        chefRig.headGroup.rotation.z = stride * 0.05 * speedNorm;
        chefRig.auraRing.visible = sim.feverTimer > 0;
        if (chefRig.auraRing.visible) {
          chefRig.auraRing.rotation.z += dt * 4;
        }

        sim.squashY = THREE.MathUtils.damp(sim.squashY, 1, 14, dt);
        const squashXZ = 1 + (1 - sim.squashY) * 0.4;
        chefRig.group.position.set(sim.playerX, 0, sim.playerZ);
        chefRig.group.rotation.y = sim.playerYaw;
        chefRig.bodyPivot.scale.set(squashXZ, sim.squashY, squashXZ);

        // Update Waiting Pixar Guests & Auto-Serve on Serve Pad
        if (isOrderRush) {
          let ordersChanged = false;
          for (const st of customerStations) {
            if (st.happyBounceTimer > 0) {
              st.happyBounceTimer = Math.max(0, st.happyBounceTimer - dt);
              st.rig.bodyGroup.position.y = Math.abs(Math.sin(st.happyBounceTimer * 16)) * 0.35;
            } else {
              st.rig.bodyGroup.position.y =
                Math.sin(sim.elapsed * 2.5 + st.stationX) * 0.03;
            }

            st.order.patience -= dt * 0.72;
            const pRatio = Math.max(0.02, st.order.patience / st.order.maxPatience);
            st.rig.patienceBarMesh.scale.x = pRatio;
            (st.rig.patienceBarMesh.material as THREE.MeshBasicMaterial).color.setHex(
              pRatio > 0.45 ? BRAND_HEX.pistachio : pRatio > 0.2 ? BRAND_HEX.caramel : 0xd93829
            );

            const fulfilled = doesStackFulfillOrder(sim.stack, st.order.flavors);
            const padMat = st.rig.servePadRing.material as THREE.MeshBasicMaterial;
            padMat.color.setHex(fulfilled ? BRAND_HEX.pistachio : BRAND_HEX.caramel);
            padMat.opacity = fulfilled ? 0.88 : 0.35;
            st.rig.servePadRing.scale.setScalar(
              fulfilled ? 1.0 + Math.sin(sim.elapsed * 7) * 0.08 : 0.9
            );

            if (st.order.patience <= 0) {
              st.order = createCustomerOrder(
                sim.nextOrderId++,
                st.order.stationIndex,
                sim.wave
              );
              syncOrderPlaqueVisual(st);
              ordersChanged = true;
            }
          }
          if (ordersChanged) {
            setOrdersSnapshot(
              customerStations.map((c) => ({ ...c.order, flavors: [...c.order.flavors] }))
            );
          }

          // Auto-serve if player steps onto a green fulfilled Serve Pad
          tryDeliverMatchingOrder(false);
        }

        // Spawn Falling Scoops / Powerups / Hazards
        sim.spawnTimer -= dt;
        if (sim.spawnTimer <= 0) {
          sim.spawnTimer = difficulty.spawnInterval;
          spawnFallingEntity(difficulty);
        }

        // Update Falling Items & Collisions
        const coppaWorldX = sim.playerX + Math.sin(sim.playerYaw) * 0.45;
        const coppaWorldZ = sim.playerZ + Math.cos(sim.playerYaw) * 0.45;

        for (const item of fallingPool) {
          if (!item.active) continue;

          // Croissant Sugar Rush Magnet Pull on scoops
          if (sim.feverTimer > 0 && item.kind === 'scoop') {
            const pull = computeMagnetPull(coppaWorldX, coppaWorldZ, item.x, item.z, 4.6, dt);
            item.x += pull.dx;
            item.z += pull.dz;
          }

          item.y -= item.vy * dt;
          item.mesh.position.set(item.x, item.y, item.z);
          item.mesh.rotation.y += dt * (item.kind === 'hazard' ? 3.8 : 2.1);

          const heightFactor = Math.max(0.25, 1 - item.y / 7.5);
          item.telegraphRing.position.set(item.x, 0.025, item.z);
          item.telegraphRing.scale.setScalar(0.45 + heightFactor * 0.9);

          if (
            resolveCatchCollision(
              coppaWorldX,
              coppaWorldZ,
              GAME_CONFIG.playerCatchRadius,
              item.x,
              item.y,
              item.z,
              item.radius
            )
          ) {
            item.active = false;
            item.mesh.visible = false;
            item.telegraphRing.visible = false;

            if (item.kind === 'hazard') {
              sim.lives = Math.max(0, sim.lives - 1);
              sim.combo = 0;
              sim.hitstopTimer = 0.05;
              sim.trauma = Math.min(1, sim.trauma + 0.75);
              sim.squashY = 0.65;
              spawnBurst(item.x, 0.8, item.z, 0xd93829, 12);
              soundSynth.playHazardHit();

              if (hitFlashRef.current) hitFlashRef.current.style.opacity = '0.52';
              setLives(sim.lives);
              setCombo(0);

              if (sim.lives <= 0) {
                finishRun('gameover');
              }
            } else {
              const { points, nextCombo } = computeCatchOutcome(
                item.kind,
                sim.combo,
                sim.feverTimer > 0
              );
              sim.score += points;
              sim.combo = nextCombo;
              sim.squashY = 1.24;

              if (item.kind === 'bonus') {
                sim.feverTimer = GAME_CONFIG.feverDuration;
                soundSynth.playBonusSparkle();
                spawnBurst(coppaWorldX, 1.0, coppaWorldZ, BRAND_HEX.caramel, 14);
                showBanner('Croissant Sugar Rush! 2x + Magnet');
              } else if (item.kind === 'espresso') {
                sim.speedBoostTimer = 5.0;
                sim.dashCooldownTimer = 0;
                soundSynth.playEspressoBoost();
                spawnBurst(coppaWorldX, 1.0, coppaWorldZ, BRAND_HEX.pistachio, 12);
                showBanner('Espresso Turbo Boost!');
              } else {
                // Scoop caught -> add to Chef's stack!
                if (sim.stack.length < GAME_CONFIG.maxVisibleStackScoops) {
                  sim.stack.push(item.flavor);
                } else {
                  sim.stack.shift();
                  sim.stack.push(item.flavor);
                }
                rebuildStackVisual(sim.stack);
                setStackedFlavors([...sim.stack]);
                soundSynth.playCatchChime(nextCombo);
                spawnBurst(coppaWorldX, 1.0, coppaWorldZ, FLAVOR_COLORS[item.flavor], 8);
              }

              setScore(sim.score);
              setCombo(sim.combo);

              const goal = isOrderRush
                ? GAME_CONFIG.victoryScoreOrderRush
                : GAME_CONFIG.victoryScoreFiesta;
              if (sim.score >= goal) {
                finishRun('victory');
              }
            }
            continue;
          }

          if (item.y <= 0.12) {
            item.active = false;
            item.mesh.visible = false;
            item.telegraphRing.visible = false;
            if (item.kind === 'scoop') {
              sim.combo = 0;
              setCombo(0);
              spawnBurst(item.x, 0.15, item.z, BRAND_HEX.warmCream, 4);
            } else if (item.kind === 'hazard') {
              spawnBurst(item.x, 0.2, item.z, BRAND_HEX.cocoa, 5);
            }
          }
        }

        // Smooth Damped Gameplay Camera Follow + Trauma Shake
        const preset = CAMERA_OFFSETS[sim.cameraPreset];
        _camDesired.set(
          sim.playerX * 0.34 + preset.pos[0],
          preset.pos[1],
          sim.playerZ * 0.22 + preset.pos[2]
        );
        const lerpAlpha = 1 - Math.exp(-7.5 * dt);
        camera.position.lerp(_camDesired, lerpAlpha);

        if (sim.trauma > 0) {
          const shake = sim.trauma * sim.trauma * 0.3;
          camera.position.x += (Math.random() * 2 - 1) * shake;
          camera.position.y += (Math.random() * 2 - 1) * shake;
          sim.trauma = Math.max(0, sim.trauma - dt * 2.2);
        }

        _camLookTarget.set(sim.playerX * 0.42, preset.lookY, sim.playerZ * 0.18 - 0.8);
        camera.lookAt(_camLookTarget);

        // Update Pooled Burst Particles
        for (const p of particlePool) {
          if (!p.active) continue;
          p.life += dt;
          if (p.life >= p.maxLife) {
            p.active = false;
            p.mesh.visible = false;
            continue;
          }
          p.vy -= 9.5 * dt;
          p.x += p.vx * dt;
          p.y = Math.max(0.05, p.y + p.vy * dt);
          p.z += p.vz * dt;
          const s = 1 - p.life / p.maxLife;
          p.mesh.position.set(p.x, p.y, p.z);
          p.mesh.scale.setScalar(s);
        }

        if (dashBarRef.current) {
          const readyRatio = 1 - sim.dashCooldownTimer / GAME_CONFIG.dashCooldown;
          dashBarRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, readyRatio))})`;
        }
        if (hitFlashRef.current) {
          const currentOp = parseFloat(hitFlashRef.current.style.opacity || '0');
          if (currentOp > 0.01) {
            hitFlashRef.current.style.opacity = String(Math.max(0, currentOp - dt * 2.4));
          }
        }

        hudSyncAccum += dt;
        if (hudSyncAccum >= 0.25) {
          hudSyncAccum = 0;
          setTimerSec(Math.floor(sim.elapsed));
          setWave(sim.wave);
          setFeverSec(Math.ceil(sim.feverTimer));
          setSpeedSec(Math.ceil(sim.speedBoostTimer));
          if (isOrderRush) {
            setOrdersSnapshot(
              customerStations.map((c) => ({ ...c.order, flavors: [...c.order.flavors] }))
            );
          }
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      envTex.dispose();
      renderer.dispose();
    };
  }, [showBanner]);

  const targetGoal =
    gameMode === 'order_rush'
      ? GAME_CONFIG.victoryScoreOrderRush
      : GAME_CONFIG.victoryScoreFiesta;
  const progressPercent = Math.min(100, Math.round((score / targetGoal) * 100));

  const readyToServeOrder =
    gameMode === 'order_rush' &&
    ordersSnapshot.some((ord) => doesStackFulfillOrder(stackedFlavors, ord.flavors));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#FDE7CF] select-none">
      {/* Isolated WebGL Mount Container */}
      <div
        ref={mountRef}
        data-testid="cremello-3d-canvas"
        className="w-full h-full touch-none"
      />

      {/* Peripheral Screen Impact Vignette */}
      <div
        ref={hitFlashRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed inset-0 border-[18px] border-[#D93829]/80 transition-opacity duration-75"
      />

      {/* TITLE SCREEN OVERLAY */}
      {phase === 'title' && (
        <div className="pointer-events-none fixed inset-0 flex flex-col justify-between p-5 sm:p-8">
          <div className="flex items-center justify-between">
            <button
              onClick={onExitToSite}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#4B2414] bg-[#FFF3E3]/95 border border-[#D9923B]/50 rounded-full shadow-md hover:bg-[#FFF3E3] transition-colors cursor-pointer"
            >
              <span>← Return to Cremello Parlour</span>
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={toggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="pointer-events-auto w-10 h-10 rounded-full bg-[#4B2414]/90 text-[#FFF3E3] border border-[#D9923B]/60 flex items-center justify-center shadow-md cursor-pointer"
            >
              <AudioIcon muted={muted} />
            </button>
          </div>

          <div className="max-w-md my-auto space-y-5 bg-[#FFF3E3]/95 border-2 border-[#4B2414]/15 p-6 sm:p-8 rounded-3xl shadow-2xl pointer-events-auto">
            <svg
              viewBox="0 0 420 112"
              className="w-full max-w-[330px] h-auto"
              role="img"
              aria-label="Cremello Pixar Gelato Chef 3D"
            >
              <rect x="2" y="2" width="416" height="108" rx="18" fill="#4B2414" />
              <rect x="7" y="7" width="406" height="98" rx="14" fill="none" stroke="#D9923B" strokeWidth="2" />
              <text
                x="210"
                y="52"
                textAnchor="middle"
                fill="#FFF3E3"
                fontFamily="Fraunces, Georgia, serif"
                fontSize="36"
                fontWeight="900"
              >
                GELATO CHEF 3D
              </text>
              <circle cx="52" cy="83" r="4.5" fill="#7A8B4A" />
              <text
                x="210"
                y="88"
                textAnchor="middle"
                fill="#FDE7CF"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11.5"
                fontWeight="800"
                letterSpacing="3.5"
              >
                NEELANKARAI PIXAR PARLOUR
              </text>
              <circle cx="368" cy="83" r="4.5" fill="#E78DA6" />
            </svg>

            <p className="text-xs sm:text-sm text-[#5C4033] leading-relaxed">
              Run Chef Cremello across our marble terrace, stack falling pistachio, berry & caramel scoops, and serve matching orders to happy parlour guests!
            </p>

            {/* Interactive Mode & Chef Apron Picker right on Title */}
            <div className="space-y-3 pt-1">
              <div className="flex gap-2">
                {(
                  [
                    { id: 'order_rush', label: 'Order Rush (3,000)' },
                    { id: 'coppa_fiesta', label: 'Coppa Fiesta (2,500)' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setGameMode(m.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                      gameMode === m.id
                        ? 'bg-[#4B2414] text-[#FFF3E3]'
                        : 'bg-[#FDE7CF] text-[#4B2414] hover:bg-[#E6D2BC]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between bg-[#FFFAF3] px-3.5 py-2 rounded-xl border border-[#E6D2BC]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B5142]">
                  Chef Apron:
                </span>
                <div className="flex items-center gap-2">
                  {(
                    [
                      { id: 'pistachio', color: '#7A8B4A', label: 'Pistachio' },
                      { id: 'berry', color: '#E78DA6', label: 'Berry' },
                      { id: 'caramel', color: '#D9923B', label: 'Caramel' },
                    ] as const
                  ).map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setChefVariant(av.id)}
                      aria-label={`Select ${av.label} Chef Apron`}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 cursor-pointer border ${
                        chefVariant === av.id
                          ? 'border-[#4B2414] bg-[#FDE7CF] text-[#4B2414]'
                          : 'border-transparent text-[#6B5142]'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: av.color }}
                      />
                      <span>{av.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                data-start="true"
                onClick={startNewRun}
                className="px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                Start Gelato Rush
              </button>

              {highScore > 0 && (
                <div className="px-4 py-2 rounded-full bg-[#FDE7CF] border border-[#D9923B]/40 text-xs font-bold text-[#4B2414] tabular-nums">
                  Best: {highScore}
                </div>
              )}
            </div>
          </div>

          <div className="text-center">
            <span className="inline-block px-5 py-2 rounded-full bg-[#4B2414]/90 text-[#FFF3E3] text-[11px] font-bold tracking-[0.14em] uppercase">
              WASD / Arrows Move · Space Dash · E Serve Counter · Q Toss Bowl · Esc Pause
            </span>
          </div>
        </div>
      )}

      {/* ACTIVE PLAYING HUD */}
      {phase !== 'title' && (
        <div className="pointer-events-none fixed inset-0 flex flex-col justify-between p-4 sm:p-5">
          {/* Top Perimeter Clusters */}
          <div className="flex items-start justify-between gap-3">
            {/* Top-Left: Score, Goal Bar, Combo, Stack Tray */}
            <div className="bg-[#4B2414]/95 text-[#FFF3E3] px-4 py-3 rounded-2xl border border-[#D9923B]/60 shadow-lg min-w-[215px]">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9923B]">
                    Score
                  </span>
                  <span
                    data-testid="game-score"
                    className="font-chunky text-2xl sm:text-3xl font-bold tabular-nums leading-none"
                  >
                    {score}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E78DA6]">
                    Combo
                  </span>
                  <span className="font-chunky text-lg font-bold tabular-nums text-[#FFF3E3]">
                    {combo > 0 ? `${combo}x` : '—'}
                  </span>
                </div>
              </div>

              <div className="mt-2 h-1.5 w-full bg-[#37180B] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7A8B4A] transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-2 flex items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#FDE7CF]">
                  Dash [Space]
                </span>
                <div className="flex-1 h-1.5 bg-[#37180B] rounded-full overflow-hidden">
                  <div
                    ref={dashBarRef}
                    className="h-full bg-[#D9923B] origin-left"
                    style={{ transform: 'scaleX(1)' }}
                  />
                </div>
              </div>

              {/* Chef's Current Coppa Scoops + Action Triggers */}
              <div className="mt-2.5 pt-2 border-t border-[#6B3B24] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {stackedFlavors.length === 0 ? (
                    <span className="text-[10px] text-[#FDE7CF]/75">Empty Coppa</span>
                  ) : (
                    stackedFlavors.map((flv, idx) => (
                      <span
                        key={`${flv}-${idx}`}
                        title={FLAVOR_LABELS[flv].name}
                        className="w-3.5 h-3.5 rounded-full border border-[#FFF3E3]"
                        style={{ backgroundColor: FLAVOR_LABELS[flv].hex }}
                      />
                    ))
                  )}
                </div>
                {stackedFlavors.length > 0 && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={triggerTossAction}
                    className="pointer-events-auto text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#37180B] text-[#FDE7CF] hover:text-white cursor-pointer"
                  >
                    Toss [Q]
                  </button>
                )}
              </div>
            </div>

            {/* Top-Center: Wave, Time, & Live Guest Orders Strip */}
            <div className="hidden md:flex flex-col items-center gap-2">
              <div className="flex items-center gap-4 bg-[#FFF3E3]/95 text-[#4B2414] px-5 py-2 rounded-full border border-[#D9923B]/60 shadow-md">
                <div className="text-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-[#7A8B4A] block">
                    Wave
                  </span>
                  <span className="font-chunky text-base font-bold tabular-nums">{wave}</span>
                </div>
                <span className="h-5 w-px bg-[#E6D2BC]" />
                <div className="text-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-[#D9923B] block">
                    Time
                  </span>
                  <span className="font-chunky text-base font-bold tabular-nums">
                    {formatGameTimer(timerSec)}
                  </span>
                </div>
                {gameMode === 'order_rush' && (
                  <>
                    <span className="h-5 w-px bg-[#E6D2BC]" />
                    <div className="text-center">
                      <span className="text-[9px] uppercase tracking-widest font-bold text-[#E78DA6] block">
                        Served
                      </span>
                      <span className="font-chunky text-base font-bold tabular-nums">
                        {ordersServed}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {gameMode === 'order_rush' && ordersSnapshot.length > 0 && (
                <div className="flex items-center gap-2">
                  {ordersSnapshot.map((ord, idx) => {
                    const ready = doesStackFulfillOrder(stackedFlavors, ord.flavors);
                    return (
                      <div
                        key={ord.id}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-sm text-[10px] font-bold ${
                          ready
                            ? 'bg-[#7A8B4A] text-white border-[#FFF3E3]'
                            : 'bg-[#FFF3E3]/95 text-[#4B2414] border-[#E6D2BC]'
                        }`}
                      >
                        <span>G{idx + 1}:</span>
                        {ord.flavors.map((flv, fIdx) => (
                          <span
                            key={`${ord.id}-${fIdx}`}
                            className="w-3 h-3 rounded-full border border-white/80"
                            style={{ backgroundColor: FLAVOR_LABELS[flv].hex }}
                          />
                        ))}
                        {ready && <span className="ml-0.5">✓</span>}
                      </div>
                    );
                  })}

                  {readyToServeOrder && (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={triggerServeAction}
                      className="pointer-events-auto px-3 py-1.5 rounded-full bg-[#D9923B] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md cursor-pointer"
                    >
                      Serve [E]
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Top-Right: Vitality Cones & Utility Controls */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 pointer-events-auto">
                <div
                  aria-label={`Lives remaining: ${lives}`}
                  className="flex items-center gap-1.5 bg-[#FFF3E3]/95 px-3 py-2 rounded-full border border-[#D9923B]/60 shadow-md"
                >
                  {Array.from({ length: GAME_CONFIG.maxLives }).map((_, idx) => (
                    <ConePipIcon key={idx} full={idx < lives} />
                  ))}
                </div>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={toggleMute}
                  aria-label="Mute or unmute sound [M]"
                  className="w-10 h-10 rounded-xl bg-[#4B2414]/95 text-[#FFF3E3] border border-[#D9923B]/60 flex items-center justify-center shadow-md hover:bg-[#37180B] cursor-pointer"
                >
                  <AudioIcon muted={muted} />
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={togglePause}
                  aria-label="Pause game [P]"
                  className="w-10 h-10 rounded-xl bg-[#4B2414]/95 text-[#FFF3E3] border border-[#D9923B]/60 flex items-center justify-center shadow-md hover:bg-[#37180B] cursor-pointer"
                >
                  <PauseIcon paused={phase === 'paused'} />
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={startNewRun}
                  aria-label="Restart game [R]"
                  className="w-10 h-10 rounded-xl bg-[#4B2414]/95 text-[#FFF3E3] border border-[#D9923B]/60 flex items-center justify-center shadow-md hover:bg-[#37180B] cursor-pointer"
                >
                  <RestartIcon />
                </button>
              </div>

              {(feverSec > 0 || speedSec > 0 || statusBanner) && (
                <div className="flex flex-col items-end gap-1">
                  {statusBanner && (
                    <span className="px-3 py-1 rounded-full bg-[#4B2414] text-[#FFF3E3] text-[11px] font-bold shadow-md">
                      {statusBanner}
                    </span>
                  )}
                  {feverSec > 0 && (
                    <span className="px-3 py-1 rounded-full bg-[#D9923B] text-white text-[10px] font-extrabold uppercase tracking-wider tabular-nums shadow-sm">
                      2x Magnet Rush · {feverSec}s
                    </span>
                  )}
                  {speedSec > 0 && (
                    <span className="px-3 py-1 rounded-full bg-[#7A8B4A] text-white text-[10px] font-extrabold uppercase tracking-wider tabular-nums shadow-sm">
                      Espresso Speed · {speedSec}s
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Collapsible Bottom 3D Scene Camera & Lighting Dock */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setDockCollapsed((c) => !c)}
              className="pointer-events-auto mb-1.5 px-4 py-1 rounded-full bg-[#4B2414]/90 text-[#FFF3E3] text-[10px] font-bold uppercase tracking-widest border border-[#D9923B]/50 cursor-pointer"
            >
              {dockCollapsed ? '▴ Show 3D Controls [H]' : '▾ Hide Controls [H]'}
            </button>

            {!dockCollapsed && (
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 bg-[#FFF3E3]/95 border border-[#D9923B]/60 px-4 py-2 rounded-2xl shadow-lg">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5142] mr-1">
                    Camera:
                  </span>
                  {(['arcade', 'parlour', 'overhead'] as CameraPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      tabIndex={-1}
                      onClick={() => setCameraPreset(preset)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-full capitalize cursor-pointer ${
                        cameraPreset === preset
                          ? 'bg-[#4B2414] text-[#FFF3E3]'
                          : 'bg-[#FDE7CF] text-[#4B2414] hover:bg-[#D9923B]/25'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <span className="hidden sm:block h-4 w-px bg-[#E6D2BC]" />

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5142] mr-1">
                    Lighting:
                  </span>
                  {(['golden', 'noon', 'evening'] as LightingMood[]).map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      tabIndex={-1}
                      onClick={() => setLightingMood(mood)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-full capitalize cursor-pointer ${
                        lightingMood === mood
                          ? 'bg-[#D9923B] text-white'
                          : 'bg-[#FDE7CF] text-[#4B2414] hover:bg-[#D9923B]/25'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>

                <span className="hidden sm:block h-4 w-px bg-[#E6D2BC]" />

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={onExitToSite}
                  className="px-3 py-1 text-[11px] font-bold rounded-full bg-[#4B2414]/10 text-[#4B2414] hover:bg-[#4B2414]/20 cursor-pointer"
                >
                  Exit to Website
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PAUSE / VICTORY / GAMEOVER MODAL */}
      {(phase === 'paused' || phase === 'victory' || phase === 'gameover') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4B2414]/65">
          <div className="bg-[#FFF3E3] border-2 border-[#D9923B] rounded-3xl p-8 max-w-md w-full text-center shadow-2xl space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.22em] bg-[#FDE7CF] text-[#4B2414] border border-[#D9923B]/40">
              {phase === 'victory'
                ? 'Maestro Gelataio!'
                : phase === 'gameover'
                ? 'Shift Complete'
                : 'Gelato Break'}
            </span>

            <h2 className="font-chunky text-3xl font-bold text-[#4B2414]">
              {phase === 'victory'
                ? 'Parlour Legend!'
                : phase === 'gameover'
                ? 'Coppa Overloaded!'
                : 'Game Paused'}
            </h2>

            <div className="grid grid-cols-3 gap-3 bg-[#FFFAF3] p-4 rounded-2xl border border-[#E6D2BC]">
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#6B5142]">Score</span>
                <span className="font-chunky text-xl font-bold text-[#4B2414] tabular-nums">
                  {score}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#6B5142]">Best</span>
                <span className="font-chunky text-xl font-bold text-[#D9923B] tabular-nums">
                  {Math.max(score, highScore)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#6B5142]">
                  {gameMode === 'order_rush' ? 'Served' : 'Wave'}
                </span>
                <span className="font-chunky text-xl font-bold text-[#7A8B4A] tabular-nums">
                  {gameMode === 'order_rush' ? ordersServed : wave}
                </span>
              </div>
            </div>

            {score >= 1500 && (
              <div className="bg-[#EFF4E7] border border-[#7A8B4A]/40 rounded-2xl p-3 text-xs text-[#4B2414]">
                Sweet Chef Reward Unlocked! Use code{' '}
                <strong className="text-[#7A8B4A] font-extrabold">PIXARCHEF15</strong> in your bag.
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {phase === 'paused' ? (
                <button
                  onClick={togglePause}
                  className="flex-1 py-3 px-6 text-xs font-extrabold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md cursor-pointer"
                >
                  Resume Rush
                </button>
              ) : (
                <button
                  data-start="true"
                  onClick={startNewRun}
                  className="flex-1 py-3 px-6 text-xs font-extrabold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md cursor-pointer"
                >
                  Play Again
                </button>
              )}

              <button
                onClick={onExitToSite}
                className="flex-1 py-3 px-6 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#FDE7CF] hover:bg-[#E6D2BC] rounded-full cursor-pointer"
              >
                Return to Site
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* Code-authored crisp inline SVG HUD icons */
const ConePipIcon: React.FC<{ full: boolean }> = ({ full }) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <circle
      cx="12"
      cy="8.5"
      r="5.5"
      fill={full ? '#E78DA6' : 'none'}
      stroke="#4B2414"
      strokeWidth="2"
    />
    <path
      d="M7.5 12.5 L12 22 L16.5 12.5 Z"
      fill={full ? '#D9923B' : 'none'}
      stroke="#4B2414"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const AudioIcon: React.FC<{ muted: boolean }> = ({ muted }) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinejoin="round" />
    {muted ? (
      <path d="M22 9l-6 6M16 9l6 6" strokeLinecap="round" />
    ) : (
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
    )}
  </svg>
);

const PauseIcon: React.FC<{ paused: boolean }> = ({ paused }) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    {paused ? (
      <path d="M8 5v14l11-7z" />
    ) : (
      <>
        <rect x="6" y="5" width="4" height="14" rx="1" />
        <rect x="14" y="5" width="4" height="14" rx="1" />
      </>
    )}
  </svg>
);

const RestartIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
