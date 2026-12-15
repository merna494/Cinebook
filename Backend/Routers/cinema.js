
const express = require("express");
const router = express.Router();
const cinemaController = require("../Controllers/cinema");

const { verifyToken, verifyAdmin } = require("../Middleware/auth");

// Admin only
router.post("/create", verifyToken, verifyAdmin, cinemaController.createCinema);

// Everyone can view cinemas
router.get("/getallcinemas", cinemaController.getAllCinemas);
router.get("/getcinema/:id", cinemaController.getCinemaById);

// Admin only
router.put("/updatecinema/:id", verifyToken, verifyAdmin, cinemaController.updateCinema);
router.delete("/deletecinema/:id", verifyToken, verifyAdmin, cinemaController.deleteCinema);

module.exports = router;
