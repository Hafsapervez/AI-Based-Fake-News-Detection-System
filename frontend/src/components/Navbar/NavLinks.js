import React from 'react';
import { Link } from 'react-router-dom';

const NavLinks = () => (
  <div className="navbar-links">
    <Link to="/about">About</Link>
    <Link to="/services">Services</Link>
  </div>
);

export default NavLinks;