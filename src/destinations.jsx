import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faXmark } from '@fortawesome/free-solid-svg-icons';
import { HashLink } from 'react-router-hash-link';

const DESTINATIONS = [
  {
    id: 'france',
    country: 'France',
    tag: 'Culture & Gastronomy',
    priceFrom: 'From $1,480',
    duration: '6 Days / 5 Nights',
    image: 'eiffel-tower-975004_1280.jpg',
    summary:
      'Sunrise walks along the Seine, neighborhood bistros in Le Marais, and a day trip to Loire Valley vineyards.',
  },
  {
    id: 'india',
    country: 'India',
    tag: 'Heritage & Architecture',
    priceFrom: 'From $1,120',
    duration: '7 Days / 6 Nights',
    image: 'taj-mahal-3212516_1920.jpg',
    summary:
      'Golden-hour visits to Agra, Jaipur courtyard havelis, and guided spice-market tastings with local historians.',
  },
  {
    id: 'egypt',
    country: 'Egypt',
    tag: 'Ancient Wonders',
    priceFrom: 'From $1,340',
    duration: '6 Days / 5 Nights',
    image: 'pyramids-7081993_1920.jpg',
    summary:
      'Private desert access around Giza, felucca sailing on the Nile, and museum briefings in Cairo.',
  },
  {
    id: 'china',
    country: 'China',
    tag: 'Scenic Trails',
    priceFrom: 'From $1,590',
    duration: '8 Days / 7 Nights',
    image: 'great-wall-of-china-8191166_1920.jpg',
    summary:
      'Quiet watchtower segments of the Great Wall paired with high-speed rail connections and tea houses.',
  },
  {
    id: 'greece',
    country: 'Greece',
    tag: 'Coast & Antiquity',
    priceFrom: 'From $1,410',
    duration: '6 Days / 5 Nights',
    image: 'athens-1403983_1920.jpg',
    summary:
      'Acropolis archaeology, coastal tavernas, and island-hop transfers across the Aegean.',
  },
  {
    id: 'italy',
    country: 'Italy',
    tag: 'Art & Rail',
    priceFrom: 'From $1,520',
    duration: '7 Days / 6 Nights',
    image: 'colosseum-2182371_1920.jpg',
    summary:
      'Skip-the-line Roman landmarks, trattoria cooking evenings, and scenic rail links north.',
  },
  {
    id: 'brazil',
    country: 'Brazil',
    tag: 'Tropics & Rhythm',
    priceFrom: 'From $1,290',
    duration: '6 Days / 5 Nights',
    image: 'christ-5404701_1920.jpg',
    summary:
      'Coastal viewpoints in Rio, botanical gardens, and Atlantic rainforest excursions.',
  },
  {
    id: 'dubai',
    country: 'Dubai',
    tag: 'Modern Horizons',
    priceFrom: 'From $1,390',
    duration: '5 Days / 4 Nights',
    image: 'u-a-e-5453673_1920.jpg',
    summary:
      'Architectural skylines, Al Fahidi heritage lanes, and evening dune conservation camps.',
  },
  {
    id: 'cambodia',
    country: 'Cambodia',
    tag: 'Temple Sanctuaries',
    priceFrom: 'From $980',
    duration: '5 Days / 4 Nights',
    image: 'angkor wat.jpg',
    summary:
      'Dawn explorations across Angkor Wat and Ta Prohm with flexible tuk-tuk routing.',
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    tag: 'City & Countryside',
    priceFrom: 'From $1,460',
    duration: '6 Days / 5 Nights',
    image: 'london-8835826_1920.jpg',
    summary:
      'West End neighborhoods, river crossings, and Cotswold village escapes.',
  },
  {
    id: 'japan',
    country: 'Japan',
    tag: 'Precision & Craft',
    priceFrom: 'From $1,890',
    duration: '8 Days / 7 Nights',
    image: 'torii-1389085_1920.jpg',
    summary:
      'Shrine corridors, ryokan stays, artisanal dining counters, and seamless rail passes.',
  },
  {
    id: 'mexico',
    country: 'Mexico',
    tag: 'Color & Ruins',
    priceFrom: 'From $1,090',
    duration: '6 Days / 5 Nights',
    image: 'diffpyramid-5744558_1920.jpg',
    summary:
      'Pre-Hispanic pyramids, plaza markets, and regional culinary tours.',
  },
];

export default function Location() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const visibleDestinations = isExpanded ? DESTINATIONS : DESTINATIONS.slice(0, 6);

  return (
    <section className="locate" id="destinations">
      <div className="section-header reveal">
        <div className="section-eyebrow">Signature Routes</div>
        <h2>Travel Destinations</h2>
        <p>
          Showing {visibleDestinations.length} of {DESTINATIONS.length} curated itineraries
          designed for effortless pacing, local guides, and memorable stays.
        </p>
      </div>

      <div className="destinations-grid">
        {visibleDestinations.map((item, idx) => (
          <article
            key={item.id}
            className="dest-card"
            style={{ animationDelay: `${(idx % 6) * 65}ms` }}
          >
            <div className="dest-media">
              <img
                src={`${process.env.PUBLIC_URL}/${encodeURI(item.image)}`}
                alt={`${item.country} travel destination`}
              />
              <span className="dest-badge">{item.tag}</span>
            </div>

            <div className="dest-body">
              <div className="dest-meta">
                <h3>{item.country}</h3>
                <span className="dest-price">{item.priceFrom}</span>
              </div>
              <p>{item.summary}</p>
              <button
                type="button"
                className="dest-action-btn"
                onClick={() => setSelectedDestination(item)}
              >
                <span>View Itinerary</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-5">
        <button
          type="button"
          className="btn-ventures-primary"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? 'Show First 6 Destinations' : 'Load All 12 Destinations'}
        </button>
      </div>

      {selectedDestination && (
        <div
          className="dest-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedDestination.country} itinerary`}
          onClick={() => setSelectedDestination(null)}
        >
          <div className="dest-modal" onClick={(e) => e.stopPropagation()}>
            <img
              src={`${process.env.PUBLIC_URL}/${encodeURI(selectedDestination.image)}`}
              alt={selectedDestination.country}
            />
            <div className="dest-modal-content">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <span className="section-eyebrow d-block mb-1">
                    {selectedDestination.duration}
                  </span>
                  <h3 className="m-0">{selectedDestination.country}</h3>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary rounded-circle"
                  onClick={() => setSelectedDestination(null)}
                  aria-label="Close modal"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
              <p className="text-muted">{selectedDestination.summary}</p>
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
                <strong>{selectedDestination.priceFrom} per person</strong>
                <HashLink
                  smooth
                  to="/#bookings"
                  className="btn-ventures-primary"
                  onClick={() => setSelectedDestination(null)}
                >
                  Request This Route
                </HashLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}