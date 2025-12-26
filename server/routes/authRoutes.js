const router = require("express").Router();
const { User } = require("../models/Schemas"); // Updated import

router.post("/register", async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json("User registered");
    } catch (err) { res.status(500).json(err); }
});

router.post("/login", async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email, password: req.body.password });
        if (user) res.status(200).json(user);
        else res.status(401).json("Invalid Credentials");
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;