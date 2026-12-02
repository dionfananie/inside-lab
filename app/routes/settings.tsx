import type { Route } from "./+types/settings";

import { canonicalOf, socialMeta } from "~/lib/seo";
import SettingsPage from "~/pages/settings";
import "~/pages/settings/settings.css";

export function loader({ request }: Route.LoaderArgs) {
  return { canonical: canonicalOf(request.url) };
}

const title = "Pengaturan — insideLab";
const description = "Pengaturan akun insideLab: nama, email, dan NIM.";

export const meta: Route.MetaFunction = ({ loaderData }) => [
  { title },
  { name: "description", content: description },
  ...socialMeta({ canonical: loaderData.canonical, title, description, noIndex: true }),
];

export default function Settings() {
  return <SettingsPage />;
}
