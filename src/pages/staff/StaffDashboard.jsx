
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Layout from '../../components/layout/Layout';

const StaffDashboard = () => {
    const location = useLocation();

    return (
        <Layout>
            <div className="dashboard-container" style={{ display: 'flex', minHeight: '80vh' }}>
                <aside className="dashboard-sidebar" style={{ width: '250px', borderRight: '1px solid #ddd', padding: '20px' }}>
                    <h3>Staff Portal</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li><Link to="/staff" className={location.pathname === '/staff' ? 'active' : ''}>Overview</Link></li>
                        <li><Link to="/staff/drivers">Drivers</Link></li>
                        <li><Link to="/staff/buses">Buses</Link></li>
                        <li><Link to="/staff/trips">Trips</Link></li>
                        <li><Link to="/staff/bookings">Bookings</Link></li>
                        <li><Link to="/staff/live-tracking">Live Tracking</Link></li>
                        <li><Link to="/staff/reports">Reports</Link></li>
                        <li><Link to="/staff/settings">Settings</Link></li>
                    </ul>
                </aside>
                <main className="dashboard-content" style={{ flex: 1, padding: '20px' }}>
                    <Outlet />
                </main>
            </div>
        </Layout>
    );
};

export default StaffDashboard;
