import './App.css';

import { Routes, Route, NavLink } from 'react-router-dom';

import { useState } from 'react';

import { AuthProvider, useAuth } from './contexts/AuthContext';

import Home from './pages/Home';

import About from './pages/About';

import Services from './pages/Services';

import MenuPage from './pages/MenuPage';

import Gallery from './pages/Gallery';

import Contact from './pages/Contact';

import Logo from './components/Logo';



function AppShell() {

  const { user, login, logout } = useAuth();

  const [showLogin, setShowLogin] = useState(false);

  const [showSignup, setShowSignup] = useState(false);

  const [showUserMenu, setShowUserMenu] = useState(false);



  const handleLogin = (e) => {

    e.preventDefault();

    const form = e.currentTarget;

    const payload = { email: form.email.value, password: form.password.value };

    fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })

      .then(r => r.ok ? r.json() : Promise.reject())

      .then(u => { login(u); setShowLogin(false); })

      .catch(() => alert('Login failed'));

  };



  const handleSignup = (e) => {

    e.preventDefault();

    const form = e.currentTarget;

    const payload = {

      name: form.name.value,

      phone: form.phone.value,

      email: form.email.value,

      password: form.password.value,

      role: form.role.value || 'USER'

    };

    fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })

      .then(r => r.ok ? r.json() : r.json().then(x=>Promise.reject(x)))

      .then(() => {
        return fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: payload.email, password: payload.password }) })
          .then(r => r.ok ? r.json() : Promise.reject())
          .then(u => { login(u); setShowSignup(false); });
      })

      .catch(() => alert('Signup failed'));

  };



  const handleLogout = () => {

    setShowUserMenu(false);

    logout();

  };



  return (

    <div className="d-flex flex-column min-vh-100">

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top" style={{ zIndex: 1030 }}>

        <div className="container">

          <NavLink className="navbar-brand d-flex align-items-center" to="/">

            <Logo />

            <span className="ms-2 fw-bold">Arusuvai Virundhu</span>

          </NavLink>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu" aria-controls="navmenu" aria-expanded="false" aria-label="Toggle navigation">

            <span className="navbar-toggler-icon"></span>

          </button>

          <div className="collapse navbar-collapse" id="navmenu">

            <ul className="navbar-nav ms-auto align-items-lg-center">

              <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>

              <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>

              <li className="nav-item"><NavLink className="nav-link" to="/services">Services</NavLink></li>

              <li className="nav-item"><NavLink className="nav-link" to="/menu">Menu</NavLink></li>

              <li className="nav-item"><NavLink className="nav-link" to="/gallery">Gallery</NavLink></li>

              <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>

              {user ? (

                <li className="nav-item position-relative">

                  <button className="btn btn-outline-light btn-sm" onClick={()=> setShowUserMenu(v=>!v)}>{user?.name || user?.email || 'Account'}</button>

                  {showUserMenu && (

                    <div className="position-absolute end-0 mt-2 p-2 bg-white text-dark rounded-2 shadow" style={{ minWidth: 160 }}>

                      <button className="btn btn-link text-decoration-none w-100 text-start" onClick={handleLogout}>Logout</button>

                    </div>

                  )}

                </li>

              ) : (

                <>

                  <li className="nav-item ms-lg-2"><button className="btn btn-outline-light btn-sm" onClick={()=> setShowLogin(true)}>Login</button></li>

                  <li className="nav-item ms-lg-2"><button className="btn btn-warning btn-sm" onClick={()=> setShowSignup(true)}>Sign Up</button></li>

                </>

              )}

            </ul>

          </div>

        </div>

      </nav>



      <main className="flex-fill">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/menu" element={<MenuPage />} />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </main>



      <footer className="bg-dark text-light mt-auto py-4">

        <div className="container">

          <div className="row g-3">

            <div className="col-md-4">

              <h6 className="text-uppercase">About Catering</h6>

              <p className="small mb-0">Authentic South Indian flavors delivered with warmth. We specialize in weddings, corporate events, and bespoke celebrations.</p>

            </div>

            <div className="col-md-4">

              <h6 className="text-uppercase">Contact</h6>

              <p className="small mb-0">Email: hello@arusuvaivirundhu.com</p>

              <p className="small mb-0">Address: Chennai, Tamil Nadu</p>

            </div>

            <div className="col-md-4">

              <h6 className="text-uppercase">Follow</h6>

              <p className="small mb-0">Taste that tells a story — Arusuvai Virundhu.</p>

            </div>

          </div>

        </div>

      </footer>



      {/* Login Modal */}

      {showLogin && (

        <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,.5)' }} onClick={()=> setShowLogin(false)}>

          <div className="modal-dialog" role="document" onClick={(e)=> e.stopPropagation()}>

            <div className="modal-content">

              <div className="modal-header"><h5 className="modal-title">Login</h5><button type="button" className="btn-close" onClick={()=> setShowLogin(false)}></button></div>

              <form onSubmit={handleLogin} className="modal-body d-grid gap-3">

                <input className="form-control" name="email" type="email" placeholder="Email" required />

                <input className="form-control" name="password" type="password" placeholder="Password" required />

                <div className="modal-footer p-0 pt-2 border-0"><button className="btn btn-dark w-100" type="submit">Login</button></div>

              </form>

            </div>

          </div>

        </div>

      )}



      {/* Signup Modal */}

      {showSignup && (

        <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,.5)' }} onClick={()=> setShowSignup(false)}>

          <div className="modal-dialog" role="document" onClick={(e)=> e.stopPropagation()}>

            <div className="modal-content">

              <div className="modal-header"><h5 className="modal-title">Sign Up</h5><button type="button" className="btn-close" onClick={()=> setShowSignup(false)}></button></div>

              <form onSubmit={handleSignup} className="modal-body d-grid gap-3">

                <input className="form-control" name="name" placeholder="Full Name" required />

                <input className="form-control" name="phone" placeholder="Phone (10 digits)" pattern="^[0-9]{10}$" required />

                <input className="form-control" name="email" type="email" placeholder="Email" required />

                <input className="form-control" name="password" type="password" placeholder="Password (min 6)" minLength={6} required />

                <select className="form-select" name="role" defaultValue="USER">

                  <option value="USER">User</option>

                  <option value="ADMIN">Admin</option>

                </select>

                <div className="modal-footer p-0 pt-2 border-0"><button className="btn btn-dark w-100" type="submit">Create Account</button></div>

              </form>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}
function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
export default App;