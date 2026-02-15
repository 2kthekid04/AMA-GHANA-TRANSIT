import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AmaGhanaIcon } from '../components/logo';
import { GyeNyame } from '../components/ghana/AdinkraSymbols';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, error, isLoading, clearError } = useAuth();
    
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    
    const from = location.state?.from?.pathname || '/';
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        clearError();
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        const result = await login(formData.email, formData.password);
        
        if (result.success) {
            navigate(from, { replace: true });
        }
    };
    
    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    {/* Header */}
                    <div className="auth-header">
                        <AmaGhanaIcon size={60} />
                        <h1>Welcome Back</h1>
                        <p>Sign in to continue to AMA Ghana Transit</p>
                    </div>
                    
                    {/* Error Message */}
                    {error && (
                        <div className="auth-error">
                            <i className="fas fa-exclamation-circle"></i>
                            {error}
                        </div>
                    )}
                    
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="auth-form">
                        <Input
                            type="email"
                            label="Email Address"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            icon="envelope"
                            error={errors.email}
                            required
                        />
                        
                        <Input
                            type="password"
                            label="Password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            icon="lock"
                            error={errors.password}
                            required
                        />
                        
                        <div className="auth-options">
                            <label className="form-check">
                                <input type="checkbox" className="form-check-input" />
                                <span className="form-check-label">Remember me</span>
                            </label>
                            <Link to="/forgot-password" className="forgot-link">
                                Forgot password?
                            </Link>
                        </div>
                        
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            fullWidth
                            loading={isLoading}
                        >
                            Sign In
                        </Button>
                    </form>
                    
                    {/* Divider */}
                    <div className="auth-divider">
                        <span>or</span>
                    </div>
                    
                    {/* Social Login */}
                    <div className="social-login">
                        <button className="social-btn google">
                            <i className="fab fa-google"></i>
                            Continue with Google
                        </button>
                        <button className="social-btn facebook">
                            <i className="fab fa-facebook-f"></i>
                            Continue with Facebook
                        </button>
                    </div>
                    
                    {/* Footer */}
                    <div className="auth-footer">
                        <p>
                            Don't have an account?{' '}
                            <Link to="/register">Create Account</Link>
                        </p>
                    </div>
                    
                    {/* Adinkra Decoration */}
                    <div className="auth-adinkra">
                        <GyeNyame size={30} color="#006B3F" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;