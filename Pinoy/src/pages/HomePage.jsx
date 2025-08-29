import { useEffect, useMemo, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import recipesData from "../data/recipes.json";

export default function HomePage() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setRecipes(recipesData);
  }, []);

  const filtered = useMemo(() => {
    return recipes.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [recipes, search]);

  return (
    <main className="container py-5">
      {/* Page Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <h1 className="fw-bold mb-3 mb-md-0"> Discover Delicious Dishes</h1>
        <div style={{ width: "300px" }}>
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="row g-4">
  {filtered.length > 0 ? (
    filtered.map((recipe) => (
      <div className="col-12 col-sm-6 col-lg-4 d-flex justify-content-center" key={recipe.id}>
        <RecipeCard recipe={recipe} />
      </div>
    ))
  ) : (
    <p className="text-center text-muted">No recipes found </p>
  )}
</div>

    </main>
  );
}
