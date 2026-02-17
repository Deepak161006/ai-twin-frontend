import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleGetStarted = () => {
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/profile');
    } else {
      navigate('/signup');
    }
  };

  const features = [
    {
      icon: '🤔',
      title: 'Tell Us Your Situation',
      description: 'Share what decision you\'re facing through our guided assessment questions'
    },
    {
      icon: '🔮',
      title: 'AI Predicts Outcomes',
      description: 'Our AI analyzes your responses to predict potential outcomes and consequences'
    },
    {
      icon: '🎯',
      title: 'Get Clear Direction',
      description: 'Receive personalized recommendations on the best path forward for you'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className={`hero-section py-5 ${isVisible ? 'visible' : ''}`}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 mb-4 rounded-pill">
                ✨ AI-Powered Decision Assistant
              </span>
              <h1 className="display-3 fw-bold text-dark mb-3">AI-TWIN</h1>
              <p className="lead text-muted mb-4">Your AI Decision-Making Companion</p>
              <p className="text-secondary mb-5">
                Stuck on a tough decision? AI-TWIN analyzes your situation, understands your values, 
                and predicts potential outcomes to help you make confident choices.
              </p>
              
              <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
                <button className="btn btn-success btn-lg px-4" onClick={handleGetStarted}>
                  Start Assessment <span className="ms-2">→</span>
                </button>
                <button className="btn btn-outline-secondary btn-lg px-4" onClick={() => navigate('/about')}>
                  How It Works
                </button>
              </div>

              <div className="row g-4 justify-content-center">
                <div className="col-auto">
                  <div className="text-center">
                    <h3 className="fw-bold text-success mb-0">10K+</h3>
                    <small className="text-muted">Users</small>
                  </div>
                </div>
                <div className="col-auto px-4">
                  <div className="text-center">
                    <h3 className="fw-bold text-success mb-0">95%</h3>
                    <small className="text-muted">Accuracy</small>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="text-center">
                    <h3 className="fw-bold text-success mb-0">24/7</h3>
                    <small className="text-muted">Available</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {features.map((feature, index) => (
              <div className="col-md-4" key={index}>
                <div className={`card h-100 border-0 shadow-sm rounded-4 feature-card ${isVisible ? 'visible' : ''}`}
                     style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="card-body p-4 text-center">
                    <div className="feature-icon mb-3">
                      <span style={{ fontSize: '2.5rem' }}>{feature.icon}</span>
                    </div>
                    <h5 className="fw-bold mb-3">{feature.title}</h5>
                    <p className="text-muted mb-0">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section py-4 text-center">
        <div className="container">
          <p className="text-muted mb-3">Trusted by professionals worldwide</p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <span className="badge bg-light text-dark border px-3 py-2">🔒 Secure</span>
            <span className="badge bg-light text-dark border px-3 py-2">⚡ Fast</span>
            <span className="badge bg-light text-dark border px-3 py-2">🎓 Certified</span>
          </div>
        </div>
      </section>
    </div>
  );
}
