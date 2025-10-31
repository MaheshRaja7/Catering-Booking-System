import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';

// ✅ Import all service images from assets
import weddingImg from '../assets/images/services/wedding.webp';
import corporateImg from '../assets/images/services/corporate.webp';
import birthdayImg from '../assets/images/services/birthday.webp';
import engagementImg from '../assets/images/services/engagement.webp';
import housewarmingImg from '../assets/images/services/housewarming.webp';
import retirementImg from '../assets/images/services/retirement.webp';
import dinnerImg from '../assets/images/services/dinner.webp';
import schoolImg from '../assets/images/services/school.webp';
import partyImg from '../assets/images/services/party.webp';
import sportsImg from '../assets/images/services/sports.webp';
import familyImg from '../assets/images/services/family.webp';
import anniversaryImg from '../assets/images/services/anniversary.webp';

const SERVICES = [
  { name: 'Wedding Catering', desc: 'Luxurious menus and elegant presentation to make your special day unforgettable.', tag: 'Popular', img: weddingImg },
  { name: 'Corporate Events', desc: 'Professional service and customizable menus for meetings, conferences, and office gatherings.', tag: 'Featured', img: corporateImg },
  { name: 'Birthday Parties', desc: 'Fun-filled catering with themed menus, cakes, and kid-friendly dishes.', tag: 'Popular', img: birthdayImg },
  { name: 'Engagement Ceremony', desc: 'Traditional and modern cuisine combinations to celebrate love and togetherness.', tag: 'Featured', img: engagementImg },
  { name: 'House Warming', desc: 'Delicious South Indian and North Indian delicacies for your new beginnings.', tag: 'Popular', img: housewarmingImg },
  { name: 'Retirement Events', desc: 'Graceful and memorable catering for farewell gatherings and retirement parties.', tag: 'Classic', img: retirementImg },
  { name: 'Formal Dinners', desc: 'Elegant multi-course dinners designed for high-class gatherings.', tag: 'Featured', img: dinnerImg },
  { name: 'School & College Functions', desc: 'Wholesome and budget-friendly meals for educational institutions.', tag: 'Student Special', img: schoolImg },
  { name: 'Public & Private Parties', desc: 'Custom menus for open-air parties, local festivals, and private functions.', tag: 'Trending', img: partyImg },
  { name: 'Sports Events', desc: 'Energy-packed and refreshing menus for athletes and spectators.', tag: 'Energetic', img: sportsImg },
  { name: 'Family Get-togethers', desc: 'Home-style meals that bring warmth and nostalgia to every reunion.', tag: 'Most Loved', img: familyImg },
  { name: 'Anniversary Celebrations', desc: 'Romantic menus and elegant themes to celebrate milestones in style.', tag: 'Featured', img: anniversaryImg }
];

export default function Services() {
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!user?.token) {
      alert('Please login to submit feedback.');
      return;
    }
    setSubmitting(true);
    const form = e.currentTarget;
    const payload = {
      name: form.name.value,
      rating: Number(form.rating.value),
      comments: form.comments.value
    };
    fetch('/api/feedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify(payload)
    })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(() => { alert('Thanks for your feedback!'); form.reset(); })
      .catch(() => alert('Failed to submit feedback'))
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Our Catering Services</h2>
      <p className="text-center text-muted mb-5">
        At <strong>Arusuvai Virundhu</strong>, we provide professional catering for every occasion — from grand weddings to cozy family gatherings.
      </p>

      <div className="row g-4">
        {SERVICES.map((s) => (
          <div className="col-12 col-sm-6 col-lg-4" key={s.name}>
            <div className="card h-100 shadow-soft card-hover">
              <img className="card-img-top" src={s.img} alt={s.name} />
              <div className="card-body">
                <h5 className="card-title">{s.name}</h5>
                <p className="card-text">{s.desc}</p>
              </div>
              <div className="card-footer bg-white border-0">
                <span className="badge bg-dark">{s.tag}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feedback Section */}
      <div className="row g-4 mt-5">
        <div className="col-lg-6">
          <div className="card shadow-soft">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Share Your Feedback</h6>
              {user ? (
                <form className="row g-3" onSubmit={handleFeedbackSubmit}>
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input name="name" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Rating</label>
                    <select name="rating" className="form-select" required>
                      {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Comments</label>
                    <textarea name="comments" className="form-control" rows={4} required />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-muted">
                  Please <a href="/login">login</a> to submit feedback.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          {user?.role === 'ADMIN' && <AdminFeedbackList token={user.token} />}
        </div>
      </div>
    </div>
  );
}

function AdminFeedbackList({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Wrap the load function in useCallback
  const load = useCallback(() => {
    setLoading(true);
    fetch('/api/feedback', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [token]); // ✅ Add 'token' as a dependency

  // ✅ Add the 'load' function to the dependency array
  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="card shadow-soft">
      <div className="card-header d-flex align-items-center gap-2">
        <strong>Admin - Feedback Reviews</strong>
        <button className="btn btn-sm btn-outline-secondary ms-auto" onClick={load} disabled={loading}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
      <div className="card-body">
        {items.length === 0 ? (
          <div className="text-muted">No feedback yet.</div>
        ) : (
          <ul className="list-group">
            {items.map(f => (
              <li key={f.id} className="list-group-item">
                <div className="d-flex justify-content-between">
                  <strong>{f.name}</strong>
                  <span className="badge text-bg-warning">{f.rating} / 5</span>
                </div>
                <div className="small text-muted">{f.comments}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}