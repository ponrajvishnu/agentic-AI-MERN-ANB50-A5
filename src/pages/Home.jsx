import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="container my-5">
            <div className="text-center py-5">
                <h1 className="display-4 fw-bold text-dark">
                    Welcome to Recipe App
                </h1>

                <p className="lead text-muted mt-3">
                    Discover delicious recipes and learn how to prepare
                    your favourite dishes.
                </p>

                <Link to="/recipes" className="btn btn-success btn-lg mt-3">
                    Explore Recipes
                </Link>
            </div>

            <div className="row text-center g-4 mt-4">
                <div className="col-md-4">
                    <div className="card shadow-sm h-100 p-4">
                        <i className="fas fa-search fa-3x text-success mb-3"></i>
                        <h4>Search Recipes</h4>
                        <p className="text-muted">
                            Find recipes by searching for your favourite dishes.
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm h-100 p-4">
                        <i className="fas fa-utensils fa-3x text-success mb-3"></i>
                        <h4>Explore Details</h4>
                        <p className="text-muted">
                            View ingredients, measurements, and cooking instructions.
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm h-100 p-4">
                        <i className="fas fa-heart fa-3x text-success mb-3"></i>
                        <h4>Save Favourites</h4>
                        <p className="text-muted">
                            Keep your favourite recipes in one convenient place.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home