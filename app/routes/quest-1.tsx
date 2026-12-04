import type { Route } from "./+types/quest-1";

import { canonicalOf, socialMeta } from "~/lib/seo";
import PracticeSessionOneToSevenPage from "~/pages/computational-logic/practice";

export function loader({ request }: Route.LoaderArgs) {
	return { canonical: canonicalOf(request.url) };
}

const practiceTitle = "Latihan Sesi 1–7: Logic Quest — insideLab";
const practiceDescription =
	"Latihan persiapan UTS Computational Logic: 10 soal acak per ronde dari bank 100 soal sesi 1–7, mulai dari logika proposisional sampai Natural Deduction.";

export const meta: Route.MetaFunction = ({ loaderData }) => [
	{ title: practiceTitle },
	{ name: "description", content: practiceDescription },
	...socialMeta({
		canonical: loaderData.canonical,
		title: practiceTitle,
		description: practiceDescription,
	}),
];

export default function PracticeSessionOneToSevenRoute() {
	return <PracticeSessionOneToSevenPage />;
}
