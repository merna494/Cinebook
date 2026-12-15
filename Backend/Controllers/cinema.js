
const Cinema = require("../Models/cinema");

// CREATE CINEMA
const createCinema = async (req, res) => {
    try {
        const { name, location, numberOfHalls } = req.body;

        if (!name || !location || !numberOfHalls) {
            return res.status(400).send({
                message: "Please enter all cinema information"
            });
        }

        const cinema = await Cinema.create({
            name,
            location,
            numberOfHalls
        });

        res.status(201).send(cinema);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// GET ALL CINEMAS
const getAllCinemas = async (req, res) => {
    try {
        const cinemas = await Cinema.find({});
        res.status(200).send(cinemas);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// GET CINEMA BY ID
const getCinemaById = async (req, res) => {
    try {
        const cinema = await Cinema.findById(req.params.id);

        if (!cinema) {
            return res.status(404).send({
                message: "Cinema not found"
            });
        }

        res.status(200).send(cinema);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// UPDATE CINEMA
const updateCinema = async (req, res) => {
    try {
        const cinema = await Cinema.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!cinema) {
            return res.status(404).send({
                message: "Cinema not found"
            });
        }

        res.status(200).send(cinema);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// DELETE CINEMA
const deleteCinema = async (req, res) => {
    try {
        const cinema = await Cinema.findByIdAndDelete(req.params.id);

        if (!cinema) {
            return res.status(404).send({
                message: "Cinema not found"
            });
        }

        res.status(200).send({
            message: "Cinema deleted successfully"
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

module.exports = {
    createCinema,
    getAllCinemas,
    getCinemaById,
    updateCinema,
    deleteCinema
};
