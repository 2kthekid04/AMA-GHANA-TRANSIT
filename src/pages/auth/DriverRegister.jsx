
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const DriverRegister = () => {
    const navigate = useNavigate();
    const { register, isLoading, error } = useAuth();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        license: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords don't match");
            return;
        }

        const result = await register(formData, 'driver');
        if (result.success) {
            navigate('/driver');
        }
    };

    return (
        <Layout>
            <div className="auth-form-container" style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                <h2>Driver Registration</h2>
                {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                    <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                    <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
                    <Input label="Phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                    <Input label="License Number" name="license" value={formData.license} onChange={handleChange} required />
                    <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required />
                    <Input label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />

                    <Button type="submit" disabled={isLoading} style={{ width: '100%', marginTop: '20px' }}>
                        {isLoading ? 'Register as Driver' : 'Register'}
                    </Button>
                </form>

                <p style={{ marginTop: '15px', textAlign: 'center' }}>
                    Already have an account? <Link to="/auth/driver/login">Login</Link>
                </p>
            </div>
        </Layout>
    );
};

export default DriverRegister;
