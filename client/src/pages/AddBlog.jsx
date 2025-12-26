import { useState, useEffect } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // Import toast

export default function AddBlog() {
    const [blog, setBlog] = useState({ title: '', content: '', author: '', image: '' });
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
        try {
            await API.post('/blogs', blog);
            // Replaced alert with success toast
            toast.success("📝 Blog Post Published!");
            navigate('/blogs');
        } catch (err) {
            toast.error("Failed to publish blog. Please try again.");
            console.error(err);
        }
    };

    return (
        <div className="feed-container">
            <div className="form-card-center">
                <h2>Write a Culinary Story</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Blog Title</label>
                        <input className="input-field" placeholder="Blog Title" required
                            value={blog.title} onChange={e => setBlog({...blog, title: e.target.value})} />
                    </div>
                    <div className="input-group">
                        <label>Author Name</label>
                        <input className="input-field" placeholder="Your Name" required
                            value={blog.author} onChange={e => setBlog({...blog, author: e.target.value})} />
                    </div>
                    <div className="input-group">
                        <label>Image URL</label>
                        <input className="input-field" placeholder="Paste image link..." 
                            value={blog.image} onChange={e => setBlog({...blog, image: e.target.value})} />
                    </div>
                    <div className="input-group">
                        <label>Blog Content</label>
                        <textarea className="input-field" style={{height: '150px'}} placeholder="Start writing..." required
                            value={blog.content} onChange={e => setBlog({...blog, content: e.target.value})} />
                    </div>
                    <button type="submit" className="btn-primary">Post Blog</button>
                </form>
            </div>
        </div>
    );
}