import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';
import { SkillNode } from '../types';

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
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 3000);
    camera.position.set(0, 150, 550);
    camera.lookAt(0, 50, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xffffff, 2, 1000);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Central Sun (The Core Engine)
    const sunGeometry = new THREE.SphereGeometry(30, 64, 64);
    const sunMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.2,
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    // Sun Glow Sphere
    const sunGlowGeometry = new THREE.SphereGeometry(34, 32, 32);
    const sunGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
    });
    const sunGlow = new THREE.Mesh(sunGlowGeometry, sunGlowMaterial);
    scene.add(sunGlow);

    const skills: SkillNode[] = [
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
    }
  ];

    // Array to store orbits & rotate them
    const orbits: { group: THREE.Group; speed: number }[] = [];
    const iconSprites: THREE.Sprite[] = [];
    const disposableTextures: THREE.Texture[] = [];
    const disposableMaterials: THREE.Material[] = [sunMaterial, sunGlowMaterial];
    const disposableGeometries: THREE.BufferGeometry[] = [sunGeometry, sunGlowGeometry];

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const tooltip = document.createElement('div');
    tooltip.className = 'pointer-events-none absolute z-30 rounded border border-white/15 bg-[#131313]/95 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-150';
    container.appendChild(tooltip);

    function createIconSprite(skill: SkillNode) {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.width = 192;
      canvas.height = 192;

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
      sprite.scale.set(40, 40, 1);
      sprite.userData = { name: skill.name };

      if (context) {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => {
          const imageWidth = image.naturalWidth || canvas.width;
          const imageHeight = image.naturalHeight || canvas.height;
          const maxWidth = canvas.width * (skill.name === 'AWS' ? 0.92 : 0.78);
          const maxHeight = canvas.height * 0.78;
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

    // Build the 5 Orbit Rings and Nodes
    for (let i = 1; i <= 5; i++) {
      const radius = 90 + i * 50;

      // Orbit Line Ring Grid
      const ringGeo = new THREE.RingGeometry(radius - 0.5, radius + 0.5, 128);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.08,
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
      orbits.push({ group: orbitGroup, speed: 0.005 / i });

      // Find skills on this orbit
      const itemsInOrbit = skills.filter((item) => item.orbit === i);
      itemsInOrbit.forEach((item, index) => {
        const angle = (index / itemsInOrbit.length) * Math.PI * 2;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const icon = createIconSprite(item);
        icon.position.set(x, 2, z);
        iconSprites.push(icon);

        orbitGroup.add(icon);

        // Node Glow Point Light
        const nodeLight = new THREE.PointLight(0xa0aec0, 0.4, 80);
        nodeLight.position.set(x, 5, z);
        orbitGroup.add(nodeLight);
      });
    }

    // Mouse interactive tracking
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 50;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 35;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const [hoveredIcon] = raycaster.intersectObjects(iconSprites);
      if (hoveredIcon?.object.userData.name) {
        tooltip.textContent = hoveredIcon.object.userData.name;
        tooltip.style.left = `${e.clientX - rect.left + 14}px`;
        tooltip.style.top = `${e.clientY - rect.top + 14}px`;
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
      sunGlow.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.06);

      // Camera position shift with mouse parallax
      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY + 150 - camera.position.y) * 0.04;
      camera.lookAt(0, 50, 0);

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
