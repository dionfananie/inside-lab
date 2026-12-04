import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("lab", "routes/lab.tsx"),
	route("play", "routes/play.tsx"),
	route("js/:chapterId", "routes/js-chapter.tsx"),
	route("robots.txt", "routes/robots-txt.ts"),
	route("sitemap.xml", "routes/sitemap-xml.ts"),
	route("login", "routes/login.tsx"),
	route("dashboard", "routes/dashboard.tsx"),
	route("settings", "routes/settings.tsx"),
	route("computational-logic", "routes/computational-logic.tsx"),
	route("computational-logic/session/:sessionId", "routes/computational-logic-session.tsx"),
	route(
		"computational-logic/session/:sessionId/check",
		"routes/computational-logic-check.tsx",
	),
	route(
		"computational-logic/proportional-logic",
		"routes/proportional-logic.tsx",
	),
	route("computational-logic/sat-solver", "routes/sat-solver.tsx"),
	route("computational-logic/quest-1", "routes/quest-1.tsx"),
	route("framer-playground", "routes/framer-playground.tsx"),
] satisfies RouteConfig;
