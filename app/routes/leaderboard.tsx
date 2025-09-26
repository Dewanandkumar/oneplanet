import type { Route } from "./+types/leaderboard";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Leaderboard • One Planet" }];
}

type Badge = {
  id: string;
  name: string;
  color: string;
  icon: JSX.Element;
  rarity: "common" | "rare" | "epic" | "legendary";
};

type Player = {
  id: string;
  name: string;
  avatarUrl?: string;
  level: number;
  points: number;
  badges: Badge[];
  class: string;
  region: string;
  streak: number;
  achievements: string[];
};

const trophy = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 2h12v2h2a2 2 0 0 1 2 2v1a5 5 0 0 1-4 4.9A7.002 7.002 0 0 1 13 16.93V19h3v2H8v-2h3v-2.07A7.002 7.002 0 0 1 6 11.9 5 5 0 0 1 2 7V6a2 2 0 0 1 2-2h2V2Zm0 4H4v1a3 3 0 0 0 3 3V6Zm14 0h-2v4a3 3 0 0 0 3-3V6Z"/>
  </svg>
);

const leaf = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3c-5.523 0-10 4.477-10 10v.5c-1.657 0-3 1.343-3 3v1h1c1.657 0 3-1.343 3-3V13c0-3.866 3.134-7 7-7h1V3h-1Z"/>
  </svg>
);

const star = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27Z"/>
  </svg>
);

const flame = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13l-3-1.5L9 22V9H3V7h18v2z"/>
  </svg>
);

const players: Player[] = [
  {
    id: "1",
    name: "Aarav Patel",
    level: 27,
    points: 18240,
    class: "Grade 10A",
    region: "Mumbai",
    streak: 15,
    badges: [
      { id: "b1", name: "Eco Champion", color: "#00d1ff", icon: trophy, rarity: "legendary" },
      { id: "b2", name: "Tree Planter", color: "#22c55e", icon: leaf, rarity: "epic" },
      { id: "b3", name: "Star Quizzer", color: "#fbbf24", icon: star, rarity: "rare" },
    ],
    achievements: ["First to reach Level 25", "Perfect Quiz Week", "Community Leader"]
  },
  {
    id: "2",
    name: "Zoya Khan",
    level: 23,
    points: 15110,
    class: "Grade 9B",
    region: "Delhi",
    streak: 8,
    badges: [
      { id: "b2", name: "Tree Planter", color: "#22c55e", icon: leaf, rarity: "epic" },
      { id: "b3", name: "Star Quizzer", color: "#fbbf24", icon: star, rarity: "rare" },
      { id: "b4", name: "Streak Master", color: "#ff6b35", icon: flame, rarity: "rare" },
    ],
    achievements: ["Quiz Master", "Eco Advocate"]
  },
  {
    id: "3",
    name: "Vikram Rao",
    level: 21,
    points: 13990,
    class: "Grade 11A",
    region: "Bangalore",
    streak: 5,
    badges: [
      { id: "b1", name: "Eco Champion", color: "#00d1ff", icon: trophy, rarity: "legendary" },
    ],
    achievements: ["Rising Star", "Consistent Performer"]
  },
  {
    id: "4",
    name: "Kiara Mehta",
    level: 19,
    points: 12760,
    class: "Grade 8C",
    region: "Chennai",
    streak: 12,
    badges: [
      { id: "b3", name: "Star Quizzer", color: "#fbbf24", icon: star, rarity: "rare" },
    ],
    achievements: ["Young Achiever"]
  },
  {
    id: "5",
    name: "Rohan Singh",
    level: 18,
    points: 11200,
    class: "Grade 10B",
    region: "Pune",
    streak: 3,
    badges: [
      { id: "b2", name: "Tree Planter", color: "#22c55e", icon: leaf, rarity: "epic" },
    ],
    achievements: ["Nature Lover"]
  },
  {
    id: "6",
    name: "Priya Sharma",
    level: 16,
    points: 9800,
    class: "Grade 9A",
    region: "Kolkata",
    streak: 7,
    badges: [],
    achievements: ["Newcomer"]
  },
];

const seasons = ["Spring 2024", "Summer 2024", "Fall 2024", "Winter 2024"];
const classes = ["All Classes", "Grade 8", "Grade 9", "Grade 10", "Grade 11"];
const regions = ["All Regions", "Mumbai", "Delhi", "Bangalore", "Chennai", "Pune", "Kolkata"];

export default function Leaderboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSeason, setSelectedSeason] = useState(seasons[0]);
  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [selectedRegion, setSelectedRegion] = useState(regions[0]);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const filteredPlayers = players.filter(player => {
    const classMatch = selectedClass === "All Classes" || player.class.includes(selectedClass.split(" ")[1]);
    const regionMatch = selectedRegion === "All Regions" || player.region === selectedRegion;
    return classMatch && regionMatch;
  }).sort((a, b) => b.points - a.points);

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".lb-card",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [selectedSeason, selectedClass, selectedRegion]);

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">Points, Badges & Leaderboard</h1>
          <p className="text-gray-200 mt-2">Top eco-warriors this season</p>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-4 lg:mt-0">
          <select 
            value={selectedSeason} 
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="glass-panel px-4 py-2 text-white bg-transparent border border-white/20 rounded-lg"
          >
            {seasons.map(season => (
              <option key={season} value={season} className="bg-gray-800">{season}</option>
            ))}
          </select>
          
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            className="glass-panel px-4 py-2 text-white bg-transparent border border-white/20 rounded-lg"
          >
            {classes.map(cls => (
              <option key={cls} value={cls} className="bg-gray-800">{cls}</option>
            ))}
          </select>
          
          <select 
            value={selectedRegion} 
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="glass-panel px-4 py-2 text-white bg-transparent border border-white/20 rounded-lg"
          >
            {regions.map(region => (
              <option key={region} value={region} className="bg-gray-800">{region}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPlayers.map((p, idx) => (
          <article 
            key={p.id} 
            className="lb-card glass-panel p-5 text-white relative overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => setSelectedPlayer(p)}
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full"
                 style={{ background: "radial-gradient(circle, rgba(0,209,255,0.35), transparent 60%)" }} />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-lg">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-xs text-gray-300">{p.class} • {p.region}</div>
                  <div className="text-xs text-gray-400">Lvl {p.level}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-cyan-300 font-bold">{p.points.toLocaleString()} pts</div>
                <div className="text-xs text-orange-400 flex items-center gap-1">
                  <span>{p.streak}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13l-3-1.5L9 22V9H3V7h18v2z"/>
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.badges.map((b) => (
                <BadgePill key={b.id} badge={b} />
              ))}
            </div>
          </article>
        ))}
      </div>

      {selectedPlayer && (
        <PlayerModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
      )}
    </main>
  );
}

function BadgePill({ badge }: { badge: Badge }) {
  const rarityStyles = {
    common: "border-gray-400",
    rare: "border-yellow-400",
    epic: "border-purple-400",
    legendary: "border-cyan-400"
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${rarityStyles[badge.rarity]}`}
      style={{
        background: `color-mix(in oklab, ${badge.color} 18%, transparent)`,
        border: `1px solid ${badge.color}44`,
        color: badge.color,
      }}
      title={`${badge.name} (${badge.rarity})`}
    >
      <span className="-ml-1">{badge.icon}</span>
      {badge.name}
    </span>
  );
}

function PlayerModal({ player, onClose }: { player: Player; onClose: () => void }) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-panel p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-white">{player.name}</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Stats</h3>
            <div className="space-y-2 text-gray-200">
              <div className="flex justify-between">
                <span>Level:</span>
                <span className="text-cyan-300">{player.level}</span>
              </div>
              <div className="flex justify-between">
                <span>Points:</span>
                <span className="text-cyan-300">{player.points.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Streak:</span>
                <span className="text-orange-400">{player.streak} days</span>
              </div>
              <div className="flex justify-between">
                <span>Class:</span>
                <span>{player.class}</span>
              </div>
              <div className="flex justify-between">
                <span>Region:</span>
                <span>{player.region}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Badges</h3>
            <div className="space-y-2">
              {player.badges.map((badge) => (
                <div key={badge.id} className="flex items-center gap-2">
                  <BadgePill badge={badge} />
                </div>
              ))}
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-3 mt-6">Achievements</h3>
            <div className="space-y-1">
              {player.achievements.map((achievement, idx) => (
                <div key={idx} className="text-gray-200 text-sm">• {achievement}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}