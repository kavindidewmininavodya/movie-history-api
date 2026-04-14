import express from "express";
import { addMovie, getMovies } from "../controller/movieController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createMovieSchema } from "../validation/movieValidation.js";

const router = express.Router();

router.get("/", getMovies);
router.post("/", protect, validateRequest(createMovieSchema), addMovie);

export default router;