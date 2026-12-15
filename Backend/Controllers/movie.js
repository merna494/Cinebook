const mongoose = require("mongoose");
const Movie = require("../Models/movie");

// CREATE: add a new movie
const createMovie = async (req, res) => {
  try {
    const { title, director, year, genre, duration, rating } = req.body;

    if (
      !title ||
      !director ||
      year === undefined ||
      !genre ||
      duration === undefined ||
      rating === undefined
    ) {
      return res.status(400).send({
        message:
          "Send all required fields: title, director, year, genre, duration, rating",
      });
    }

    const movie = await Movie.create({
      title,
      director,
      year,
      genre,
      duration,
      rating,
    });

    return res.status(201).send(movie);
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError") {
      return res.status(400).send({ message: error.message });
    }
    res.status(500).send({ message: error.message });
  }
};

// READ ALL: get all movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});

    return res.status(200).json({
      count: movies.length,
      data: movies,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
};

// READ ONE: get a movie by its id
const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid movie id" });
    }

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    return res.status(200).json(movie);
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
};

// UPDATE: edit a movie by its id
const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid movie id" });
    }

    const movie = await Movie.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    return res
      .status(200)
      .send({ message: "Movie updated successfully", data: movie });
  } catch (error) {
    console.log(error.message);
    if (error.name === "ValidationError") {
      return res.status(400).send({ message: error.message });
    }
    res.status(500).send({ message: error.message });
  }
};

// DELETE: remove a movie by its id
const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid movie id" });
    }

    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    return res.status(200).send({ message: "Movie deleted successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
};

module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};