import { create } from "zustand";
import type { Film } from "../types/Film";
import fetchFilms from "../data/api";

interface FilmStore {
	films: Film[];
	favorites: Film[];
	seen: Film[];
	loading: boolean;
	error: string | null;
	fetchAllFilms: () => Promise<void>;
	toggleFavorite: (film: Film) => void;
	toggleSeen: (film: Film) => void;
	reorderFavorites: (fromIndex: number, toIndex: number) => void;
}

const useFilmStore = create<FilmStore>((set, get) => ({
	films: [],
	favorites: [],
	seen: [],
	loading: false,
	error: null,

	fetchAllFilms: async () => {
		set({ loading: true, error: null });
		try {
			const films = await fetchFilms();
			set({ films, loading: false });
		} catch (error) {
			set({ error: (error as Error).message, loading: false });
		}
	},

	toggleFavorite: (film: Film) => {
		const { favorites } = get();
		const isFavorite = favorites.some(fav => fav.id === film.id);
		if (isFavorite) {
			set({ favorites: favorites.filter(fav => fav.id !== film.id) });
		} else {
			set({ favorites: [...favorites, film] });
		}
	},
	toggleSeen: (film: Film) => {
		const { seen } = get();
		const isSeen = seen.some(s => s.id === film.id);
		if (isSeen) {
			set({ seen: seen.filter(s => s.id !== film.id) });
		} else {
			set({ seen: [...seen, film] });
		}
	},
	reorderFavorites: (fromIndex: number, toIndex: number) => {
		const { favorites } = get();
		const updatedFavorites = Array.from(favorites);
		const [movedFilm] = updatedFavorites.splice(fromIndex, 1);
		updatedFavorites.splice(toIndex, 0, movedFilm);
		set({ favorites: updatedFavorites });
	}
}));

export default useFilmStore;