const router = require("express").Router();
const { Recipe } = require("../models/Schemas");

// Get all recipes
router.get("/", async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Post a new recipe
router.post("/", async (req, res) => {
    try {
        const newRecipe = new Recipe(req.body);
        await newRecipe.save();
        res.json(newRecipe);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// NEW: Post a comment to a specific recipe
// Full path: /api/recipes/:id/comment
router.post("/:id/comment", async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        // Destructure name, email, and text from request body
        const { name, email, text } = req.body;

        // Validation to ensure text isn't empty
        if (!name || !email || !text) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Add the comment object to the recipe's comments array
        recipe.comments.push({ name, email, text }); 
        await recipe.save();
        
        res.status(201).json(recipe);
    } catch (err) {
        console.error("Backend Comment Error:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
});

module.exports = router;