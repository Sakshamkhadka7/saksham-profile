import { Expertise } from "../../views/EditorialPages";
import { serverFetch } from "../../lib/serverFetch";

export const metadata = {
  title: "Skills",
  description: "Saksham Khadka’s full-stack development skills and process.",
  alternates: { canonical: "/expertise" },
};

export default async function ExpertisePage() {
  const [categories, projects] = await Promise.all([serverFetch("/api/skills"), serverFetch("/api/projects")]);
  return <Expertise categories={categories} projects={projects} />;
}
