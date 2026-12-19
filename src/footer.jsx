import React, { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2 className="mb-2">Ventures</h2>
          <p className="small mb-0">
            Thoughtfully paced journeys, vetted stays, and bespoke routing for independent
            explorers.
          </p>
        </div>

        <div>
          <h6 className="mb-3">Explore</h6>
          <ul>
            <li>
              <Link smooth to="/#home">Home</Link>
            </li>
            <li>
              <Link smooth to="/#destinations">Destinations</Link>
            </li>
            <li>
              <Link smooth to="/#bookings">Custom Trips</Link>
            </li>
            <li>
              <Link to="/signup">Member Access</Link>
            </li>
          </ul>
        </div>

        <div>
          <h6 className="mb-3">What We Arrange</h6>
          <ul>
            <li><Link smooth to="/#bookings">Bespoke Multi-City Routes</Link></li>
            <li><Link smooth to="/#destinations">Guided Cultural Walks</Link></li>
            <li><Link smooth to="/#bookings">Flight &amp; Rail Coordination</Link></li>
            <li><Link smooth to="/#bookings">Private Transfers</Link></li>
          </ul>
        </div>

        <div>
          <h6 className="mb-3">Seasonal Dispatches</h6>
          <p className="small">
            Off-peak fare alerts and new route notes—no spam.
          </p>
          <form onSubmit={handleSubscribe} className="d-flex align-items-end gap-2">
            <input
              type="email"
              className="footer-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-ventures-primary btn-sm px-3">
              Join
            </button>
          </form>
          {subscribed && (
            <small className="text-warning d-block mt-2">
              You’re on the dispatch list.
            </small>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ventures Travel. All rights reserved.</span>
        <span>Crafted for curious travelers.</span>
      </div>
    </footer>
  );
}