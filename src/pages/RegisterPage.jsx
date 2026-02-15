import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AmaGhanaIcon } from '../components/logo';
import { Sankofa } from '../components/ghana/AdinkraSymbols';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { validators } from '../utils/validators';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { register, error, isLoading, clearError } = useAuth();
    
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [acceptTerms, setAcceptTerms] = useState(false);
    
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
        
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        
        const emailError = validators.email(formData.email);
        if (!formData.email) newErrors.email = 'Email is required';
        else if (emailError) newErrors.email = emailError;
        
        const phoneError = validators.ghanaPhone(formData.phone);
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        else if (phoneError) newErrors.phone = phoneError;
        
        const passwordError = validators.password(formData.password);
        if (!formData.password) newErrors.password = 'Password is required';
        else if (passwordError) newErrors.password = passwordError;
        
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        if (!acceptTerms) {
            newErrors.terms = 'You must accept the terms and conditions';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        const result = await register({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone
        });
        
        if (result.success) {
            navigate('/');
        }
    };
    
    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card auth-card-register">
                    {/* Header */}
                    <div className="auth-header">
                        <AmaGhanaIcon size={60} />
                        <h1>Create Account</h1>
                        <p>Join AMA Ghana Transit today</p>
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
                        <div className="form-row">
                            <Input
                                label="First Name"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="Kwame"
                                icon="user"
                                error={errors.firstName}
                                required
                            />
                            <Input
                                label="Last Name"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Asante"
                                icon="user"
                                error={errors.lastName}
                                required
                            />
                        </div>
                        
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
                            type="tel"
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="024 XXX XXXX"
                            icon="phone"
                            error={errors.phone}
                            required
                        />
                        
                        <Input
                            type="password"
                            label="Password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a strong password"
                            icon="lock"
                            error={errors.password}
                            hint="At least 8 characters with uppercase, lowercase, and numbers"
                            required
                        />
                        
                        <Input
                            type="password"
                            label="Confirm Password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            icon="lock"
                            error={errors.confirmPassword}
                            required
                        />
                        
                        <div className="form-check">
                            <input
                                type="checkbox"
                                id="acceptTerms"
                                checked={acceptTerms}
                                onChange={(e) => {
                                    setAcceptTerms(e.target.checked);
                                    if (errors.terms) {
                                        setErrors(prev => ({ ...prev, terms: '' }));
                                    }
                                }}
                                className="form-check-input"
                            />
                            <label htmlFor="acceptTerms" className="form-check-label">
                                I accept the{' '}
                                <Link to="/terms" target="_blank">Terms and Conditions</Link>
                            </label>
                            {errors.terms && <div className="form-error">{errors.terms}</div>}
                        </div>
                        
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            fullWidth
                            loading={isLoading}
                        >
                            Create Account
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
                            Sign up with Google
                        </button>
                        <button className="social-btn facebook">
                            <i className="fab fa-facebook-f"></i>
                            Sign up with Facebook
                        </button>
                    </div>
                    
                    {/* Footer */}
                    <div className="auth-footer">
                        <p>
                            Already have an account?{' '}
                            <Link to="/login">Sign In</Link>
                        </p>
                    </div>
                    
                    {/* Adinkra Decoration */}
                    <div className="auth-adinkra">
                        <Sankofa size={30} color="#006B3F" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;    