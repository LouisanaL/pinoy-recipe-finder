import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";  
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function RecipeCard({ recipe }) {
  const { favorites, toggle } = useFavorites();   
  const isFavorite = favorites.includes(recipe.id);

  return (
    <div
      className="recipe-card card border-0 shadow-sm h-100"
      style={{
        width: "100%",
        maxWidth: "400px",
        background: "rgba(255, 255, 255, 0.6)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderRadius: "1.5rem",
        boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      {/* Recipe Image */}
      <div
        style={{
          overflow: "hidden",
          borderTopLeftRadius: "1.5rem",
          borderTopRightRadius: "1.5rem",
        }}
      >
        <img
          src={recipe.image}
          alt={recipe.name}
          className="card-img-top"
          style={{ height: "250px", objectFit: "cover" }}
        />
      </div>

      {/* Card Body */}
      <div className="card-body text-center px-4 py-4 d-flex flex-column">
        <h4 className="card-title fw-bold mb-3">{recipe.name}</h4>
        <p className="card-text text-muted mb-4 flex-grow-1">
          Click below for full recipe
        </p>

        <div className="d-flex justify-content-center gap-3 mt-auto">
          {/* View Details */}
          <Link
            to={`/recipe/${recipe.id}`}
            className="btn btn-danger rounded-pill px-4 py-2"
          >
            View Details
          </Link>

          {/* Add/Remove Favorite */}
          <button
            className="btn btn-outline-danger rounded-pill px-4 py-2 d-flex align-items-center gap-2"
            onClick={() => toggle(recipe.id)}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
            {isFavorite ? "Remove" : "Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}
