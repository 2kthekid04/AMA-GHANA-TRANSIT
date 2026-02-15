
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/layout/Layout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const PassengerLogin = () => {
    const navigate = useNavigate();
    const { login, isLoading, error } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password, 'passenger');
        if (result.success) {
            navigate('/passenger');
        }
    };

    return (
        <Layout>
            <div className="auth-form-container" style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                <h2>Passenger Login</h2>
                {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button type="submit" disabled={isLoading} style={{ width: '100%', marginTop: '20px' }}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </Button>
                </form>

                <p style={{ marginTop: '15px', textAlign: 'center' }}>
                    New here? <Link to="/auth/passenger/register">Register</Link>
                </p>
            </div>
        </Layout>
    );
};

export default PassengerLogin;
