const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/user");

// SIGNUP: create a new account
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({
        message: "Send all required fields: name, email, password",
      });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).send({ message: "Invalid email or password format" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .send({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).send({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).send({
      message: "User registered successfully",
      user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
},
    });
  } catch (error) {
    console.log(error.message);
    if (error.code === 11000) {
      return res.status(409).send({ message: "Email is already registered" });
    }
    res.status(500).send({ message: error.message });
  }
};

// LOGIN: check email + password and return a token
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .send({ message: "Send all required fields: email, password" });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).send({ message: "Invalid email or password format" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).send({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
    {
        id: user._id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1d",
    }
);

   return res.status(200).send({
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    }
});
    
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
};


// GET ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select("-password");

        res.status(200).send(users);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// GET USER BY ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        res.status(200).send(user);

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// UPDATE USER
const updateUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name, email },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        res.status(200).send({
            message: "User updated successfully",
            data: user
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        await Booking.deleteMany({ user: req.params.id });

        await User.findByIdAndDelete(req.params.id);

        res.status(200).send({
            message: "User and their bookings deleted successfully"
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
module.exports = {
    signup,
    login,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
