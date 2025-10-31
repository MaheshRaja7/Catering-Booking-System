import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function About() {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user?.token) {
      fetch('/api/feedback', { headers: { 'Authorization': `Bearer ${user.token}` } })
        .then(r => r.ok ? r.json() : Promise.reject())
        .then(setFeedbacks)
        .catch(() => setFeedbacks([]));
    } else {
      setFeedbacks([]);
    }
  }, [user]);

  return (
    <div>
      {/* Hero Section */}
      <section className="brand-gradient text-light py-5">
        <div className="container">
          <div className="text-center">
            <span className="badge bg-warning text-dark mb-2">Our Story</span>
            <h1 className="fw-bold">About Arusuvai Virundhu</h1>
            <p className="lead">
              For over two decades, we have brought authentic Tamil flavors to celebrations across Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-5">
        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <h4 className="fw-bold">Our Journey</h4>
            <p>
              Founded to preserve and share the authentic flavors of Tamil Nadu,
              Arusuvai Virundhu has grown from a humble dream into one of the
              most trusted catering services in the region.
            </p>
            <div className="d-flex flex-wrap gap-2">
              {['Traditional Recipes', 'Fresh Ingredients', 'Expert Chefs', 'Modern Service'].map(t => (
                <span key={t} className="badge bg-light text-dark border">{t}</span>
              ))}
            </div>
          </div>

          {/* ✅ Only One Chef Image */}
          <div className="col-lg-5 text-center">
            <img
              className="img-fluid rounded-3 shadow-soft"
              alt="Chef at work"
              src="https://www.ommurugacatering.com/assets/images/about/about-01.jpeg"
              style={{ maxHeight: '350px', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="row g-3 mt-4">
          {[
            { h: '500+ Events', s: 'Successfully catered across TN' },
            { h: '4.9/5 Rating', s: 'Consistently high satisfaction' },
            { h: '20+ Chefs', s: 'Expert traditional Tamil cooks' },
            { h: '20 Years', s: 'Experience in authentic catering' }
          ].map((c, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card shadow-soft h-100 text-center">
                <div className="card-body">
                  <div className="display-6 mb-1">🍽️</div>
                  <div className="fw-semibold">{c.h}</div>
                  <div className="small text-muted">{c.s}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Values */}
        <div className="text-center my-5">
          <h4 className="fw-bold">Our Core Values</h4>
          <p className="text-muted">
            The principles that guide every dish we prepare and every service we provide
          </p>
        </div>
        <div className="row g-3 mb-5">
          {["Authenticity", "Quality", "Service", "Innovation"].map((v, i) => (
            <div className="col-6 col-md-3" key={v}>
              <div className="card h-100 shadow-soft text-center">
                <div className="card-body">
                  <div className="display-6">{['❤️', '✅', '⭐', '🎁'][i]}</div>
                  <div className="fw-semibold mt-2">{v}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Chef List (Only names, 4 chefs) */}
        <div className="text-center mb-3">
          <h4 className="fw-bold">Meet Our Master Chefs</h4>
        </div>
        <div className="row g-3 mb-5">
          {[
            { n: 'Chef Arjun', s: 'Chettinad' },
            { n: 'Chef Meera', s: 'Udupi' },
            { n: 'Chef Karthik', s: 'Tiffin & Snacks' },
            { n: 'Chef Priya', s: 'Desserts' }
          ].map((c) => (
            <div className="col-6 col-md-3" key={c.n}>
              <div className="card shadow-soft h-100 text-center">
                <div className="card-body">
                  <div className="display-6">👩‍🍳</div>
                  <div className="fw-semibold">{c.n}</div>
                  <div className="small text-muted">Speciality: {c.s}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Section */}
        <div className="row g-4">
          <div className="col-lg-5">
            <h4 className="fw-bold">Share Your Feedback</h4>
            <div className="card shadow-soft">
              <div className="card-body">
                <form
                  className="row g-3"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const payload = {
                      name: form.name.value,
                      rating: Number(form.rating.value),
                      comments: form.comments.value
                    };
                    setSubmitting(true);
                    if (!user?.token) {
                      alert('Please login to submit feedback.');
                      setSubmitting(false);
                      return;
                    }
                    fetch('/api/feedback', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${user.token}`
                      },
                      body: JSON.stringify(payload)
                    })
                      .then(r => r.ok ? r.json() : Promise.reject())
                      .then(f => {
                        setFeedbacks(prev => [f, ...prev]);
                        form.reset();
                      })
                      .catch(() => alert('Failed to submit feedback'))
                      .finally(() => setSubmitting(false));
                  }}
                >
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input name="name" className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Rating</label>
                    <select name="rating" className="form-select" required>
                      {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Comments</label>
                    <textarea name="comments" className="form-control" rows={3} required />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-dark" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Feedback List */}
          <div className="col-lg-7">
            <h4 className="fw-bold">What Our Customers Say</h4>
            {user ? (
              <ul className="list-group list-group-flush mt-3">
                {feedbacks.map((f, i) => (
                  <li key={f.id ?? i} className="list-group-item d-flex justify-content-between align-items-start">
                    <div>
                      <strong className="me-2">{f.name}</strong>
                      <span className="text-warning">
                        {'★'.repeat(f.rating)}
                        <span className="text-muted">{'★'.repeat(5 - f.rating)}</span>
                      </span>
                      <div className="small text-muted">{f.comments}</div>
                    </div>
                  </li>
                ))}
                {feedbacks.length === 0 && (
                  <li className="list-group-item small text-muted">No feedback yet.</li>
                )}
              </ul>
            ) : (
              <div className="alert alert-warning mt-3">Login to view feedback reviews.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
