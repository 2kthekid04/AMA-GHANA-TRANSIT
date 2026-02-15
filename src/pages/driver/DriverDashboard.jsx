
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Layout from '../../components/layout/Layout';

const DriverDashboard = () => {
    const location = useLocation();

    return (
        <Layout>
            <div className="dashboard-container" style={{ display: 'flex', minHeight: '80vh' }}>
                <aside className="dashboard-sidebar" style={{ width: '250px', borderRight: '1px solid #ddd', padding: '20px' }}>
                    <h3>Driver Portal</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li><Link to="/driver" className={location.pathname === '/driver' ? 'active' : ''}>Overview</Link></li>
                        <li><Link to="/driver/trips">My Trips</Link></li>
                        <li><Link to="/driver/navigation">Navigation</Link></li>
                        <li><Link to="/driver/passengers">Passengers</Link></li>
                        <li><Link to="/driver/earnings">Earnings</Link></li>
                        <li><Link to="/driver/profile">My Profile</Link></li>
                    </ul>
                </aside>
                <main className="dashboard-content" style={{ flex: 1, padding: '20px' }}>
                    <Outlet />
                </main>
            </div>
        </Layout>
    );
};

export default DriverDashboard;
