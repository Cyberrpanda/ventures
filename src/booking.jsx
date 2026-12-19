import React, { useState } from 'react';

const INITIAL_FORM = {
  destination: '',
  arrivalDate: '',
  returnDate: '',
  city: '',
  email: '',
  travelers: '2',
  addFlight: true,
  addCar: false,
};

export default function Book() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedTrip, setSubmittedTrip] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedTrip(formData);
  };

  return (
    <section className="book" id="bookings">
      <div className="section-header reveal">
        <div className="section-eyebrow">Tailored Planning</div>
        <h2>Custom Trips</h2>
        <p>
          Share your dates, departure city, and travel add-ons—we’ll draft a balanced itinerary
          within 24 hours.
        </p>
      </div>

      <div className="booking-card reveal">
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-md-4 editorial-field">
              <label htmlFor="destination" className="editorial-label">
                Where to?
              </label>
              <input
                type="text"
                className="editorial-input"
                id="destination"
                name="destination"
                placeholder="Kyoto, Lisbon, Cairo"
                value={formData.destination}
                onChange={handleChange}
                required
              />
              <span className="editorial-underline-bar" />
            </div>

            <div className="col-md-4 editorial-field">
              <label htmlFor="arrivalDate" className="editorial-label">
                Date of Arrival
              </label>
              <input
                type="date"
                className="editorial-input"
                id="arrivalDate"
                name="arrivalDate"
                value={formData.arrivalDate}
                onChange={handleChange}
                required
              />
              <span className="editorial-underline-bar" />
            </div>

            <div className="col-md-4 editorial-field">
              <label htmlFor="returnDate" className="editorial-label">
                Date of Return
              </label>
              <input
                type="date"
                className="editorial-input"
                id="returnDate"
                name="returnDate"
                value={formData.returnDate}
                onChange={handleChange}
                required
              />
              <span className="editorial-underline-bar" />
            </div>

            <div className="col-md-4 editorial-field">
              <label htmlFor="departureCity" className="editorial-label">
                Departure City
              </label>
              <input
                type="text"
                className="editorial-input"
                id="departureCity"
                name="city"
                placeholder="Lagos, London, Paris"
                value={formData.city}
                onChange={handleChange}
                required
              />
              <span className="editorial-underline-bar" />
            </div>

            <div className="col-md-4 editorial-field">
              <label htmlFor="bookingEmail" className="editorial-label">
                Email Address
              </label>
              <input
                type="email"
                className="editorial-input"
                id="bookingEmail"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <span className="editorial-underline-bar" />
            </div>

            <div className="col-md-4 editorial-field">
              <label htmlFor="travelerCount" className="editorial-label">
                Number of Travelers
              </label>
              <select
                id="travelerCount"
                name="travelers"
                className="editorial-select"
                value={formData.travelers}
                onChange={handleChange}
              >
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="3">3 Travelers</option>
                <option value="4">4 Travelers</option>
                <option value="5+">5+ Travelers (Group)</option>
              </select>
              <span className="editorial-underline-bar" />
            </div>
          </div>

          <div className="d-flex flex-wrap gap-4 mt-4 pt-2">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="addFlight"
                name="addFlight"
                checked={formData.addFlight}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor="addFlight">
                Include flight coordination
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="addCar"
                name="addCar"
                checked={formData.addCar}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor="addCar">
                Add private transfers / rental car
              </label>
            </div>
          </div>

          <div className="mt-4 d-flex flex-wrap align-items-center gap-3">
            <button type="submit" className="btn-ventures-primary">
              Request Custom Proposal
            </button>
            {submittedTrip && (
              <span className="text-success fw-semibold">
                Brief logged for {submittedTrip.destination} ({submittedTrip.travelers} traveler(s)).
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}