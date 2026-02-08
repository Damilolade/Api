import React from 'react'
import { Link } from 'react-router-dom'
const PageNotFound = () => {
  return (
    <div className='container mt-5'>
      <h1 className="text-center text-danger">404 - Page Not Found</h1>
      <p className="text-center">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary d-block mx-auto">Go to Home</Link>
    </div>
  )
}

export default PageNotFound
