import React from 'react'

function FavouriteButton({ recipe, favourites, onToggleFavourite }) {

    const favourite = favourites.some((item) => item.idMeal === recipe.idMeal)

  return (
    <button className={` ${favourite ? 'text-danger' : 'text-dark'} btn favorite-btn mt-auto`} onClick={() => onToggleFavourite(recipe)}><i className={`${favourite ? 'fas' : 'far'} fa-heart me-2`} aria-hidden="true"></i> {' '}{favourite ? "Remove from Favourites" : "Save to Favourites"}</button>
  )
}

export default FavouriteButton
