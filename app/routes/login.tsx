import type { Route } from "./+types/login";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login • One Planet" }];
}

type UserType = "student" | "teacher" | "ngo";

export default function Login() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [userType, setUserType] = useState<UserType>("student");
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    organization: "",
    grade: "",
    subject: ""
  });

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".login-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [userType, isLogin]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { userType, isLogin, formData });
    // In a real app, this would handle authentication
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="login-card glass-panel p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-white mb-2">Welcome to One Planet</h1>
            <p className="text-gray-200">Join the eco-warrior community</p>
          </div>

          {/* User Type Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">I am a:</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { type: "student", label: "Student", icon: "🎓", desc: "Learn & Play" },
                { type: "teacher", label: "Teacher", icon: "👨‍🏫", desc: "Educate & Monitor" },
                { type: "ngo", label: "NGO", icon: "🌍", desc: "Organize & Impact" }
              ].map(({ type, label, icon, desc }) => (
                <button
                  key={type}
                  onClick={() => setUserType(type as UserType)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    userType === type
                      ? "border-cyan-400 bg-cyan-500/20"
                      : "border-white/20 hover:border-white/40"
                  }`}
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="text-white font-semibold">{label}</div>
                  <div className="text-xs text-gray-300">{desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Login/Register Toggle */}
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-l-lg transition-colors ${
                isLogin ? "bg-cyan-500 text-white" : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-r-lg transition-colors ${
                !isLogin ? "bg-cyan-500 text-white" : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-white font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                  placeholder="Enter your full name"
                />
              </div>
            )}

            <div>
              <label className="block text-white font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                placeholder="Enter your password"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-white font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                  placeholder="Confirm your password"
                />
              </div>
            )}

            {/* User-specific fields */}
            {userType === "student" && !isLogin && (
              <div>
                <label className="block text-white font-medium mb-2">Grade/Class</label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                >
                  <option value="">Select Grade</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
              </div>
            )}

            {userType === "teacher" && !isLogin && (
              <div>
                <label className="block text-white font-medium mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white"
                >
                  <option value="">Select Subject</option>
                  <option value="science">Science</option>
                  <option value="biology">Biology</option>
                  <option value="environmental">Environmental Studies</option>
                  <option value="geography">Geography</option>
                  <option value="other">Other</option>
                </select>
              </div>
            )}

            {userType === "ngo" && !isLogin && (
              <div>
                <label className="block text-white font-medium mb-2">Organization Name</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleInputChange}
                  required={!isLogin && userType === "ngo"}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                  placeholder="Enter organization name"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-200"
            >
              {isLogin ? "Login" : "Register"} as {userType.charAt(0).toUpperCase() + userType.slice(1)}
            </button>
          </form>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-gray-300 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-cyan-400 hover:text-cyan-300 underline"
              >
                {isLogin ? "Register" : "Login"}
              </button>
            </p>
          </div>

          {/* Benefits */}
          <div className="mt-8 p-4 bg-white/5 rounded-lg">
            <h4 className="text-white font-semibold mb-3">
              {userType === "student" && "🎓 Student Benefits:"}
              {userType === "teacher" && "👨‍🏫 Teacher Benefits:"}
              {userType === "ngo" && "🌍 NGO Benefits:"}
            </h4>
            <ul className="text-sm text-gray-200 space-y-1">
              {userType === "student" && (
                <>
                  <li>• Access to interactive eco-games and quizzes</li>
                  <li>• Earn badges and climb leaderboards</li>
                  <li>• Join eco-clubs and community discussions</li>
                  <li>• Track your environmental impact</li>
                </>
              )}
              {userType === "teacher" && (
                <>
                  <li>• Monitor student progress and engagement</li>
                  <li>• Create custom quizzes and assignments</li>
                  <li>• Access detailed analytics and reports</li>
                  <li>• Manage eco-clubs and activities</li>
                </>
              )}
              {userType === "ngo" && (
                <>
                  <li>• Organize large-scale environmental campaigns</li>
                  <li>• Access community engagement tools</li>
                  <li>• Track collective environmental impact</li>
                  <li>• Connect with schools and students</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}