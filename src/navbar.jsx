import React, { useState, useEffect } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [navIsOpen, setNavIsOpen] = useState(false);

  const toggleNavbar = () => setNavIsOpen((prev) => !prev);
  const closeNavbar = () => setNavIsOpen(false);

  useEffect(() => {
    document.body.style.overflow = navIsOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navIsOpen]);

  return (
    <header className="head">
      <Link smooth to="/#home" onClick={closeNavbar}>
        <h2 className="logo">Ventures</h2>
      </Link>

      <nav className={`navbar ${navIsOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <ul>
          <li>
            <Link smooth to="/#home" onClick={closeNavbar}>
              Home
            </Link>
          </li>
          <li>
            <Link smooth to="/#destinations" onClick={closeNavbar}>
              Destinations
            </Link>
          </li>
          <li>
            <Link smooth to="/#bookings" onClick={closeNavbar}>
              Custom Trips
            </Link>
          </li>
          <li>
            <Link to="/signup" className="nav-cta" onClick={closeNavbar}>
              Member Access
            </Link>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        className="nav-btn"
        onClick={toggleNavbar}
        aria-expanded={navIsOpen}
        aria-label={navIsOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {navIsOpen ? <FaTimes className="nav-icon" /> : <FaBars className="nav-icon" />}
      </button>
    </header>
  );
}