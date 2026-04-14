import { prisma } from "../config/db.js";

export const getMovies = async (req, res, next) => {
  try {
    const movies = await prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return res.status(200).json({ movies });
  } catch (error) {
    return next(error);
  }
};

export const addMovie = async (req, res, next) => {
  try {
    const { title, overview, releaseYear, genres, runtime, posterUrl } = req.body;

    const movie = await prisma.movie.create({
      data: {
        title,
        overview,
        releaseYear,
        genres,
        runtime,
        posterUrl,
        createdBy: req.user.id,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return res.status(201).json({ movie });
  } catch (error) {
    return next(error);
  }
};
