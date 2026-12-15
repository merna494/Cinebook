
const jwt = require("jsonwebtoken");

// CHECK USER TOKEN
const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).send({
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).send({
            message: "Invalid or expired token"
        });
    }
};

// CHECK ADMIN ROLE
const verifyAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).send({
            message: "Access denied. Admin only."
        });
    }

    next();
};

module.exports = {
    verifyToken,
    verifyAdmin
};
