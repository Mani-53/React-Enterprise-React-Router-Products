import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Display() {
    const { id } = useParams();
    const [prod, setProd] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        setLoading(true);
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setProd(data);
                setSelectedImage(data.thumbnail || (data.images && data.images[0]) || "");
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load product", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="detail-page-container">
                <div className="detail-loading-state">
                    <div className="spinner"></div>
                    <p>Loading product details...</p>
                </div>
            </div>
        );
    }

    if (!prod || prod.message) {
        return (
            <div className="detail-page-container">
                <div className="empty-state">
                    <i className="bi bi-exclamation-circle empty-icon"></i>
                    <h3>Product Not Found</h3>
                    <p>The product you are looking for does not exist or has been removed.</p>
                    <Link to="/products" className="btn-primary">
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="detail-page-container">
            <div className="detail-wrapper">
                <div className="detail-header-nav">
                    <Link to="/products" className="back-nav-btn">
                        <i className="bi bi-arrow-left"></i>
                        <span>Back to Products</span>
                    </Link>
                    <span className="breadcrumb-current">
                        Products / {prod.category} / <strong>{prod.title}</strong>
                    </span>
                </div>

                <div className="detail-card">
                    {/* Visual Media Column */}
                    <div className="detail-media-column">
                        <div className="detail-main-image-wrapper">
                            <img
                                src={selectedImage || prod.thumbnail}
                                alt={prod.title}
                                className="detail-main-image"
                            />
                            {prod.discountPercentage && (
                                <span className="detail-discount-tag">
                                    Save {Math.round(prod.discountPercentage)}%
                                </span>
                            )}
                        </div>

                        {prod.images && prod.images.length > 1 && (
                            <div className="detail-thumbnails-row">
                                {prod.images.slice(0, 5).map((img, i) => (
                                    <button
                                        key={i}
                                        className={`thumbnail-btn ${selectedImage === img ? "active" : ""}`}
                                        onClick={() => setSelectedImage(img)}
                                    >
                                        <img src={img} alt={`${prod.title} view ${i + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Information Column */}
                    <div className="detail-info-column">
                        <div className="detail-category-row">
                            <span className="category-pill">{prod.category}</span>
                            {prod.brand && <span className="brand-pill">Brand: {prod.brand}</span>}
                            {prod.availabilityStatus && (
                                <span className="stock-pill in-stock">
                                    <i className="bi bi-check-circle"></i> {prod.availabilityStatus}
                                </span>
                            )}
                        </div>

                        <h1 className="detail-title">{prod.title}</h1>

                        <div className="detail-rating-row">
                            <div className="stars-wrapper">
                                <i className="bi bi-star-fill star-icon"></i>
                                <span className="rating-score">{prod.rating}</span>
                            </div>
                            <span className="rating-divider">•</span>
                            <span className="rating-stock">
                                {prod.stock > 0 ? `${prod.stock} units left in stock` : "Out of stock"}
                            </span>
                        </div>

                        <div className="detail-price-box">
                            <span className="detail-current-price">${prod.price}</span>
                            {prod.discountPercentage && (
                                <span className="detail-original-price">
                                    ${(prod.price * (1 + prod.discountPercentage / 100)).toFixed(2)}
                                </span>
                            )}
                        </div>

                        {prod.description && (
                            <div className="detail-description-section">
                                <h3>Description</h3>
                                <p>{prod.description}</p>
                            </div>
                        )}

                        <div className="detail-specs-table">
                            <div className="spec-row">
                                <span className="spec-label">Warranty</span>
                                <span className="spec-value">{prod.warrantyInformation || "1 Year Standard"}</span>
                            </div>
                            <div className="spec-row">
                                <span className="spec-label">Shipping</span>
                                <span className="spec-value">{prod.shippingInformation || "Free Express Delivery"}</span>
                            </div>
                            <div className="spec-row">
                                <span className="spec-label">Return Policy</span>
                                <span className="spec-value">{prod.returnPolicy || "30 Days Return"}</span>
                            </div>
                        </div>

                        <div className="detail-actions">
                            <button className="btn-cart">
                                <i className="bi bi-cart-plus"></i>
                                <span>Add to Cart</span>
                            </button>
                            <button className="btn-wishlist" title="Save to favorites">
                                <i className="bi bi-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Display;