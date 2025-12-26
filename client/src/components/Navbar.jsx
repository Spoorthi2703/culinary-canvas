import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation(); // This detects page changes
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // This runs every time the URL/Page changes
    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token); // Updates the state based on token existence
    }, [location]); 

    const handleProtectedClick = (e) => {
        if (!isLoggedIn) {
            e.preventDefault();
            toast.warning("🔒 Please Sign In first!");
            navigate('/');
        }
    };

    const handleSignOut = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        toast.info("Logged out successfully");
        navigate('/');
    };

    return (
        <nav style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '15px 10%', background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            position: 'fixed', width: '100%', top: 0, zIndex: 1000
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('/recipes')}>
                <span style={{fontSize: '24px'}}>🍋</span>
                <h2 style={{ color: '#004aad', margin: 0 }}>Culinary Canvas</h2>
            </div>

            <div style={{ display: 'flex', gap: '30px', fontWeight: '500' }}>
                <Link to="/recipes" style={{ textDecoration: 'none', color: '#555' }}>Recipes</Link>
                <Link to="/blogs" style={{ textDecoration: 'none', color: '#555' }}>Blogs</Link>
                
                <Link to="/add-recipe" onClick={handleProtectedClick} style={{ textDecoration: 'none', color: '#555' }}>
                    Post Recipe
                </Link>
                <Link to="/add-blog" onClick={handleProtectedClick} style={{ textDecoration: 'none', color: '#555' }}>
                    Post Blog
                </Link>
            </div>

            {isLoggedIn ? (
                <button onClick={handleSignOut} style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '10px 25px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Sign Out
                </button>
            ) : (
                <button onClick={() => navigate('/')} style={{ background: '#f39c12', color: '#fff', border: 'none', padding: '10px 25px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Sign In →
                </button>
            )}
        </nav>
    );
}