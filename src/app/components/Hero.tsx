import React, { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // 1. Add refs for our two text elements
  const introTextRef = useRef<HTMLDivElement | null>(null);
  const brandTextRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      window.innerWidth / -2, window.innerWidth / 2,
      window.innerHeight / 2, window.innerHeight / -2,
      0.1, 10
    );
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- Load Textures ---
    const textureLoader = new THREE.TextureLoader();
    const frameCount = 252;
    const colorTextures: THREE.Texture[] = [];

    for (let i = 0; i < frameCount; i++) {
      const frameStr = (i + 1).toString().padStart(3, '0');
      const imagePath = `/frames/ezgif-frame-${frameStr}.jpg`;
      colorTextures.push(textureLoader.load(imagePath));
    }

    // --- Shader Material ---
    const material = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: colorTextures[0] }, 
        uMouse: { value: new THREE.Vector2(0, 0) },
        uIntensity: { value: 0.02 } 
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform vec2 uMouse;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          vec2 parallax = uMouse * uIntensity;
          gl_FragColor = texture2D(tDiffuse, vUv + parallax);
        }
      `
    });

    const geometry = new THREE.PlaneGeometry(window.innerWidth, window.innerHeight);
    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    // --- GSAP TIMELINE SEQUENCE ---
    const scrollTracker = { frame: 0 };
    
    // Create a master timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=4000", // Total scroll distance
        scrub: 1.5,   
        pin: true,
      }
    });

    // A. Animate the Frames (Duration: 100 is just a percentage map)
    tl.to(scrollTracker, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      duration: 100,
      onUpdate: () => {
        const currentFrame = Math.round(scrollTracker.frame);
        if (colorTextures[currentFrame]) {
          material.uniforms.tDiffuse.value = colorTextures[currentFrame];
        }
      }
    }, 0); // The '0' means start exactly at the beginning of the scroll

    // B. Fade OUT "Timeless Elegance" early in the scroll (Duration 10 = first 10%)
    tl.to(introTextRef.current, {
      opacity: 0,
      y: -50,
      duration: 10,
      ease: "power1.inOut"
    }, 0);

    // C. Fade IN "GOSSIP CONFETTI" at the end of the scroll (Starts at 80% mark)
    tl.fromTo(brandTextRef.current, 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 20, ease: "power1.out" },
      80 
    );

    // --- Mouse Tracking ---
    let targetMouse = new THREE.Vector2(0, 0);
    let currentMouse = new THREE.Vector2(0, 0);

    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1; 
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- Resize Handling ---
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.left = width / -2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = height / -2;
      camera.updateProjectionMatrix();
      plane.geometry.dispose();
      plane.geometry = new THREE.PlaneGeometry(width, height);
    };
    window.addEventListener('resize', handleResize);

    // --- Render Loop ---
    let animationFrameId: number;
    const render = () => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      material.uniforms.uMouse.value = currentMouse;
      
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(render);
    };
    
    setTimeout(render, 100);

    // --- Cleanup ---
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      tl.kill(); // Kill the timeline instead of individual animation
      ScrollTrigger.getAll().forEach(t => t.kill());
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      colorTextures.forEach(t => t.dispose());
    };
  }, []);

  return (
    <section id="home" ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block touch-none" />
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      {/* Intro Text (Fades out first) */}
      <div 
        ref={introTextRef} 
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto pointer-events-none"
      >
        <h1 className="text-5xl md:text-7xl text-white font-serif mb-6 drop-shadow-lg">
          Timeless Elegance
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
          Scroll to animate, move mouse to shift perspective.
        </p>
      </div>

      {/* Brand Text (Fades in last) */}
      <div 
        ref={brandTextRef} 
        className="absolute inset-0 z-20 flex items-center justify-center text-center px-4 pointer-events-none"
        style={{ opacity: 0 }} // Hidden by default until GSAP reveals it
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl text-white font-serif tracking-widest drop-shadow-2xl">
          GOSSIP CONFETTI
        </h1>
      </div>
    </section>
  );
}