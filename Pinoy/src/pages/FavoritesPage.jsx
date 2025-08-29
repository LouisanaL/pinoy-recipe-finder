import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import recipesData from "../data/recipes.json";


export default function FavoritesPage() {
const { favorites } = useFavorites();
const favRecipes = recipesData.filter((r) => favorites.includes(r.id));


return (
<main className="mx-auto max-w-6xl px-4 py-6">
<h1 className="text-2xl font-bold">Your Favorites</h1>
{favRecipes.length === 0 ? (
<p className="mt-4">No favorites yet. <Link to="/" className="underline">Browse recipes</Link></p>
) : (
<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
{favRecipes.map((recipe) => (
<RecipeCard key={recipe.id} recipe={recipe} />
))}
</div>
)}
</main>
);
}
