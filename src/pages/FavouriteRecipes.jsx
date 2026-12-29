import React from "react";
import { Link } from "react-router-dom";
import RecipeList from "../components/RecipeList";

function FavouriteRecipes({ favourites, onToggleFavourite }) {
  return (
    <div className="container my-4">
      <h1 className="text-center text-dark">
        <i className="fas fa-heart text-danger"></i> Favourite Recipes
      </h1>

      <div className="row g-3 my-4">
        {favourites.length === 0 ? (
          <div>
            <i className="far fa-heart fa-4x text-muted"></i>
            <h4 className="mt-3">No Favourite Recipes Yet</h4>
            <p className="text-muted">
              Explore <Link to="/recipes">recipes</Link> and save your favourite dishes here.
            </p>
          </div>
        ) : (
          <>
            <p className="text-muted text-center"> You have saved {favourites.length} recipe(s). </p>
            <div className="row g-3 my-4">
              <RecipeList recipes={favourites} favourites={favourites} onToggleFavourite={onToggleFavourite} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default FavouriteRecipes;
