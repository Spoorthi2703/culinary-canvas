import { useState, useEffect } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // Import toast

export default function AddRecipe() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [calories, setCalories] = useState('');
    const [image, setImage] = useState('');
    const [author, setAuthor] = useState('');
    
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            // Replaced alert with professional toast
            toast.error("Unauthorized access! Please sign in.");
            navigate('/'); 
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = { title, content, calories, image, author };
        try {
            await API.post('/recipes', data);
            // Replaced alert with success toast
            toast.success("✨ Recipe shared successfully!");
            navigate('/recipes');
        } catch (err) {
            toast.error("Failed to share recipe. Please try again.");
            console.error(err);
        }
    };

    return (
        <div className="feed-container">
            <div className="form-card-center">
                <h2>Share Your Masterpiece</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Recipe Name</label>
                        <input className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Ingredients</label>
                        <textarea className="input-field" value={content} style={{height: '100px'}} onChange={(e) => setContent(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Calories</label>
                        <input type="number" className="input-field" value={calories} onChange={(e) => setCalories(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Image URL</label>
                        <input className="input-field" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Paste link here" />
                    </div>
                    <div className="input-group">
                        <label>Author Name</label>
                        <input className="input-field" value={author} onChange={(e) => setAuthor(e.target.value)} />
                    </div>
                    <button type="submit" className="btn-primary">Publish Recipe</button>
                </form>
            </div>
        </div>
    );
}