import * as THREE from 'three';

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 114 + Math.floor(Math.sin(y * 0.7) * 8 + (Math.sin(y * 12.9898) * 43758.5453 % 1) * 14);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

function createRoundedAlphaMask(width = 512, height = 1108, radius = 64): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, radius);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function createBackplateTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    if (isDark) {
      grad.addColorStop(0, '#231d1a');
      grad.addColorStop(0.5, '#171419');
      grad.addColorStop(1, '#1d161b');
    } else {
      grad.addColorStop(0, '#dcd0c2');
      grad.addColorStop(0.5, '#d4c9bc');
      grad.addColorStop(1, '#c7cfde');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle warm radial ember on back ceramic glass
    const glow = ctx.createRadialGradient(256, 620, 12, 256, 620, 320);
    glow.addColorStop(0, isDark ? 'rgba(255, 118, 42, 0.22)' : 'rgba(217, 104, 42, 0.16)');
    glow.addColorStop(1, 'rgba(255, 138, 61, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle minimalist monogram mark in center
    ctx.strokeStyle = isDark ? 'rgba(255, 224, 198, 0.34)' : 'rgba(138, 56, 18, 0.42)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 540, 52, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(255, 240, 226, 0.8)' : 'rgba(28, 22, 18, 0.82)';
    ctx.font = '700 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('1', 256, 542);

    ctx.font = '600 22px sans-serif';
    ctx.fillStyle = isDark ? 'rgba(255, 230, 210, 0.64)' : 'rgba(28, 22, 18, 0.68)';
    ctx.fillText('GBU One', 256, 626);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 118);
    grad.addColorStop(0, 'rgba(32, 16, 6, 0.42)');
    grad.addColorStop(0.5, 'rgba(32, 16, 6, 0.16)');
    grad.addColorStop(1, 'rgba(32, 16, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

export interface PhoneAssembly {
  group: THREE.Group;
  screenMaterial: THREE.MeshBasicMaterial;
  frameMaterial: THREE.MeshPhysicalMaterial;
  backMaterial: THREE.MeshPhysicalMaterial;
  haloRingPrimary: THREE.Mesh;
  haloRingSecondary: THREE.Mesh;
  shadowDisc: THREE.Mesh;
  updateTheme: (isDark: boolean) => void;
  dispose: () => void;
}

export function buildPhoneAssembly(initialDark: boolean, maxAnisotropy: number): PhoneAssembly {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Flagship phone proportions matching 390x844 screenshot aspect ratio
  const phoneW = 2.12;
  const phoneH = 4.46;
  const phoneD = 0.2;
  const cornerR = 0.34;

  const brushedTex = trackTex(createBrushedMetalTexture());
  const alphaMask = trackTex(createRoundedAlphaMask(512, 1108, 72));
  const backLightTex = trackTex(createBackplateTexture(false));
  const backDarkTex = trackTex(createBackplateTexture(true));
  backLightTex.anisotropy = maxAnisotropy;
  backDarkTex.anisotropy = maxAnisotropy;

  // 1. Titanium Chassis Body (beveled ExtrudeGeometry)
  const bodyShape = createRoundedRectShape(phoneW, phoneH, cornerR);
  const bodyGeo = trackGeo(
    new THREE.ExtrudeGeometry(bodyShape, {
      depth: phoneD,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.028,
      bevelSegments: 5,
      curveSegments: 22,
    }),
  );
  bodyGeo.center();

  const frameMaterial = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialDark ? 0x332d2a : 0x7e7368,
      metalness: 0.88,
      roughness: 0.3,
      bumpMap: brushedTex,
      bumpScale: 0.009,
      clearcoat: 0.28,
      clearcoatRoughness: 0.3,
    }),
  );
  const bodyMesh = new THREE.Mesh(bodyGeo, frameMaterial);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // 2. Refined Brushed Chamfer Trim Collar
  const collarShape = createRoundedRectShape(phoneW + 0.012, phoneH + 0.012, cornerR + 0.01);
  const collarHole = createRoundedRectShape(phoneW - 0.07, phoneH - 0.07, cornerR - 0.03);
  collarShape.holes.push(collarHole);
  const collarGeo = trackGeo(
    new THREE.ExtrudeGeometry(collarShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
      curveSegments: 20,
    }),
  );
  collarGeo.center();
  const collarMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: initialDark ? 0xa37855 : 0x8f745c,
      metalness: 0.86,
      roughness: 0.26,
    }),
  );
  const collarFront = new THREE.Mesh(collarGeo, collarMat);
  collarFront.position.z = phoneD / 2 + 0.02;
  group.add(collarFront);

  // 3. Front Obsidian Glass Bezel Plate
  const bezelShape = createRoundedRectShape(phoneW - 0.03, phoneH - 0.03, cornerR - 0.02);
  const bezelGeo = trackGeo(new THREE.ShapeGeometry(bezelShape, 24));
  const bezelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x090809,
      metalness: 0.15,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
  );
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.position.z = phoneD / 2 + 0.034;
  group.add(bezelMesh);

  // 4. Status Bar Safe-Area Backdrop + OLED Display Plane positioned cleanly BELOW Dynamic Island
  const fullDisplayH = phoneH - 0.16;
  const statusBarH = 0.26;
  const screenW = phoneW - 0.16;
  const screenH = fullDisplayH - statusBarH;
  const displayTopY = fullDisplayH / 2;

  const statusMaskGeo = trackGeo(new THREE.PlaneGeometry(screenW, fullDisplayH));
  const statusBgMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: initialDark ? 0x110d0c : 0xf7eee3,
      alphaMap: alphaMask,
      transparent: true,
      toneMapped: false,
    }),
  );
  const statusBgMesh = new THREE.Mesh(statusMaskGeo, statusBgMat);
  statusBgMesh.position.z = phoneD / 2 + 0.036;
  statusBgMesh.renderOrder = 1;
  group.add(statusBgMesh);

  const screenGeo = trackGeo(new THREE.PlaneGeometry(screenW, screenH));
  const screenMaterial = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      alphaMap: alphaMask,
      transparent: true,
      toneMapped: false,
    }),
  );
  const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
  screenMesh.position.set(0, -statusBarH / 2, phoneD / 2 + 0.038);
  screenMesh.renderOrder = 2;
  group.add(screenMesh);

  // 5. Subtle Glass Specular Sheen Layer above display
  const sheenGeo = trackGeo(new THREE.PlaneGeometry(screenW, fullDisplayH));
  const sheenMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.045,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
      alphaMap: alphaMask,
    }),
  );
  const sheenMesh = new THREE.Mesh(sheenGeo, sheenMat);
  sheenMesh.position.z = phoneD / 2 + 0.041;
  sheenMesh.renderOrder = 3;
  group.add(sheenMesh);

  // 6. Dynamic Island / Front Camera Lens neatly centered in the status safe-area above the app UI
  const islandShape = createRoundedRectShape(0.52, 0.125, 0.062);
  const islandGeo = trackGeo(new THREE.ShapeGeometry(islandShape, 16));
  const islandMat = trackMat(
    new THREE.MeshBasicMaterial({ color: 0x050506 }),
  );
  const islandY = displayTopY - statusBarH / 2 - 0.01;
  const islandMesh = new THREE.Mesh(islandGeo, islandMat);
  islandMesh.position.set(0, islandY, phoneD / 2 + 0.043);
  islandMesh.renderOrder = 4;
  group.add(islandMesh);

  const selfieGeo = trackGeo(new THREE.CircleGeometry(0.024, 16));
  const selfieMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.12,
    }),
  );
  const selfieMesh = new THREE.Mesh(selfieGeo, selfieMat);
  selfieMesh.position.set(0.15, islandY, phoneD / 2 + 0.044);
  selfieMesh.renderOrder = 5;
  group.add(selfieMesh);

  // 7. Rear Frosted Ceramic Glass Backplate
  const backGeo = trackGeo(new THREE.PlaneGeometry(phoneW - 0.06, phoneH - 0.06));
  const backMaterial = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: initialDark ? backDarkTex : backLightTex,
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.12,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
      alphaMap: alphaMask,
      transparent: true,
    }),
  );
  const backMesh = new THREE.Mesh(backGeo, backMaterial);
  backMesh.rotation.y = Math.PI;
  backMesh.position.z = -(phoneD / 2 + 0.035);
  group.add(backMesh);

  // 8. Rear Camera Plateau + Triple Optical Lenses
  const plateauShape = createRoundedRectShape(0.84, 0.88, 0.18);
  const plateauGeo = trackGeo(
    new THREE.ExtrudeGeometry(plateauShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 16,
    }),
  );
  plateauGeo.center();
  const plateauMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: initialDark ? 0x201c1b : 0xc5b7a9,
      roughness: 0.42,
      metalness: 0.28,
      clearcoat: 0.42,
    }),
  );
  const plateauMesh = new THREE.Mesh(plateauGeo, plateauMat);
  plateauMesh.position.set(0.45, phoneH / 2 - 0.68, -(phoneD / 2 + 0.062));
  group.add(plateauMesh);

  const lensRingGeo = trackGeo(new THREE.CylinderGeometry(0.155, 0.165, 0.045, 24));
  const lensGlassGeo = trackGeo(new THREE.CylinderGeometry(0.118, 0.118, 0.052, 24));
  const lensRingMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x3a3430, metalness: 0.94, roughness: 0.2 }),
  );
  const lensGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x090f1d,
      metalness: 0.35,
      roughness: 0.05,
      clearcoat: 1.0,
    }),
  );
  const lensCoords: [number, number][] = [
    [0.64, phoneH / 2 - 0.48],
    [0.64, phoneH / 2 - 0.88],
    [0.25, phoneH / 2 - 0.68],
  ];
  for (const [lx, ly] of lensCoords) {
    const ring = new THREE.Mesh(lensRingGeo, lensRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(lx, ly, -(phoneD / 2 + 0.095));
    group.add(ring);

    const glass = new THREE.Mesh(lensGlassGeo, lensGlassMat);
    glass.rotation.x = Math.PI / 2;
    glass.position.set(lx, ly, -(phoneD / 2 + 0.098));
    group.add(glass);
  }

  const flashGeo = trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16));
  const flashMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff3d4,
      emissive: 0xffe0a3,
      emissiveIntensity: 0.25,
      roughness: 0.35,
    }),
  );
  const flash = new THREE.Mesh(flashGeo, flashMat);
  flash.rotation.x = Math.PI / 2;
  flash.position.set(0.25, phoneH / 2 - 0.44, -(phoneD / 2 + 0.09));
  group.add(flash);

  // 9. Side Hardware Buttons
  const sideBtnMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: initialDark ? 0x514842 : 0xbcb0a4,
      metalness: 0.94,
      roughness: 0.28,
    }),
  );
  const powerGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.52, 0.06));
  const powerBtn = new THREE.Mesh(powerGeo, sideBtnMat);
  powerBtn.position.set(phoneW / 2 + 0.036, 0.62, 0);
  group.add(powerBtn);

  const volGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.34, 0.06));
  const volUp = new THREE.Mesh(volGeo, sideBtnMat);
  volUp.position.set(-(phoneW / 2 + 0.036), 0.78, 0);
  group.add(volUp);
  const volDown = new THREE.Mesh(volGeo, sideBtnMat);
  volDown.position.set(-(phoneW / 2 + 0.036), 0.34, 0);
  group.add(volDown);

  const actionGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.16, 0.06));
  const actionBtn = new THREE.Mesh(actionGeo, collarMat);
  actionBtn.position.set(-(phoneW / 2 + 0.036), 1.18, 0);
  group.add(actionBtn);

  // Bottom USB-C port recess
  const portGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.04, 0.08));
  const portMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x090808, roughness: 0.7 }));
  const usbPort = new THREE.Mesh(portGeo, portMat);
  usbPort.position.set(0, -(phoneH / 2 + 0.025), 0);
  group.add(usbPort);

  // 10. Subtle Architectural Halo Rings framing the colour-fade vibe
  const haloPrimaryGeo = trackGeo(new THREE.TorusGeometry(2.58, 0.014, 12, 96));
  const haloPrimaryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: initialDark ? 0xff8a4c : 0xea6a2a,
      emissive: initialDark ? 0xff6a2b : 0xff8c42,
      emissiveIntensity: initialDark ? 0.55 : 0.25,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: initialDark ? 0.58 : 0.42,
    }),
  );
  const haloRingPrimary = new THREE.Mesh(haloPrimaryGeo, haloPrimaryMat);
  haloRingPrimary.position.set(0, 0.06, -0.55);
  haloRingPrimary.rotation.set(0.32, 0.45, 0.2);

  const haloSecondaryGeo = trackGeo(new THREE.TorusGeometry(2.96, 0.01, 12, 96));
  const haloSecondaryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: initialDark ? 0x818cf8 : 0x6366f1,
      emissive: initialDark ? 0x6366f1 : 0x6366f1,
      emissiveIntensity: initialDark ? 0.42 : 0.14,
      metalness: 0.82,
      roughness: 0.26,
      transparent: true,
      opacity: initialDark ? 0.4 : 0.26,
    }),
  );
  const haloRingSecondary = new THREE.Mesh(haloSecondaryGeo, haloSecondaryMat);
  haloRingSecondary.position.set(0, -0.1, -0.82);
  haloRingSecondary.rotation.set(-0.4, -0.25, 0.6);

  // Soft radial contact shadow beneath the phone
  const shadowTex = trackTex(createContactShadowTexture());
  const shadowGeo = trackGeo(new THREE.CircleGeometry(1.75, 48));
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: initialDark ? 0.7 : 0.46,
      depthWrite: false,
    }),
  );
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.scale.set(1.25, 0.45, 1);
  shadowDisc.position.set(0, -2.58, 0);

  const updateTheme = (dark: boolean) => {
    frameMaterial.color.setHex(dark ? 0x332d2a : 0x7e7368);
    collarMat.color.setHex(dark ? 0xa37855 : 0x8f745c);
    statusBgMat.color.setHex(dark ? 0x110d0c : 0xf7eee3);
    plateauMat.color.setHex(dark ? 0x201c1b : 0xc5b7a9);
    sideBtnMat.color.setHex(dark ? 0x514842 : 0x998e83);
    backMaterial.map = dark ? backDarkTex : backLightTex;
    backMaterial.needsUpdate = true;
    haloPrimaryMat.color.setHex(dark ? 0xff8a4c : 0xea6a2a);
    haloPrimaryMat.emissiveIntensity = dark ? 0.55 : 0.22;
    haloPrimaryMat.opacity = dark ? 0.55 : 0.36;
    haloSecondaryMat.color.setHex(dark ? 0x818cf8 : 0x6366f1);
    haloSecondaryMat.emissiveIntensity = dark ? 0.42 : 0.14;
    haloSecondaryMat.opacity = dark ? 0.38 : 0.22;
    shadowMat.opacity = dark ? 0.72 : 0.42;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    group,
    screenMaterial,
    frameMaterial,
    backMaterial,
    haloRingPrimary,
    haloRingSecondary,
    shadowDisc,
    updateTheme,
    dispose,
  };
}
