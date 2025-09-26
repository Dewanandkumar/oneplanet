import type { Route } from "./+types/teacher";
import { useEffect, useRef, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Teacher Dashboard • One Planet" }];
}

type ClassStats = {
  className: string;
  totalStudents: number;
  activeStudents: number;
  averageScore: number;
  totalPoints: number;
  completionRate: number;
};

type Student = {
  id: string;
  name: string;
  className: string;
  level: number;
  points: number;
  lastActive: string;
  quizzesCompleted: number;
  badges: number;
};

const classStats: ClassStats[] = [
  {
    className: "Grade 10A",
    totalStudents: 32,
    activeStudents: 28,
    averageScore: 85.5,
    totalPoints: 245600,
    completionRate: 87.5
  },
  {
    className: "Grade 9B", 
    totalStudents: 30,
    activeStudents: 26,
    averageScore: 78.2,
    totalPoints: 198400,
    completionRate: 86.7
  },
  {
    className: "Grade 11A",
    totalStudents: 28,
    activeStudents: 25,
    averageScore: 92.1,
    totalPoints: 312800,
    completionRate: 89.3
  }
];

const topStudents: Student[] = [
  {
    id: "1",
    name: "Aarav Patel",
    className: "Grade 10A",
    level: 27,
    points: 18240,
    lastActive: "2 hours ago",
    quizzesCompleted: 15,
    badges: 8
  },
  {
    id: "2",
    name: "Zoya Khan", 
    className: "Grade 9B",
    level: 23,
    points: 15110,
    lastActive: "1 hour ago",
    quizzesCompleted: 12,
    badges: 6
  },
  {
    id: "3",
    name: "Vikram Rao",
    className: "Grade 11A", 
    level: 21,
    points: 13990,
    lastActive: "30 minutes ago",
    quizzesCompleted: 14,
    badges: 5
  }
];

const recentActivity = [
  { id: "1", student: "Aarav Patel", action: "Completed Climate Quiz", time: "2 hours ago", points: 200 },
  { id: "2", student: "Zoya Khan", action: "Earned Tree Planter Badge", time: "3 hours ago", points: 150 },
  { id: "3", student: "Kiara Mehta", action: "Finished Learning Module", time: "4 hours ago", points: 100 },
  { id: "4", student: "Rohan Singh", action: "Joined Eco Club Discussion", time: "5 hours ago", points: 50 },
];

export default function Teacher() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedClass, setSelectedClass] = useState(classStats[0].className);
  const [timeRange, setTimeRange] = useState("week");

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".dashboard-card",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, []);

  const currentClass = classStats.find(c => c.className === selectedClass);

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Teacher Monitoring Dashboard</h1>
          <p className="text-gray-200 mt-2">Track student progress and engagement</p>
        </div>
        
        <div className="flex gap-4 mt-4 lg:mt-0">
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="glass-panel px-4 py-2 text-white bg-transparent border border-white/20 rounded-lg"
          >
            {classStats.map(cls => (
              <option key={cls.className} value={cls.className} className="bg-gray-800">{cls.className}</option>
            ))}
          </select>
          
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="glass-panel px-4 py-2 text-white bg-transparent border border-white/20 rounded-lg"
          >
            <option value="week" className="bg-gray-800">This Week</option>
            <option value="month" className="bg-gray-800">This Month</option>
            <option value="semester" className="bg-gray-800">This Semester</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="dashboard-card glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Total Students</p>
              <p className="text-2xl font-bold text-white">{currentClass?.totalStudents}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="dashboard-card glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Active Students</p>
              <p className="text-2xl font-bold text-white">{currentClass?.activeStudents}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="dashboard-card glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Average Score</p>
              <p className="text-2xl font-bold text-white">{currentClass?.averageScore}%</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="dashboard-card glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Completion Rate</p>
              <p className="text-2xl font-bold text-white">{currentClass?.completionRate}%</p>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Students */}
        <div className="dashboard-card glass-panel p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Top Performers</h3>
          <div className="space-y-4">
            {topStudents.map((student, idx) => (
              <div key={student.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{student.name}</div>
                    <div className="text-sm text-gray-300">{student.className}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-cyan-300 font-semibold">{student.points.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">Lvl {student.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-card glass-panel p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="text-white font-medium">{activity.student}</div>
                  <div className="text-sm text-gray-300">{activity.action}</div>
                  <div className="text-xs text-gray-400">{activity.time}</div>
                </div>
                <div className="text-green-400 font-semibold">+{activity.points}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Chart Placeholder */}
      <div className="mt-8 dashboard-card glass-panel p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Class Progress Over Time</h3>
        <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-gray-300">Interactive chart would be displayed here</div>
            <div className="text-sm text-gray-400">Showing {timeRange} data for {selectedClass}</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 dashboard-card glass-panel p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-white transition-colors">
            <div className="text-2xl mb-2">📝</div>
            <div className="text-sm">Create Quiz</div>
          </button>
          <button className="p-4 bg-green-500/20 hover:bg-green-500/30 rounded-lg text-white transition-colors">
            <div className="text-2xl mb-2">📊</div>
            <div className="text-sm">Generate Report</div>
          </button>
          <button className="p-4 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-white transition-colors">
            <div className="text-2xl mb-2">📧</div>
            <div className="text-sm">Send Reminder</div>
          </button>
          <button className="p-4 bg-orange-500/20 hover:bg-orange-500/30 rounded-lg text-white transition-colors">
            <div className="text-2xl mb-2">🏆</div>
            <div className="text-sm">Award Badge</div>
          </button>
        </div>
      </div>
    </main>
  );
}