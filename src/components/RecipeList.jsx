import React from 'react'
import { Link } from 'react-router-dom'
import FavouriteButton from './FavouriteButton'

function RecipeList({ recipes = [], favourites = [], onToggleFavourite }) {
    if (!Array.isArray(recipes)) {
        return <p className="text-danger">Invalid recipe data.</p>
    }

    return recipes.map((recipe) => (
        <div className="col-12 col-lg-4 col-md-6 my-3 recipe-card" key={recipe.idMeal}>
            <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                    <Link to={`/recipes/${recipe.idMeal}`} className="text-decoration-none">
                        <img className="card-img-top" alt={recipe.strMeal} src={recipe.strMealThumb} />
                        <h5 className="text-center text-dark my-2">{recipe.strMeal}</h5>
                        <p className="text-muted">{recipe.strInstructions.slice(0,80)}...</p>
                    </Link>
                    {/* <button className="btn favorite-btn mt-auto" onClick={() => onToggleFavourite(recipe)}><i className="far fa-heart" aria-hidden="true"></i> {' '}Save to Favourites</button> */}
                    <FavouriteButton recipe={recipe} favourites={favourites} onToggleFavourite={onToggleFavourite} />
                </div>
            </div>
        </div>
    ))
}


export default RecipeList
