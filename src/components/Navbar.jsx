
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `text-white text-decoration-none ${
      isActive ? 'fw-bold border-bottom border-2 pb-1' : ''
    }`

  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark px-4'>
      <Link className='navbar-brand' to="/">
        Recipe App
      </Link>

      <div className='d-flex gap-4'>
        <NavLink className={navLinkClass} to="/">
          Home
        </NavLink>

        <NavLink className={navLinkClass} to="/recipes">
          Recipes
        </NavLink>

        <NavLink className={navLinkClass} to="/favourites">
          Favourite Recipes
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
