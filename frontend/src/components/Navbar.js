import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">EMI Calculator</h1>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}
              end
            >
              Calculator
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink 
              to="/amortization" 
              className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}
            >
              Amortization
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink 
              to="/prepayment" 
              className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}
            >
              Prepayment
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink 
              to="/compare" 
              className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}
            >
              Compare
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

