import { Link } from "react-router-dom";

const clickSound = new Audio("/sounds/page-flip.mp3"); // add file later

export default function PunishmentCard({ item }) {
  const handleClick = () => {
    try { clickSound.currentTime = 0; clickSound.play(); } catch {
    console.log("somthing went wrong")
    }
  };

  return (
    <Link
      to={`/punishment/${item.id}`}
      onClick={handleClick}
      className="
        block rounded-2xl p-4 md:p-5
        bg-[rgba(248,241,228,0.85)]
        border-2 border-granthGold
        hover:shadow-gold hover:scale-[1.02]
        transition-transform duration-200
      "
      style={{ backdropFilter: "blur(2px)" }}
    >
      <h3 className="text-xl md:text-2xl font-bold text-granthRed">{item.title}</h3>
      <p className="mt-2 text-sm md:text-base opacity-90">{item.whoGetsIt}</p>
    </Link>
  );
}
