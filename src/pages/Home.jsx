import Header from "../components/Header.jsx";
import PunishmentCard from "../components/PunishmentCard.jsx";
import punishments from "../data/punishments.js";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 md:px-6">
    <Link
        to="/"
        className="inline-block mb-6 px-3 py-1 rounded-full border border-granthGold text-sm"
        style={{ backgroundColor: "rgba(248,241,228,0.85)" }}
      >
        ◀︎ वापस
      </Link>
      <Header />
      <section className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 pb-12">
        {punishments.map((p) => (
          <PunishmentCard key={p.id} item={p} />
        ))}
      </section>
    </main>
  );
}
