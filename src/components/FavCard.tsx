import type { Film } from "../types/Film";
import "../styles/FavCard.css";

interface FavCardProps {
  film: Film;
  isSeen: boolean;
  onToggleSeen: () => void;
  onDragStart: () => void;
  onDrop: () => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
}

export default function FavCard({ film, isSeen, onToggleSeen, onDragStart, onDrop, onDragOver }: FavCardProps) {
  return (
    <div
      className={`favorite-card ${isSeen ? "seen" : ""}`}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <img src={film.image || "/placeholder.png"} alt={film.title} />
      <div className="favorite-card-details">
        <h3>{film.title}</h3>
        <p>Director: {film.director}</p>
      </div>
      <button onClick={onToggleSeen} className={isSeen ? "seen" : ""}>
        {isSeen ? "Seen ✅" : "Not seen ❌"}
      </button>
    </div>
  );
}
