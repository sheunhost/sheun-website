import React, { useEffect, useRef, useState } from "react";
import { Cpu, ArrowRight, Play, Pause, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { checkWebGLSupport, prefersReducedMotion, disposeThreeScene } from "../lib/threeUtils";

interface TechnicalCapability {
  title: string;
  pillarTag: string;
  detail: string;
  impact: string;
  color: string;
}

const capabilities: TechnicalCapability[] = [
  {
    title: "Clean Liquid & Asset Speed",
    pillarTag: "Store Performance",
    detail: "Removing leftover app scripts, minimizing render-blocking CSS, and streamlining Liquid sections helps mobile product and collection pages load smoothly.",
    impact: "Faster mobile browsing & lower bounce rates",
    color: "#A78BFA"
  },
  {
    title: "Online Store 2.0 Architecture",
    pillarTag: "Custom Engineering",
    detail: "Modular sections, Metafields, and clean template structure make storefront updates dependable while resolving layout bugs and third-party app conflicts.",
    impact: "Maintainable code without fragile workarounds",
    color: "#F472B6"
  },
  {
    title: "Conversion & Checkout UX",
    pillarTag: "Buyer Journey",
    detail: "Clearer product hierarchy, reliable variant selectors, and streamlined cart-to-checkout flows eliminate mobile friction where high-intent shoppers drop off.",
    impact: "Clearer product discovery & checkout flow",
    color: "#C4B5FD"
  },
  {
    title: "Technical SEO & Migration Hygiene",
    pillarTag: "Search Foundations",
    detail: "Semantic headings, canonical tags, JSON-LD structured data, and verified 301 redirects protect search equity during builds and platform migrations.",
    impact: "Searchable structure across moves & redesigns",
    color: "#FB923C"
  }
];

export default function Shopify3DEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [threeLoaded, setThreeLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [activeModule, setActiveModule] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const sceneRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const coreMeshRef = useRef<any>(null);
  const ring1Ref = useRef<any>(null);
  const ring2Ref = useRef<any>(null);
  const ring3Ref = useRef<any>(null);
  const particlesRef = useRef<any>(null);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsIntersecting(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0.05
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isIntersecting || threeLoaded || loadError) return;

    if (!checkWebGLSupport() || prefersReducedMotion()) {
      setLoadError(true);
      return;
    }

    let isMounted = true;

    import("three")
      .then((THREE) => {
        if (!isMounted) return;
        initThreeScene(THREE);
        setThreeLoaded(true);
      })
      .catch((err) => {
        console.error("Three.js progressive load error:", err);
        if (isMounted) setLoadError(true);
      });

    return () => {
      isMounted = false;
    };
  }, [isIntersecting, threeLoaded, loadError]);

  const initThreeScene = (THREE: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.clientWidth || 400;
    const height = canvas.clientHeight || 400;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
      depth: true,
      stencil: false
    });

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xf97316, 2.2, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xec4899, 2.8, 20);
    pointLight2.position.set(-5, -3, 3);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x7c3aed, 2.5, 20);
    pointLight3.position.set(0, 5, -4);
    scene.add(pointLight3);

    const coreGeo = new THREE.IcosahedronGeometry(1.6, isMobile ? 0 : 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x16161e,
      roughness: 0.18,
      metalness: 0.85,
      wireframe: false,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);
    coreMeshRef.current = coreMesh;

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const wireframeMesh = new THREE.Mesh(coreGeo, wireframeMat);
    wireframeMesh.scale.set(1.05, 1.05, 1.05);
    coreMesh.add(wireframeMesh);

    const createRing = (radius: number, tube: number, color: number, rotX: number, rotY: number) => {
      const geo = new THREE.TorusGeometry(radius, tube, 6, isMobile ? 24 : 48);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.75
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = rotX;
      ring.rotation.y = rotY;
      scene.add(ring);
      return ring;
    };

    ring1Ref.current = createRing(2.3, 0.02, 0xf97316, Math.PI / 3, Math.PI / 6);
    ring2Ref.current = createRing(2.8, 0.025, 0xec4899, -Math.PI / 4, Math.PI / 4);
    ring3Ref.current = createRing(3.3, 0.02, 0x7c3aed, Math.PI / 2.2, 0);

    const particleCount = isMobile ? 60 : 140;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const r = 2.0 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: isMobile ? 0.05 : 0.07,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    const handleResize = () => {
      if (!canvas || !rendererRef.current) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h, false);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    startRenderLoop(camera);
  };

  const startRenderLoop = (camera: any) => {
    let clock = 0;

    const animate = () => {
      if (isPaused || !isIntersecting) {
        animFrameIdRef.current = null;
        return;
      }

      clock += 0.015;

      mouseCurrentRef.current.x += (mouseTargetRef.current.x - mouseCurrentRef.current.x) * 0.05;
      mouseCurrentRef.current.y += (mouseTargetRef.current.y - mouseCurrentRef.current.y) * 0.05;

      if (coreMeshRef.current) {
        coreMeshRef.current.rotation.y = clock * 0.4 + mouseCurrentRef.current.x * 0.8;
        coreMeshRef.current.rotation.x = clock * 0.25 + mouseCurrentRef.current.y * 0.6;
      }

      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += 0.008;
        ring1Ref.current.rotation.y += 0.004;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= 0.01;
        ring2Ref.current.rotation.x += 0.005;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.z += 0.006;
      }

      if (particlesRef.current) {
        particlesRef.current.rotation.y = clock * 0.05;
      }

      if (rendererRef.current && sceneRef.current) {
        rendererRef.current.render(sceneRef.current, camera);
      }

      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
    }

    animFrameIdRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (!threeLoaded || !rendererRef.current || !sceneRef.current) return;

    if (isIntersecting && !isPaused) {
      if (!animFrameIdRef.current && cameraRef.current) {
        startRenderLoop(cameraRef.current);
      }
    } else {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
    }

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
    };
  }, [isIntersecting, isPaused, threeLoaded]);

  useEffect(() => {
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      disposeThreeScene(sceneRef.current, rendererRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseTargetRef.current = { x: x * 2, y: y * 2 };
  };

  const handlePointerLeave = () => {
    mouseTargetRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-28 bg-[#101015] text-[#F9FAFB] relative overflow-hidden border-y border-white/10"
      aria-label="Technical Capabilities and Shopify Store Performance"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316] z-20" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header Section */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-[#F472B6]">
            <Layers size={14} className="text-[#FB923C]" />
            Technical Architecture &amp; Performance
          </div>

          <h2 className="section-h2 font-bold tracking-tight text-[#F9FAFB]">
            Built for Storefront Speed,{" "}
            <span className="text-[#C4B5FD] italic font-serif font-light">Stability, and Conversion</span>
          </h2>

          <p className="text-[#F9FAFB]/85 text-base sm:text-lg leading-relaxed max-w-2xl">
            Slow Liquid templates, leftover app scripts, and fragmented product layouts quietly cost online stores mobile sales. Every Shopify build and migration focuses on clean code, reliable checkout paths, and strong search foundations.
          </p>
        </div>

        {/* 3D Scene and Technical Capability Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* 3D Interactive Canvas Column */}
          <div className="lg:col-span-5 relative">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative w-full aspect-square max-w-[460px] mx-auto rounded-3xl bg-[#16161E] border border-white/15 p-4 shadow-2xl overflow-hidden"
            >
              {/* Controls bar overlay */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-2 bg-[#101015]/90 px-3 py-1.5 rounded-full border border-white/15 text-[11px] font-mono text-[#F9FAFB]/90">
                  <span className="w-2 h-2 rounded-full bg-[#7C3AED]" aria-hidden="true" />
                  <span>{threeLoaded ? "Interactive Architecture" : "Storefront Architecture"}</span>
                </div>

                {threeLoaded && (
                  <button
                    type="button"
                    onClick={() => setIsPaused(!isPaused)}
                    className="p-2 rounded-full bg-white/10 hover:bg-[#7C3AED] text-white transition-colors cursor-pointer"
                    title={isPaused ? "Resume Animation" : "Pause Animation"}
                    aria-label={isPaused ? "Resume Animation" : "Pause Animation"}
                  >
                    {isPaused ? <Play size={14} /> : <Pause size={14} />}
                  </button>
                )}
              </div>

              {!loadError ? (
                <canvas
                  ref={canvasRef}
                  className={`w-full h-full block cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                    threeLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  aria-label="Interactive 3D visualization of Shopify technical architecture layers"
                />
              ) : null}

              {(!threeLoaded || loadError) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#16161E] z-10 space-y-4">
                  <div className="w-20 h-20 rounded-2xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center">
                    <Cpu size={34} className="text-[#C4B5FD]" />
                  </div>
                  <div>
                    <h3 className="text-[#F9FAFB] font-bold text-lg">Shopify Speed Architecture</h3>
                    <p className="text-[#F9FAFB]/75 text-xs mt-1 max-w-xs leading-relaxed">
                      Clean Online Store 2.0 sections, pruned scripts, and structured data layers.
                    </p>
                  </div>
                </div>
              )}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#F9FAFB]/85 bg-[#101015]/85 px-3 py-1 rounded-full border border-white/15 whitespace-nowrap">
                  {isMobile ? "Shopify OS 2.0 Core" : "Hover or Drag to Inspect"}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Capability Cards Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-3.5">
              {capabilities.map((item, index) => {
                const isActive = activeModule === index;
                return (
                  <button
                    type="button"
                    key={item.title}
                    onClick={() => setActiveModule(index)}
                    aria-pressed={isActive}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1C1C26] border-[#7C3AED] shadow-xl shadow-[#7C3AED]/15"
                        : "bg-[#16161E] border-white/10 hover:bg-[#1C1C26] hover:border-white/25"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          />
                          <h3 className="font-bold text-[#F9FAFB] text-base sm:text-lg tracking-tight">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-[#F9FAFB]/80 text-sm leading-relaxed pl-5">
                          {item.detail}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0 pl-5 sm:pl-0">
                        <span
                          className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10"
                          style={{ color: item.color }}
                        >
                          {item.pillarTag}
                        </span>
                        <p className="text-[11px] text-[#F9FAFB]/75 font-medium mt-1.5 max-w-[170px] sm:ml-auto">
                          {item.impact}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-white/10">
              <span className="text-xs text-[#F9FAFB]/80 font-medium">
                Want to benchmark speed and conversion friction on your current storefront?
              </span>
              <Link
                to="/calculator"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F472B6] hover:text-white transition-colors shrink-0"
              >
                Open Store Calculator <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
