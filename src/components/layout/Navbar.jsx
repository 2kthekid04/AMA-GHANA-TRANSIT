
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AmaGhanaIcon } from '../logo';
import Button from '../common/Button';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">
                    <AmaGhanaIcon /> Ama Ghana Transit
                </Link>
            </div>
            <div className="navbar-menu">
                <Link to="/">Home</Link>
                <Link to="/search">Search</Link>
                <Link to="/about">About</Link>
                {user ? (
                    <Button onClick={logout}>Logout</Button>
                ) : (
                    <Link to="/auth">Login</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
