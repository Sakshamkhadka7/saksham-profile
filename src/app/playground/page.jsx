import Playground from "./Playground";

export const metadata = { title: "API Playground", alternates: { canonical: "/playground" } };

export default function Page() {
  return <div className="site-shell editorial journal">
    <h1 className="display" data-hero-line>API Playground</h1>
    <p className="editorial-lead">Inspect responses from the public portfolio API.</p>
    <Playground />
  </div>;
}
