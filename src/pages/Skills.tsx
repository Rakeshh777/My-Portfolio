import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';
import { SkillNode } from '../types';

/** Viewport widths (px) at which the scene steps down in size. */
const SCENE_BREAKPOINTS = {
  tablet: 960,
  mobile: 640,
};

/**
 * Every tunable value the orbit visualisation derives from — the desktop
 * baseline, and the single source of truth for the scene's shape.
 *
 * Narrower viewports do not redeclare this; they layer a size-only override
 * on top of it (SKILLS_SCENE_TABLET / SKILLS_SCENE_MOBILE) and the merged
 * result is exported as SKILLS_SCENE below.
 */
const SKILLS_SCENE_BASE = {
  camera: {
    fov: 60,
    near: 0.1,
    far: 3000,
    position: { x: 0, y: 150, z: 550 },
    lookAt: { x: 0, y: 50, z: 0 },
    // Mouse parallax: how far the camera drifts, and how fast it eases there.
    parallax: { strengthX: 50, strengthY: 35, easing: 0.04 },
  },

  renderer: {
    antialias: true,
    alpha: true,
    maxPixelRatio: 2,
  },

  lights: {
    ambient: { color: 0x404040, intensity: 0.6 },
    sun: { color: 0xffffff, intensity: 2, distance: 1000 },
    node: { color: 0xa0aec0, intensity: 0.4, distance: 80, offsetY: 5 },
  },

  sun: {
    radius: 30,
    segments: 64,
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.2,
    glow: {
      radius: 34,
      segments: 32,
      color: 0xffffff,
      opacity: 0.12,
      pulseSpeed: 2,
      pulseAmount: 0.06,
    },
  },

  orbits: {
    count: 5,
    // Ring i sits at baseRadius + i * radiusStep, spinning at baseSpeed / i.
    baseRadius: 90,
    radiusStep: 50,
    baseSpeed: 0.005,
    ring: {
      thickness: 0.5,
      segments: 128,
      color: 0xffffff,
      opacity: 0.08,
    },
  },

  icon: {
    canvasSize: 192,
    spriteScale: 40,
    offsetY: 2,
    // Fraction of the canvas an icon fills; wordmarks get a wider allowance.
    fitRatio: 0.78,
    wideFitRatio: 0.92,
    wideIcons: ['AWS'],
  },

  tooltip: {
    offsetX: 14,
    offsetY: 14,
    className:
      'pointer-events-none absolute z-30 rounded border border-white/15 bg-[#131313]/95 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-150',
  },
};

type SceneConfig = typeof SKILLS_SCENE_BASE;

/** Recursive partial that leaves arrays intact, so overrides can be sparse. */
type SceneOverride = {
  [K in keyof SceneConfig]?: SceneConfig[K] extends readonly unknown[]
    ? SceneConfig[K]
    : SceneConfig[K] extends object
      ? { [K2 in keyof SceneConfig[K]]?: SceneConfig[K][K2] extends object
          ? Partial<SceneConfig[K][K2]>
          : SceneConfig[K][K2] }
      : SceneConfig[K];
};

/**
 * Size-only overrides. These deliberately touch nothing but scale — no colours,
 * opacities, segment counts, orbit count or tooltip styling — so the scene
 * behaves and reads identically, just smaller.
 *
 * Each object merges onto SKILLS_SCENE_BASE directly (mobile does NOT stack on
 * top of tablet), so every value a breakpoint cares about is listed here.
 */

/**
 * < 960px — scaled to ~62% of the baseline (outermost ring 211 vs 340), which
 * fits a 768px-wide portrait tablet with room to spare.
 */
const SKILLS_SCENE_TABLET: SceneOverride = {
  lights: {
    node: { distance: 49 },
  },
  sun: {
    radius: 19,
    glow: { radius: 21 },
  },
  orbits: {
    baseRadius: 56,
    radiusStep: 31,
  },
  icon: {
    // Proportional would be 25; nudged up so icons stay legible.
    spriteScale: 28,
  },
};

/**
 * < 640px — scaled to ~38% of the baseline (outermost ring 129 vs 340).
 * Portrait phones are width-bound: at a 390x844 viewport the visible width at
 * the orbit plane is only ~298 world units, and the icons straddling the
 * outermost ring must fit inside that too.
 */
const SKILLS_SCENE_MOBILE: SceneOverride = {
  lights: {
    node: { distance: 34 },
  },
  sun: {
    radius: 15,
    glow: { radius: 17 },
  },
  orbits: {
    baseRadius: 38,
    radiusStep: 23,
  },
  icon: {
    // Proportional would be 15 (~15px on a 360px-wide phone); nudged up so
    // icons stay recognisable. Lower this if the outer ring ever clips.
    spriteScale: 24,
  },
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Deep-merges an override onto the baseline without mutating either. */
function mergeScene<T extends object>(base: T, override: object): T {
  const merged = { ...base } as Record<string, unknown>;

  for (const [key, overrideValue] of Object.entries(override)) {
    if (overrideValue === undefined) continue;

    const baseValue = merged[key];
    merged[key] =
      isPlainObject(baseValue) && isPlainObject(overrideValue)
        ? mergeScene(baseValue, overrideValue)
        : overrideValue;
  }

  return merged as T;
}

/** Falls back to the desktop baseline when there is no window (SSR/build). */
function getViewportWidth(): number {
  return typeof window === 'undefined' ? Number.POSITIVE_INFINITY : window.innerWidth;
}

function resolveSceneForViewport(width: number): SceneConfig {
  if (width < SCENE_BREAKPOINTS.mobile) {
    return mergeScene(SKILLS_SCENE_BASE, SKILLS_SCENE_MOBILE);
  }
  if (width < SCENE_BREAKPOINTS.tablet) {
    return mergeScene(SKILLS_SCENE_BASE, SKILLS_SCENE_TABLET);
  }
  return SKILLS_SCENE_BASE;
}

/** The resolved config the scene actually consumes. */
const SKILLS_SCENE = resolveSceneForViewport(getViewportWidth());

const SKILLS: SkillNode[] = [
  {
    name: 'JavaScript',
    category: 'core',
    imgUrl: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    orbit: 1,
  },
  {
    name: 'TypeScript',
    category: 'core',
    imgUrl: 'https://cdn.simpleicons.org/typescript/3178C6',
    orbit: 2,
  },
  {
    name: 'Vue.js',
    category: 'frameworks',
    imgUrl: 'https://cdn.simpleicons.org/vuedotjs/4FC08D',
    orbit: 1,
  },
  {
    name: 'Nuxt.js',
    category: 'frameworks',
    imgUrl: 'https://cdn.simpleicons.org/nuxt/00DC82',
    orbit: 2,
  },
  {
    name: 'React',
    category: 'frameworks',
    imgUrl: 'https://cdn.simpleicons.org/react/61DAFB',
    orbit: 3,
  },
  {
    name: 'Vuetify',
    category: 'frameworks',
    imgUrl: 'https://cdn.simpleicons.org/vuetify/1867C0',
    orbit: 3,
  },
  {
    name: 'Redux',
    category: 'frameworks',
    imgUrl: 'https://cdn.simpleicons.org/redux/764ABC',
    orbit: 3,
  },
  {
    name: 'GraphQL',
    category: 'backend',
    imgUrl: 'https://cdn.simpleicons.org/graphql/E10098',
    orbit: 4,
  },
  {
    name: 'Node.js',
    category: 'backend',
    imgUrl: 'https://cdn.simpleicons.org/nodedotjs/5FA04E',
    orbit: 4,
  },
  {
    name: 'SCSS',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/sass/CC6699',
    orbit: 4,
  },
  {
    name: 'GitHub Actions',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/githubactions/2088FF',
    orbit: 4,
  },
  {
    name: 'Git',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/git/F05032',
    orbit: 5,
  },
  {
    name: 'Github',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/github/FFFFFF',
    orbit: 5,
  },
  {
    name: 'AWS',
    category: 'tools',
    imgUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
    orbit: 5,
  },
  {
    name: 'Salesforce',
    category: 'tools',
    imgUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/salesforce/salesforce-original.svg',
    orbit: 5,
  },
  {
    name: 'Postman',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/postman/FF6C37',
    orbit: 5,
  },
  {
    name: 'Firebase',
    category: 'tools',
    imgUrl: 'https://cdn.simpleicons.org/firebase/FFCA28',
    orbit: 5,
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene Setup
    const scene = new THREE.Scene();

    // Camera
    const cameraConfig = SKILLS_SCENE.camera;
    const camera = new THREE.PerspectiveCamera(
      cameraConfig.fov,
      width / height,
      cameraConfig.near,
      cameraConfig.far
    );
    camera.position.set(cameraConfig.position.x, cameraConfig.position.y, cameraConfig.position.z);
    camera.lookAt(cameraConfig.lookAt.x, cameraConfig.lookAt.y, cameraConfig.lookAt.z);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: SKILLS_SCENE.renderer.antialias,
      alpha: SKILLS_SCENE.renderer.alpha,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, SKILLS_SCENE.renderer.maxPixelRatio));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(
      SKILLS_SCENE.lights.ambient.color,
      SKILLS_SCENE.lights.ambient.intensity
    );
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(
      SKILLS_SCENE.lights.sun.color,
      SKILLS_SCENE.lights.sun.intensity,
      SKILLS_SCENE.lights.sun.distance
    );
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Central Sun (The Core Engine)
    const sunConfig = SKILLS_SCENE.sun;
    const sunGeometry = new THREE.SphereGeometry(
      sunConfig.radius,
      sunConfig.segments,
      sunConfig.segments
    );
    const sunMaterial = new THREE.MeshStandardMaterial({
      color: sunConfig.color,
      emissive: sunConfig.emissive,
      emissiveIntensity: sunConfig.emissiveIntensity,
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    // Sun Glow Sphere
    const sunGlowGeometry = new THREE.SphereGeometry(
      sunConfig.glow.radius,
      sunConfig.glow.segments,
      sunConfig.glow.segments
    );
    const sunGlowMaterial = new THREE.MeshBasicMaterial({
      color: sunConfig.glow.color,
      transparent: true,
      opacity: sunConfig.glow.opacity,
    });
    const sunGlow = new THREE.Mesh(sunGlowGeometry, sunGlowMaterial);
    scene.add(sunGlow);

    // Array to store orbits & rotate them
    const orbits: { group: THREE.Group; speed: number }[] = [];
    const iconSprites: THREE.Sprite[] = [];
    const disposableTextures: THREE.Texture[] = [];
    const disposableMaterials: THREE.Material[] = [sunMaterial, sunGlowMaterial];
    const disposableGeometries: THREE.BufferGeometry[] = [sunGeometry, sunGlowGeometry];

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const tooltip = document.createElement('div');
    tooltip.className = SKILLS_SCENE.tooltip.className;
    container.appendChild(tooltip);

    function createIconSprite(skill: SkillNode) {
      const iconConfig = SKILLS_SCENE.icon;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.width = iconConfig.canvasSize;
      canvas.height = iconConfig.canvasSize;

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      disposableTextures.push(texture);

      const spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
      });
      disposableMaterials.push(spriteMaterial);

      const sprite = new THREE.Sprite(spriteMaterial);
      sprite.scale.set(iconConfig.spriteScale, iconConfig.spriteScale, 1);
      sprite.userData = { name: skill.name };

      if (context) {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => {
          const imageWidth = image.naturalWidth || canvas.width;
          const imageHeight = image.naturalHeight || canvas.height;
          const widthRatio = iconConfig.wideIcons.includes(skill.name)
            ? iconConfig.wideFitRatio
            : iconConfig.fitRatio;
          const maxWidth = canvas.width * widthRatio;
          const maxHeight = canvas.height * iconConfig.fitRatio;
          const scale = Math.min(maxWidth / imageWidth, maxHeight / imageHeight);
          const drawWidth = imageWidth * scale;
          const drawHeight = imageHeight * scale;
          const drawX = (canvas.width - drawWidth) / 2;
          const drawY = (canvas.height - drawHeight) / 2;

          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
          texture.needsUpdate = true;
        };
        image.src = skill.imgUrl;
      }

      return sprite;
    }

    // Build the Orbit Rings and Nodes
    const orbitConfig = SKILLS_SCENE.orbits;
    for (let i = 1; i <= orbitConfig.count; i++) {
      const radius = orbitConfig.baseRadius + i * orbitConfig.radiusStep;

      // Orbit Line Ring Grid
      const ringGeo = new THREE.RingGeometry(
        radius - orbitConfig.ring.thickness,
        radius + orbitConfig.ring.thickness,
        orbitConfig.ring.segments
      );
      const ringMat = new THREE.MeshBasicMaterial({
        color: orbitConfig.ring.color,
        transparent: true,
        opacity: orbitConfig.ring.opacity,
        side: THREE.DoubleSide,
      });
      disposableGeometries.push(ringGeo);
      disposableMaterials.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      scene.add(ring);

      // Create an orbit rotational group
      const orbitGroup = new THREE.Group();
      scene.add(orbitGroup);
      orbits.push({ group: orbitGroup, speed: orbitConfig.baseSpeed / i });

      // Find skills on this orbit
      const itemsInOrbit = SKILLS.filter((item) => item.orbit === i);
      itemsInOrbit.forEach((item, index) => {
        const angle = (index / itemsInOrbit.length) * Math.PI * 2;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const icon = createIconSprite(item);
        icon.position.set(x, SKILLS_SCENE.icon.offsetY, z);
        iconSprites.push(icon);

        orbitGroup.add(icon);

        // Node Glow Point Light
        const nodeLight = new THREE.PointLight(
          SKILLS_SCENE.lights.node.color,
          SKILLS_SCENE.lights.node.intensity,
          SKILLS_SCENE.lights.node.distance
        );
        nodeLight.position.set(x, SKILLS_SCENE.lights.node.offsetY, z);
        orbitGroup.add(nodeLight);
      });
    }

    // Mouse interactive tracking
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * cameraConfig.parallax.strengthX;
      mouseY = (e.clientY / window.innerHeight - 0.5) * cameraConfig.parallax.strengthY;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const [hoveredIcon] = raycaster.intersectObjects(iconSprites);
      if (hoveredIcon?.object.userData.name) {
        tooltip.textContent = hoveredIcon.object.userData.name;
        tooltip.style.left = `${e.clientX - rect.left + SKILLS_SCENE.tooltip.offsetX}px`;
        tooltip.style.top = `${e.clientY - rect.top + SKILLS_SCENE.tooltip.offsetY}px`;
        tooltip.style.opacity = '1';
      } else {
        tooltip.style.opacity = '0';
      }
    };

    const handleMouseLeave = () => {
      tooltip.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('mouseleave', handleMouseLeave);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Rotate skill orbits
      orbits.forEach((orbit) => {
        orbit.group.rotation.y += orbit.speed;
      });

      // Pulse the central Sun glow
      sunGlow.scale.setScalar(
        1 + Math.sin(elapsedTime * sunConfig.glow.pulseSpeed) * sunConfig.glow.pulseAmount
      );

      // Camera position shift with mouse parallax
      camera.position.x += (mouseX - camera.position.x) * cameraConfig.parallax.easing;
      camera.position.y +=
        (-mouseY + cameraConfig.position.y - camera.position.y) * cameraConfig.parallax.easing;
      camera.lookAt(cameraConfig.lookAt.x, cameraConfig.lookAt.y, cameraConfig.lookAt.z);

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(tooltip);
        container.removeChild(renderer.domElement);
      }
      disposableTextures.forEach((texture) => texture.dispose());
      disposableMaterials.forEach((material) => material.dispose());
      disposableGeometries.forEach((geometry) => geometry.dispose());
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-24 md:py-32"
    >
      {/* Front-Facing Content HUD Overlay */}
      <div className="absolute top-24 md:top-32 left-0 right-0 flex flex-col items-center pointer-events-none z-20 px-6">
        <div className="text-center space-y-4 max-w-3xl">
          <h2 className="font-headline-xl text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight select-none filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Tech <span className="text-secondary font-bold">Expertise</span>
          </h2>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant/85 max-w-xl mx-auto leading-relaxed select-none">
            Exploring the technical frontiers through a decentralized ecosystem of modern frameworks and architecture.
          </p>
        </div>
      </div>

      {/* Interactive Three.js Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-10 w-full h-full cursor-grab active:cursor-grabbing"
        style={{ maskImage: 'radial-gradient(circle at center, black 40%, transparent 95%)' }}
      />
    </motion.section>
  );
}
