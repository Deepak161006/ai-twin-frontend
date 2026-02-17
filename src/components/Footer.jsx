import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const isAuthPage = ['/signin', '/signup'].includes(location.pathname);
  
  if (isAuthPage) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-dark text-white py-5">
      <div className="container">
        <div className="row g-4">
          {/* Brand */}
          <div className="col-lg-4 mb-3">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span style={{ fontSize: '2rem' }}>🤖</span>
              <span className="h4 mb-0 fw-bold">AI-TWIN</span>
            </div>
            <p className="text-white-50 mb-3">
              Discover insights about yourself through AI-powered assessments. 
              Your personal digital twin for growth and self-awareness.
            </p>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-light btn-sm">Twitter</a>
              <a href="#" className="btn btn-outline-light btn-sm">LinkedIn</a>
              <a href="#" className="btn btn-outline-light btn-sm">GitHub</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Product</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Home</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/about'); }}>About</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/situation'); }}>Assessment</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/results'); }}>Results</a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/about'); }}>Our Team</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none" onClick={(e) => { e.preventDefault(); navigate('/contact'); }}>Contact</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">Careers</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">Blog</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">Privacy Policy</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">Terms of Service</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">Cookie Policy</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Stay Updated</h6>
            <p className="text-white-50 small mb-2">Get the latest updates</p>
            <div className="input-group input-group-sm">
              <input type="email" className="form-control" placeholder="Email" />
              <button className="btn btn-success" type="button">→</button>
            </div>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-white-50 small">
              © {currentYear} AI-TWIN. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0 text-white-50 small">
              Made with ❤️ for personal growth
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
