// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { motion } from 'framer-motion';

// // Register the GSAP plugin
// gsap.registerPlugin(ScrollTrigger);

// export function Hero() {
//   // 1. Tell TypeScript these refs point to specific HTML elements
//   const containerRef = useRef<HTMLElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
    
//     // 2. Safety Check: If canvas is null, stop running the code
//     if (!canvas) return; 

//     const context = canvas.getContext('2d');
//     if (!context) return; // Safety check for the context as well

//     const frameCount = 150; 
    
//     // 3. Tell TypeScript that 'index' is a number
//     const currentFrame = (index: number) => (
//       `/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
//     );

//     // 4. Tell TypeScript this array will hold HTMLImageElements
//     const images: HTMLImageElement[] = [];
//     const scrollTracker = { frame: 0 };

//     for (let i = 0; i < frameCount; i++) {
//       const img = new Image();
//       img.src = currentFrame(i);
//       images.push(img);
//     }

//     images[0].onload = render;

//     function render() {
//       // Double check canvas still exists before rendering
//       if (!canvas || !context) return;
      
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
      
//       const img = images[scrollTracker.frame];
//       if (!img) return;

//       // Keep the cover scaling but align the drawn image toward the top
//       // so the head area stays visible instead of being vertically centered.
//       const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
//       const x = (canvas.width / 2) - (img.width / 2) * scale;
//       const y = 0; // align to top
      
//       context.clearRect(0, 0, canvas.width, canvas.height);
//       context.drawImage(img, x, y, img.width * scale, img.height * scale);
//     }

//     const animation = gsap.to(scrollTracker, {
//       frame: frameCount - 1,
//       snap: "frame",
//       ease: "none",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "+=4000", 
//         scrub: 1.5,   
//         pin: true,
//       },
//       onUpdate: render,
//     });

//     window.addEventListener('resize', render);

//     return () => {
//       window.removeEventListener('resize', render);
//       animation.kill();
//       ScrollTrigger.getAll().forEach(t => t.kill());
//     };
//   }, []);

//   return (
//     <section id="home" ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden">
      
//       <canvas 
//         ref={canvasRef} 
//         className="absolute inset-0 w-full h-full block" 
//       />

//       <div className="absolute inset-0 bg-black/40" />

//       <div className="relative z-10 h-full flex items-center justify-center text-center px-4 max-w-5xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 className="text-5xl md:text-7xl text-white font-serif mb-6">
//             Timeless Elegance
//           </h1>
//           <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
//             Scroll to experience our curated collection of haute couture.
//           </p>
//         </motion.div>
//       </div>

//     </section>
//   );
// }


// import React, { useEffect, useRef } from 'react';
// import * as THREE from 'three';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { motion } from 'framer-motion';

// gsap.registerPlugin(ScrollTrigger);

// export function HeroCombined() {
//   const containerRef = useRef<HTMLElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);

//   useEffect(() => {
//     if (!canvasRef.current || !containerRef.current) return;

//     // 1. Scene Setup
//     const scene = new THREE.Scene();
//     const camera = new THREE.OrthographicCamera(
//       window.innerWidth / -2, window.innerWidth / 2,
//       window.innerHeight / 2, window.innerHeight / -2,
//       0.1, 10
//     );
//     camera.position.z = 1;

//     const renderer = new THREE.WebGLRenderer({ 
//       canvas: canvasRef.current, 
//       alpha: true,
//       antialias: true 
//     });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance

//     // 2. Load Textures for the Sequence
//     const textureLoader = new THREE.TextureLoader();
//     const frameCount = 150;
    
//     // Arrays to hold our 150 color textures and 150 depth textures
//     const colorTextures: THREE.Texture[] = [];
//     const depthTextures: THREE.Texture[] = [];

//     for (let i = 0; i < frameCount; i++) {
//       const frameStr = (i + 1).toString().padStart(3, '0');
//       // Replace with your actual paths!
//       colorTextures.push(textureLoader.load(`/frames/color-${frameStr}.jpg`));
//       depthTextures.push(textureLoader.load(`/frames/depth-${frameStr}.jpg`));
//     }

//     // 3. The Custom Shader Material
//     const material = new THREE.ShaderMaterial({
//       uniforms: {
//         tDiffuse: { value: colorTextures[0] }, // Start with frame 1
//         tDepth: { value: depthTextures[0] },   // Start with depth 1
//         uMouse: { value: new THREE.Vector2(0, 0) },
//         uIntensity: { value: 0.05 }
//       },
//       vertexShader: `
//         varying vec2 vUv;
//         void main() {
//           vUv = uv;
//           gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//         }
//       `,
//       fragmentShader: `
//         uniform sampler2D tDiffuse;
//         uniform sampler2D tDepth;
//         uniform vec2 uMouse;
//         uniform float uIntensity;
//         varying vec2 vUv;

//         void main() {
//           float depth = texture2D(tDepth, vUv).r;
//           vec2 parallax = uMouse * depth * uIntensity;
//           gl_FragColor = texture2D(tDiffuse, vUv + parallax);
//         }
//       `
//     });

//     const geometry = new THREE.PlaneGeometry(window.innerWidth, window.innerHeight);
//     const plane = new THREE.Mesh(geometry, material);
//     scene.add(plane);

//     // 4. GSAP Scroll Sequence
//     const scrollTracker = { frame: 0 };
    
//     const animation = gsap.to(scrollTracker, {
//       frame: frameCount - 1,
//       snap: "frame",
//       ease: "none",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "+=4000", 
//         scrub: 1.5,   
//         pin: true,
//       },
//       onUpdate: () => {
//         // Swap out the Three.js textures based on scroll position
//         const currentFrame = Math.round(scrollTracker.frame);
//         if (colorTextures[currentFrame] && depthTextures[currentFrame]) {
//           material.uniforms.tDiffuse.value = colorTextures[currentFrame];
//           material.uniforms.tDepth.value = depthTextures[currentFrame];
//         }
//       }
//     });

//     // 5. Mouse Tracking (Lerp for smoothness)
//     let targetMouse = new THREE.Vector2(0, 0);
//     let currentMouse = new THREE.Vector2(0, 0);

//     const handleMouseMove = (event: MouseEvent) => {
//       targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//       targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1; 
//     };
//     window.addEventListener('mousemove', handleMouseMove);

//     // 6. Resize Handling
//     const handleResize = () => {
//       const width = window.innerWidth;
//       const height = window.innerHeight;
//       renderer.setSize(width, height);
//       camera.left = width / -2;
//       camera.right = width / 2;
//       camera.top = height / 2;
//       camera.bottom = height / -2;
//       camera.updateProjectionMatrix();
//       plane.geometry.dispose();
//       plane.geometry = new THREE.PlaneGeometry(width, height);
//     };
//     window.addEventListener('resize', handleResize);

//     // 7. Render Loop
//     let animationFrameId: number;
//     const render = () => {
//       currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
//       currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
//       material.uniforms.uMouse.value = currentMouse;
      
//       renderer.render(scene, camera);
//       animationFrameId = requestAnimationFrame(render);
//     };
//     render();

//     // 8. Cleanup
//     return () => {
//       window.removeEventListener('mousemove', handleMouseMove);
//       window.removeEventListener('resize', handleResize);
//       animation.kill();
//       ScrollTrigger.getAll().forEach(t => t.kill());
//       cancelAnimationFrame(animationFrameId);
//       geometry.dispose();
//       material.dispose();
//       renderer.dispose();
//       // Dispose textures to free GPU memory
//       colorTextures.forEach(t => t.dispose());
//       depthTextures.forEach(t => t.dispose());
//     };
//   }, []);

//   return (
//     <section id="home" ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden">
//       <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block touch-none" />
//       <div className="absolute inset-0 bg-black/40 pointer-events-none" />

//       <div className="relative z-10 h-full flex items-center justify-center text-center px-4 max-w-5xl mx-auto pointer-events-none">
//         <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
//           <h1 className="text-5xl md:text-7xl text-white font-serif mb-6 drop-shadow-lg">
//             Dynamic Depth
//           </h1>
//           <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
//             Scroll to animate, move mouse to shift perspective.
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


import React, { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useLayoutEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // 1. Scene Setup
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

    // 2. Load Your 150 EZGIF Frames
    const textureLoader = new THREE.TextureLoader();
    const frameCount = 150;
    const colorTextures: THREE.Texture[] = [];

    for (let i = 0; i < frameCount; i++) {
      // Formats the number to always have 3 digits (e.g., 001, 015, 150)
      const frameStr = (i + 1).toString().padStart(3, '0');
      const imagePath = `/frames/ezgif-frame-${frameStr}.jpg`;
      colorTextures.push(textureLoader.load(imagePath));
    }

    // 3. Faux-Depth Shader Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: colorTextures[0] }, 
        uMouse: { value: new THREE.Vector2(0, 0) },
        uIntensity: { value: 0.02 } // Controls how much the image shifts with the mouse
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

    // 4. GSAP Scroll Sequence for 150 Frames
    const scrollTracker = { frame: 0 };
    
    const animation = gsap.to(scrollTracker, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=4000", // The scrolling distance required to play all frames
        scrub: 1.5,   
        pin: true,
      },
      onUpdate: () => {
        const currentFrame = Math.round(scrollTracker.frame);
        // Safety check to ensure the texture exists before rendering it
        if (colorTextures[currentFrame]) {
          material.uniforms.tDiffuse.value = colorTextures[currentFrame];
        }
      }
    });

    // 5. Mouse Tracking for the Depth Effect
    let targetMouse = new THREE.Vector2(0, 0);
    let currentMouse = new THREE.Vector2(0, 0);

    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1; 
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 6. Resize Handling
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

    // 7. Render Loop
    let animationFrameId: number;
    const render = () => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      material.uniforms.uMouse.value = currentMouse;
      
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(render);
    };
    
    // Slight delay to ensure the first few textures load before rendering
    setTimeout(render, 100);

    // 8. Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      animation.kill();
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

      <div className="relative z-10 h-full flex items-center justify-center text-center px-4 max-w-5xl mx-auto pointer-events-none">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl text-white font-serif mb-6 drop-shadow-lg">
            Timeless Elegance
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
            Scroll to animate, move mouse to shift perspective.
          </p>
        </motion.div>
      </div>
    </section>
  );
}