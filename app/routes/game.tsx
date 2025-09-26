import type { Route } from "./+types/game";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "One Planet • Game" },
    { name: "description", content: "Play the One Planet mini-game." },
  ];
}

type GameMode = "identify" | "collect" | "quiz";

type Species = {
  id: string;
  name: string;
  type: "tree" | "plant" | "animal";
  image: string;
  description: string;
  benefits: string[];
  habitat: string;
  conservation: string;
  points: number;
};

const species: Species[] = [
  {
    id: "1",
    name: "Banyan Tree",
    type: "tree",
    image: "🌳",
    description: "A large, evergreen tree with aerial roots that grow into thick trunks.",
    benefits: [
      "Provides shade and cooling",
      "Absorbs CO₂ and produces oxygen",
      "Prevents soil erosion",
      "Supports biodiversity",
      "Traditional medicinal uses"
    ],
    habitat: "Tropical and subtropical regions",
    conservation: "Protected in many areas due to cultural significance",
    points: 100
  },
  {
    id: "2",
    name: "Neem Tree",
    type: "tree",
    image: "🌿",
    description: "A fast-growing tree known for its medicinal properties and pest resistance.",
    benefits: [
      "Natural pesticide properties",
      "Air purification",
      "Medicinal uses in Ayurveda",
      "Drought resistant",
      "Supports pollinators"
    ],
    habitat: "Dry, arid regions",
    conservation: "Widely planted for environmental benefits",
    points: 120
  },
  {
    id: "3",
    name: "Tulsi (Holy Basil)",
    type: "plant",
    image: "🌱",
    description: "A sacred plant in Hindu culture with numerous medicinal properties.",
    benefits: [
      "Antibacterial and antiviral properties",
      "Improves air quality",
      "Stress relief and mental health",
      "Boosts immunity",
      "Easy to grow at home"
    ],
    habitat: "Tropical regions, commonly grown in gardens",
    conservation: "Cultivated widely for medicinal use",
    points: 80
  },
  {
    id: "4",
    name: "Peepal Tree",
    type: "tree",
    image: "🌳",
    description: "A sacred fig tree considered holy in many cultures.",
    benefits: [
      "Excellent air purifier",
      "Releases oxygen 24/7",
      "Supports diverse wildlife",
      "Cultural and spiritual significance",
      "Long lifespan (up to 2000 years)"
    ],
    habitat: "Tropical and subtropical areas",
    conservation: "Protected due to religious significance",
    points: 150
  },
  {
    id: "5",
    name: "Bengal Tiger",
    type: "animal",
    image: "🐅",
    description: "The national animal of India, a majestic apex predator.",
    benefits: [
      "Maintains ecosystem balance",
      "Controls herbivore populations",
      "Indicates healthy forest ecosystem",
      "Tourism and economic value",
      "Cultural significance"
    ],
    habitat: "Dense forests, mangroves, grasslands",
    conservation: "Endangered - protected in national parks",
    points: 200
  },
  {
    id: "6",
    name: "Indian Elephant",
    type: "animal",
    image: "🐘",
    description: "The largest land animal in Asia, known for its intelligence.",
    benefits: [
      "Seed dispersal",
      "Creates pathways for other animals",
      "Maintains forest structure",
      "Cultural and religious importance",
      "Ecotourism value"
    ],
    habitat: "Forests, grasslands, wetlands",
    conservation: "Endangered - protected under wildlife laws",
    points: 180
  },
  {
    id: "7",
    name: "Peacock",
    type: "animal",
    image: "🦚",
    description: "India's national bird, known for its beautiful plumage and courtship display.",
    benefits: [
      "Controls insect populations",
      "Seed dispersal",
      "Cultural and artistic inspiration",
      "Tourism attraction",
      "Indicates healthy ecosystem"
    ],
    habitat: "Forests, grasslands, agricultural areas",
    conservation: "Protected as national bird",
    points: 90
  },
  {
    id: "8",
    name: "Lotus",
    type: "plant",
    image: "🪷",
    description: "India's national flower, a symbol of purity and enlightenment.",
    benefits: [
      "Water purification",
      "Medicinal properties",
      "Cultural and spiritual significance",
      "Supports aquatic life",
      "Beautiful ornamental value"
    ],
    habitat: "Freshwater ponds and lakes",
    conservation: "Cultivated and protected",
    points: 70
  }
];

export default function Game() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);
  const [gameMode, setGameMode] = useState<GameMode>("identify");
  const [currentSpecies, setCurrentSpecies] = useState<Species | null>(null);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".game-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [gameMode]);

  const startGame = (mode: GameMode) => {
    setGameMode(mode);
    setGameStarted(true);
    setScore(0);
    setStreak(0);
    if (mode === "identify") {
      startIdentifyGame();
    }
  };

  const startIdentifyGame = () => {
    const randomSpecies = species[Math.floor(Math.random() * species.length)];
    setCurrentSpecies(randomSpecies);
    setSelectedSpecies(null);
    setShowResult(false);
  };

  const handleSpeciesSelect = (species: Species) => {
    setSelectedSpecies(species);
    setShowResult(true);
    
    if (species.id === currentSpecies?.id) {
      setScore(prev => prev + species.points + (streak * 10));
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    startIdentifyGame();
  };

  const resetGame = () => {
    setGameStarted(false);
    setScore(0);
    setStreak(0);
    setCurrentSpecies(null);
    setSelectedSpecies(null);
    setShowResult(false);
  };

  if (!gameStarted) {
    return (
      <main ref={containerRef} className="container mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Environmental Games</h1>
          <p className="text-gray-200 text-lg">Learn about trees, plants, and animals while having fun!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="game-card glass-panel p-8 text-center cursor-pointer hover:scale-105 transition-transform duration-200" onClick={() => startGame("identify")}>
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-white mb-4">Identify Species</h3>
            <p className="text-gray-200 mb-6">Test your knowledge by identifying trees, plants, and animals. Learn about their benefits and conservation status.</p>
            <div className="text-cyan-300 font-semibold">100-200 points per correct answer</div>
          </div>

          <div className="game-card glass-panel p-8 text-center cursor-pointer hover:scale-105 transition-transform duration-200" onClick={() => startGame("collect")}>
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-2xl font-semibold text-white mb-4">Collect & Learn</h3>
            <p className="text-gray-200 mb-6">Collect different species and discover their environmental benefits. Build your eco-collection!</p>
            <div className="text-green-400 font-semibold">50-150 points per collection</div>
          </div>

          <div className="game-card glass-panel p-8 text-center cursor-pointer hover:scale-105 transition-transform duration-200" onClick={() => startGame("quiz")}>
            <div className="text-6xl mb-4">🧠</div>
            <h3 className="text-2xl font-semibold text-white mb-4">Eco Quiz</h3>
            <p className="text-gray-200 mb-6">Answer questions about environmental science, conservation, and sustainability.</p>
            <div className="text-yellow-400 font-semibold">75-125 points per question</div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="glass-panel p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">Game Features</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-200">
              <div>• Learn about 50+ species</div>
              <div>• Discover environmental benefits</div>
              <div>• Track conservation status</div>
              <div>• Earn badges and achievements</div>
              <div>• Compete on leaderboards</div>
              <div>• Real-world impact tracking</div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (gameMode === "identify") {
    return (
      <main ref={containerRef} className="container mx-auto px-6 py-16">
        <div className="glass-panel p-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">🔍 Identify Species</h2>
              <p className="text-gray-200">What is this species? Select the correct answer below.</p>
            </div>
            <div className="text-right">
              <div className="text-cyan-300 font-bold text-xl">{score.toLocaleString()} pts</div>
              <div className="text-orange-400 text-sm">Streak: {streak}</div>
            </div>
          </div>

          {currentSpecies && (
            <div className="text-center mb-8">
              <div className="text-8xl mb-4">{currentSpecies.image}</div>
              <div className="text-lg text-gray-200 mb-4">{currentSpecies.description}</div>
              <div className="text-sm text-gray-400">Habitat: {currentSpecies.habitat}</div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {species.map((spec) => (
              <button
                key={spec.id}
                onClick={() => handleSpeciesSelect(spec)}
                disabled={showResult}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  showResult
                    ? spec.id === currentSpecies?.id
                      ? "border-green-400 bg-green-500/20"
                      : selectedSpecies?.id === spec.id
                      ? "border-red-400 bg-red-500/20"
                      : "border-gray-600 opacity-50"
                    : "border-white/20 hover:border-white/40 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{spec.image}</span>
                  <div className="text-left">
                    <div className="text-white font-semibold">{spec.name}</div>
                    <div className="text-gray-300 text-sm">{spec.type}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {showResult && (
            <div className="mb-6">
              <div className={`text-center p-4 rounded-lg mb-4 ${
                selectedSpecies?.id === currentSpecies?.id
                  ? "bg-green-500/20 border border-green-500"
                  : "bg-red-500/20 border border-red-500"
              }`}>
                <div className={`text-xl font-semibold mb-2 ${
                  selectedSpecies?.id === currentSpecies?.id ? "text-green-400" : "text-red-400"
                }`}>
                  {selectedSpecies?.id === currentSpecies?.id ? "✅ Correct!" : "❌ Incorrect"}
                </div>
                <div className="text-white">
                  This is a <strong>{currentSpecies?.name}</strong> ({currentSpecies?.type})
                </div>
                {selectedSpecies?.id === currentSpecies?.id && (
                  <div className="text-green-300 font-semibold mt-2">
                    +{currentSpecies?.points} points {streak > 1 && `(+${streak * 10} streak bonus)`}
                  </div>
                )}
              </div>

              <div className="glass-panel p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Environmental Benefits:</h4>
                <ul className="space-y-2">
                  {currentSpecies?.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-gray-200 flex items-start gap-2">
                      <span className="text-green-400 mt-1">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-blue-500/20 rounded-lg">
                  <div className="text-blue-400 font-semibold">Conservation Status:</div>
                  <div className="text-gray-200 text-sm">{currentSpecies?.conservation}</div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            {showResult ? (
              <button
                onClick={nextQuestion}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-semibold rounded-lg transition-all duration-200"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors"
              >
                Back to Menu
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  // Placeholder for other game modes
  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="glass-panel p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
        <p className="text-gray-200 mb-6">This game mode is under development.</p>
        <button
          onClick={resetGame}
          className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg transition-colors"
        >
          Back to Menu
        </button>
      </div>
    </main>
  );
}