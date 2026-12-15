
const express = require("express");
const router = express.Router();
const authController = require("../Controllers/auth");

const { verifyToken, verifyAdmin } = require("../Middleware/auth");

// Authentication
router.post("/signup", authController.signup);
router.post("/login", authController.login);

// Admin user management
router.get("/getallusers", verifyToken, verifyAdmin, authController.getAllUsers);
router.get("/getuser/:id", verifyToken, verifyAdmin, authController.getUserById);
router.put("/updateuser/:id", verifyToken, verifyAdmin, authController.updateUser);
router.delete("/deleteuser/:id", verifyToken, verifyAdmin, authController.deleteUser);

module.exports = router;
