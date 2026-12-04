import type { Route } from "./+types/framer-playground";

import { canonicalOf } from "~/lib/seo";
import FramerPlaygroundPage from "~/pages/framer-playground";

export function loader({ request }: Route.LoaderArgs) {
	return { canonical: canonicalOf(request.url) };
}

const playgroundTitle = "Framer Playground — insideLab";
const playgroundDescription =
	"Halaman eksperimen gamification latihan soal logika dengan Framer Motion.";

// Halaman eksperimen: tidak diindeks mesin pencari dan tidak masuk sitemap.
export const meta: Route.MetaFunction = () => [
	{ title: playgroundTitle },
	{ name: "description", content: playgroundDescription },
	{ name: "robots", content: "noindex, nofollow" },
];

export default function FramerPlaygroundRoute() {
	return <FramerPlaygroundPage />;
}
