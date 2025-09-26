import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/game", "routes/game.tsx"),
  route("/login", "routes/login.tsx"),
  route("/learning", "routes/learning.tsx"),
  route("/quizzes", "routes/quizzes.tsx"),
  route("/leaderboard", "routes/leaderboard.tsx"),
  route("/habitat", "routes/habitat.tsx"),
  route("/community", "routes/community.tsx"),
  route("/ecoclub", "routes/ecoclub.tsx"),
  route("/impact", "routes/impact.tsx"),
  route("/teacher", "routes/teacher.tsx"),
] satisfies RouteConfig;
