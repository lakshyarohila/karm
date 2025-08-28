import { Link, useParams } from "react-router-dom";
import punishments from "../data/punishments.js";
import BackgroundMusic from "../components/BackgroundMusic.jsx";
export default function PunishmentDetail() {
  const { id } = useParams();
  const p = punishments.find(x => x.id === id);

  if (!p) {
    return (
      <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
        <p className="text-red-600">डेटा नहीं मिला.</p>
        <Link className="underline" to="/">◀︎ वापस</Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-4 md:px-6 py-8">
     <BackgroundMusic 
        src="/audio/hell.mp3" 
        volume={0.2} 
        autoPlay={false} 
      />
      <Link
        to="/punishments"
        className="inline-block mb-6 px-3 py-1 rounded-full border border-granthGold text-sm"
        style={{ backgroundColor: "rgba(248,241,228,0.85)" }}
      >
        ◀︎ वापस
      </Link>

      <article className="rounded-2xl border-2 border-granthGold p-4 md:p-6 bg-[rgba(248,241,228,0.9)]">
        <div className="overflow-hidden rounded-xl border border-granthGold mb-4">
          <img src={p.image} alt={p.title} className="w-full object-cover" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-granthRed">{p.title}</h1>
        <p className="mt-2 font-semibold">किसे दंड: <span className="font-normal">{p.whoGetsIt}</span></p>
        <p className="mt-3 leading-8">{p.description}</p>
      </article>
    </main>
  );
}
