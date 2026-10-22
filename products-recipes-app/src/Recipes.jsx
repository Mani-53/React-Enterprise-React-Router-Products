import React, { useState, useEffect, useMemo } from "react";
import Recipecard from "./Recipecard";

function Recipes() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("all");

    useEffect(() => {
        setLoading(true);
        fetch("https://dummyjson.com/recipes?limit=50")
            .then((res) => res.json())
            .then((data) => {
                setRecipes(data.recipes || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load recipes", err);
                setLoading(false);
            });
    }, []);

    const cuisines = useMemo(() => {
        const set = new Set(recipes.map((r) => r.cuisine).filter(Boolean));
        return ["all", ...Array.from(set)];
    }, [recipes]);

    const filteredRecipes = useMemo(() => {
        return recipes.filter((r) => {
            const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (r.ingredients && r.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase())));
            const matchesCuisine = selectedCuisine === "all" || r.cuisine === selectedCuisine;
            return matchesSearch && matchesCuisine;
        });
    }, [recipes, searchTerm, selectedCuisine]);

    return (
        <main className="catalog-page">
            <div className="catalog-header">
                <div className="catalog-header-text">
                    <span className="section-tag">Culinary Inspiration</span>
                    <h1 className="catalog-title">Delicious Chef Recipes</h1>
                    <p className="catalog-desc">
                        Explore handpicked gourmet recipes with easy-to-follow steps, cook times, and fresh ingredients.
                    </p>
                </div>

                <div className="catalog-controls">
                    <div className="search-bar-wrapper">
                        <i className="bi bi-search search-icon"></i>
                        <input
                            type="text"
                            placeholder="Search recipes by name or ingredients..."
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
                        {cuisines.slice(0, 6).map((cuisine) => (
                            <button
                                key={cuisine}
                                className={`filter-chip ${selectedCuisine === cuisine ? "active" : ""}`}
                                onClick={() => setSelectedCuisine(cuisine)}
                            >
                                {cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}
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
            ) : filteredRecipes.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-egg-fried empty-icon"></i>
                    <h3>No recipes found</h3>
                    <p>Try searching for a different dish, ingredient, or cuisine style.</p>
                    <button
                        className="btn-secondary"
                        onClick={() => {
                            setSearchTerm("");
                            setSelectedCuisine("all");
                        }}
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <>
                    <div className="results-count">
                        Showing <strong>{filteredRecipes.length}</strong> recipes
                    </div>
                    <div className="recipes-grid">
                        {filteredRecipes.map((r) => (
                            <Recipecard r={r} key={r.id} />
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}

export default Recipes;