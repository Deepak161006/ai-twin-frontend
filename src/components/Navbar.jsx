import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const user = localStorage.getItem('user');

  const isAuthPage = ['/signin', '/signup'].includes(location.pathname);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleNav = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
    setIsMenuOpen(false);
  };

  if (isAuthPage) {
    return null;
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#" onClick={(e) => { e.preventDefault(); handleNav('/'); }}>
          <span style={{ fontSize: '1.5rem' }}>🤖</span>
          <span className="text-success">AI-TWIN</span>
        </a>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          {/* Main Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className={`nav-link ${location.pathname === '/' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/'); }}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${location.pathname === '/about' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/about'); }}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${location.pathname === '/contact' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/contact'); }}>
                Contact
              </a>
            </li>
            {user && (
              <>
                <li className="nav-item">
                  <a className={`nav-link ${location.pathname === '/decision' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/decision'); }}>
                    Decision
                  </a>
                </li>
                <li className="nav-item">
                  <a className={`nav-link ${location.pathname === '/results' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/results'); }}>
                    Results
                  </a>
                </li>
                <li className="nav-item">
                  <a className={`nav-link ${location.pathname === '/history' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/history'); }}>
                    History
                  </a>
                </li>
              </>
            )}
          </ul>

          {/* Auth/User Actions */}
          <ul className="navbar-nav align-items-lg-center gap-2">
            {user ? (
              <>
                {/* Desktop dropdown */}
                <li className="nav-item dropdown d-none d-lg-block">
                  <a 
                    className="nav-link dropdown-toggle d-flex align-items-center gap-1" 
                    href="#" 
                    role="button" 
                    data-bs-toggle="dropdown"
                    onClick={(e) => e.preventDefault()}
                  >
                    <span className="badge bg-success rounded-circle p-2">👤</span>
                    Account
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); handleNav('/profile'); }}>👤 Profile</a></li>
                    <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); handleNav('/settings'); }}>⚙️ Settings</a></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><a className="dropdown-item text-danger" href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>🚪 Logout</a></li>
                  </ul>
                </li>
                {/* Mobile links - only visible on mobile */}
                <li className="nav-item d-lg-none">
                  <a className={`nav-link ${location.pathname === '/profile' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/profile'); }}>
                     Profile
                  </a>
                </li>
                <li className="nav-item d-lg-none">
                  <a className={`nav-link ${location.pathname === '/settings' ? 'active fw-medium' : ''}`} href="#" onClick={(e) => { e.preventDefault(); handleNav('/settings'); }}>
                     Settings
                  </a>
                </li>
                <li className="nav-item d-lg-none">
                  <a className="nav-link text-danger" href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                     Logout
                  </a>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <button className="btn btn-outline-success" onClick={() => handleNav('/signin')}>
                    Sign In
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-success" onClick={() => handleNav('/signup')}>
                    Sign Up
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
