import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <div className="my-4 text-center">
      <p className='text-dark'>Page not found</p>
      <Link to="/"> Go Home </Link>
    </div>
  )
}

export default PageNotFound
