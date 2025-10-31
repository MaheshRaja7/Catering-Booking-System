import { useEffect, useMemo, useState, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [showAdmin, setShowAdmin] = useState(false);
  const [districtFilter, setDistrictFilter] = useState('');
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ✅ Wrap loadBookings in useCallback and add its own dependencies
  const loadBookings = useCallback(() => {
    if (!showAdmin) return;
    setLoading(true);
    setError('');
    const headers = user?.token ? { 'Authorization': `Bearer ${user.token}` } : {};
    const qs = districtFilter ? `?district=${encodeURIComponent(districtFilter)}` : '';
    fetch(`/api/bookings${qs}`, { headers })
      .then(r => {
        if (r.status === 401 || r.status === 403) { alert('Please login as admin to view bookings.'); return []; }
        return r.ok ? r.json() : (r.status === 404 ? [] : Promise.reject());
      })
      .then((data) => { setAllBookings(Array.isArray(data) ? data : []); })
      .catch(() => { setAllBookings([]); setError(''); })
      .finally(() => setLoading(false));
  }, [showAdmin, user, districtFilter]); // ✅ Dependencies for useCallback

  // ✅ Update useEffect to depend on the stable loadBookings function
  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  // ✅ Update this useEffect as well
  useEffect(() => {
    const handler = () => { loadBookings(); };
    window.addEventListener('booking:created', handler);
    return () => window.removeEventListener('booking:created', handler);
  }, [loadBookings]);

  const bookings = useMemo(() => {
    if (!districtFilter) return allBookings;
    return allBookings.filter(b => (b.district || '').toLowerCase() === districtFilter.toLowerCase());
  }, [allBookings, districtFilter]);

  const pendingCount = useMemo(() => bookings.filter(b => !b.confirmed).length, [bookings]);

  // This useEffect is fine, no changes needed
  useEffect(() => {
    if (user?.role === 'ADMIN') {
      setShowAdmin(true);
    }
  }, [user]);

  return (
    <div>
      <section className="brand-gradient text-light py-5 position-relative">
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 fade-in-up">
              <h1 className="display-5 fw-bold">Arusuvai Virundhu</h1>
              <p className="lead mb-3">Taste that tells a story. Authentic South Indian catering for every celebration.</p>
              <div className="d-flex gap-2">
                <a href="/contact" className="btn btn-light btn-lg">Book Now</a>
                {user?.role === 'ADMIN' && (
                  <button className="btn btn-outline-warning btn-lg" onClick={() => setShowAdmin(v => !v)}>Admin Panel</button>
                )}
              </div>
            </div>
            <div className="col-lg-5">
              <div id="heroCarousel" className="carousel slide shadow-soft" data-bs-ride="carousel">
                <div className="carousel-inner rounded-3">
                  <div className="carousel-item active">
                    <img src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop" className="d-block w-100" alt="Banana leaf feast" />
                    <div className="carousel-caption d-none d-md-block">
                      <span className="badge badge-accent text-dark">Traditional</span>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop" className="d-block w-100" alt="Live counter" />
                  </div>
                  <div className="carousel-item">
                    <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1600&auto=format&fit=crop" className="d-block w-100" alt="Wedding catering" />
                  </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          {["Wedding & Reception","Corporate Events","Private Parties","Live Counters"].map((title, i) => (
            <div className="col-12 col-md-6 col-lg-3" key={title}>
              <div className="card h-100 shadow-soft card-hover">
                <div className="card-body">
                  <span className="badge bg-dark mb-2">Feature</span>
                  <h5 className="card-title">{title}</h5>
                  <p className="card-text">Premium menus, impeccable service, and elegant setups tailored to your occasion.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showAdmin && (
        <section className="container pb-5">
          <div className="card shadow-soft">
            <div className="card-header d-flex flex-wrap gap-2 align-items-center" style={{ zIndex: 1045 }}>
              <strong>Admin Panel - Bookings</strong>
              <select className="form-select w-auto" value={districtFilter} onChange={(e)=> setDistrictFilter(e.target.value)}>
                <option value="">All Districts</option>
                {['Chennai','Coimbatore','Madurai','Trichy','Salem','Erode','Vellore','Thanjavur','Tirunelveli'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <span className="badge text-bg-warning">Notifications: {pendingCount}</span>
              <button className="btn btn-outline-secondary btn-sm ms-auto" onClick={loadBookings} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</button>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger py-2 small">{error}</div>}
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>#</th><th>Name</th><th>Event</th><th>Date</th><th>District</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.length === 0 && !loading && (
                      <tr><td colSpan="6" className="text-center text-muted">No bookings found{districtFilter? ` for ${districtFilter}`: ''}.</td></tr>
                    )}
                    {bookings.map((b, idx) => (
                      <tr key={b.id ?? idx}>
                        <td>{b.id ?? idx+1}</td>
                        <td>{b.name}</td>
                        <td>{b.event}</td>
                        <td>{b.eventDate}</td>
                        <td>{b.district}</td>
                        <td>
                          <button className="btn btn-sm btn-success me-2" disabled={b.confirmed} onClick={()=>{
                              const headers = user?.token ? { 'Authorization': `Bearer ${user.token}` } : {};
                              fetch(`/api/bookings/${b.id}/confirm`, { method: 'POST', headers })
                                .then(r=> {
                                  if (r.status === 401 || r.status === 403) { alert('Please login as admin to confirm.'); return Promise.reject(); }
                                  return r.ok? r.json(): Promise.reject();
                                })
                                .then(nb=> setAllBookings(prev => prev.map(x => x.id===nb.id? nb: x)))
                                .catch(()=> alert('Failed to confirm'));
                            }}>{b.confirmed? 'Confirmed' : 'Confirm'}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}