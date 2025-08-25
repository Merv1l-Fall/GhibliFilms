import { useState } from "react";
import useFilmStore from "../stores/FilmStore";
import "../styles/FavPage.css";
import FavCard from "../components/FavCard";
import Search from "../components/Search";
import { useNavigate } from "react-router-dom";

const FavPage = () => {
	const { favorites, seen, toggleSeen } = useFilmStore();
	const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const navigate = useNavigate();

	const handleDragStart = (index: number) => setDraggedIndex(index);
	const handleDrop = (index: number) => {
		if (draggedIndex !== null && draggedIndex !== index) {
			useFilmStore.getState().reorderFavorites(draggedIndex, index);
		}
		setDraggedIndex(null);
	};

	const filetredFavorites = favorites.filter((film) =>
		film.title.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const NavigateToHome = () => {
		console.log("Navigating to favorites page");
		navigate("/");
	}

	return (
		<div className="favorites-page">
			<h1>Favorites!</h1>
			<div className="top-container">
			<Search query={searchQuery} onQueryChange={setSearchQuery} />
			<button className="fav-nav-btn" onClick={NavigateToHome}>Go back home</button>
			 </div>

			<div className="favorites-list">
				{filetredFavorites.length === 0 ? (
					<p>No favorite films found!</p>
				) : (
					filetredFavorites.map((film, index) => (
						<FavCard
							key={film.id}
							film={film}
							isSeen={seen.some(s => s.id === film.id)}
							onToggleSeen={() => toggleSeen(film)}
							onDragStart={() => handleDragStart(index)}
							onDrop={() => handleDrop(index)}
							onDragOver={(e) => e.preventDefault()}
						/>
					))
				)}

			</div>

		</div>
	);
}

export default FavPage;