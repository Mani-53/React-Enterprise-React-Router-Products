import React, { useEffect, useState, useMemo } from "react";
import Productscard from "./Productscard";
import { Outlet } from "react-router-dom";

function Products() {
    const [prods, setprods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    useEffect(() => {
        setLoading(true);
        fetch("https://dummyjson.com/products?limit=100")
            .then((res) => res.json())
            .then((data) => {
                setprods(data.products || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load products", err);
                setLoading(false);
            });
    }, []);

    // Get unique categories for filter pills
    const categories = useMemo(() => {
        const cats = new Set(prods.map((p) => p.category));
        return ["all", ...Array.from(cats)];
    }, [prods]);

    // Filter products based on search term and category
    const filteredProducts = useMemo(() => {
        return prods.filter((p) => {
            const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [prods, searchTerm, selectedCategory]);

    return (
        <main className="catalog-page">
            <div className="catalog-header">
                <div className="catalog-header-text">
                    <span className="section-tag">Explore Collection</span>
                    <h1 className="catalog-title">Our Premium Products</h1>
                    <p className="catalog-desc">
                        Browse our curated selection of quality items designed to elevate your everyday lifestyle.
                    </p>
                </div>

                {/* Search & Filter Bar */}
                <div className="catalog-controls">
                    <div className="search-bar-wrapper">
                        <i className="bi bi-search search-icon"></i>
                        <input
                            type="text"
                            placeholder="Search products by title or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button
                                className="search-clear-btn"
                                onClick={() => setSearchTerm("")}
                                aria-label="Clear search"
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        )}
                    </div>

                    <div className="filter-chips">
                        {categories.slice(0, 6).map((cat) => (
                            <button
                                key={cat}
                                className={`filter-chip ${selectedCategory === cat ? "active" : ""}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="loading-grid">
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div key={idx} className="skeleton-card">
                            <div className="skeleton-image"></div>
                            <div className="skeleton-line full"></div>
                            <div className="skeleton-line half"></div>
                        </div>
                    ))}
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-search empty-icon"></i>
                    <h3>No products found</h3>
                    <p>Try refining your search keyword or selecting a different category.</p>
                    <button
                        className="btn-secondary"
                        onClick={() => {
                            setSearchTerm("");
                            setSelectedCategory("all");
                        }}
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <>
                    <div className="results-count">
                        Showing <strong>{filteredProducts.length}</strong> items
                    </div>
                    <div className="products-grid">
                        {filteredProducts.map((p) => (
                            <Productscard p={p} key={p.id} />
                        ))}
                    </div>
                </>
            )}

            <Outlet />
        </main>
    );
}

export default Products;