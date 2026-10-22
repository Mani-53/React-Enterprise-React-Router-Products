import React from "react";
import { Link } from "react-router-dom";

function Recipecard({ r }) {
    const meal = r.mealType && r.mealType.length > 0 ? r.mealType[0] : null;

    return (
        <div className="recipe-card">
            <Link to={`/displayrecipe/${r.id}`} className="recipe-card-link">
                <div className="recipe-image-wrapper">
                    <img
                        src={r.image}
                        alt={r.name}
                        className="recipe-image"
                        loading="lazy"
                    />
                    {r.cuisine && <span className="recipe-cuisine-badge">{r.cuisine}</span>}
                    {meal && <span className="recipe-meal-badge">{meal}</span>}
                </div>

                <div className="recipe-info">
                    <h3 className="recipe-title" title={r.name}>{r.name}</h3>

                    <div className="recipe-meta-tags">
                        {r.prepTimeMinutes && (
                            <span className="recipe-meta-item">
                                <i className="bi bi-clock"></i>
                                {r.prepTimeMinutes + (r.cookTimeMinutes || 0)} min
                            </span>
                        )}
                        {r.difficulty && (
                            <span className={`recipe-difficulty-badge ${r.difficulty.toLowerCase()}`}>
                                {r.difficulty}
                            </span>
                        )}
                        {r.rating && (
                            <span className="recipe-rating">
                                <i className="bi bi-star-fill"></i>
                                {r.rating}
                            </span>
                        )}
                    </div>
                </div>
            </Link>

            <div className="recipe-card-footer">
                <Link to={`/displayrecipe/${r.id}`} className="recipe-btn">
                    <span>View Recipe</span>
                    <i className="bi bi-arrow-right"></i>
                </Link>
            </div>
        </div>
    );
}

export default Recipecard;