const router = require("express").Router();
const { Blog } = require("../models/Schemas"); // Updated import

router.get("/", async (req, res) => {
    const blogs = await Blog.find();
    res.json(blogs);
});

router.post("/", async (req, res) => {
    const newBlog = new Blog(req.body);
    await newBlog.save();
    res.json(newBlog);
});

module.exports = router;