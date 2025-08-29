import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import recipesData from "../data/recipes.json";


export default function RecipeDetailPage() {
const { id } = useParams();
const navigate = useNavigate();
const { toggle, isFavorite } = useFavorites();
const recipe = recipesData.find((r) => String(r.id) === id);


if (!recipe) return <div className="p-6">Recipe not found</div>;


return (
<main className="mx-auto max-w-3xl px-4 py-6">
<button onClick={() => navigate(-1)} className="underline mb-4">← Back</button>


<h1 className="text-2xl font-bold">{recipe.name}</h1>
<img src={recipe.image} alt={recipe.name} className="my-4 rounded-xl" />
<p>{recipe.description}</p>


<button onClick={() => toggle(recipe.id)} className="mt-4 border px-4 py-2 rounded">
{isFavorite(recipe.id) ? "Remove from Favorites" : "Add to Favorites"}
</button>


<h2 className="mt-6 font-semibold">Ingredients</h2>
<ul className="list-disc pl-5">
{recipe.ingredients.map((ing, i) => (
<li key={i}>{ing}</li>
))}
</ul>


<h2 className="mt-6 font-semibold">Instructions</h2>
<ol className="list-decimal pl-5">
{recipe.instructions.map((step, i) => (
<li key={i}>{step}</li>
))}
</ol>
</main>
);
}