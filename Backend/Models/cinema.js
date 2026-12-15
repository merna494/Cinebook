
const mongoose = require("mongoose");

const CinemaSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    numberOfHalls: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model("Cinema", CinemaSchema);
