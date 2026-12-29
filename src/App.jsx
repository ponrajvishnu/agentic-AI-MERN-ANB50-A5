import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Recipes from './pages/Recipes'
import RecipeDetails from './pages/RecipeDetails'
import FavouriteRecipes from './pages/FavouriteRecipes'
import PageNotFound from './pages/PageNotFound'

function App() {

  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (recipe) => {
    setFavourites((prevFavourites) => {
      const alreadyExists = prevFavourites.some((item) => item.idMeal === recipe.idMeal)

      if(alreadyExists) {
        return prevFavourites.filter((item) => item.idMeal !== recipe.idMeal)
      }

      return [...prevFavourites, recipe];
    })
  }

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes favourites={favourites} onToggleFavourite={toggleFavourite} />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/favourites" element={<FavouriteRecipes favourites={favourites} onToggleFavourite={toggleFavourite} />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  )
}

export default App
