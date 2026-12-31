import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Rotate3D } from 'lucide-react';
import { HERO_SCREENS, isSoftwareGlRenderer, type ScreenKey } from './landingData';
import { buildPhoneAssembly, type PhoneAssembly } from './phoneModel';
import { HeroPhoneLite } from './HeroPhoneLite';

interface HeroPhone3DProps {
  activeScreen: ScreenKey;
  isDark: boolean;
  onSelectScreen: (key: ScreenKey) => void;
}

const TARGET_ROT_BY_SCREEN: Record<ScreenKey, { x: number; y: number }> = {
  home: { x: 0.06, y: -0.26 },
  timetable: { x: 0.04, y: 0.22 },
  notices: { x: -0.05, y: -0.18 },
  pyq: { x: 0.07, y: 0.26 },
  cards: { x: -0.04, y: -0.24 },
};

export default function HeroPhone3D({
  activeScreen,
  isDark,
  onSelectScreen,
}: HeroPhone3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextFailed, setContextFailed] = useState(false);

  const stateRef = useRef({
    activeScreen,
    isDark,
    pointerX: 0,
    pointerY: 0,
    dragActive: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOffsetY: 0,
    dragOffsetX: 0,
    scrollTilt: 0,
  });

  const apiRef = useRef<{
    setTexture?: (url: string) => void;
    setTheme?: (dark: boolean) => void;
    requestKick?: () => void;
  }>({});

  useEffect(() => {
    stateRef.current.activeScreen = activeScreen;
    stateRef.current.dragOffsetX *= 0.25;
    stateRef.current.dragOffsetY *= 0.25;
    const screen = HERO_SCREENS.find((s) => s.key === activeScreen) ?? HERO_SCREENS[0];
    apiRef.current.setTexture?.(isDark ? screen.darkSrc : screen.lightSrc);
    apiRef.current.requestKick?.();
  }, [activeScreen, isDark]);

  useEffect(() => {
    stateRef.current.isDark = isDark;
    apiRef.current.setTheme?.(isDark);
    apiRef.current.requestKick?.();
  }, [isDark]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return isSoftwareGlRenderer(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 440);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('data-testid', 'hero-phone-3d-canvas');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 40);
    camera.position.set(0, 0.1, 8.6);
    camera.lookAt(0, -0.05, 0);

    // Procedural Studio Environment for authentic titanium & sapphire reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    // Warm saffron key + cool indigo rim + hemisphere studio fill
    const hemiLight = new THREE.HemisphereLight(0xeef2ff, 0xf3dfc8, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4.5, 5.5, 6.0);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimIndigo = new THREE.DirectionalLight(0x818cf8, 1.45);
    rimIndigo.position.set(-5.0, 2.5, -4.5);
    scene.add(rimIndigo);

    const fillSaffron = new THREE.DirectionalLight(0xff8a4c, 1.05);
    fillSaffron.position.set(4.8, -2.0, -3.5);
    scene.add(fillSaffron);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const assembly: PhoneAssembly = buildPhoneAssembly(stateRef.current.isDark, maxAniso);
    scene.add(assembly.group);
    scene.add(assembly.haloRingPrimary);
    scene.add(assembly.haloRingSecondary);
    scene.add(assembly.shadowDisc);

    // Cache loaded screenshot textures
    const textureLoader = new THREE.TextureLoader();
    const texCache = new Map<string, THREE.Texture>();
    let disposed = false;

    const applyScreenTexture = (url: string) => {
      const existing = texCache.get(url);
      if (existing) {
        assembly.screenMaterial.map = existing;
        assembly.screenMaterial.needsUpdate = true;
        requestRender();
        return;
      }
      textureLoader.load(
        url,
        (loaded) => {
          if (disposed) {
            loaded.dispose();
            return;
          }
          loaded.colorSpace = THREE.SRGBColorSpace;
          loaded.anisotropy = maxAniso;
          loaded.minFilter = THREE.LinearMipmapLinearFilter;
          loaded.magFilter = THREE.LinearFilter;
          texCache.set(url, loaded);
          assembly.screenMaterial.map = loaded;
          assembly.screenMaterial.needsUpdate = true;
          requestRender();
        },
        undefined,
        () => {
          // Keep previous texture if load fails
        },
      );
    };

    const initScreen =
      HERO_SCREENS.find((s) => s.key === stateRef.current.activeScreen) ?? HERO_SCREENS[0];
    applyScreenTexture(stateRef.current.isDark ? initScreen.darkSrc : initScreen.lightSrc);

    // Preload other screen textures quietly for crisp switching
    HERO_SCREENS.forEach((scr) => {
      if (scr.key !== initScreen.key) {
        const url = stateRef.current.isDark ? scr.darkSrc : scr.lightSrc;
        textureLoader.load(url, (t) => {
          if (disposed) {
            t.dispose();
            return;
          }
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = maxAniso;
          texCache.set(url, t);
        });
      }
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentRotX = TARGET_ROT_BY_SCREEN[stateRef.current.activeScreen].x;
    let currentRotY = TARGET_ROT_BY_SCREEN[stateRef.current.activeScreen].y;
    let currentFloatY = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepAndRender() {
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const base = TARGET_ROT_BY_SCREEN[stateRef.current.activeScreen];
      const targetY = base.y + stateRef.current.pointerX * 0.24 + stateRef.current.dragOffsetY;
      const targetX =
        base.x +
        stateRef.current.pointerY * 0.14 +
        stateRef.current.dragOffsetX +
        stateRef.current.scrollTilt * 0.22;

      const lambda = isSoftwareGl ? 18 : 6.2;
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, lambda, dt);
      currentRotY = THREE.MathUtils.damp(currentRotY, targetY, lambda, dt);
      const bobTarget = Math.sin(elapsed * 1.15) * 0.085;
      currentFloatY = THREE.MathUtils.damp(currentFloatY, bobTarget, 5.5, dt);

      assembly.group.rotation.x = currentRotX;
      assembly.group.rotation.y = currentRotY;
      assembly.group.position.y = currentFloatY;

      assembly.haloRingPrimary.rotation.z = 0.2 + elapsed * 0.06;
      assembly.haloRingSecondary.rotation.z = 0.6 - elapsed * 0.04;
      assembly.shadowDisc.scale.x = 1.25 - currentFloatY * 0.3;

      renderer.render(scene, camera);

      const unsettled =
        Math.abs(currentRotX - targetX) > 0.002 ||
        Math.abs(currentRotY - targetY) > 0.002 ||
        stateRef.current.dragActive;

      return unsettled;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const unsettled = stepAndRender();
        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || unsettled || (!isSoftwareGl && document.visibilityState === 'visible')) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    apiRef.current.setTexture = applyScreenTexture;
    apiRef.current.setTheme = (dark: boolean) => {
      assembly.updateTheme(dark);
      const scr =
        HERO_SCREENS.find((s) => s.key === stateRef.current.activeScreen) ?? HERO_SCREENS[0];
      applyScreenTexture(dark ? scr.darkSrc : scr.lightSrc);
      requestRender();
    };
    apiRef.current.requestKick = requestRender;

    // Initial frame immediately
    stepAndRender();
    if (!isSoftwareGl) {
      requestRender();
    }

    // Pointer interaction (hover parallax + drag 360° inspect)
    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.dragActive = true;
      stateRef.current.dragStartX = e.clientX;
      stateRef.current.dragStartY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
      requestRender();
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      if (stateRef.current.dragActive) {
        const dx = (e.clientX - stateRef.current.dragStartX) * 0.0085;
        const dy = (e.clientY - stateRef.current.dragStartY) * 0.0055;
        stateRef.current.dragStartX = e.clientX;
        stateRef.current.dragStartY = e.clientY;
        stateRef.current.dragOffsetY = THREE.MathUtils.clamp(
          stateRef.current.dragOffsetY + dx,
          -Math.PI,
          Math.PI,
        );
        stateRef.current.dragOffsetX = THREE.MathUtils.clamp(
          stateRef.current.dragOffsetX + dy,
          -0.65,
          0.65,
        );
      } else {
        stateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
        stateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
      }
      requestRender();
    };
    const onPointerUp = () => {
      stateRef.current.dragActive = false;
      requestRender();
    };
    const onPointerLeave = () => {
      stateRef.current.dragActive = false;
      stateRef.current.pointerX = 0;
      stateRef.current.pointerY = 0;
      requestRender();
    };

    const onScroll = () => {
      const ratio = Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1);
      stateRef.current.scrollTilt = ratio;
      requestRender();
    };

    const onResize = () => {
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 440);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextFailed(true);
    };

    const onContextRestored = () => {
      setContextFailed(false);
      requestRender();
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      texCache.forEach((t) => t.dispose());
      texCache.clear();
      envTex.dispose();
      assembly.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextFailed) {
    return (
      <HeroPhoneLite
        activeScreen={activeScreen}
        isDark={isDark}
        onSelectScreen={onSelectScreen}
      />
    );
  }

  return (
    <div className="relative flex flex-col items-center w-full" data-three-mounted="true">
      <div
        ref={mountRef}
        className="w-full h-[520px] lg:h-[600px] cursor-grab active:cursor-grabbing touch-none select-none"
        aria-label="Interactive 3D preview of GBU One running on a smartphone. Drag to rotate."
        role="img"
      />

      {/* Screen-switcher controls sitting cleanly below the 3D stage (zero occlusion, zero backdrop-blur over WebGL) */}
      <div className="flex flex-col items-center gap-2.5 mt-1">
        <div
          role="tablist"
          aria-label="Switch phone screen preview"
          className="inline-flex items-center gap-1 p-1 rounded-xl border"
          style={{
            backgroundColor: isDark ? 'rgba(24, 20, 18, 0.92)' : 'rgba(255, 253, 249, 0.92)',
            borderColor: 'var(--l-border)',
          }}
        >
          {HERO_SCREENS.map((scr) => {
            const active = scr.key === activeScreen;
            return (
              <button
                key={scr.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectScreen(scr.key)}
                className="px-3 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? '#c2410c' : 'transparent',
                  color: active ? '#ffffff' : 'var(--l-ink-2)',
                }}
              >
                {scr.label}
              </button>
            );
          })}
        </div>
        <span
          className="inline-flex items-center gap-1.5 text-[12px]"
          style={{ color: 'var(--l-ink-3)' }}
        >
          <Rotate3D size={13} aria-hidden="true" />
          <span>Drag phone to inspect front and back</span>
        </span>
      </div>
    </div>
  );
}
