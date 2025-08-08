import React from 'react'
import './Navbar.css'

const Navbar = ({ getData, onSearchClick }) => {
  return (
    <div className='navbar-container'>
      <div className="nav-container">
        <div className="foodLogo">Food_Recipe</div>
        <div className="input-container">
          <input
            className='searchInput'
            type="text"
            placeholder='Search Food'
            onChange={(e) => getData(e.target.value)}
          />
          <button className='input-button' onClick={onSearchClick}>
            <i className="navbarSearchIcon fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
