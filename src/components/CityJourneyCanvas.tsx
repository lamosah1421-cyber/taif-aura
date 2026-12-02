import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface CityJourneyCanvasProps {
  /** Normalized journey progress from 0 (at the gate) to 1 (at grand finale) */
  journeyProgressRef: React.MutableRefObject<number>;
}

export const CityJourneyCanvas: React.FC<CityJourneyCanvasProps> = ({
  journeyProgressRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 640;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // -------------------------------------------------------------------------
    // 1. SCENE, CAMERA & RENDERER SETUP
    // -------------------------------------------------------------------------
    const scene = new THREE.Scene();
    const bgDeepViolet = new THREE.Color('#1A1033');
    const bgMidPurple = new THREE.Color('#28164F');
    const bgLighterLavenderTint = new THREE.Color('#341C66');
    scene.background = bgDeepViolet.clone();
    scene.fog = new THREE.FogExp2('#1A1033', isMobile ? 0.016 : 0.013);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.5,
      260
    );

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL context cannot be created
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // WebGL Context safety listeners
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // -------------------------------------------------------------------------
    // 2. BLOOM POST-PROCESSING PASS (Lightweight on mobile)
    // -------------------------------------------------------------------------
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(
        window.innerWidth * (isMobile ? 0.5 : 1),
        window.innerHeight * (isMobile ? 0.5 : 1)
      ),
      isMobile ? 0.65 : 0.95, // strength
      0.55,                   // radius
      0.22                    // threshold
    );
    composer.addPass(bloomPass);

    // -------------------------------------------------------------------------
    // 3. LIGHTING & REFLECTIVE GROUND
    // -------------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight('#B79CFF', 0.85);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight('#F3EEFF', 1.2);
    dirLight.position.set(18, 40, 20);
    scene.add(dirLight);

    // Subtle dark reflective ground plane stretching down the journey
    const groundGeo = new THREE.PlaneGeometry(180, 420, 1, 1);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#1A1033',
      roughness: 0.22,
      metalness: 0.65,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -4, -160);
    scene.add(ground);

    // Glowing pathway center strips
    const pathLineGeo = new THREE.PlaneGeometry(1.4, 360);
    const pathLineMat = new THREE.MeshBasicMaterial({
      color: '#7C4DFF',
      transparent: true,
      opacity: 0.35,
    });
    const pathLine = new THREE.Mesh(pathLineGeo, pathLineMat);
    pathLine.rotation.x = -Math.PI / 2;
    pathLine.position.set(0, -3.95, -160);
    scene.add(pathLine);

    // -------------------------------------------------------------------------
    // 4. CAMERA SPLINE CURVE (CatmullRomCurve3)
    // -------------------------------------------------------------------------
    const cameraCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.5, 16),     // 0.00 — Intro / Pre-Gate
      new THREE.Vector3(0, 1.8, -18),    // 0.12 — Chapter 1: The Gate (about)
      new THREE.Vector3(-2.5, 2.2, -62), // 0.25 — Chapter 2: Neon Boulevard (vision)
      new THREE.Vector3(4.0, 3.0, -108), // 0.40 — Chapter 3: The Ferris Wheel (zones 1-4)
      new THREE.Vector3(-4.0, 2.2, -154),// 0.54 — Chapter 4: The Carousel Garden (zones 5-8)
      new THREE.Vector3(5.5, 5.8, -198), // 0.68 — Chapter 5: The Roller Coaster swoop (zones 9-11)
      new THREE.Vector3(0, 2.5, -246),   // 0.80 — Chapter 6: The Wristband Portal (wristband)
      new THREE.Vector3(0, 14.0, -282),  // 0.90 — Chapter 7: FAQ Panorama (rising above city)
      new THREE.Vector3(0, 10.5, -312),  // 1.00 — Chapter 8: Contact & Grand Finale Fireworks
    ]);

    // -------------------------------------------------------------------------
    // 5. SHARED MATERIALS (Strictly Lavender & Purple Palette)
    // -------------------------------------------------------------------------
    const matNeonAccent = new THREE.MeshBasicMaterial({ color: '#D17BFF' });
    const matVividViolet = new THREE.MeshBasicMaterial({ color: '#7C4DFF' });
    const matLavenderGlow = new THREE.MeshBasicMaterial({ color: '#B79CFF' });
    const matPaleLilac = new THREE.MeshBasicMaterial({ color: '#F3EEFF' });
    const matRoyalStructure = new THREE.MeshStandardMaterial({
      color: '#4B2A8F',
      roughness: 0.35,
      metalness: 0.5,
      emissive: '#1A1033',
    });

    // -------------------------------------------------------------------------
    // SET PIECE 1: THE GATE (Z = -22) + FLOATING LANTERNS
    // -------------------------------------------------------------------------
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, -4, -22);
    scene.add(gateGroup);

    // Concentric glowing portal arches
    [9.5, 8.2, 7.0].forEach((radius, idx) => {
      const archGeo = new THREE.TorusGeometry(
        radius,
        idx === 0 ? 0.22 : 0.12,
        16,
        64,
        Math.PI
      );
      const archMesh = new THREE.Mesh(
        archGeo,
        idx % 2 === 0 ? matNeonAccent : matVividViolet
      );
      archMesh.position.set(0, 2, -idx * 1.6);
      gateGroup.add(archMesh);
    });

    // Floating lanterns around Chapter 1
    const lanterns: { mesh: THREE.Mesh; baseY: number; speed: number; phase: number }[] = [];
    const lanternGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.75, 12);
    const lanternCount = isMobile ? 10 : 20;
    for (let i = 0; i < lanternCount; i++) {
      const lantern = new THREE.Mesh(
        lanternGeo,
        i % 2 === 0 ? matPaleLilac : matNeonAccent
      );
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * (3.5 + Math.random() * 8);
      const y = 0.5 + Math.random() * 9;
      const z = -8 - Math.random() * 30;
      lantern.position.set(x, y, z);
      scene.add(lantern);
      lanterns.push({
        mesh: lantern,
        baseY: y,
        speed: 0.8 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // -------------------------------------------------------------------------
    // SET PIECE 2: NEON BOULEVARD (Z = -50 to -82)
    // -------------------------------------------------------------------------
    const boulevardGroup = new THREE.Group();
    scene.add(boulevardGroup);

    for (let i = 0; i < 6; i++) {
      const zPos = -48 - i * 6.2;
      // Overhead string light catenary curve
      const stringArchGeo = new THREE.TorusGeometry(10, 0.06, 8, 40, Math.PI);
      const stringArch = new THREE.Mesh(
        stringArchGeo,
        i % 2 === 0 ? matLavenderGlow : matNeonAccent
      );
      stringArch.position.set(0, -1, zPos);
      boulevardGroup.add(stringArch);

      // Neon sign frames flanking the boulevard
      const signFrameGeo = new THREE.BoxGeometry(0.2, 4.2, 2.4);
      const leftSign = new THREE.Mesh(
        signFrameGeo,
        i % 2 === 0 ? matNeonAccent : matVividViolet
      );
      leftSign.position.set(-8.5, 0.5, zPos);
      boulevardGroup.add(leftSign);

      const rightSign = new THREE.Mesh(
        signFrameGeo,
        i % 2 === 0 ? matVividViolet : matLavenderGlow
      );
      rightSign.position.set(8.5, 0.5, zPos);
      boulevardGroup.add(rightSign);
    }

    // -------------------------------------------------------------------------
    // SET PIECE 3: THE FERRIS WHEEL (Z = -118)
    // -------------------------------------------------------------------------
    const ferrisGroup = new THREE.Group();
    ferrisGroup.position.set(-11, 10, -118);
    ferrisGroup.rotation.y = 0.32;
    scene.add(ferrisGroup);

    const wheelRotatingGroup = new THREE.Group();
    ferrisGroup.add(wheelRotatingGroup);
    const wheelRadius = 13.5;

    // --- Subtle procedural environment map (purple dome + soft boxes), Ferris-only ---
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const domeGeo = new THREE.SphereGeometry(20, 24, 12);
    {
      const cTop = new THREE.Color('#B79CFF');
      const cMid = new THREE.Color('#4B2A8F');
      const cLow = new THREE.Color('#1A1033');
      const p = domeGeo.getAttribute('position');
      const cols: number[] = [];
      const tmp = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) / 20;
        tmp.copy(cMid).lerp(y > 0 ? cTop : cLow, Math.abs(y));
        cols.push(tmp.r, tmp.g, tmp.b);
      }
      domeGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    }
    envScene.add(
      new THREE.Mesh(
        domeGeo,
        new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })
      )
    );
    const softBoxGeo = new THREE.PlaneGeometry(9, 5);
    [
      { c: '#F3EEFF', k: 4, p: [10, 12, 8] },
      { c: '#D17BFF', k: 3, p: [-13, 5, -6] },
      { c: '#DCCEFF', k: 2, p: [0, 15, -12] },
    ].forEach(({ c, k, p }) => {
      const m = new THREE.Mesh(
        softBoxGeo,
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })
      );
      m.position.set(p[0], p[1], p[2]);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    });
    const ferrisEnvRT = pmrem.fromScene(envScene, 0.04);
    const ferrisEnv = ferrisEnvRT.texture;
    domeGeo.dispose();
    softBoxGeo.dispose();
    pmrem.dispose();

    // --- Physical materials ---
    const matFerrisMetal = new THREE.MeshPhysicalMaterial({
      color: '#B79CFF',
      metalness: 0.9,
      roughness: 0.25,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      emissive: '#2A1660',
      emissiveIntensity: 0.35,
      envMap: ferrisEnv,
      envMapIntensity: 1.2,
    });
    const matFerrisDark = new THREE.MeshPhysicalMaterial({
      color: '#5A36B0',
      metalness: 0.9,
      roughness: 0.3,
      clearcoat: 0.5,
      clearcoatRoughness: 0.25,
      emissive: '#1A1033',
      emissiveIntensity: 0.5,
      envMap: ferrisEnv,
      envMapIntensity: 1.1,
    });
    const matFerrisGlass = new THREE.MeshPhysicalMaterial({
      color: '#DCCEFF',
      metalness: 0,
      roughness: 0.08,
      transmission: isMobile ? 0 : 0.55, // transmission = extra render pass; desktop only
      thickness: 0.5,
      ior: 1.35,
      transparent: isMobile,
      opacity: isMobile ? 0.5 : 1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMap: ferrisEnv,
      envMapIntensity: 1.5,
    });
    const matFerrisGlow = new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false });
    const matFerrisBulb = new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false });
    const bulbBase = 1;

    // Shared helpers
    const dummy = new THREE.Object3D();
    const Y_AXIS = new THREE.Vector3(0, 1, 0);
    const tubeGeo = new THREE.CylinderGeometry(1, 1, 1, 10);
    const jointGeo = new THREE.SphereGeometry(1, 12, 8);
    const addTube = (
      parent: THREE.Object3D,
      a: THREE.Vector3,
      b: THREE.Vector3,
      r: number,
      mat: THREE.Material,
      caps = false
    ) => {
      const dir = b.clone().sub(a);
      const len = dir.length();
      const m = new THREE.Mesh(tubeGeo, mat);
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(Y_AXIS, dir.normalize());
      m.scale.set(r, len, r);
      parent.add(m);
      if (caps) {
        [a, b].forEach((pt) => {
          const j = new THREE.Mesh(jointGeo, mat);
          j.position.copy(pt);
          j.scale.setScalar(r * 1.18);
          parent.add(j);
        });
      }
    };

    // --- Rim: twin tube rings (front/back) + inner rings + cross-struts ---
    const rimZ = 0.55;
    const outerRimGeo = new THREE.TorusGeometry(wheelRadius, 0.2, 14, 72);
    const innerRimGeo = new THREE.TorusGeometry(wheelRadius * 0.78, 0.11, 10, 56);
    [-rimZ, rimZ].forEach((z) => {
      const o = new THREE.Mesh(outerRimGeo, matFerrisMetal);
      o.position.z = z;
      wheelRotatingGroup.add(o);
      const i = new THREE.Mesh(innerRimGeo, matFerrisDark);
      i.position.z = z;
      wheelRotatingGroup.add(i);
    });

    const strutCount = 36;
    const strutGeo = new THREE.CylinderGeometry(0.08, 0.08, rimZ * 2, 8);
    strutGeo.rotateX(Math.PI / 2);
    const struts = new THREE.InstancedMesh(strutGeo, matFerrisMetal, strutCount * 2);
    for (let i = 0; i < strutCount; i++) {
      const a = (i / strutCount) * Math.PI * 2;
      [wheelRadius, wheelRadius * 0.78].forEach((r, k) => {
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        struts.setMatrixAt(i * 2 + k, dummy.matrix);
      });
    }
    wheelRotatingGroup.add(struts);

    // --- Hub: bevelled lathe + flanges + glowing caps; double-plane instanced spokes ---
    const hubProfile = [
      [0, -0.85], [1.05, -0.85], [1.45, -0.6], [1.6, 0], [1.45, 0.6], [1.05, 0.85], [0, 0.85],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const hubGeo = new THREE.LatheGeometry(hubProfile, 28);
    hubGeo.rotateX(Math.PI / 2);
    wheelRotatingGroup.add(new THREE.Mesh(hubGeo, matFerrisMetal));
    const flangeGeo = new THREE.TorusGeometry(1.15, 0.1, 8, 28);
    [-1.0, 1.0].forEach((z) => {
      const f = new THREE.Mesh(flangeGeo, matFerrisDark);
      f.position.z = z;
      wheelRotatingGroup.add(f);
    });
    const hubCapGeo = new THREE.SphereGeometry(0.5, 14, 10);
    const hubCap = new THREE.InstancedMesh(hubCapGeo, matFerrisGlow, 2);
    [-1.0, 1.0].forEach((z, i) => {
      dummy.position.set(0, 0, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 0.5);
      dummy.updateMatrix();
      hubCap.setMatrixAt(i, dummy.matrix);
      hubCap.setColorAt(i, new THREE.Color('#D17BFF').multiplyScalar(1.4));
    });
    wheelRotatingGroup.add(hubCap);

    const spokeCount = 12;
    const spokeStart = 1.3;
    const spokeLen = wheelRadius - spokeStart;
    const spokes = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.07, 0.07, 1, 8),
      matFerrisMetal,
      spokeCount * 2
    );
    for (let i = 0; i < spokeCount; i++) {
      const a = (i / spokeCount) * Math.PI * 2;
      const mid = spokeStart + spokeLen / 2;
      [-rimZ, rimZ].forEach((z, k) => {
        dummy.position.set(Math.cos(a) * mid, Math.sin(a) * mid, z);
        dummy.rotation.set(0, 0, a - Math.PI / 2);
        dummy.scale.set(1, spokeLen, 1);
        dummy.updateMatrix();
        spokes.setMatrixAt(i * 2 + k, dummy.matrix);
      });
    }
    wheelRotatingGroup.add(spokes);

    // --- Gondolas (same 12 positions as before): glass pod + glowing core + ring + pin ---
    const cabinCount = 12;
    const glassPods = new THREE.InstancedMesh(new THREE.SphereGeometry(0.75, 20, 16), matFerrisGlass, cabinCount);
    const podCores = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 12, 10), matFerrisGlow, cabinCount);
    const podRings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.77, 0.06, 8, 28), matFerrisMetal, cabinCount);
    const podPinGeo = new THREE.CylinderGeometry(0.07, 0.07, rimZ * 2 + 0.6, 8);
    podPinGeo.rotateX(Math.PI / 2);
    const podPins = new THREE.InstancedMesh(podPinGeo, matFerrisDark, cabinCount);
    const tintA = new THREE.Color('#F3EEFF');
    const tintB = new THREE.Color('#D17BFF');
    for (let i = 0; i < cabinCount; i++) {
      const a = (i / cabinCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * wheelRadius, Math.sin(a) * wheelRadius, 0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      glassPods.setMatrixAt(i, dummy.matrix);
      podCores.setMatrixAt(i, dummy.matrix);
      podRings.setMatrixAt(i, dummy.matrix);
      podPins.setMatrixAt(i, dummy.matrix);
      const tint = i % 2 === 0 ? tintA : tintB;
      glassPods.setColorAt(i, tint);
      podCores.setColorAt(i, tint.clone().multiplyScalar(1.5));
    }
    wheelRotatingGroup.add(glassPods, podCores, podRings, podPins);

    // --- Rim light bulbs (instanced, softly glowing) ---
    const bulbCount = isMobile ? 36 : 60;
    const bulbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13, 1), matFerrisBulb, bulbCount);
    for (let i = 0; i < bulbCount; i++) {
      const a = (i / bulbCount) * Math.PI * 2;
      dummy.position.set(
        Math.cos(a) * (wheelRadius + 0.28),
        Math.sin(a) * (wheelRadius + 0.28),
        i % 2 === 0 ? -rimZ : rimZ
      );
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bulbs.setMatrixAt(i, dummy.matrix);
      bulbs.setColorAt(i, (i % 3 === 0 ? tintA : tintB).clone().multiplyScalar(1.6));
    }
    wheelRotatingGroup.add(bulbs);

    // --- Support structure: two A-frames with cross-bracing, axle, bevelled feet ---
    const legZs = [-1.7, 1.7];
    const footX = 6.2;
    const groundY = -14;
    const legXAt = (y: number) => (footX * -y) / -groundY; // x offset of a leg at height y
    legZs.forEach((z) => {
      const apex = new THREE.Vector3(0, -0.2, z);
      [-1, 1].forEach((s) => {
        addTube(ferrisGroup, new THREE.Vector3(s * footX, groundY + 0.3, z), apex, 0.34, matFerrisDark, true);
        const plinth = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.5, 2.4, 3, 0.15), matFerrisMetal);
        plinth.position.set(s * footX, groundY + 0.25, z);
        ferrisGroup.add(plinth);
      });
      const levels = [-4.8, -9.4];
      levels.forEach((y) => {
        const x = legXAt(y);
        addTube(ferrisGroup, new THREE.Vector3(-x, y, z), new THREE.Vector3(x, y, z), 0.14, matFerrisMetal, true);
      });
      const x1 = legXAt(levels[0]);
      const x2 = legXAt(levels[1]);
      addTube(ferrisGroup, new THREE.Vector3(-x1, levels[0], z), new THREE.Vector3(x2, levels[1], z), 0.1, matFerrisMetal);
      addTube(ferrisGroup, new THREE.Vector3(x1, levels[0], z), new THREE.Vector3(-x2, levels[1], z), 0.1, matFerrisMetal);
    });
    // Side-to-side bracing and axle
    [-1, 1].forEach((s) => {
      [-4.8, -9.4].forEach((y) => {
        const x = s * legXAt(y);
        addTube(ferrisGroup, new THREE.Vector3(x, y, legZs[0]), new THREE.Vector3(x, y, legZs[1]), 0.12, matFerrisMetal, true);
      });
      addTube(ferrisGroup, new THREE.Vector3(s * footX, groundY + 0.3, legZs[0]), new THREE.Vector3(s * footX, groundY + 0.3, legZs[1]), 0.14, matFerrisDark);
    });
    addTube(ferrisGroup, new THREE.Vector3(0, 0, -2.1), new THREE.Vector3(0, 0, 2.1), 0.38, matFerrisMetal, true);

    // Soft contact shadow under the structure (tiny canvas gradient, no shadow maps)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = shadowCanvas.height = 64;
    {
      const sctx = shadowCanvas.getContext('2d');
      if (sctx) {
        const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, 'rgba(8,3,24,0.6)');
        g.addColorStop(1, 'rgba(8,3,24,0)');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 64, 64);
      }
    }
    const ferrisShadowTex = new THREE.CanvasTexture(shadowCanvas);
    const ferrisShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 9),
      new THREE.MeshBasicMaterial({ map: ferrisShadowTex, transparent: true, depthWrite: false })
    );
    ferrisShadow.rotation.x = -Math.PI / 2;
    ferrisShadow.position.set(0, groundY + 0.05, 0);
    ferrisGroup.add(ferrisShadow);

    // -------------------------------------------------------------------------
    // SET PIECE 4: THE CAROUSEL GARDEN (Z = -162)
    // -------------------------------------------------------------------------
    const carouselGroup = new THREE.Group();
    carouselGroup.position.set(9.5, -3.8, -162);
    scene.add(carouselGroup);

    const carouselSpinGroup = new THREE.Group();
    carouselGroup.add(carouselSpinGroup);

    // Base platform
    const basePlatform = new THREE.Mesh(
      new THREE.CylinderGeometry(7.5, 8.0, 0.8, 32),
      matRoyalStructure
    );
    basePlatform.position.y = 0.4;
    carouselSpinGroup.add(basePlatform);

    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(7.8, 0.14, 12, 48),
      matNeonAccent
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.85;
    carouselSpinGroup.add(baseRing);

    // Canopy roof
    const canopyMesh = new THREE.Mesh(
      new THREE.ConeGeometry(8.2, 3.8, 32),
      matRoyalStructure
    );
    canopyMesh.position.y = 7.6;
    carouselSpinGroup.add(canopyMesh);

    const canopyRing = new THREE.Mesh(
      new THREE.TorusGeometry(8.0, 0.16, 12, 48),
      matPaleLilac
    );
    canopyRing.rotation.x = Math.PI / 2;
    canopyRing.position.y = 5.7;
    carouselSpinGroup.add(canopyRing);

    // Carousel poles & bobbing glowing mounts
    const carouselMounts: { mesh: THREE.Mesh; phase: number }[] = [];
    const poleCount = 8;
    for (let i = 0; i < poleCount; i++) {
      const angle = (i / poleCount) * Math.PI * 2;
      const px = Math.cos(angle) * 5.8;
      const pz = Math.sin(angle) * 5.8;

      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 5.0, 8),
        matLavenderGlow
      );
      pole.position.set(px, 3.3, pz);
      carouselSpinGroup.add(pole);

      const mount = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 1),
        i % 2 === 0 ? matNeonAccent : matPaleLilac
      );
      mount.position.set(px, 2.8, pz);
      carouselSpinGroup.add(mount);
      carouselMounts.push({ mesh: mount, phase: i * 0.8 });
    }

    // Reflective lake disc beside the carousel
    const lakeDisc = new THREE.Mesh(
      new THREE.CircleGeometry(14, 36),
      new THREE.MeshBasicMaterial({
        color: '#4B2A8F',
        transparent: true,
        opacity: 0.35,
      })
    );
    lakeDisc.rotation.x = -Math.PI / 2;
    lakeDisc.position.set(0, 0.05, 0);
    carouselGroup.add(lakeDisc);

    // -------------------------------------------------------------------------
    // SET PIECE 5: THE ROLLER COASTER (Z = -182 to -228)
    // -------------------------------------------------------------------------
    const coasterCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18, -2, -180),
      new THREE.Vector3(-8, 12, -192),
      new THREE.Vector3(6, 15, -202),
      new THREE.Vector3(14, 3, -212),
      new THREE.Vector3(-4, 11, -222),
      new THREE.Vector3(-16, -2, -234),
    ]);

    const coasterTubeGeo = new THREE.TubeGeometry(
      coasterCurve,
      isMobile ? 48 : 80,
      0.26,
      8,
      false
    );
    const coasterRail = new THREE.Mesh(coasterTubeGeo, matNeonAccent);
    scene.add(coasterRail);

    const coasterSecondaryGeo = new THREE.TubeGeometry(
      coasterCurve,
      isMobile ? 48 : 80,
      0.1,
      6,
      false
    );
    const coasterSecondary = new THREE.Mesh(coasterSecondaryGeo, matVividViolet);
    coasterSecondary.position.y = -0.45;
    scene.add(coasterSecondary);

    // Moving glowing coaster train orb
    const coasterTrain = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 16, 16),
      matPaleLilac
    );
    scene.add(coasterTrain);

    // -------------------------------------------------------------------------
    // SET PIECE 6: THE WRISTBAND PORTAL & 3D SMART WRISTBAND (Z = -246 to -262)
    // -------------------------------------------------------------------------
    const spiralTunnelGroup = new THREE.Group();
    scene.add(spiralTunnelGroup);

    const tunnelRingsCount = isMobile ? 12 : 20;
    for (let i = 0; i < tunnelRingsCount; i++) {
      const ringGeo = new THREE.TorusGeometry(6.5 - (i % 3) * 0.4, 0.07, 10, 36);
      const ringMesh = new THREE.Mesh(
        ringGeo,
        i % 2 === 0 ? matLavenderGlow : matVividViolet
      );
      ringMesh.position.set(0, 2.5, -234 - i * 1.4);
      ringMesh.rotation.z = i * 0.25;
      spiralTunnelGroup.add(ringMesh);
    }

    // Floating 3D Smart Wristband at Z = -256
    const wristbandGroup = new THREE.Group();
    wristbandGroup.position.set(0, 2.5, -256);
    scene.add(wristbandGroup);

    const bandStrap = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.42, 24, 64),
      new THREE.MeshStandardMaterial({
        color: '#4B2A8F',
        roughness: 0.25,
        metalness: 0.7,
        emissive: '#1A1033',
      })
    );
    bandStrap.rotation.x = Math.PI / 3;
    wristbandGroup.add(bandStrap);

    // Glowing NFC smart module face on the wristband
    const nfcFace = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.35, 2.1),
      matNeonAccent
    );
    nfcFace.position.set(0, 1.35, 1.9);
    nfcFace.rotation.x = Math.PI / 3;
    wristbandGroup.add(nfcFace);

    const nfcInnerCore = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.55, 32),
      matPaleLilac
    );
    nfcInnerCore.position.set(0, 1.48, 2.02);
    nfcInnerCore.rotation.x = -Math.PI / 6;
    wristbandGroup.add(nfcInnerCore);

    // Holographic pulse rings around the wristband
    const holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.05, 12, 48),
      matNeonAccent
    );
    wristbandGroup.add(holoRing1);

    const holoRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.04, 12, 48),
      matLavenderGlow
    );
    holoRing2.rotation.y = Math.PI / 4;
    wristbandGroup.add(holoRing2);

    // -------------------------------------------------------------------------
    // SET PIECE 7 & 8: SKYLINE BEAMS & GRAND FINALE FIREWORKS (Z = -290 to -335)
    // -------------------------------------------------------------------------
    const beamGeo = new THREE.CylinderGeometry(0.15, 0.8, 45, 12, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#B79CFF',
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 8; i++) {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set((i - 3.5) * 9, 16, -295 - (i % 3) * 8);
      beam.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.12;
      scene.add(beam);
    }

    // Fireworks Particle Bursts (strictly Lavender, Vivid Violet, Accent Glow, Pale Lilac)
    interface FireworkBurst {
      points: THREE.Points;
      velocities: Float32Array;
      origin: THREE.Vector3;
      age: number;
      lifespan: number;
    }

    const fireworks: FireworkBurst[] = [];
    const fireworkColors = [
      new THREE.Color('#D17BFF'),
      new THREE.Color('#7C4DFF'),
      new THREE.Color('#B79CFF'),
      new THREE.Color('#F3EEFF'),
    ];

    const createFirework = (origin: THREE.Vector3, delayAge: number) => {
      const count = isMobile ? 45 : 85;
      const positions = new Float32Array(count * 3);
      const velocities = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const baseColor =
        fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = origin.x;
        positions[i * 3 + 1] = origin.y;
        positions[i * 3 + 2] = origin.z;

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 4 + Math.random() * 7;

        velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
        velocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
        velocities[i * 3 + 2] = Math.cos(phi) * speed;

        colors[i * 3] = baseColor.r;
        colors[i * 3 + 1] = baseColor.g;
        colors[i * 3 + 2] = baseColor.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const mat = new THREE.PointsMaterial({
        size: isMobile ? 0.55 : 0.45,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      fireworks.push({
        points,
        velocities,
        origin: origin.clone(),
        age: delayAge,
        lifespan: 2.6,
      });
    };

    createFirework(new THREE.Vector3(-12, 19, -328), 0);
    createFirework(new THREE.Vector3(11, 22, -334), 0.8);
    createFirework(new THREE.Vector3(0, 24, -338), 1.6);

    // -------------------------------------------------------------------------
    // 6. GLOBAL STARFIELD & FLOATING FIREFLIES
    // -------------------------------------------------------------------------
    const particleCount = isMobile ? 350 : 800;
    const starPositions = new Float32Array(particleCount * 3);
    const starColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 110;
      starPositions[i * 3 + 1] = -2 + Math.random() * 42;
      starPositions[i * 3 + 2] = 20 - Math.random() * 370;

      const c = fireworkColors[i % fireworkColors.length];
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3)
    );
    starsGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.35 : 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });
    const starField = new THREE.Points(starsGeo, starsMat);
    scene.add(starField);

    // -------------------------------------------------------------------------
    // 7. MOUSE SWAY & ANIMATION LOOP
    // -------------------------------------------------------------------------
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let smoothT = journeyProgressRef.current;
    let lastTime = performance.now();
    let rafId: number;

    const tempCamPos = new THREE.Vector3();
    const tempLookAt = new THREE.Vector3();
    const tempTangent = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);

      // Pause rendering when browser tab is hidden
      if (document.visibilityState === 'hidden') {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = now * 0.001;

      // Smooth camera progress interpolation along CatmullRomCurve3
      const targetT = Math.min(1, Math.max(0, journeyProgressRef.current));
      smoothT += (targetT - smoothT) * (prefersReducedMotion ? 0.25 : 0.08);

      cameraCurve.getPointAt(smoothT, tempCamPos);
      const lookAheadT = Math.min(1, smoothT + 0.035);
      cameraCurve.getPointAt(lookAheadT, tempLookAt);
      cameraCurve.getTangentAt(smoothT, tempTangent);

      // Subtle mouse sway
      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      camera.position.set(
        tempCamPos.x + currentMouseX * 1.1,
        tempCamPos.y - currentMouseY * 0.65,
        tempCamPos.z
      );

      camera.lookAt(
        tempLookAt.x + currentMouseX * 1.8,
        tempLookAt.y - currentMouseY * 1.1,
        tempLookAt.z
      );

      // Gentle banking when gliding along curved sections
      if (!prefersReducedMotion) {
        camera.rotation.z += -tempTangent.x * 0.14 - currentMouseX * 0.03;
      }

      // Shift atmosphere color subtly from deep violet to lighter royal lavender and back
      if (smoothT < 0.5) {
        scene.background = bgDeepViolet
          .clone()
          .lerp(bgMidPurple, smoothT * 2);
      } else {
        scene.background = bgMidPurple
          .clone()
          .lerp(bgLighterLavenderTint, (smoothT - 0.5) * 2);
      }
      if (scene.fog instanceof THREE.FogExp2 && scene.background instanceof THREE.Color) {
        scene.fog.color.copy(scene.background);
      }

      // Animate 3D Set Pieces
      if (!prefersReducedMotion) {
        // 1. Floating lanterns
        for (const l of lanterns) {
          l.mesh.position.y =
            l.baseY + Math.sin(elapsed * l.speed + l.phase) * 0.55;
        }

        // 2. Giant Ferris Wheel rotation
        wheelRotatingGroup.rotation.z = elapsed * 0.22;
        const bulbPulse = bulbBase * (0.85 + 0.15 * Math.sin(elapsed * 2.4));
        matFerrisBulb.color.setScalar(bulbPulse);

        // 3. Carousel rotation & mounts bobbing
        carouselSpinGroup.rotation.y = elapsed * 0.45;
        for (const m of carouselMounts) {
          m.mesh.position.y = 2.8 + Math.sin(elapsed * 2.2 + m.phase) * 0.45;
          m.mesh.rotation.y = elapsed * 0.9;
        }

        // 4. Roller Coaster train gliding along track
        const coasterT = (elapsed * 0.18) % 1;
        coasterCurve.getPointAt(coasterT, coasterTrain.position);

        // 5. Smart Wristband tilts with mouse & floats
        wristbandGroup.rotation.y = elapsed * 0.5 + currentMouseX * 0.65;
        wristbandGroup.rotation.x = currentMouseY * 0.45;
        holoRing1.rotation.x = elapsed * 0.8;
        holoRing2.rotation.z = -elapsed * 0.6;

        // 6. Grand Finale Fireworks bursts
        for (const fw of fireworks) {
          fw.age += dt;
          if (fw.age > fw.lifespan) {
            fw.age = 0;
          }
          const posAttr = fw.points.geometry.getAttribute(
            'position'
          ) as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          const count = arr.length / 3;
          const progress = fw.age / fw.lifespan;

          for (let i = 0; i < count; i++) {
            arr[i * 3] = fw.origin.x + fw.velocities[i * 3] * fw.age;
            arr[i * 3 + 1] =
              fw.origin.y +
              fw.velocities[i * 3 + 1] * fw.age -
              1.8 * fw.age * fw.age;
            arr[i * 3 + 2] = fw.origin.z + fw.velocities[i * 3 + 2] * fw.age;
          }
          posAttr.needsUpdate = true;
          (fw.points.material as THREE.PointsMaterial).opacity = Math.max(
            0,
            1 - progress
          );
        }
      }

      composer.render();
    };

    rafId = requestAnimationFrame(animate);

    // -------------------------------------------------------------------------
    // 8. RESIZE HANDLER & CLEANUP
    // -------------------------------------------------------------------------
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );
      ferrisEnvRT.dispose();
      ferrisShadowTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [journeyProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-screen pointer-events-none overflow-hidden"
    />
  );
};
