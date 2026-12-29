import React, { useState } from 'react'
import useRecipes from '../hooks/useRecipes'
import { Link, useSearchParams } from 'react-router-dom';
import RecipeList from '../components/RecipeList';
import { Spinner, ErrorMessage } from '../components/Status';

function Recipes({ favourites, onToggleFavourite }) {
    const [params, setParams] = useSearchParams();
    const query = params.get('q') || "";
    const [search, setSearch] = useState();
    const { data, loading, error } = useRecipes(query, "");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(search.trim()) {
            setParams({ q: search.trim() });
        }
    }
    //console.log(`Favourite Recipes => ${JSON.stringify(favourites)}`);

  return (
    <div className='container my-4'>
        <h1 className="text-center text-dark">Recipes</h1>

        <form className="d-flex justify-content-center gap-2 my-4" onSubmit={handleSubmit}>
            <input type="text" value={search} className="form-control w-50" placeholder="Search Recipe" onChange={(e) => setSearch(e.target.value)} />
            <button type="submit" className="btn btn-outline-success">Search</button>
        </form>

        <div className="row g-3 my-4">
        {
            !query ? (
                <p className="text-center text-muted">Type a dish name and press Search</p>
            ) : loading ? (
                <Spinner />
            ) : error ? (
                <ErrorMessage message={error} />
            ) : data.length === 0 ? (
                <p className="text-center text-muted">No recipes found</p>
            ) : (
                <RecipeList recipes={data} favourites={favourites} onToggleFavourite={onToggleFavourite}/>
            )
        }
        </div>
    </div>
  )
}

export default Recipes
