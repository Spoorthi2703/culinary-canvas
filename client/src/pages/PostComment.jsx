import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { toast } from 'react-toastify';

export default function PostComment() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // MATCHING BACKEND ROUTE: /api/recipes/:id/comment
            // API instance prefix handles the /api part
            const response = await API.post(`/recipes/${id}/comment`, { 
                name, 
                email, 
                text 
            });

            // Your backend returns status 201 for new resources
            if (response.status === 201 || response.status === 200) {
                toast.success("Comment posted successfully! 💬");
                navigate('/recipes');
            }
        } catch (err) {
            console.error("Submission Error:", err.response?.data || err.message);
            toast.error(err.response?.data?.message || "Couldn't post comment. Check server connection.");
        }
    };

    return (
        <div className="feed-container">
            <div className="form-card-center">
                <h2 style={{ marginBottom: '20px', color: '#1a1a1a' }}>Add a Community Comment</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Your Name</label>
                        <input 
                            className="input-field" 
                            type="text"
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            placeholder="Enter your name"
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input 
                            className="input-field" 
                            type="email"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder="yourname@example.com"
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label>Your Thoughts</label>
                        <textarea 
                            className="input-field" 
                            value={text} 
                            onChange={(e) => setText(e.target.value)} 
                            placeholder="What do you think of this recipe?"
                            style={{ height: '120px' }}
                            required 
                        />
                    </div>

                    <button type="submit" className="btn-primary">Post Comment</button>
                    
                    <button 
                        type="button" 
                        className="view-btn" 
                        style={{ marginTop: '10px', borderColor: '#ccc', color: '#666' }}
                        onClick={() => navigate('/recipes')}
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
}