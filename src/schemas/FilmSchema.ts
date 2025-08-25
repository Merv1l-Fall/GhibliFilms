import Joi from 'joi';
import type { Film } from '../types/Film';

const FilmSchema = Joi.object<Film>({
	id: Joi.string().required(),
	title: Joi.string().required(),
	original_title: Joi.string().required(),
	original_title_romanised: Joi.string().required(),
	image: Joi.string().uri().required(),
	movie_banner: Joi.string().uri().required(),
	description: Joi.string().required(),
	director: Joi.string().required(),
	producer: Joi.string().required(),
	release_date: Joi.string().required(),
	running_time: Joi.string().required(),
	rt_score: Joi.string().required(),
	people: Joi.array().items(Joi.string()).required(),
	species: Joi.array().items(Joi.string()).required(),
	locations: Joi.array().items(Joi.string()).required(),
	vehicles: Joi.array().items(Joi.string()).required(),
	url: Joi.string().uri().required(),
});

export default FilmSchema;