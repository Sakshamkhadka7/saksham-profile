import Contact from "../../views/EditorialContact";
import { serverFetch } from "../../lib/serverFetch";

export const metadata = {
  title: "Contact Saksham Khadka | Hire MERN Stack Developer Nepal",
  description: "Get in touch with Saksham Khadka — MERN Stack developer from Nepal. Available for freelance projects, collaborations, and full-stack web development work.",
  keywords: "Contact Saksham Khadka, Hire MERN Stack Developer Nepal, Freelance React Developer Nepal",
  alternates: { canonical: "https://saksham-profile.vercel.app/contact" },
  openGraph: { title: "Contact Saksham Khadka", url: "https://saksham-profile.vercel.app/contact" },
};

export default async function ContactPage() {
  const about = await serverFetch("/api/about");
  return <Contact profile={about?.profile || {}} />;
}
