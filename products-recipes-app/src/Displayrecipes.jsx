import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Displayrecipe() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://dummyjson.com/recipes/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setRecipe(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load recipe", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="detail-page-container">
                <div className="detail-loading-state">
                    <div className="spinner"></div>
                    <p>Cooking up recipe details...</p>
                </div>
            </div>
        );
    }

    if (!recipe || recipe.message) {
        return (
            <div className="detail-page-container">
                <div className="empty-state">
                    <i className="bi bi-exclamation-circle empty-icon"></i>
                    <h3>Recipe Not Found</h3>
                    <p>The recipe you are looking for is unavailable or has been removed.</p>
                    <Link to="/recipes" className="btn-primary">
                        Back to Recipes
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="detail-page-container">
            <div className="detail-wrapper">
                <div className="detail-header-nav">
                    <Link to="/recipes" className="back-nav-btn">
                        <i className="bi bi-arrow-left"></i>
                        <span>Back to Recipes</span>
                    </Link>
                    <span className="breadcrumb-current">
                        Recipes / {recipe.cuisine} / <strong>{recipe.name}</strong>
                    </span>
                </div>

                <div className="recipe-detail-card">
                    {/* Left Column: Image & Quick Stats */}
                    <div className="recipe-detail-media">
                        <div className="recipe-detail-image-wrapper">
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="recipe-detail-image"
                            />
                            {recipe.difficulty && (
                                <span className={`recipe-difficulty-badge floating ${recipe.difficulty.toLowerCase()}`}>
                                    {recipe.difficulty}
                                </span>
                            )}
                        </div>

                        <div className="recipe-quick-stats-grid">
                            <div className="quick-stat-box">
                                <i className="bi bi-clock-history"></i>
                                <div className="quick-stat-text">
                                    <span className="stat-title">Prep Time</span>
                                    <span className="stat-val">{recipe.prepTimeMinutes || 15} min</span>
                                </div>
                            </div>

                            <div className="quick-stat-box">
                                <i className="bi bi-fire"></i>
                                <div className="quick-stat-text">
                                    <span className="stat-title">Cook Time</span>
                                    <span className="stat-val">{recipe.cookTimeMinutes || 20} min</span>
                                </div>
                            </div>

                            <div className="quick-stat-box">
                                <i className="bi bi-people"></i>
                                <div className="quick-stat-text">
                                    <span className="stat-title">Servings</span>
                                    <span className="stat-val">{recipe.servings || 4} ppl</span>
                                </div>
                            </div>

                            <div className="quick-stat-box">
                                <i className="bi bi-lightning-charge"></i>
                                <div className="quick-stat-text">
                                    <span className="stat-title">Calories</span>
                                    <span className="stat-val">{recipe.caloriesPerServing || 350} kcal</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Recipe Details, Ingredients & Steps */}
                    <div className="recipe-detail-info">
                        <div className="recipe-badges-row">
                            {recipe.cuisine && <span className="category-pill">{recipe.cuisine} Cuisine</span>}
                            {recipe.mealType && recipe.mealType.length > 0 && (
                                <span className="brand-pill">{recipe.mealType.join(", ")}</span>
                            )}
                        </div>

                        <h1 className="detail-title">{recipe.name}</h1>

                        <div className="detail-rating-row">
                            <div className="stars-wrapper">
                                <i className="bi bi-star-fill star-icon"></i>
                                <span className="rating-score">{recipe.rating}</span>
                            </div>
                            <span className="rating-divider">•</span>
                            <span className="rating-stock">
                                {recipe.reviewCount ? `${recipe.reviewCount} Reviews` : "Chef's Choice"}
                            </span>
                        </div>

                        {/* Ingredients */}
                        {recipe.ingredients && recipe.ingredients.length > 0 && (
                            <div className="recipe-section">
                                <h3 className="recipe-section-title">
                                    <i className="bi bi-basket"></i>
                                    Ingredients ({recipe.ingredients.length})
                                </h3>
                                <ul className="recipe-ingredients-list">
                                    {recipe.ingredients.map((ing, idx) => (
                                        <li key={idx}>
                                            <i className="bi bi-check2-circle"></i>
                                            <span>{ing}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Instructions */}
                        {recipe.instructions && recipe.instructions.length > 0 && (
                            <div className="recipe-section">
                                <h3 className="recipe-section-title">
                                    <i className="bi bi-list-ol"></i>
                                    Preparation Instructions
                                </h3>
                                <ol className="recipe-instructions-list">
                                    {recipe.instructions.map((step, idx) => (
                                        <li key={idx} className="instruction-step">
                                            <span className="step-number">{idx + 1}</span>
                                            <p className="step-text">{step}</p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Displayrecipe;