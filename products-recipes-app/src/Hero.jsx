import React from "react";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-overlay">
                <div className="hero-content">
                    {/* <div className="hero-badge">
                        <i className="bi bi-stars"></i>
                        <span>Discover Quality & Taste</span>
                    </div> */}

                    <h1 className="hero-title">
                        From Great Products to <span className="hero-highlight">Delicious Discoveries</span>.
                    </h1>

                    <p className="hero-subtitle">
                        Create engaging shopping and food experiences with a sleek, responsive React application built for modern web shoppers and food lovers.
                    </p>

                    <div className="hero-actions">
                        <Link to="/products" className="btn-primary-hero">
                            <i className="bi bi-bag"></i>
                            <span>Explore Products</span>
                        </Link>
                        <Link to="/recipes" className="btn-secondary-hero">
                            <i className="bi bi-journal-text"></i>
                            <span>Discover Recipes</span>
                        </Link>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-card">
                            <span className="stat-number">10,000+</span>
                            <span className="stat-label">Happy Customers</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Curated Items</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">4.9 ★</span>
                            <span className="stat-label">User Rating</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;