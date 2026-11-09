import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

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
    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(wheelRadius, 0.22, 16, 64),
      matNeonAccent
    );
    wheelRotatingGroup.add(outerRim);

    const innerRim = new THREE.Mesh(
      new THREE.TorusGeometry(wheelRadius * 0.78, 0.12, 12, 48),
      matVividViolet
    );
    wheelRotatingGroup.add(innerRim);

    const hubMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 1.2, 24),
      matPaleLilac
    );
    hubMesh.rotation.x = Math.PI / 2;
    wheelRotatingGroup.add(hubMesh);

    const cabinCount = 12;
    for (let i = 0; i < cabinCount; i++) {
      const angle = (i / cabinCount) * Math.PI * 2;
      // Spoke
      const spokeGeo = new THREE.CylinderGeometry(0.06, 0.06, wheelRadius, 8);
      const spoke = new THREE.Mesh(spokeGeo, matLavenderGlow);
      spoke.position.set(
        Math.cos(angle) * (wheelRadius / 2),
        Math.sin(angle) * (wheelRadius / 2),
        0
      );
      spoke.rotation.z = angle - Math.PI / 2;
      wheelRotatingGroup.add(spoke);

      // Glowing Cabin
      const cabin = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 16, 16),
        i % 2 === 0 ? matPaleLilac : matNeonAccent
      );
      cabin.position.set(
        Math.cos(angle) * wheelRadius,
        Math.sin(angle) * wheelRadius,
        0
      );
      wheelRotatingGroup.add(cabin);
    }

    // Support legs for Ferris Wheel
    const legGeo = new THREE.CylinderGeometry(0.28, 0.45, 16, 12);
    const leftLeg = new THREE.Mesh(legGeo, matRoyalStructure);
    leftLeg.position.set(-4, -7, 1.2);
    leftLeg.rotation.z = -0.25;
    ferrisGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, matRoyalStructure);
    rightLeg.position.set(4, -7, -1.2);
    rightLeg.rotation.z = 0.25;
    ferrisGroup.add(rightLeg);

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
