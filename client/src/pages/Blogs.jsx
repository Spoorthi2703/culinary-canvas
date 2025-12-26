import { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ b }) => {
    // 1. Add state to track if the story is expanded
    const [isExpanded, setIsExpanded] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="blog-card-horizontal">
            <div className="card-image-container" 
                 style={{ backgroundImage: `url(${b.image || 'https://images.pexels.com/photos/1435868/pexels-photo-1435868.jpeg'})` }}>
            </div>
            <div className="card-content">
                <h3 className="card-title">{b.title}</h3>
                <p className="card-meta">Story by {b.author}</p>
                
                {/* 2. Toggle between short snippet and full content */}
                <p style={{ color: '#666', marginTop: '10px', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {isExpanded ? b.content : `${b.content.substring(0, 120)}...`}
                </p>

                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                    {/* 3. Button now toggles the 'isExpanded' state */}
                    <button className="view-btn" style={{ flex: 1 }} onClick={() => setIsExpanded(!isExpanded)}>
                        {isExpanded ? "Close Story" : "Read Full Story"}
                    </button>
                    
                    
                    
                </div>
            </div>
        </div>
    );
};

export default function Blogs() {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => { 
        API.get('/blogs').then(res => {
            setBlogs(res.data.reverse()); 
        }); 
    }, []);

    return (
        <div className="feed-container">
            <h1 className="feed-title">Culinary Stories</h1>
            <div className="recipe-grid">
                {blogs.length === 0 ? (
                    <p className="no-data">No stories found yet.</p>
                ) : (
                    blogs.map(b => <BlogCard key={b._id} b={b} />)
                )}
            </div>
        </div>
    );
}