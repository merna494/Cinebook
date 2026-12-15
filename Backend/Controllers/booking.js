
const Booking = require("../Models/booking");
const Showtime = require("../Models/showtime");

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const { showtime, seats, totalPrice } = req.body;
const user = req.user.id;

        if (!user || !showtime || !seats || seats.length === 0 ||
            totalPrice === undefined) {
            return res.status(400).send({
                message: "Please enter all booking information"
            });
        }

        const selectedShowtime = await Showtime.findById(showtime);

        if (!selectedShowtime) {
            return res.status(404).send({
                message: "Showtime not found"
            });
        }

        if (seats.length > selectedShowtime.availableSeats) {
            return res.status(400).send({
                message: "Not enough available seats"
            });
        }

        const booking = await Booking.create({
            user,
            showtime,
            seats,
            totalPrice
        });

        selectedShowtime.availableSeats -= seats.length;
        await selectedShowtime.save();

        res.status(201).send({
            message: "Booking created successfully",
            data: booking
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


const getAllBookings = async (req, res) => {
    try {
       
        let bookings;

        if (req.user.role === "admin") {
            bookings = await Booking.find({})
                .populate("user")
                .populate({
                    path: "showtime",
                    populate: {
                        path: "movie"
                    }
                });
        } else {
            bookings = await Booking.find({ user: req.user.id })
                .populate({
                    path: "showtime",
                    populate: {
                        path: "movie"
                    }
                });
        }
         console.log(JSON.stringify(bookings, null, 2));
        res.status(200).send(bookings);
        

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).send({
                message: "Booking not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            booking.user.toString() !== req.user.id
        ) {
            return res.status(403).send({
                message: "Access denied. You can only view your own bookings."
            });
        }

        await booking.populate("user");
        await booking.populate("showtime");

        res.status(200).send(booking);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};



const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).send({
                message: "Booking not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            booking.user.toString() !== req.user.id
        ) {
            return res.status(403).send({
                message: "Access denied. You can only cancel your own bookings."
            });
        }

        const updatedShowtime = await Showtime.findByIdAndUpdate(
    booking.showtime,
    {
        $inc: { availableSeats: booking.seats.length }
    },
    { new: true }
);

console.log("SEATS AFTER CANCELLATION:", updatedShowtime.availableSeats);

await Booking.findByIdAndDelete(req.params.id);

        res.status(200).send({
            message: "Booking deleted successfully"
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


module.exports = {
    createBooking,
    getAllBookings,
    getBookingById,
    deleteBooking
};
