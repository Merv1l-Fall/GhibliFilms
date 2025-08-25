import "./App.css";
import { useEffect } from "react";
import useFilmStore from "./stores/FilmStore";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import FilmsPage from "./pages/FilmsPage";
import FavPage from "./pages/FavPage";

function App() {
	const { fetchAllFilms } = useFilmStore();

	useEffect(() => {
		fetchAllFilms().catch(console.error);
	}, []);

	return (
		<Router>
			<div className="app">
				<Routes>
					<Route path="/" element={<FilmsPage />} />
					<Route path="/favorites" element={<FavPage />} />
				</Routes>
			</div>
		</Router>
	);
}

export default App;
