import React from "react";
import useRecipes from "../hooks/useRecipes";
import { Spinner, ErrorMessage } from "../components/Status";
import { useParams, Link } from "react-router-dom";

function RecipeDetails() {
  const { id } = useParams();

  const { data, loading, error } = useRecipes("", id);

  //console.log(`Recipe Data = ${JSON.stringify(data)}`);

  const recipe = data[0];

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!recipe) {
    return <p className="text-center">Recipe not found.</p>;
  }

  // 4. Extract ingredients only after recipe exists
  const ingredients = Array.from({ length: 20 }, (_, index) => {
    const ingredient = recipe[`strIngredient${index + 1}`];
    const measure = recipe[`strMeasure${index + 1}`];

    return ingredient?.trim() ? { ingredient, measure } : null;
  }).filter(Boolean);

  return (
    <div className="container my-4">
      <Link to="/recipes" className="btn btn-outline-secondary mb-4">
        <i className="fas fa-arrow-left"></i> Back to Recipes
      </Link>

     <h2 className="text-left border-bottom pb-2">Recipe Details</h2>
      <div className="row g-4 my-2">
        <div className="col-md-5">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-md-7">
          <h2>{recipe.strMeal}</h2>
          <p>
            <strong>Category:</strong> {recipe.strCategory}
          </p>
          <p>
            <strong>Area:</strong> {recipe.strArea}
          </p>
          <p>
            <strong>Tags:</strong> {recipe.strTags || "N/A"}
          </p>
          <p>
            <strong>Region:</strong> {recipe.strCountry || "N/A"}
          </p>
          <hr />

          <h4>Ingredients</h4>
          <ul>
            {ingredients.map((item, index) => (
              <li key={index}>
                {item.ingredient} - {item.measure}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h3>Cooking Instructions</h3>

          <p style={{ whiteSpace: "pre-line", lineHeight: "1.8" }}>
            {recipe.strInstructions}
            <p>Source: <a href={recipe.strSource} target="_blank" className="text-decoration-none">{recipe.strSource}</a></p>
          </p>
        </div>

        {recipe.strYoutube && (
          <div className="mt-4">
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-danger"
            >
              <i className="fab fa-youtube"></i> Watch on YouTube
            </a>
          </div>
        )}
      </div>
      
    </div>
  );
}

export default RecipeDetails;
