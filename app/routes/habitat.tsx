import type { Route } from "./+types/habitat";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars, Text, Environment } from "@react-three/drei";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Habitat • One Planet" }];
}

type HabitatElement = {
  id: string;
  name: string;
  unlocked: boolean;
  level: number;
  description: string;
  color: string;
  position: [number, number, number];
};

const habitatElements: HabitatElement[] = [
  {
    id: "tree",
    name: "Eco Tree",
    unlocked: true,
    level: 3,
    description: "A magnificent tree that grows with your eco-actions",
    color: "#22c55e",
    position: [0, 0, 0]
  },
  {
    id: "pond",
    name: "Clean Water Pond",
    unlocked: true,
    level: 2,
    description: "Crystal clear water from your conservation efforts",
    color: "#00d1ff",
    position: [3, 0, 2]
  },
  {
    id: "windmill",
    name: "Wind Turbine",
    unlocked: true,
    level: 1,
    description: "Renewable energy generator",
    color: "#fbbf24",
    position: [-3, 0, -2]
  },
  {
    id: "garden",
    name: "Organic Garden",
    unlocked: false,
    level: 0,
    description: "Unlock by completing 10 eco-challenges",
    color: "#8b5cf6",
    position: [0, 0, 4]
  },
  {
    id: "solar",
    name: "Solar Panel Array",
    unlocked: false,
    level: 0,
    description: "Unlock by reaching Level 15",
    color: "#f97316",
    position: [-4, 0, 3]
  }
];

export default function Habitat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedElement, setSelectedElement] = useState<HabitatElement | null>(null);
  const [viewMode, setViewMode] = useState<"overview" | "close">("overview");

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".habitat-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, []);

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3">
          <h1 className="text-3xl font-extrabold text-white mb-4">Eco-friendly Habitat</h1>
          <p className="text-gray-200 mb-6">Your personalized ecosystem grows with your environmental actions.</p>
          
          <div className="space-y-4">
            {habitatElements.map((element) => (
              <div 
                key={element.id}
                className={`habitat-card glass-panel p-4 cursor-pointer transition-all duration-200 ${
                  selectedElement?.id === element.id ? 'ring-2 ring-cyan-400' : 'hover:bg-white/10'
                } ${!element.unlocked ? 'opacity-50' : ''}`}
                onClick={() => element.unlocked && setSelectedElement(element)}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: element.color }}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-white">{element.name}</div>
                    <div className="text-sm text-gray-300">
                      {element.unlocked ? `Level ${element.level}` : 'Locked'}
                    </div>
                  </div>
                  {element.unlocked && (
                    <div className="text-green-400">✓</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 habitat-card glass-panel p-4">
            <h3 className="font-semibold text-white mb-3">Progress Stats</h3>
            <div className="space-y-2 text-sm text-gray-200">
              <div className="flex justify-between">
                <span>Elements Unlocked:</span>
                <span className="text-cyan-300">{habitatElements.filter(e => e.unlocked).length}/{habitatElements.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Level:</span>
                <span className="text-green-400">{habitatElements.reduce((sum, e) => sum + e.level, 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Eco Score:</span>
                <span className="text-yellow-400">2,450</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3">
          <div className="habitat-card glass-panel p-6 h-[600px] relative overflow-hidden">
            <div className="absolute inset-0">
              <Canvas camera={{ position: viewMode === "overview" ? [8, 5, 8] : [3, 2, 3], fov: 60 }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <Stars radius={200} depth={100} count={3000} factor={4} fade speed={1} />
                
                {/* Ground */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
                  <planeGeometry args={[20, 20]} />
                  <meshStandardMaterial color="#1a4d3a" />
                </mesh>

                {/* Habitat Elements */}
                {habitatElements.map((element) => {
                  if (!element.unlocked) return null;
                  
                  return (
                    <Float key={element.id} speed={1 + element.level * 0.2} rotationIntensity={0.5} floatIntensity={0.3}>
                      <mesh position={element.position}>
                        {element.id === "tree" && (
                          <>
                            <cylinderGeometry args={[0.3, 0.5, 2, 8]} />
                            <meshStandardMaterial color="#8b4513" />
                            <mesh position={[0, 1.5, 0]}>
                              <sphereGeometry args={[1.2, 8, 6]} />
                              <meshStandardMaterial color={element.color} />
                            </mesh>
                          </>
                        )}
                        {element.id === "pond" && (
                          <mesh>
                            <cylinderGeometry args={[1.5, 1.5, 0.2, 16]} />
                            <meshStandardMaterial color={element.color} transparent opacity={0.7} />
                          </mesh>
                        )}
                        {element.id === "windmill" && (
                          <>
                            <cylinderGeometry args={[0.1, 0.1, 2, 8]} />
                            <meshStandardMaterial color="#666" />
                            <mesh position={[0, 1.2, 0]} rotation={[0, 0, Math.PI / 4]}>
                              <boxGeometry args={[0.1, 0.8, 0.1]} />
                              <meshStandardMaterial color={element.color} />
                            </mesh>
                          </>
                        )}
                        {element.id === "garden" && (
                          <mesh>
                            <boxGeometry args={[2, 0.1, 2]} />
                            <meshStandardMaterial color={element.color} />
                          </mesh>
                        )}
                        {element.id === "solar" && (
                          <mesh rotation={[Math.PI / 6, 0, 0]}>
                            <planeGeometry args={[2, 1]} />
                            <meshStandardMaterial color={element.color} />
                          </mesh>
                        )}
                      </mesh>
                    </Float>
                  );
                })}

                <OrbitControls 
                  enableZoom={true} 
                  enablePan={true}
                  minDistance={2}
                  maxDistance={15}
                />
              </Canvas>
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setViewMode("overview")}
                className={`px-3 py-1 rounded text-sm ${
                  viewMode === "overview" 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-white/20 text-gray-300 hover:bg-white/30'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setViewMode("close")}
                className={`px-3 py-1 rounded text-sm ${
                  viewMode === "close" 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-white/20 text-gray-300 hover:bg-white/30'
                }`}
              >
                Close-up
              </button>
            </div>
          </div>

          {selectedElement && (
            <div className="mt-6 habitat-card glass-panel p-6">
              <h3 className="text-xl font-semibold text-white mb-2">{selectedElement.name}</h3>
              <p className="text-gray-200 mb-4">{selectedElement.description}</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: selectedElement.color }}
                  />
                  <span className="text-gray-300">Level {selectedElement.level}</span>
                </div>
                <div className="text-green-400">✓ Unlocked</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}