import useFilmStore from "../stores/FilmStore";
import "../styles/FilmsPage.css";
import { useNavigate } from "react-router-dom";
import FilmCard from "../components/FilmCard";
import Search from "../components/Search";
import { useState } from "react";

const FilmsPage = () => {
	const [searchQuery, setSearchQuery] = useState<string>("");
	const { films, loading, error } = useFilmStore();
	const navigate = useNavigate();
	
	const NavigateToFav = () => {
		console.log("Navigating to favorites page");
		navigate("/favorites");
	}

	const filteredFilms = films.filter((film) =>
		film.title.toLowerCase().includes(searchQuery.toLowerCase())
	);
	const sortedFilms = [...filteredFilms].sort(
		(a, b) => Number(b.release_date) - Number(a.release_date)
	);

	return (
		<div className="films-page">
			<h1>Studio Ghibli Films</h1>
			 <div className="top-container">
			<Search query={searchQuery} onQueryChange={setSearchQuery} />
			<button className="fav-nav-btn" onClick={NavigateToFav}>Go to favorites</button>
			 </div>
			<div className="films-container">
				{loading && <p>Loading films...</p>}
				{error && <p className="error">Error: {error}</p>}
				{sortedFilms.length === 0 ? (<p>No films found!</p>) : (sortedFilms.map((film) => (
					<FilmCard key={film.id} film={film} />)
				))}
			</div>
		</div>
	);
};

export default FilmsPage;
