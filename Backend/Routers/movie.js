
const express = require("express");
const router = express.Router();
const movieController = require("../Controllers/movie");

const { verifyToken, verifyAdmin } = require("../Middleware/auth");

// Only admins can create movies
router.post("/create", verifyToken, verifyAdmin, movieController.createMovie);

// Everyone can view movies
router.get("/getallmovies", movieController.getAllMovies);
router.get("/getmovie/:id", movieController.getMovieById);

// Only admins can update or delete movies
router.put("/updatemovie/:id", verifyToken, verifyAdmin, movieController.updateMovie);
router.delete("/deletemovie/:id", verifyToken, verifyAdmin, movieController.deleteMovie);

module.exports = router;
