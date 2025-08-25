import FilmSchema from "../schemas/FilmSchema";
import type { Film } from "../types/Film";
import Joi from "joi";

async function fetchFilms(): Promise<Film[]> {
	const API_URL: string = 'https://ghibliapi.vercel.app/films';
	try {
		const response = await fetch(API_URL);
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}
		const data: unknown = await response.json();
		const { error, value } = Joi.array().items(FilmSchema).validate(data); 
		if (error) {
			throw new Error(`Data validation error: ${error.message}`);
		}
		return value as Film[];
	} catch (error) {
		console.error('Error fetching films:', error);
		throw error;
	}
}

export default fetchFilms;