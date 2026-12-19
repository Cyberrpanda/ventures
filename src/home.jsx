import React, { useEffect, useState } from 'react';
import Navbar from './navbar';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Location from './destinations';
import Book from './booking';
import Footer from './footer';

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroOffset, setHeroOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(pct);
      setHeroOffset(Math.min(window.scrollY * 0.22, 120));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const heroImage = `${process.env.PUBLIC_URL}/gratisography-colorful-boots-free-stock-photo.jpg`;

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <section
        className="opening"
        id="home"
        style={{
          backgroundImage: `url("${heroImage}")`,
          backgroundPosition: `center calc(50% + ${heroOffset}px)`,
        }}
      >
        <Navbar />
        <div className="hero-inner">
          <span className="hero-kicker">Curated Global Journeys</span>
          <h1 className="introtext">Pack Light. Wander Further.</h1>
          <p className="hero-subtitle">
            Handpicked cultural routes, boutique stays, and flexible custom itineraries across
            twelve iconic destinations—planned around your pace.
          </p>
          <div className="hero-actions">
            <HashLink smooth to="/#bookings" className="btn-ventures-primary">
              Plan a Custom Trip
            </HashLink>
            <Link to="/signup" className="btn-ventures-ghost">
              Create Traveler Account
            </Link>
          </div>
        </div>
      </section>

      <Location />
      <Book />
      <Footer />
    </>
  );
}