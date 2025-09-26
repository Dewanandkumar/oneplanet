import type { Route } from "./+types/ecoclub";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Eco Club • One Planet" }];
}

type EcoClub = {
  id: string;
  name: string;
  description: string;
  focus: string;
  members: number;
  level: "beginner" | "intermediate" | "advanced";
  requirements: string[];
  benefits: string[];
  icon: string;
  color: string;
};

const ecoClubs: EcoClub[] = [
  {
    id: "1",
    name: "Green Warriors",
    description: "Focused on tree planting and forest conservation activities.",
    focus: "Forest Conservation",
    members: 45,
    level: "beginner",
    requirements: ["Passion for nature", "Commitment to monthly activities"],
    benefits: ["Tree planting certificates", "Forest conservation workshops", "Nature photography sessions"],
    icon: "🌲",
    color: "green"
  },
  {
    id: "2",
    name: "Ocean Guardians",
    description: "Dedicated to marine life protection and ocean cleanup initiatives.",
    focus: "Marine Conservation",
    members: 32,
    level: "intermediate",
    requirements: ["Swimming ability", "Environmental science background preferred"],
    benefits: ["Marine biology workshops", "Beach cleanup certificates", "Scuba diving training"],
    icon: "🐋",
    color: "blue"
  },
  {
    id: "3",
    name: "Climate Champions",
    description: "Leading climate change awareness and renewable energy advocacy.",
    focus: "Climate Action",
    members: 28,
    level: "advanced",
    requirements: ["Strong communication skills", "Leadership experience", "Climate science knowledge"],
    benefits: ["Climate leadership training", "Conference speaking opportunities", "Research collaboration"],
    icon: "🌡️",
    color: "orange"
  },
  {
    id: "4",
    name: "Waste Warriors",
    description: "Committed to zero waste lifestyle and circular economy practices.",
    focus: "Waste Management",
    members: 38,
    level: "beginner",
    requirements: ["Commitment to reduce personal waste", "Creative problem-solving skills"],
    benefits: ["Zero waste workshops", "Upcycling competitions", "Sustainable living guides"],
    icon: "♻️",
    color: "purple"
  },
  {
    id: "5",
    name: "Urban Gardeners",
    description: "Creating green spaces in urban environments through community gardening.",
    focus: "Urban Agriculture",
    members: 52,
    level: "intermediate",
    requirements: ["Basic gardening knowledge", "Community engagement skills"],
    benefits: ["Gardening workshops", "Seed exchange programs", "Farm-to-table events"],
    icon: "🌱",
    color: "emerald"
  },
  {
    id: "6",
    name: "Wildlife Protectors",
    description: "Protecting endangered species and wildlife habitats through conservation efforts.",
    focus: "Wildlife Conservation",
    members: 25,
    level: "advanced",
    requirements: ["Biology background", "Field work experience", "Wildlife photography skills"],
    benefits: ["Wildlife tracking training", "Conservation research opportunities", "Wildlife photography exhibitions"],
    icon: "🦋",
    color: "yellow"
  }
];

export default function EcoClub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedClub, setSelectedClub] = useState<EcoClub | null>(null);
  const [showApplication, setShowApplication] = useState(false);
  const [applicationData, setApplicationData] = useState({
    name: "",
    email: "",
    grade: "",
    experience: "",
    motivation: "",
    availability: ""
  });

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".club-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, []);

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", { club: selectedClub?.name, ...applicationData });
    setShowApplication(false);
    setSelectedClub(null);
    // Reset form
    setApplicationData({
      name: "",
      email: "",
      grade: "",
      experience: "",
      motivation: "",
      availability: ""
    });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner": return "bg-green-500/20 text-green-400";
      case "intermediate": return "bg-yellow-500/20 text-yellow-400";
      case "advanced": return "bg-red-500/20 text-red-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Eco Club Community</h1>
        <p className="text-gray-200 text-lg">Join specialized environmental clubs and make a real impact</p>
      </div>

      {/* Clubs Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {ecoClubs.map((club) => (
          <div
            key={club.id}
            className="club-card glass-panel p-6 cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => setSelectedClub(club)}
          >
            <div className="text-center mb-4">
              <div className="text-4xl mb-3">{club.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{club.name}</h3>
              <p className="text-gray-200 text-sm mb-4">{club.description}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300 text-sm">Focus:</span>
                <span className="text-white font-semibold">{club.focus}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300 text-sm">Members:</span>
                <span className="text-cyan-300 font-semibold">{club.members}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300 text-sm">Level:</span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${getLevelColor(club.level)}`}>
                  {club.level}
                </span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedClub(club);
                setShowApplication(true);
              }}
              className="w-full mt-4 py-2 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-200"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Club Details Modal */}
      {selectedClub && !showApplication && (
        <ClubDetailsModal club={selectedClub} onClose={() => setSelectedClub(null)} onApply={() => setShowApplication(true)} />
      )}

      {/* Application Form Modal */}
      {showApplication && selectedClub && (
        <ApplicationModal 
          club={selectedClub} 
          onClose={() => setShowApplication(false)} 
          onSubmit={handleApplicationSubmit}
          data={applicationData}
          setData={setApplicationData}
        />
      )}
    </main>
  );
}

function ClubDetailsModal({ club, onClose, onApply }: { club: EcoClub; onClose: () => void; onApply: () => void }) {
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
          <div>
            <h2 className="text-2xl font-bold text-white">{club.icon} {club.name}</h2>
            <p className="text-gray-200">{club.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Requirements</h3>
            <ul className="space-y-2">
              {club.requirements.map((req, idx) => (
                <li key={idx} className="text-gray-200 flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Benefits</h3>
            <ul className="space-y-2">
              {club.benefits.map((benefit, idx) => (
                <li key={idx} className="text-gray-200 flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">🎁</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={onApply}
            className="flex-1 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-200"
          >
            Apply to Join
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function ApplicationModal({ club, onClose, onSubmit, data, setData }: { 
  club: EcoClub; 
  onClose: () => void; 
  onSubmit: (e: React.FormEvent) => void;
  data: any;
  setData: (data: any) => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-panel p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Apply to {club.name}</h2>
            <p className="text-gray-200">Fill out the application form below</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-white font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleInputChange}
              required
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleInputChange}
              required
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Grade/Level</label>
            <select
              name="grade"
              value={data.grade}
              onChange={handleInputChange}
              required
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
            >
              <option value="">Select Grade</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
              <option value="college">College</option>
              <option value="adult">Adult</option>
            </select>
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Previous Experience</label>
            <textarea
              name="experience"
              value={data.experience}
              onChange={handleInputChange}
              rows={3}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
              placeholder="Describe any relevant environmental or leadership experience"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Motivation</label>
            <textarea
              name="motivation"
              value={data.motivation}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
              placeholder="Why do you want to join this eco club? What impact do you hope to make?"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Availability</label>
            <textarea
              name="availability"
              value={data.availability}
              onChange={handleInputChange}
              rows={2}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
              placeholder="When are you available for club activities? (e.g., weekends, after school)"
            />
          </div>

          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              className="flex-1 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-200"
            >
              Submit Application
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}