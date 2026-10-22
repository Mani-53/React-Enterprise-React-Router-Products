import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu when route changes or when window is resized to desktop
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <header className="navbar-header">
            <div className="nav-container">
                <Link to="/" className="nav-brand" onClick={() => setIsOpen(false)}>
                    <div className="nav-brand-icon">
                        <i className="bi bi-bag-heart-fill"></i>
                    </div>
                    <span className="nav-brand-text">Flavor<span>Cart</span></span>
                </Link>

                {/* Mobile hamburger toggle button */}
                <button
                    className={`nav-hamburger ${isOpen ? "open" : ""}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                </button>

                {/* Navigation links (Desktop + Mobile overlay) */}
                <nav className={`nav-menu ${isOpen ? "active" : ""}`}>
                    <ul className="nav-links">
                        <li>
                            <NavLink
                                to="/hero"
                                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                onClick={() => setIsOpen(false)}
                            >
                                <i className="bi bi-house-door"></i>
                                <span>Home</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/products"
                                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                onClick={() => setIsOpen(false)}
                            >
                                <i className="bi bi-grid"></i>
                                <span>Products</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/recipes"
                                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                onClick={() => setIsOpen(false)}
                            >
                                <i className="bi bi-book"></i>
                                <span>Recipes</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                onClick={() => setIsOpen(false)}
                            >
                                <i className="bi bi-envelope"></i>
                                <span>Contact</span>
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
            {/* Backdrop for mobile drawer */}
            {isOpen && <div className="nav-backdrop" onClick={() => setIsOpen(false)}></div>}
        </header>
    );
}

export default Nav;