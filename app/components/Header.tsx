import { Link, NavLink } from "react-router";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/login", label: "Login" },
  { to: "/learning", label: "Learning" },
  { to: "/quizzes", label: "Quizzes" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/habitat", label: "Habitat" },
  { to: "/community", label: "Community" },
  { to: "/ecoclub", label: "Eco Club" },
  { to: "/impact", label: "Impact" },
  { to: "/teacher", label: "Teacher" },
  { to: "/game", label: "Game" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40">
      <div className="glass-panel mx-4 mt-4 mb-2 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-white font-extrabold tracking-wider">one-planet</Link>
        <nav className="hidden md:flex gap-3 text-sm">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `px-3 py-1 rounded-md ${isActive ? "bg-white/15 text-white" : "text-gray-200 hover:text-white"}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}


