import type { Route } from "./+types/learning";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Learning • One Planet" }];
}

type GameType = "simulation" | "dragdrop" | "puzzle";

type Game = {
  id: string;
  title: string;
  type: GameType;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  points: number;
  icon: string;
};

const games: Game[] = [
  {
    id: "1",
    title: "Eco-System Simulation",
    type: "simulation",
    description: "Build and manage your own ecosystem. Balance plants, animals, and resources.",
    difficulty: "medium",
    points: 200,
    icon: "🌱"
  },
  {
    id: "2",
    title: "Recycle Sorting Challenge",
    type: "dragdrop",
    description: "Drag and drop items into correct recycling bins. Learn proper waste management.",
    difficulty: "easy",
    points: 150,
    icon: "♻️"
  },
  {
    id: "3",
    title: "Climate Puzzle",
    type: "puzzle",
    description: "Solve puzzles about climate change, renewable energy, and environmental solutions.",
    difficulty: "hard",
    points: 300,
    icon: "🧩"
  },
  {
    id: "4",
    title: "Water Cycle Adventure",
    type: "simulation",
    description: "Follow water through its journey from clouds to oceans. Learn about the water cycle.",
    difficulty: "easy",
    points: 120,
    icon: "💧"
  },
  {
    id: "5",
    title: "Carbon Footprint Calculator",
    type: "dragdrop",
    description: "Calculate your carbon footprint by organizing daily activities and their impacts.",
    difficulty: "medium",
    points: 250,
    icon: "🌍"
  },
  {
    id: "6",
    title: "Renewable Energy Puzzle",
    type: "puzzle",
    description: "Match renewable energy sources with their benefits and applications.",
    difficulty: "hard",
    points: 280,
    icon: "⚡"
  }
];

export default function Learning() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [gameType, setGameType] = useState<GameType | "all">("all");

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
  }, [gameType]);

  const filteredGames = gameType === "all" ? games : games.filter(game => game.type === gameType);

  const renderGameContent = (game: Game) => {
    switch (game.type) {
      case "simulation":
        return <EcosystemSimulation />;
      case "dragdrop":
        return <RecycleSortingGame />;
      case "puzzle":
        return <ClimatePuzzle />;
      default:
        return null;
    }
  };

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Interactive Learning Games</h1>
        <p className="text-gray-200 text-lg">Learn environmental concepts through fun, interactive games</p>
      </div>

      {/* Game Type Filter */}
      <div className="flex justify-center gap-4 mb-8">
        {[
          { type: "all", label: "All Games", icon: "🎮" },
          { type: "simulation", label: "Simulations", icon: "🌱" },
          { type: "dragdrop", label: "Drag & Drop", icon: "♻️" },
          { type: "puzzle", label: "Puzzles", icon: "🧩" }
        ].map(({ type, label, icon }) => (
          <button
            key={type}
            onClick={() => setGameType(type as GameType | "all")}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              gameType === type
                ? "bg-cyan-500 text-white"
                : "bg-white/20 text-gray-300 hover:bg-white/30"
            }`}
          >
            <span className="mr-2">{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="game-card glass-panel p-6 cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => setSelectedGame(game)}
          >
            <div className="text-center">
              <div className="text-4xl mb-4">{game.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{game.title}</h3>
              <p className="text-gray-200 text-sm mb-4">{game.description}</p>
              
              <div className="flex justify-between items-center">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  game.difficulty === "easy" ? "bg-green-500/20 text-green-400" :
                  game.difficulty === "medium" ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {game.difficulty}
                </span>
                <span className="text-cyan-300 font-semibold">{game.points} pts</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Game Modal */}
      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)}>
          {renderGameContent(selectedGame)}
        </GameModal>
      )}
    </main>
  );
}

function GameModal({ game, onClose, children }: { game: Game; onClose: () => void; children: React.ReactNode }) {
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
          <div>
            <h2 className="text-2xl font-bold text-white">{game.icon} {game.title}</h2>
            <p className="text-gray-200">{game.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="min-h-[400px]">
          {children}
        </div>
      </div>
    </div>
  );
}

function EcosystemSimulation() {
  const [plants, setPlants] = useState(5);
  const [animals, setAnimals] = useState(3);
  const [water, setWater] = useState(8);
  const [balance, setBalance] = useState("Good");

  useEffect(() => {
    const interval = setInterval(() => {
      setPlants(prev => Math.max(0, prev + Math.random() - 0.5));
      setAnimals(prev => Math.max(0, prev + Math.random() - 0.3));
      setWater(prev => Math.max(0, prev + Math.random() - 0.2));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const total = plants + animals + water;
    if (total > 15) setBalance("Excellent");
    else if (total > 10) setBalance("Good");
    else if (total > 5) setBalance("Fair");
    else setBalance("Poor");
  }, [plants, animals, water]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-white mb-4">Ecosystem Balance</h3>
        <div className="text-2xl font-bold text-cyan-300 mb-2">{balance}</div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-white/5 rounded-lg">
          <div className="text-2xl mb-2">🌱</div>
          <div className="text-white font-semibold">Plants</div>
          <div className="text-green-400 text-xl">{Math.round(plants)}</div>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-lg">
          <div className="text-2xl mb-2">🐾</div>
          <div className="text-white font-semibold">Animals</div>
          <div className="text-blue-400 text-xl">{Math.round(animals)}</div>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-lg">
          <div className="text-2xl mb-2">💧</div>
          <div className="text-white font-semibold">Water</div>
          <div className="text-cyan-400 text-xl">{Math.round(water)}</div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-gray-200 text-sm">
          Watch how your ecosystem changes over time. Keep all elements balanced for a healthy environment!
        </p>
      </div>
    </div>
  );
}

function RecycleSortingGame() {
  const [items] = useState([
    { name: "Plastic Bottle", category: "plastic", icon: "🍼" },
    { name: "Newspaper", category: "paper", icon: "📰" },
    { name: "Aluminum Can", category: "metal", icon: "🥤" },
    { name: "Glass Jar", category: "glass", icon: "🫙" },
    { name: "Banana Peel", category: "organic", icon: "🍌" }
  ]);

  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [sortedItems, setSortedItems] = useState<{[key: string]: string[]}>({
    plastic: [],
    paper: [],
    metal: [],
    glass: [],
    organic: []
  });

  const handleDragStart = (itemName: string) => {
    setDraggedItem(itemName);
  };

  const handleDrop = (category: string) => {
    if (draggedItem) {
      setSortedItems(prev => ({
        ...prev,
        [category]: [...prev[category], draggedItem]
      }));
      setDraggedItem(null);
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white text-center">Sort the Items</h3>
      
      <div className="grid grid-cols-5 gap-4">
        {items.map((item) => (
          <div
            key={item.name}
            draggable
            onDragStart={() => handleDragStart(item.name)}
            className="p-4 bg-white/10 rounded-lg text-center cursor-move hover:bg-white/20 transition-colors"
          >
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="text-white text-sm">{item.name}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4">
        {[
          { category: "plastic", label: "Plastic", color: "bg-blue-500/20", icon: "🔄" },
          { category: "paper", label: "Paper", color: "bg-yellow-500/20", icon: "📄" },
          { category: "metal", label: "Metal", color: "bg-gray-500/20", icon: "🔩" },
          { category: "glass", label: "Glass", color: "bg-green-500/20", icon: "🪟" },
          { category: "organic", label: "Organic", color: "bg-orange-500/20", icon: "🍃" }
        ].map(({ category, label, color, icon }) => (
          <div
            key={category}
            onDrop={() => handleDrop(category)}
            onDragOver={(e) => e.preventDefault()}
            className={`p-4 rounded-lg border-2 border-dashed border-white/30 ${color} min-h-[100px]`}
          >
            <div className="text-center">
              <div className="text-xl mb-2">{icon}</div>
              <div className="text-white font-semibold">{label}</div>
              <div className="text-xs text-gray-300 mt-2">
                {sortedItems[category].length} items
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClimatePuzzle() {
  const [puzzlePieces] = useState([
    { id: 1, text: "Renewable Energy", correct: true },
    { id: 2, text: "Deforestation", correct: false },
    { id: 3, text: "Carbon Footprint", correct: true },
    { id: 4, text: "Greenhouse Gases", correct: true },
    { id: 5, text: "Ocean Pollution", correct: false },
    { id: 6, text: "Solar Power", correct: true }
  ]);

  const [selectedPieces, setSelectedPieces] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const handlePieceClick = (pieceId: number) => {
    if (selectedPieces.includes(pieceId)) {
      setSelectedPieces(prev => prev.filter(id => id !== pieceId));
    } else {
      setSelectedPieces(prev => [...prev, pieceId]);
    }
  };

  const checkAnswer = () => {
    const correctPieces = puzzlePieces.filter(piece => piece.correct);
    const selectedCorrect = selectedPieces.filter(id => 
      puzzlePieces.find(piece => piece.id === id)?.correct
    );
    setScore(selectedCorrect.length);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white text-center">Climate Solutions Puzzle</h3>
      <p className="text-gray-200 text-center">Select all the climate solutions below:</p>
      
      <div className="grid grid-cols-2 gap-4">
        {puzzlePieces.map((piece) => (
          <button
            key={piece.id}
            onClick={() => handlePieceClick(piece.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 ${
              selectedPieces.includes(piece.id)
                ? "border-cyan-400 bg-cyan-500/20"
                : "border-white/20 hover:border-white/40"
            }`}
          >
            <div className="text-white font-semibold">{piece.text}</div>
          </button>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={checkAnswer}
          className="px-6 py-3 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-lg transition-colors"
        >
          Check Answer
        </button>
        {score > 0 && (
          <div className="mt-4 text-cyan-300 font-semibold">
            Score: {score}/{puzzlePieces.filter(p => p.correct).length}
          </div>
        )}
      </div>
    </div>
  );
}