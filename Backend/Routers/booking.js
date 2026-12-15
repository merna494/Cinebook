
const express = require("express");
const router = express.Router();
const bookingController = require("../Controllers/booking");

const { verifyToken } = require("../Middleware/auth");

// Logged-in users can create bookings
router.post("/create", verifyToken, bookingController.createBooking);

// Logged-in users can view bookings
router.get("/getallbookings", verifyToken, bookingController.getAllBookings);
router.get("/getbooking/:id", verifyToken, bookingController.getBookingById);

// Logged-in users can cancel bookings
router.delete("/deletebooking/:id", verifyToken, bookingController.deleteBooking);

module.exports = router;
