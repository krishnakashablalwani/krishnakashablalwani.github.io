import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface CharacterSceneProps {
  modelUrl?: string | null;
  flipModel?: boolean;
  onModelClick?: () => void;
  onScrollStageChange?: (stageIndex: number) => void;
  onModelStatusChange?: (status: 'loading' | 'glb-ready' | 'fallback-rig') => void;
}

const KEYFRAMES = [
  { p: 0.0, yaw: 0, camX: 0, camYOffset: 0.14, dist: 4.25 },
  { p: 0.22, yaw: -0.45, camX: -0.14, camYOffset: 0.16, dist: 4.15 },
  { p: 0.48, yaw: 0.55, camX: 0.12, camYOffset: 0.14, dist: 4.35 },
  { p: 0.74, yaw: Math.PI * 1.05, camX: -0.08, camYOffset: 0.18, dist: 4.45 },
  { p: 1.0, yaw: Math.PI * 2, camX: 0, camYOffset: 0.14, dist: 4.25 },
];

function sampleChoreography(p: number) {
  const clamped = THREE.MathUtils.clamp(p, 0, 1);
  let i = 0;
  while (i < KEYFRAMES.length - 2 && clamped > KEYFRAMES[i + 1].p) {
    i++;
  }
  const a = KEYFRAMES[i];
  const b = KEYFRAMES[i + 1];
  const span = Math.max(0.0001, b.p - a.p);
  const t = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1);

  return {
    yaw: THREE.MathUtils.lerp(a.yaw, b.yaw, t),
    camX: THREE.MathUtils.lerp(a.camX, b.camX, t),
    camYOffset: THREE.MathUtils.lerp(a.camYOffset, b.camYOffset, t),
    dist: THREE.MathUtils.lerp(a.dist, b.dist, t),
    fullFactor: THREE.MathUtils.smoothstep(clamped, 0.04, 0.28),
  };
}

function buildFallbackVoxelRig(): THREE.Group {
  const root = new THREE.Group();

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    roughness: 0.55,
    metalness: 0.25,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    color: 0x162033,
    roughness: 0.62,
    metalness: 0.18,
  });
  const skyTrimMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.35,
    metalness: 0.25,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });

  const waist = new THREE.Group();
  waist.name = 'Waist';
  waist.position.set(0, 0.75, 0);
  root.add(waist);

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.72, 0.26), obsidianMat);
  torso.position.set(0, 0.36, 0);
  waist.add(torso);

  const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.28), skyTrimMat);
  chestStripe.position.set(0, 0.44, 0);
  waist.add(chestStripe);

  const chestCore = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.29), visorMat);
  chestCore.position.set(0, 0.44, 0);
  waist.add(chestCore);

  // Head pivot
  const headPivot = new THREE.Group();
  headPivot.name = 'Head';
  headPivot.position.set(0, 0.72, 0);
  waist.add(headPivot);

  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), slateMat);
  headMesh.position.set(0, 0.24, 0);
  headPivot.add(headMesh);

  const visorBand = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.04), obsidianMat);
  visorBand.position.set(0, 0.25, 0.245);
  headPivot.add(visorBand);

  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.03), visorMat);
  leftEye.position.set(-0.11, 0.25, 0.26);
  headPivot.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.03), visorMat);
  rightEye.position.set(0.11, 0.25, 0.26);
  headPivot.add(rightEye);

  // Arms
  const rightArmPivot = new THREE.Group();
  rightArmPivot.name = 'Right Arm';
  rightArmPivot.position.set(-0.37, 0.66, 0);
  waist.add(rightArmPivot);

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.7, 0.24), slateMat);
  rightArm.position.set(0, -0.28, 0);
  rightArmPivot.add(rightArm);

  const rightCuff = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.1, 0.25), skyTrimMat);
  rightCuff.position.set(0, -0.52, 0);
  rightArmPivot.add(rightCuff);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.name = 'Left Arm';
  leftArmPivot.position.set(0.37, 0.66, 0);
  waist.add(leftArmPivot);

  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.7, 0.24), slateMat);
  leftArm.position.set(0, -0.28, 0);
  leftArmPivot.add(leftArm);

  const leftCuff = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.1, 0.25), skyTrimMat);
  leftCuff.position.set(0, -0.52, 0);
  leftArmPivot.add(leftCuff);

  // Legs
  const rightLegPivot = new THREE.Group();
  rightLegPivot.name = 'Right Leg';
  rightLegPivot.position.set(-0.13, 0.75, 0);
  root.add(rightLegPivot);

  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.75, 0.24), obsidianMat);
  rightLeg.position.set(0, -0.375, 0);
  rightLegPivot.add(rightLeg);

  const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.26), skyTrimMat);
  rightBoot.position.set(0, -0.68, 0);
  rightLegPivot.add(rightBoot);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.name = 'Left Leg';
  leftLegPivot.position.set(0.13, 0.75, 0);
  root.add(leftLegPivot);

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.75, 0.24), obsidianMat);
  leftLeg.position.set(0, -0.375, 0);
  leftLegPivot.add(leftLeg);

  const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.26), skyTrimMat);
  leftBoot.position.set(0, -0.68, 0);
  leftLegPivot.add(leftBoot);

  return root;
}

export function CharacterScene({
  modelUrl,
  flipModel = false,
  onModelClick,
  onScrollStageChange,
  onModelStatusChange,
}: CharacterSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onClickRef = useRef(onModelClick);
  const onStageRef = useRef(onScrollStageChange);
  const onStatusRef = useRef(onModelStatusChange);
  const flipRef = useRef(flipModel);
  const [loadState, setLoadState] = useState<'loading' | 'ready'>('loading');

  useEffect(() => {
    onClickRef.current = onModelClick;
  }, [onModelClick]);

  useEffect(() => {
    onStageRef.current = onScrollStageChange;
  }, [onScrollStageChange]);

  useEffect(() => {
    onStatusRef.current = onModelStatusChange;
  }, [onModelStatusChange]);

  useEffect(() => {
    flipRef.current = flipModel;
  }, [flipModel]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.08, 50);
    camera.position.set(0, 1.42, 4.25);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Sky Blue & Black dramatic studio lighting
    const ambientLight = new THREE.AmbientLight(0xe0f2fe, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(2.2, 3.6, 3.4);
    scene.add(keyLight);

    const skyRimLeft = new THREE.PointLight(0x38bdf8, 12, 11);
    skyRimLeft.position.set(-2.3, 2.2, -1.5);
    scene.add(skyRimLeft);

    const skyRimFloor = new THREE.PointLight(0x0ea5e9, 6.5, 8);
    skyRimFloor.position.set(0, 0.35, 1.5);
    scene.add(skyRimFloor);

    const iceRimRight = new THREE.DirectionalLight(0xbae6fd, 1.35);
    iceRimRight.position.set(2.8, 2.0, -2.5);
    scene.add(iceRimRight);

    // Sky-Blue Glass Holo-Pad under character
    const padGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.74, 64),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    outerRing.rotation.x = -Math.PI / 2;
    padGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.45, 48),
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.002;
    padGroup.add(innerRing);

    const glowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.68, 48),
      new THREE.MeshBasicMaterial({
        color: 0x0369a1,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    );
    glowDisc.rotation.x = -Math.PI / 2;
    glowDisc.position.y = -0.002;
    padGroup.add(glowDisc);

    padGroup.position.y = 0.01;
    scene.add(padGroup);

    // Floating sky-blue particles
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 1] = Math.random() * 3.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.4;
      speeds[i] = 0.16 + Math.random() * 0.34;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.026,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Character rig references
    let characterRoot: THREE.Group | null = null;
    let modelHolder: THREE.Group | null = null;
    let headPivot: THREE.Object3D | null = null;
    let rightArmPivot: THREE.Object3D | null = null;
    let leftArmPivot: THREE.Object3D | null = null;
    let rightLegPivot: THREE.Object3D | null = null;
    let leftLegPivot: THREE.Object3D | null = null;
    let waistPivot: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let baseModelRotY = 0;

    let fullCenterY = 1.02;
    let headBaseRotX = 0;
    let headBaseRotY = 0;
    let actionPulse = 0;

    const attachRig = (
      root: THREE.Group,
      isMinecraftRig: boolean,
      animations?: THREE.AnimationClip[]
    ) => {
      if (disposed) return;

      if (characterRoot) {
        scene.remove(characterRoot);
      }

      headPivot = null;
      rightArmPivot = null;
      leftArmPivot = null;
      rightLegPivot = null;
      leftLegPivot = null;
      waistPivot = null;
      mixer = null;

      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            if (!mat) return;
            const std = mat as THREE.MeshStandardMaterial;
            if (std.map && isMinecraftRig) {
              std.map.magFilter = THREE.NearestFilter;
              std.map.minFilter = THREE.NearestFilter;
              std.map.generateMipmaps = false;
              std.map.colorSpace = THREE.SRGBColorSpace;
              std.map.needsUpdate = true;
            }
            if (obj.name.includes('Layer') || std.transparent) {
              std.transparent = true;
              std.alphaTest = 0.1;
              std.side = THREE.DoubleSide;
            }
            if (typeof std.roughness === 'number') {
              std.roughness = Math.max(std.roughness, 0.5);
            }
            std.needsUpdate = true;
          });
        }

        if (obj.name === 'Head' && obj.children.length > 0) {
          headPivot = obj;
          headBaseRotX = obj.rotation.x;
          headBaseRotY = obj.rotation.y;
        } else if (obj.name === 'Right Arm' && obj.children.length > 0) {
          rightArmPivot = obj;
        } else if (obj.name === 'Left Arm' && obj.children.length > 0) {
          leftArmPivot = obj;
        } else if (obj.name === 'Right Leg' && obj.children.length > 0) {
          rightLegPivot = obj;
        } else if (obj.name === 'Left Leg' && obj.children.length > 0) {
          leftLegPivot = obj;
        } else if (obj.name === 'Waist') {
          waistPivot = obj;
        }
      });

      const hasMinecraftBones = Boolean(
        headPivot || rightArmPivot || leftArmPivot || rightLegPivot || leftLegPivot
      );

      // Blockbench / Minecraft GLBs face -Z by default; rotate 180deg toward +Z camera
      baseModelRotY = isMinecraftRig && hasMinecraftBones ? Math.PI : 0;

      // Normalize scale and ground feet at y = 0 so any GLB fits the center stage cleanly
      const rawBox = new THREE.Box3().setFromObject(root);
      const rawSize = new THREE.Vector3();
      const rawCenter = new THREE.Vector3();
      rawBox.getSize(rawSize);
      rawBox.getCenter(rawCenter);

      const targetHeight = 2.02;
      const scale = rawSize.y > 0.001 ? targetHeight / rawSize.y : 1;
      root.scale.multiplyScalar(scale);

      const scaledBox = new THREE.Box3().setFromObject(root);
      const scaledCenter = new THREE.Vector3();
      scaledBox.getCenter(scaledCenter);
      root.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);

      modelHolder = new THREE.Group();
      modelHolder.rotation.y = baseModelRotY;
      modelHolder.add(root);

      characterRoot = new THREE.Group();
      characterRoot.add(modelHolder);

      const finalBox = new THREE.Box3().setFromObject(characterRoot);
      const finalCenter = new THREE.Vector3();
      finalBox.getCenter(finalCenter);
      fullCenterY = finalCenter.y;

      if (animations && animations.length > 0) {
        mixer = new THREE.AnimationMixer(root);
        const action = mixer.clipAction(animations[0]);
        action.play();
      }

      scene.add(characterRoot);
      setLoadState('ready');
    };

    const resolvedUrl = modelUrl || `${import.meta.env.BASE_URL}model.glb`;
    setLoadState('loading');
    onStatusRef.current?.('loading');

    const loader = new GLTFLoader();
    loader.load(
      resolvedUrl,
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        let hasMcNamedNodes = false;
        root.traverse((obj) => {
          if (obj.name === 'Head' || obj.name === 'Waist' || obj.name === 'Right Arm') {
            hasMcNamedNodes = true;
          }
        });
        attachRig(root, hasMcNamedNodes, gltf.animations);
        onStatusRef.current?.('glb-ready');
      },
      undefined,
      () => {
        if (disposed) return;
        // Fallback placeholder voxel rig until the user provides their .glb
        const fallback = buildFallbackVoxelRig();
        attachRig(fallback, false);
        onStatusRef.current?.('fallback-rig');
      }
    );

    // Scroll + drag + mouse tracking
    let targetScroll = 0;
    let smoothScroll = 0;
    let lastStage = -1;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

      const stage =
        targetScroll < 0.1
          ? 0
          : targetScroll < 0.28
            ? 1
            : targetScroll < 0.46
              ? 2
              : targetScroll < 0.68
                ? 3
                : targetScroll < 0.86
                  ? 4
                  : 5;
      if (stage !== lastStage) {
        lastStage = stage;
        onStageRef.current?.(stage);
      }
    };
    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });

    const pointer = { x: 0, y: 0 };
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let pointerDownPos = { x: 0, y: 0 };
    let dragYawOffset = 0;
    let dragPitchOffset = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        dragStart = { x: e.clientX, y: e.clientY };
        dragYawOffset += dx * 0.008;
        dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dy * 0.004, -0.35, 0.35);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const distMoved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (distMoved < 6) {
        actionPulse = 1;
        onClickRef.current?.();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0, 1.3, 0);
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (mixer) {
        mixer.update(dt);
      }

      smoothScroll = THREE.MathUtils.lerp(smoothScroll, targetScroll, 1 - Math.exp(-8 * dt));
      if (!isDragging) {
        dragYawOffset = THREE.MathUtils.lerp(dragYawOffset, 0, dt * 1.4);
        dragPitchOffset = THREE.MathUtils.lerp(dragPitchOffset, 0, dt * 2.0);
      }

      const pose = sampleChoreography(smoothScroll);
      const aspectBoost = camera.aspect < 1 ? 1.25 : 1.0;

      const heroLookY = fullCenterY + 0.28;
      const scrollLookY = fullCenterY + 0.06;
      const targetLookY = THREE.MathUtils.lerp(heroLookY, scrollLookY, pose.fullFactor);
      lookTarget.set(0, targetLookY, 0);

      const camDist = pose.dist * aspectBoost;
      camera.position.set(pose.camX, lookTarget.y + pose.camYOffset + dragPitchOffset, camDist);
      camera.lookAt(lookTarget);

      if (modelHolder) {
        modelHolder.rotation.y = baseModelRotY + (flipRef.current ? Math.PI : 0);
      }

      if (characterRoot) {
        characterRoot.rotation.y = pose.yaw + dragYawOffset;
        characterRoot.position.y = Math.sin(elapsed * 2.0) * 0.015;

        if (headPivot) {
          const trackY = THREE.MathUtils.clamp(pointer.x * 0.36, -0.48, 0.48);
          const trackX = THREE.MathUtils.clamp(pointer.y * 0.22, -0.3, 0.3);
          const scrollNod = Math.sin(smoothScroll * Math.PI * 3) * 0.08 * pose.fullFactor;
          const pulseRoll = actionPulse > 0 ? Math.sin(actionPulse * Math.PI * 2) * 0.2 : 0;

          headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, headBaseRotY + trackY, dt * 7);
          headPivot.rotation.x = THREE.MathUtils.lerp(
            headPivot.rotation.x,
            headBaseRotX + trackX + scrollNod,
            dt * 7
          );
          headPivot.rotation.z = THREE.MathUtils.lerp(headPivot.rotation.z, pulseRoll, dt * 10);
        }

        const stride = Math.sin(smoothScroll * Math.PI * 7.0) * 0.42 * pose.fullFactor;
        const idleSway = Math.sin(elapsed * 1.7) * 0.05 * pose.fullFactor;

        if (rightArmPivot) {
          rightArmPivot.rotation.x = stride + idleSway;
          rightArmPivot.rotation.z =
            -0.08 * pose.fullFactor - (actionPulse > 0 ? actionPulse * 0.45 : 0);
        }
        if (leftArmPivot) {
          leftArmPivot.rotation.x = -stride - idleSway;
          leftArmPivot.rotation.z = 0.08 * pose.fullFactor;
        }
        if (rightLegPivot) {
          rightLegPivot.rotation.x = -stride * 0.68;
        }
        if (leftLegPivot) {
          leftLegPivot.rotation.x = stride * 0.68;
        }
        if (waistPivot) {
          waistPivot.rotation.y = Math.sin(smoothScroll * Math.PI * 2.0) * 0.14 * pose.fullFactor;
        }
      }

      if (actionPulse > 0) {
        actionPulse = Math.max(0, actionPulse - dt * 1.8);
      }

      const padIntensity = THREE.MathUtils.lerp(0.55, 1.0, pose.fullFactor);
      (outerRing.material as THREE.MeshBasicMaterial).opacity = 0.72 * padIntensity;
      (innerRing.material as THREE.MeshBasicMaterial).opacity = 0.3 * padIntensity;
      (glowDisc.material as THREE.MeshBasicMaterial).opacity = 0.18 * padIntensity;
      outerRing.rotation.z = elapsed * 0.3;
      innerRing.rotation.z = -elapsed * 0.45;

      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + speeds[i] * dt;
        if (py > 3.0) py = 0;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  return (
    <div ref={containerRef} className="sky-fixed-canvas" aria-label="Interactive 3D Character">
      {loadState === 'loading' && (
        <div className="sky-loader">
          <span className="sky-loader-dot" />
          <span>INITIALIZING 3D RIG...</span>
        </div>
      )}
    </div>
  );
}
