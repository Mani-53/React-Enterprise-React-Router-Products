import React from "react";
import { Link } from "react-router-dom";

function Productscard({ p }) {
    return (
        <div className="product-card">
            <Link to={`/display/${p.id}`} className="product-card-link">
                <div className="product-image-wrapper">
                    <img
                        src={p.thumbnail}
                        alt={p.title}
                        className="product-image"
                        loading="lazy"
                    />
                    {p.discountPercentage && (
                        <span className="product-discount-badge">
                            -{Math.round(p.discountPercentage)}%
                        </span>
                    )}
                    <span className="product-category-badge">{p.category}</span>
                </div>

                <div className="product-info">
                    <h3 className="product-title" title={p.title}>{p.title}</h3>
                    
                    <div className="product-meta">
                        <span className="product-price">${p.price}</span>
                        {p.rating && (
                            <span className="product-rating">
                                <i className="bi bi-star-fill"></i>
                                {p.rating}
                            </span>
                        )}
                    </div>
                </div>
            </Link>

            <div className="product-card-footer">
                <Link to={`/display/${p.id}`} className="product-btn">
                    <span>View Details</span>
                    <i className="bi bi-arrow-right"></i>
                </Link>
            </div>
        </div>
    );
}

export default Productscard;