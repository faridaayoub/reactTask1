import React from 'react'
import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
    <>
    <div className="navigation fixed-top">
    <div className="container">
    <nav className="navbar navbar-expand-lg ">
  <div className="container-fluid">
    <Link className="navbar-brand text-white" to='/'>
      START FRAMEWORK
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link text-white" aria-current="page" to='/about'>
            ABOUT
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to='/portfolio'>
            PORTFOLIO
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to='/contact'>
            CONTACT
          </NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
</div>
</div>

    </>
  )
}
