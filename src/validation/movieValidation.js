import { z } from "zod";

const createMovieBody = z.object({
  title: z.string().trim().min(1, "title is required"),
  overview: z.string().trim().max(2000, "overview is too long").optional(),
  releaseYear: z.number().int().min(1888, "releaseYear is invalid"),
  genres: z.array(z.string().trim().min(1)).default([]),
  runtime: z.number().int().positive("runtime must be positive").optional(),
  posterUrl: z.url("posterUrl must be a valid URL").optional(),
});

export const createMovieSchema = z.object({
  body: createMovieBody,
  params: z.object({}),
  query: z.object({}),
});
