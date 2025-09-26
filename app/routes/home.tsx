import type { Route } from "./+types/home";
import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "One Planet • Home" },
    { name: "description", content: "A gamified journey to heal our world. Explore, complete quests, and level up." },
  ];
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const [showTips, setShowTips] = useState(false);

  useEffect(() => {
    if (!heroRef.current || !featuresRef.current) return;
    
    // Import GSAP only on client side
    import("gsap").then(({ default: gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".hero-heading",
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
          );

          gsap.fromTo(
            featuresRef.current,
            { opacity: 0, y: 80 },
            {
              opacity: 1,
              y: 0,
              scrollTrigger: {
                trigger: featuresRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              duration: 1,
            }
          );
        }, heroRef);
        
        return () => ctx.revert();
      });
    });
  }, []);

  const environmentalTips = [
    {
      title: "Reduce Energy Consumption",
      tips: [
        "Switch to LED bulbs - they use 75% less energy",
        "Unplug devices when not in use",
        "Use natural light during the day",
        "Set thermostat 2°C higher in summer, 2°C lower in winter"
      ]
    },
    {
      title: "Water Conservation",
      tips: [
        "Fix leaky faucets immediately",
        "Take shorter showers (5 minutes max)",
        "Collect rainwater for plants",
        "Use a bucket instead of hose for car washing"
      ]
    },
    {
      title: "Waste Reduction",
      tips: [
        "Use reusable bags, bottles, and containers",
        "Compost organic waste",
        "Buy products with minimal packaging",
        "Repair instead of replacing when possible"
      ]
    },
    {
      title: "Sustainable Transportation",
      tips: [
        "Walk or cycle for short distances",
        "Use public transportation",
        "Carpool with friends and colleagues",
        "Consider electric or hybrid vehicles"
      ]
    },
    {
      title: "Green Living",
      tips: [
        "Plant native trees and plants",
        "Use eco-friendly cleaning products",
        "Support local and organic food",
        "Reduce meat consumption"
      ]
    }
  ];

  return (
    <main>
      <div className="gaming-grid-overlay" />
      <MouseFollower />

      <section ref={heroRef} className="relative min-h-[90svh] flex items-center">
        <div className="absolute inset-0 -z-[1]">
          <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <Stars radius={80} depth={50} count={2500} factor={4} fade speed={1} />
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1.2}>
              <mesh>
                <icosahedronGeometry args={[1.6, 1]} />
                <meshStandardMaterial color="#22c55e" metalness={0.3} roughness={0.2} />
              </mesh>
            </Float>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>

        <div className="container mx-auto px-6 py-24">
          <div className="glass-panel p-8 md:p-12 max-w-3xl">
            <h1 className="hero-heading text-5xl md:text-7xl font-extrabold tracking-tight text-white">
              One Planet
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-200">
              A gamified journey to heal our world. Explore, complete quests, and level up.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                to="/game"
                className="px-6 py-3 rounded-lg bg-green-500 hover:bg-green-400 text-white font-semibold"
              >
                Play Game
              </Link>
              <button
                onClick={() => setShowTips(true)}
                className="px-6 py-3 rounded-lg border border-green-400/50 text-green-300 hover:bg-green-500/20"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" ref={featuresRef} className="container mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Quests", desc: "Daily and weekly eco missions with rewards." },
            { title: "Leaderboard", desc: "Climb ranks and compete with friends." },
            { title: "Artifacts", desc: "Collect rare items and cosmetics." },
          ].map((f) => (
            <div key={f.title} className="glass-panel p-6 text-white">
              <h3 className="text-2xl font-bold">{f.title}</h3>
              <p className="mt-2 text-gray-200">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {showTips && (
        <EnvironmentalTipsModal onClose={() => setShowTips(false)} tips={environmentalTips} />
      )}
    </main>
  );
}

function EnvironmentalTipsModal({ onClose, tips }: { onClose: () => void; tips: any[] }) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-panel p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-3xl font-bold text-white">🌱 Environmental Tips & Methods</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {tips.map((category, index) => (
            <div key={index} className="glass-panel p-6">
              <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.tips.map((tip: string, tipIndex: number) => (
                  <li key={tipIndex} className="text-gray-200 flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white font-semibold rounded-lg transition-all duration-200"
          >
            Start Your Eco Journey
          </button>
        </div>
      </div>
    </div>
  );
}

function MouseFollower() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return <div ref={ref} className="mouse-follower" />;
}
