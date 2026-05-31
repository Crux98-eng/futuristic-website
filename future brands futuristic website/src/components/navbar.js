import React from 'react'
import { NavLink } from 'react-router-dom'

import './navbar.css'

const Navbar = () => {
  return (
    <nav className="floating-navbar" aria-label="Main navigation">
      <NavLink exact to="/" className="floating-navbar__brand">
        <img src="/logo.svg" alt="FutureBrands" />
      </NavLink>
      <div className="floating-navbar__links">
        <NavLink exact to="/" className="floating-navbar__link">
          Home
        </NavLink>
        <NavLink to="/designs" className="floating-navbar__link">
          Designs
        </NavLink>
        <NavLink to="/contact" className="floating-navbar__link">
          Contact
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
