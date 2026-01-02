import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X } from 'lucide-react';
import '../styles/IntroExperience.css';

const IntroExperience = ({ onComplete }) => {
  const containerRef = useRef(null);
  const [showSkip, setShowSkip] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sceneRef = useRef(null);

  useEffect(() => {
    // Show skip button after 1 second
    const skipTimer = setTimeout(() => setShowSkip(true), 1000);

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 50;
    camera.position.y = 20;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    containerRef.current.appendChild(renderer.domElement);

    // Particle System - City Nightlife Lights
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Color palette: amber, gold, purple, warm lights
    const colorPalette = [
      new THREE.Color(0xd97706), // Amber
      new THREE.Color(0xf59e0b), // Gold
      new THREE.Color(0x7c3aed), // Purple
      new THREE.Color(0xfbbf24), // Light Gold
      new THREE.Color(0x8b5cf6), // Light Purple
      new THREE.Color(0xfcd34d), // Warm Yellow
    ];

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a volumetric space
      const radius = Math.random() * 300 + 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) - 50;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 200;

      // Assign random color from palette
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Varying sizes for depth
      sizes[i] = Math.random() * 3 + 0.5;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('customColor', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Custom shader material for glowing particles
    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 customColor;
        varying vec3 vColor;
        uniform float time;
        
        void main() {
          vColor = customColor;
          vec3 pos = position;
          
          // Subtle drift motion
          pos.x += sin(time * 0.2 + position.y * 0.01) * 2.0;
          pos.y += cos(time * 0.15 + position.x * 0.01) * 2.0;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          // Circular soft glow
          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          
          // Soft glow effect
          alpha = pow(alpha, 2.0);
          
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    // Point lights for atmosphere
    const light1 = new THREE.PointLight(0x7c3aed, 2, 200);
    light1.position.set(50, 50, 50);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xd97706, 2, 200);
    light2.position.set(-50, -50, 0);
    scene.add(light2);

    // Animation variables
    let time = 0;
    const startTime = Date.now();
    const duration = 6000; // 6 seconds

    // Animation Loop
    const animate = () => {
      const animationId = requestAnimationFrame(animate);
      time += 0.01;

      // Update particle shader time
      particleMaterial.uniforms.time.value = time;

      // Smooth camera zoom out with easing
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Custom easing function (ease-out-cubic)
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const easedProgress = easeOutCubic(progress);

      // Camera movement: zoom out and slight rotation
      camera.position.z = 50 + easedProgress * 350;
      camera.position.y = 20 - easedProgress * 30;
      camera.lookAt(0, 0, -100);

      // Subtle particle rotation
      particles.rotation.y += 0.0005;
      particles.rotation.x += 0.0002;

      // Render
      renderer.render(scene, camera);

      // Auto-complete after duration
      if (progress >= 1 && !isTransitioning) {
        setIsTransitioning(true);
        setTimeout(() => {
          cancelAnimationFrame(animationId);
          onComplete();
        }, 500);
      }
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      clearTimeout(skipTimer);
      window.removeEventListener('resize', handleResize);
      const container = containerRef.current;
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [onComplete, isTransitioning]);

  const handleSkip = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => onComplete(), 300);
    }
  };

  return (
    <div 
      className={`intro-experience ${isTransitioning ? 'fade-out' : ''}`}
      ref={containerRef}
    >
      {/* Skip Button */}
      {showSkip && !isTransitioning && (
        <button 
          className="skip-button" 
          onClick={handleSkip}
          aria-label="Skip intro"
        >
          <span>Skip Intro</span>
          <X className="skip-icon" />
        </button>
      )}

      {/* Brand Text Overlay */}
      <div className="intro-overlay">
        <h1 className="intro-brand">Urban Nights</h1>
        <p className="intro-tagline">Where drinks meet the vibe</p>
      </div>
    </div>
  );
};

export default IntroExperience;