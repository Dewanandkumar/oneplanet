import type { Route } from "./+types/impact";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Impact • One Planet" }];
}

type CarbonActivity = {
  id: string;
  name: string;
  category: string;
  co2PerUnit: number;
  unit: string;
  icon: string;
};

const carbonActivities: CarbonActivity[] = [
  { id: "1", name: "Car Travel", category: "Transportation", co2PerUnit: 0.192, unit: "km", icon: "🚗" },
  { id: "2", name: "Flight", category: "Transportation", co2PerUnit: 0.285, unit: "km", icon: "✈️" },
  { id: "3", name: "Electricity", category: "Energy", co2PerUnit: 0.4, unit: "kWh", icon: "⚡" },
  { id: "4", name: "Natural Gas", category: "Energy", co2PerUnit: 0.2, unit: "m³", icon: "🔥" },
  { id: "5", name: "Meat Consumption", category: "Food", co2PerUnit: 27, unit: "kg", icon: "🥩" },
  { id: "6", name: "Dairy Products", category: "Food", co2PerUnit: 3.2, unit: "kg", icon: "🥛" },
  { id: "7", name: "Waste Disposal", category: "Waste", co2PerUnit: 0.5, unit: "kg", icon: "🗑️" },
  { id: "8", name: "Water Usage", category: "Water", co2PerUnit: 0.3, unit: "m³", icon: "💧" }
];

export default function Impact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"carbon" | "tree" | "stats">("carbon");
  const [carbonFootprint, setCarbonFootprint] = useState(0);
  const [treeCount, setTreeCount] = useState(0);
  const [totalTreesPlanted, setTotalTreesPlanted] = useState(12547);
  const [activities, setActivities] = useState<{[key: string]: number}>({});

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".impact-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [activeTab]);

  useEffect(() => {
    // Calculate total carbon footprint
    const total = Object.entries(activities).reduce((sum, [activityId, amount]) => {
      const activity = carbonActivities.find(a => a.id === activityId);
      return sum + (activity ? activity.co2PerUnit * amount : 0);
    }, 0);
    setCarbonFootprint(total);
    
    // Calculate trees needed to offset (1 tree absorbs ~22kg CO2 per year)
    setTreeCount(Math.ceil(total / 22));
  }, [activities]);

  const handleActivityChange = (activityId: string, amount: number) => {
    setActivities(prev => ({
      ...prev,
      [activityId]: amount
    }));
  };

  const getCarbonRating = (footprint: number) => {
    if (footprint < 1000) return { rating: "Excellent", color: "text-green-400", icon: "🌱" };
    if (footprint < 2000) return { rating: "Good", color: "text-yellow-400", icon: "👍" };
    if (footprint < 3000) return { rating: "Fair", color: "text-orange-400", icon: "⚠️" };
    return { rating: "Needs Improvement", color: "text-red-400", icon: "🚨" };
  };

  const carbonRating = getCarbonRating(carbonFootprint);

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Environmental Impact</h1>
        <p className="text-gray-200 text-lg">Track your carbon footprint and environmental contributions</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center gap-4 mb-8">
        {[
          { id: "carbon", label: "Carbon Calculator", icon: "🌍" },
          { id: "tree", label: "Tree Calculator", icon: "🌳" },
          { id: "stats", label: "Impact Stats", icon: "📊" }
        ].map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`px-6 py-3 rounded-lg transition-all duration-200 ${
              activeTab === id
                ? "bg-cyan-500 text-white"
                : "bg-white/20 text-gray-300 hover:bg-white/30"
            }`}
          >
            <span className="mr-2">{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Carbon Calculator Tab */}
      {activeTab === "carbon" && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="impact-card glass-panel p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Carbon Footprint Calculator</h3>
            <div className="space-y-4">
              {carbonActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{activity.icon}</span>
                    <div>
                      <div className="text-white font-semibold">{activity.name}</div>
                      <div className="text-gray-300 text-sm">{activity.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activities[activity.id] || 0}
                      onChange={(e) => handleActivityChange(activity.id, parseFloat(e.target.value) || 0)}
                      className="w-20 p-2 bg-white/10 border border-white/20 rounded text-white text-center"
                      placeholder="0"
                    />
                    <span className="text-gray-300 text-sm">{activity.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="impact-card glass-panel p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Your Carbon Footprint</h3>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-white mb-2">
                {carbonFootprint.toFixed(1)} kg CO₂
              </div>
              <div className={`text-lg font-semibold ${carbonRating.color}`}>
                {carbonRating.icon} {carbonRating.rating}
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300">Trees needed to offset:</span>
                  <span className="text-green-400 font-semibold">{treeCount}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((treeCount / 50) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <h4 className="text-white font-semibold mb-2">Tips to Reduce:</h4>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• Use public transportation or carpool</li>
                  <li>• Switch to renewable energy sources</li>
                  <li>• Reduce meat consumption</li>
                  <li>• Minimize waste and recycle more</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tree Calculator Tab */}
      {activeTab === "tree" && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="impact-card glass-panel p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Tree Planting Calculator</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-6xl mb-4">🌳</div>
                <div className="text-3xl font-bold text-green-400 mb-2">{treeCount}</div>
                <div className="text-gray-300">Trees needed to offset your carbon footprint</div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Tree Benefits:</h4>
                  <ul className="text-sm text-gray-200 space-y-1">
                    <li>• Absorbs 22kg CO₂ per year</li>
                    <li>• Produces oxygen for 2 people</li>
                    <li>• Reduces air pollution</li>
                    <li>• Provides habitat for wildlife</li>
                    <li>• Prevents soil erosion</li>
                  </ul>
                </div>

                <div className="p-4 bg-white/5 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">Cost Estimate:</h4>
                  <div className="text-2xl font-bold text-green-400">
                    ₹{treeCount * 50}
                  </div>
                  <div className="text-sm text-gray-300">₹50 per tree (including maintenance)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="impact-card glass-panel p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Plant Trees Now</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg">
                <h4 className="text-green-400 font-semibold mb-2">🌱 Quick Plant</h4>
                <p className="text-gray-200 text-sm mb-3">Plant trees instantly through our partner organizations</p>
                <button className="w-full py-2 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-lg transition-colors">
                  Plant {treeCount} Trees - ₹{treeCount * 50}
                </button>
              </div>

              <div className="p-4 bg-blue-500/20 border border-blue-500 rounded-lg">
                <h4 className="text-blue-400 font-semibold mb-2">🏫 School Program</h4>
                <p className="text-gray-200 text-sm mb-3">Join our school tree planting initiative</p>
                <button className="w-full py-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-lg transition-colors">
                  Join School Program
                </button>
              </div>

              <div className="p-4 bg-purple-500/20 border border-purple-500 rounded-lg">
                <h4 className="text-purple-400 font-semibold mb-2">🌍 Community Event</h4>
                <p className="text-gray-200 text-sm mb-3">Participate in local tree planting events</p>
                <button className="w-full py-2 bg-purple-500 hover:bg-purple-400 text-white font-semibold rounded-lg transition-colors">
                  Find Events Near You
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Impact Stats Tab */}
      {activeTab === "stats" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="impact-card glass-panel p-6 text-center">
            <div className="text-4xl mb-3">🌳</div>
            <div className="text-3xl font-bold text-green-400 mb-2">{totalTreesPlanted.toLocaleString()}</div>
            <div className="text-gray-300">Total Trees Planted</div>
            <div className="text-sm text-gray-400 mt-2">+{Math.floor(Math.random() * 50)} this week</div>
          </div>

          <div className="impact-card glass-panel p-6 text-center">
            <div className="text-4xl mb-3">🌍</div>
            <div className="text-3xl font-bold text-blue-400 mb-2">{(totalTreesPlanted * 22).toLocaleString()}</div>
            <div className="text-gray-300">CO₂ Absorbed (kg)</div>
            <div className="text-sm text-gray-400 mt-2">Equivalent to {Math.round((totalTreesPlanted * 22) / 1000)} cars off road</div>
          </div>

          <div className="impact-card glass-panel p-6 text-center">
            <div className="text-4xl mb-3">👥</div>
            <div className="text-3xl font-bold text-purple-400 mb-2">2,847</div>
            <div className="text-gray-300">Active Users</div>
            <div className="text-sm text-gray-400 mt-2">+{Math.floor(Math.random() * 20)} this month</div>
          </div>

          <div className="impact-card glass-panel p-6 text-center">
            <div className="text-4xl mb-3">🏆</div>
            <div className="text-3xl font-bold text-yellow-400 mb-2">156</div>
            <div className="text-gray-300">Eco Clubs</div>
            <div className="text-sm text-gray-400 mt-2">Across {Math.floor(Math.random() * 10) + 20} schools</div>
          </div>
        </div>
      )}

      {/* Real-time Counter */}
      <div className="mt-8 impact-card glass-panel p-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Live Impact Counter</h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {totalTreesPlanted.toLocaleString()}
              </div>
              <div className="text-gray-300">Trees Planted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {(totalTreesPlanted * 22).toLocaleString()}
              </div>
              <div className="text-gray-300">CO₂ Absorbed (kg)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {Math.round((totalTreesPlanted * 22) / 1000)}
              </div>
              <div className="text-gray-300">Cars Offset</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}