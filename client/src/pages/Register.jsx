import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { toast } from 'react-toastify'; // Import toast
import '../App.css';

const Register = () => {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/register', form);
            
            // Success Toast
            toast.success("Account created! Please sign in to continue.");
            
            navigate('/'); // Go to login page
        } catch (err) {
            // Error Toast
            toast.error(err.response?.data?.message || "Registration failed. Try a different email.");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form-section">
                <div className="auth-wrapper">
                    <div className="logo-area">
                        <span style={{fontSize: '24px'}}>🍳</span> Culinary Canvas
                    </div>
                    <h1>Create Account</h1>
                    <p>Already have an account? <span onClick={() => navigate('/')} style={{cursor: 'pointer', color: '#004aad', fontWeight: '600'}}>Sign in here</span></p>
                    
                    <form onSubmit={handleRegister}>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input 
                                type="text" 
                                className="input-field" 
                                placeholder="Enter your name"
                                onChange={(e) => setForm({...form, username: e.target.value})}
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                className="input-field" 
                                placeholder="user@example.com"
                                onChange={(e) => setForm({...form, email: e.target.value})}
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                className="input-field" 
                                placeholder="••••••••"
                                onChange={(e) => setForm({...form, password: e.target.value})}
                                required 
                            />
                        </div>
                        <button type="submit" className="btn-primary">Sign up</button>
                    </form>
                </div>
            </div>
            <div className="auth-image-section"></div>
        </div>
    );
};

export default Register;