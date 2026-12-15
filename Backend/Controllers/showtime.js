
const Showtime = require("../Models/showtime");

// CREATE SHOWTIME
const createShowtime = async (req, res) => {
    try {
        const { movie, cinema, date, time, price, availableSeats } = req.body;

        if (!movie || !cinema || !date || !time ||
            price === undefined || availableSeats === undefined) {
            return res.status(400).send({
                message: "Please enter all showtime information"
            });
        }

        const showtime = await Showtime.create({
            movie,
            cinema,
            date,
            time,
            price,
            availableSeats
        });

        res.status(201).send(showtime);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// GET ALL SHOWTIMES
const getAllShowtimes = async (req, res) => {
    try {
        const showtimes = await Showtime.find({})
            .populate("movie")
            .populate("cinema");

        res.status(200).send(showtimes);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// GET SHOWTIME BY ID
const getShowtimeById = async (req, res) => {
    try {
        const showtime = await Showtime.findById(req.params.id)
            .populate("movie")
            .populate("cinema");

        if (!showtime) {
            return res.status(404).send({
                message: "Showtime not found"
            });
        }

        res.status(200).send(showtime);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// UPDATE SHOWTIME
const updateShowtime = async (req, res) => {
    try {
        const showtime = await Showtime.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!showtime) {
            return res.status(404).send({
                message: "Showtime not found"
            });
        }

        res.status(200).send({
            message: "Showtime updated successfully",
            data: showtime
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// DELETE SHOWTIME
const deleteShowtime = async (req, res) => {
    try {
        const showtime = await Showtime.findByIdAndDelete(req.params.id);

        if (!showtime) {
            return res.status(404).send({
                message: "Showtime not found"
            });
        }

        res.status(200).send({
            message: "Showtime deleted successfully"
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

module.exports = {
    createShowtime,
    getAllShowtimes,
    getShowtimeById,
    updateShowtime,
    deleteShowtime
};
