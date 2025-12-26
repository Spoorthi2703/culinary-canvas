const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const RecipeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: String, 
    calories: Number,
    author: String,
    image: String,
    // Added comments array to store user feedback
    comments: [{
        name: String,
        email: String,
        text: String,
        date: { type: Date, default: Date.now }
    }]
});

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: String, 
    author: String,
    image: String 
});

module.exports = {
    User: mongoose.model('User', UserSchema),
    Recipe: mongoose.model('Recipe', RecipeSchema),
    Blog: mongoose.model('Blog', BlogSchema)
};