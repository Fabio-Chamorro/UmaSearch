import React from 'react';
import {NavLink, Outlet} from 'react-router-dom';
import './navbar.css';

export function Navbar() {
    return (
        <div className="page-layout">
            <header className="navbar-header">
                <NavLink className="navbar-brand" to="/" aria-label="UmaSearch home">
                    <span className="navbar-brand-mark" aria-hidden="true">U</span>
                    <span>UMA<span>SEARCH</span></span>
                </NavLink>
                <nav className="navbar-links" aria-label="Navegación principal">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/search">Search</NavLink>
                </nav>
            </header>
            <main className="page-content">
                <Outlet />
            </main>
            <footer className="page-footer">
                <span className="page-footer-brand">UMASEARCH</span>
                <span>Roster data, clearly organized.</span>
            </footer>
        </div>
    );
}