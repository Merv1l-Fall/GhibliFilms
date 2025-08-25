import type { Film } from "../types/Film";
import useFilmStore from "../stores/FilmStore";
import "../styles/FilmCard.css";

interface FilmCardProps {
  film: Film;
}

export default function FilmCard({ film }: FilmCardProps) {
  const { favorites, toggleFavorite } = useFilmStore();
  const isFavorite = favorites.some(f => f.id === film.id);

  return (
    <div className="film-card">
      <img
        src={film.image || "/placeholder.png"}
        alt={film.title}
        className="film-card-image"
      />
      <h2 className="film-card-title">{film.title}</h2>
      <p className="film-card-description">{film.description}</p>
      <p className="film-card-director">Director: {film.director}</p>
      <button
        className={`film-card-button ${isFavorite ? "favorite" : ""}`}
        onClick={() => toggleFavorite(film)}
      >
        {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
      </button>
    </div>
  );
}
