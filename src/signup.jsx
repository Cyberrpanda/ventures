import React, { useState } from 'react';
import Navbar from './navbar';
import Footer from './footer';
import { FaUser, FaEnvelope, FaLock, FaVenusMars } from 'react-icons/fa';

export default function Signup() {
  const [showLogin, setShowLogin] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(
      showLogin
        ? 'Welcome back — your saved itineraries are ready.'
        : 'Account created — check your inbox to confirm your Ventures profile.'
    );
  };

  const heroImage = `${process.env.PUBLIC_URL}/gratisography-colorful-boots-free-stock-photo.jpg`;

  return (
    <>
      <div
        className="opening auth-hero"
        style={{ backgroundImage: `url("${heroImage}")` }}
      >
        <Navbar />

        <div className="auth-shell">
          <div className="auth-panel">
            <div className="text-center mb-3">
              <h1 className="h3 mb-1">
                {showLogin ? 'Welcome Back' : 'Join Ventures'}
              </h1>
              <p className="text-muted small mb-0">
                Save custom routes, compare dates, and manage bookings in one place.
              </p>
            </div>

            <div className="auth-tabs" role="tablist">
              <span
                className={`auth-tab-indicator ${showLogin ? 'is-login' : ''}`}
                aria-hidden="true"
              />
              <button
                type="button"
                role="tab"
                aria-selected={!showLogin}
                className={`auth-tab ${!showLogin ? 'active' : ''}`}
                onClick={() => {
                  setShowLogin(false);
                  setStatusMessage('');
                }}
              >
                Create Account
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showLogin}
                className={`auth-tab ${showLogin ? 'active' : ''}`}
                onClick={() => {
                  setShowLogin(true);
                  setStatusMessage('');
                }}
              >
                Sign In
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!showLogin && (
                <div className="row g-3 mb-3">
                  <div className="col-sm-6 editorial-field">
                    <label htmlFor="signup-fn" className="editorial-label">
                      First Name
                    </label>
                    <div className="auth-input-wrap">
                      <FaUser className="auth-input-icon" />
                      <input
                        id="signup-fn"
                        name="firstName"
                        type="text"
                        className="editorial-input"
                        placeholder="First name"
                        required
                      />
                    </div>
                    <span className="editorial-underline-bar" />
                  </div>

                  <div className="col-sm-6 editorial-field">
                    <label htmlFor="signup-ln" className="editorial-label">
                      Last Name
                    </label>
                    <div className="auth-input-wrap">
                      <FaUser className="auth-input-icon" />
                      <input
                        id="signup-ln"
                        name="lastName"
                        type="text"
                        className="editorial-input"
                        placeholder="Last name"
                        required
                      />
                    </div>
                    <span className="editorial-underline-bar" />
                  </div>
                </div>
              )}

              <div className="mb-3 editorial-field">
                <label htmlFor="auth-email" className="editorial-label">
                  Email Address
                </label>
                <div className="auth-input-wrap">
                  <FaEnvelope className="auth-input-icon" />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    className="editorial-input"
                    placeholder="traveler@example.com"
                    required
                  />
                </div>
                <span className="editorial-underline-bar" />
              </div>

              <div className="mb-3 editorial-field">
                <label htmlFor="auth-password" className="editorial-label">
                  Password
                </label>
                <div className="auth-input-wrap">
                  <FaLock className="auth-input-icon" />
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    className="editorial-input"
                    placeholder="Enter password"
                    required
                  />
                </div>
                <span className="editorial-underline-bar" />
              </div>

              {!showLogin && (
                <>
                  <div className="mb-3 editorial-field">
                    <label htmlFor="signup-confirm" className="editorial-label">
                      Confirm Password
                    </label>
                    <div className="auth-input-wrap">
                      <FaLock className="auth-input-icon" />
                      <input
                        id="signup-confirm"
                        name="confirmPassword"
                        type="password"
                        className="editorial-input"
                        placeholder="Re-enter password"
                        required
                      />
                    </div>
                    <span className="editorial-underline-bar" />
                  </div>

                  <div className="mb-3 editorial-field">
                    <label htmlFor="signup-gender" className="editorial-label">
                      Gender (Optional)
                    </label>
                    <div className="auth-input-wrap">
                      <FaVenusMars className="auth-input-icon" />
                      <select id="signup-gender" name="gender" className="editorial-select">
                        <option value="">Prefer not to say</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <span className="editorial-underline-bar" />
                  </div>
                </>
              )}

              <div className="d-flex justify-content-between align-items-center mb-3 small">
                <label className="form-check-label d-flex align-items-center gap-2">
                  <input type="checkbox" className="form-check-input mt-0" required />
                  <span>
                    {showLogin
                      ? 'Remember this device'
                      : 'I accept the terms & privacy policy'}
                  </span>
                </label>
              </div>

              <button type="submit" className="btn-ventures-primary w-100">
                {showLogin ? 'Sign In' : 'Create Traveler Account'}
              </button>

              {statusMessage && (
                <div className="alert alert-success mt-3 mb-0 py-2 small" role="status">
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}