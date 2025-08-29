import { useParams, Link } from "react-router-dom";
import recipesData from "../data/recipes.json";

export default function RecipePage() {
  const { id } = useParams();
  const recipe = recipesData.find((r) => r.id.toString() === id);

  if (!recipe) {
    return (
      <main className="container py-5 text-center">
        <h2>Recipe not found</h2>
        <Link to="/" className="btn btn-secondary mt-3">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
        {/* Recipe Image */}
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-100"
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />

        <div className="card-body p-5">
          <h2 className="fw-bold mb-4">{recipe.name}</h2>

          {/* Ingredients */}
          <h4 className="mb-3"> Ingredients</h4>
          <ul className="list-group list-group-flush mb-4">
            {recipe.ingredients.map((ing, index) => (
              <li key={index} className="list-group-item">
                {ing}
              </li>
            ))}
          </ul>

          {/* Instructions */}
          <h4 className="mb-3"> Instructions</h4>
          <ol className="list-group list-group-numbered">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="list-group-item">
                {step}
              </li>
            ))}
          </ol>

          {/* Back Button */}
          <div className="mt-4">
            <Link to="/" className="btn btn-outline-dark">⬅ Back to Recipes</Link>
          </div>
        </div>
      </div>
    </main>
  );
}