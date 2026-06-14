"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./CinematicLayer.module.css";

type Particle = {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  baseX: number;
  baseY: number;
  speed: number;
  amplitude: number;
  phase: number;
  depth: number;
};

const COLORS = [0xffa24c, 0xf8f7f2, 0x79a8ff];

function createParticleTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Failed to create particle texture context.");
  }

  const gradient = context.createRadialGradient(
    size * 0.5,
    size * 0.5,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.5
  );
  gradient.addColorStop(0, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.2, "rgba(255,255,255,0.45)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function CinematicLayer() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const texture = createParticleTexture();
    const geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
    const particles: Particle[] = [];
    const particleCount = window.innerWidth < 768 ? 36 : 68;

    for (let index = 0; index < particleCount; index += 1) {
      const color = COLORS[index % COLORS.length];
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        color,
        transparent: true,
        opacity: 0.28 + Math.random() * 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geometry, material);
      const depth = THREE.MathUtils.randFloat(-6, 4);
      const size = THREE.MathUtils.randFloat(0.55, 1.85);
      mesh.scale.setScalar(size);
      mesh.position.set(
        THREE.MathUtils.randFloatSpread(24),
        THREE.MathUtils.randFloatSpread(14),
        depth
      );
      scene.add(mesh);
      particles.push({
        mesh,
        baseX: mesh.position.x,
        baseY: mesh.position.y,
        speed: THREE.MathUtils.randFloat(0.12, 0.28),
        amplitude: THREE.MathUtils.randFloat(0.2, 0.68),
        phase: Math.random() * Math.PI * 2,
        depth
      });
    }

    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      if (!mount) {
        return;
      }
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animationFrame = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      particles.forEach((particle, index) => {
        particle.mesh.position.x = particle.baseX + Math.sin(elapsed * particle.speed + particle.phase) * particle.amplitude;
        particle.mesh.position.y =
          particle.baseY + Math.cos(elapsed * (particle.speed * 0.8) + index * 0.1) * particle.amplitude;
        particle.mesh.rotation.z += 0.0005;
      });

      camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);

      particles.forEach(({ mesh }) => {
        scene.remove(mesh);
        mesh.material.dispose();
      });
      geometry.dispose();
      texture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className={styles.layer} ref={mountRef} aria-hidden="true" />;
}
