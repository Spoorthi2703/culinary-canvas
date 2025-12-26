import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { toast } from 'react-toastify'; // Import toast
import '../App.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', { email, password });
            
            // Save token
            localStorage.setItem('token', res.data.token);
            
            // Professional toast notification
            toast.success("Welcome back! 🍋", {
                icon: "👨‍🍳"
            });
            
            navigate('/recipes');
        } catch (err) {
            // Error toast instead of alert
            toast.error(err.response?.data?.message || "Invalid Email or Password");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form-section">
                <div className="auth-wrapper">
                    <div className="logo-area">
                        <span style={{fontSize: '24px'}}>🍳</span> Culinary Canvas
                    </div>
                    <h1>Welcome back</h1>
                    <p>New to Culinary Canvas? <span onClick={() => navigate('/register')} style={{cursor: 'pointer', color: '#004aad', fontWeight: '600'}}>Create an account</span></p>
                    
                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                className="input-field" 
                                placeholder="user1@example.com"
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                className="input-field" 
                                placeholder="••••••••"
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                        </div>
                        <button type="submit" className="btn-primary">Sign in</button>
                    </form>
                </div>
            </div>
            <div className="auth-image-section"></div>
        </div>
    );
};

export default Login;