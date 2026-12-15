
const express = require("express");
const router = express.Router();
const showtimeController = require("../Controllers/showtime");

const { verifyToken, verifyAdmin } = require("../Middleware/auth");

// Admin only
router.post("/create", verifyToken, verifyAdmin, showtimeController.createShowtime);

// Everyone can view showtimes
router.get("/getallshowtimes", showtimeController.getAllShowtimes);
router.get("/getshowtime/:id", showtimeController.getShowtimeById);

// Admin only
router.put("/updateshowtime/:id", verifyToken, verifyAdmin, showtimeController.updateShowtime);
router.delete("/deleteshowtime/:id", verifyToken, verifyAdmin, showtimeController.deleteShowtime);

module.exports = router;
