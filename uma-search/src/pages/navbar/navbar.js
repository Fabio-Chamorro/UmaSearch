import React from 'react';
import {Link, Outlet} from 'react-router-dom';
import './navbar.css';

export function Navbar() {
    return (
        <div className="page-layout">
            <header className="navbar-header">
                <div className="navbar-logo-placeholder" aria-hidden="true" />
                <nav className="navbar-links" aria-label="Navegación principal">
                    <Link to="/">Home</Link>
                    <Link to="/search">Search</Link>
                    <Link to="/uma/1">Test</Link>
                </nav>
            </header>
            <main className="page-content">
                <Outlet />
            </main>
            <footer className="page-footer">
                <h2>Pie de página</h2>
            </footer>
        </div>
    );
}