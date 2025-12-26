import { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const RecipeCard = ({ r }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="recipe-card-horizontal">
            {/* Background Image Container */}
            <div className="card-image-container" 
                 style={{ backgroundImage: `url(${r.image || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'})` }}>
            </div>
            
            <div className="card-content">
                <h3 className="card-title">{r.title}</h3>
                <p className="card-meta">By {r.author || 'Chef'}</p>
                
                {/* Expandable Section */}
                {isOpen && (
                    <div className="expanded-info">
                        <div className="calories-badge">{r.calories} kcal</div>
                        <p className="detail-text"><strong>Ingredients & Steps:</strong><br/> {r.content}</p>
                        
                        <hr style={{ margin: '15px 0', border: '0.5px solid #eee' }} />
                        
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Community Comments:</h4>
                        <div style={{ maxHeight: '150px', overflowY: 'auto', paddingRight: '5px' }}>
                            {r.comments && r.comments.length > 0 ? (
                                r.comments.map((c, index) => (
                                    <div key={index} style={{ marginBottom: '10px', fontSize: '0.85rem', background: '#f9f9f9', padding: '10px', borderRadius: '8px', borderLeft: '3px solid #f39c12' }}>
                                        <p><strong>{c.name}</strong>: {c.text}</p>
                                    </div>
                                ))
                            ) : (
                                <p style={{ fontSize: '0.8rem', color: '#999' }}>No comments yet. Be the first!</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '15px' }}>
                    <button className="view-btn" style={{ flex: 1 }} onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? "Close" : "View Recipe"}
                    </button>
                    <button 
                        className="read-btn" 
                        style={{ flex: 1, borderColor: '#f36e16', color: '#f36e16' }}
                        onClick={() => navigate(`/comment/${r._id}`)}
                    >
                        Post Comment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function Recipes() {
    const [list, setList] = useState([]);

    useEffect(() => { 
        // Fetch recipes from API
        API.get('/recipes')
            .then(res => {
                // Reverse the array so the 5th (newest) recipe is at the top
                setList(res.data.reverse()); 
            })
            .catch(err => console.error("Error fetching recipes:", err));
    }, []);

    return (
        <div className="feed-container">
            <h1 className="feed-title">Trending Recipes</h1>
            
            {/* The Responsive Grid - Ensure App.css has .recipe-grid defined */}
            <div className="recipe-grid">
                {list.length === 0 ? (
                    <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '40px' }}>
                        <p className="no-data">No recipes found. Be the first to share one!</p>
                    </div>
                ) : (
                    list.map(r => <RecipeCard key={r._id} r={r} />)
                )}
            </div>
        </div>
    );
}