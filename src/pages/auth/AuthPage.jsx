
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import { AmaGhanaIcon } from '../../components/logo';

const AuthPage = () => {
    return (
        <Layout>
            <div className="auth-selection-container" style={{ textAlign: 'center', padding: '50px 20px' }}>
                <AmaGhanaIcon size={80} style={{ margin: '0 auto 20px' }} />
                <h1>Welcome to AMA Ghana Transit</h1>
                <p>Please select your account type to continue</p>

                <div className="auth-cards" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px', flexWrap: 'wrap' }}>
                    <div className="auth-card-select" style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', width: '250px' }}>
                        <h3>Passenger</h3>
                        <p>Book tickets and track buses</p>
                        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Link to="/auth/passenger/login" className="btn btn-primary">Login</Link>
                            <Link to="/auth/passenger/register" className="btn btn-outline">Register</Link>
                        </div>
                    </div>

                    <div className="auth-card-select" style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', width: '250px' }}>
                        <h3>Driver</h3>
                        <p>Manage trips and earnings</p>
                        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Link to="/auth/driver/login" className="btn btn-primary">Login</Link>
                            <Link to="/auth/driver/register" className="btn btn-outline">Register</Link>
                        </div>
                    </div>

                    <div className="auth-card-select" style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', width: '250px' }}>
                        <h3>Staff</h3>
                        <p>Manage operations and fleet</p>
                        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Link to="/auth/staff/login" className="btn btn-primary">Login</Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AuthPage;
