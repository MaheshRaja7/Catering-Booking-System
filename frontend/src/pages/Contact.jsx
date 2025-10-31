// src/pages/Contact.js
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext'; // Import the useAuth hook

export default function Contact() {
  const { user } = useAuth(); // Get user from context
  const [submitting, setSubmitting] = useState(false);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // --- 1. CHECK FOR TOKEN ---
    // Make sure the user is logged in and we have a token
    if (!user || !user.token) {
        alert('You must be logged in to make a booking.');
        setSubmitting(false);
        return;
    }

    const form = e.currentTarget;
    const data = {
        name: form.name.value,
        mobile: form.mobile.value,
        email: form.email.value,
        event: form.event.value,
        personCount: Number(form.personCount.value),
        eventDate: form.eventDate.value,
        foodOption: form.foodOption.value,
        district: form.district.value
    };

    // --- 2. ADD AUTHORIZATION HEADER ---
    fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Include the JWT Bearer token for authentication
        'Authorization': `Bearer ${user.token}` 
      },
      body: JSON.stringify(data)
    })
    .then(r => {
      if (!r.ok) {
        // If the server responds with an error, throw it to the catch block
        throw new Error('Booking request failed.');
      }
      return r.json();
    })
    .then(() => {
      alert('Booking submitted! Our team will contact you soon.');
      form.reset();
      try { window.dispatchEvent(new Event('booking:created')); } catch (e) {}
    })
    .catch(() => alert('Failed to submit booking. Please try again.'))
    .finally(() => setSubmitting(false));
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Contact & Booking</h2>
      <div className="row g-4">
        <div className="col-lg-6">
          {user ? (
            <div className="card shadow-soft">
              <div className="card-body">
                <h6 className="fw-bold mb-3">Book Your Event</h6>
                <form className="row g-3" noValidate onSubmit={handleBookingSubmit}>
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input name="name" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Mobile</label>
                    <input name="mobile" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Event</label>
                    <input name="event" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Event Date</label>
                    <input type="date" name="eventDate" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Persons</label>
                    <input type="number" name="personCount" min="10" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Food Option</label>
                    <select name="foodOption" className="form-select" required>
                      <option value="VEG">Veg</option>
                      <option value="NON_VEG">Non-Veg</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">District</label>
                    <select name="district" className="form-select" required>
                      {['Chennai','Coimbatore','Madurai','Trichy','Salem','Erode','Vellore','Thanjavur','Tirunelveli'].map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-danger w-100" disabled={submitting} style={{ background: 'linear-gradient(90deg,#bf360c,#6d4c41)' }}>
                      {submitting ? 'Submitting...' : 'Submit Booking Request'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="card shadow-soft">
              <div className="card-body text-center">
                <h6 className="fw-bold mb-3">Login to Book Your Event</h6>
                <a href="/login" className="btn btn-danger" style={{ background: 'linear-gradient(90deg,#bf360c,#6d4c41)' }}>Login to Book</a>
              </div>
            </div>
          )}
        </div>
        <div className="col-lg-6">
          {/* --- THIS IS THE UPDATED, COMBINED CARD --- */}
          <div className="card shadow-soft">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Find Us</h6>
              <div className="ratio ratio-4x3 rounded-3 overflow-hidden shadow-soft">
                <iframe
                  title="Arusuvai Virundhu Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0789419190207!2d80.2707188!3d13.0896601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265e3b4f3c2e9%3A0x0000000000000000!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="mt-3">
                <div className="d-flex align-items-start gap-2">
                  <span className="badge bg-dark">Address</span>
                  <div className="small text-muted">Chennai, Tamil Nadu • Open 9:00 AM – 8:00 PM</div>
                </div>
              </div>

              <hr className="my-4" />

              <h6 className="fw-bold mb-3">Website Details</h6>
              <div className="small">
                <div className="d-flex justify-content-between mb-2 pb-2 border-bottom">
                  <span className="text-muted">Website</span>
                  <a href="/" className="text-decoration-none text-dark fw-medium">arusuvaivirundhu.com</a>
                </div>
                <div className="d-flex justify-content-between mb-2 pb-2 border-bottom">
                  <span className="text-muted">Support Email</span>
                  <span className="fw-medium">hello@arusuvaivirundhu.com</span>
                </div>
                <div className="d-flex justify-content-between mb-2 pb-2 border-bottom">
                  <span className="text-muted">Phone</span>
                  <span className="fw-medium">+91 98765 43210</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Hours</span>
                  <span className="fw-medium">Mon–Sun, 9:00 AM – 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}