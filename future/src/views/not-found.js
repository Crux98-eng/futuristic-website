import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import Magnetic from '../components/motion/Magnetic'
import './not-found.css'

const NotFound = () => {
  return (
    <main className="fb-not-found">
      <Helmet>
        <title>404 — FutureBrands</title>
      </Helmet>
      <span className="fb-eyebrow">Error 404</span>
      <h1>404</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist or moved into another dimension.</p>
      <Magnetic strength={0.28}>
        <Link to="/" className="fb-pill-btn">
          <span>Return Home</span>
        </Link>
      </Magnetic>
    </main>
  )
}

export default NotFound
