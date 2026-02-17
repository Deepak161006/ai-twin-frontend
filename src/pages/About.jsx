import { useNavigate } from 'react-router-dom';
import '../styles/About.css';

export default function About() {
  const navigate = useNavigate();

  const team = [
    { name: 'Sai Krishna', role: 'Product Director', emoji: '👨‍💼' },
    { name: 'Mukund', role: 'UX Designer', emoji: '👩‍🎨' },
    { name: 'Deepak', role: 'Lead Developer', emoji: '👨‍💻' }
  ];

  const stats = [
    { number: '10,000+', label: 'Users Worldwide' },
    { number: '50,000+', label: 'Assessments Completed' },
    { number: '95%', label: 'User Satisfaction' },
    { number: '24/7', label: 'Platform Availability' }
  ];

  const values = [
    { icon: '🎯', title: 'Clarity', description: 'Our AI analyzes your unique situation to provide clear, actionable recommendations when you\'re stuck.' },
    { icon: '🔒', title: 'Privacy', description: 'Your decisions and data are encrypted and never shared. Your privacy is our priority.' },
    { icon: '🔮', title: 'Prediction', description: 'We help you see potential outcomes before you act, so you can choose with confidence.' },
    { icon: '🤝', title: 'Guidance', description: 'Think of us as your decision-making companion, always ready to help you find the best path.' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="py-5 bg-success bg-opacity-10">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-4">About AI-TWIN</h1>
              <p className="lead text-muted mb-4">
                Stuck on a decision? AI-TWIN helps you navigate life's crossroads by 
                predicting outcomes and guiding you towards the best path forward.
              </p>
              <p className="text-muted mb-4">
                AI-TWIN was founded in 2024 with a simple belief: everyone deserves clarity 
                when making important decisions. Our platform uses advanced AI to analyze 
                your situation, understand your values and preferences, and predict potential 
                outcomes to help you make confident, informed choices.
              </p>
              <button className="btn btn-success btn-lg" onClick={() => navigate('/signup')}>
                Get Started Free
              </button>
            </div>
            <div className="col-lg-6 text-center">
              <span style={{ fontSize: '12rem' }}>🤖</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div className="text-center">
                  <h2 className="display-5 fw-bold text-success">{stat.number}</h2>
                  <p className="text-muted mb-0">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold">Our Core Values</h2>
            <p className="text-muted">The principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            {values.map((value, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body p-4 text-center">
                    <span className="fs-1 d-block mb-3">{value.icon}</span>
                    <h5 className="fw-bold mb-2">{value.title}</h5>
                    <p className="text-muted small mb-0">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold">Meet Our Team</h2>
            <p className="text-muted">The people behind AI-TWIN</p>
          </div>
          <div className="row g-4 justify-content-center">
            {team.map((member, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div className="card border-0 shadow-sm rounded-4 text-center">
                  <div className="card-body p-4">
                    <span className="display-4 d-block mb-3">{member.emoji}</span>
                    <h6 className="fw-bold mb-1">{member.name}</h6>
                    <small className="text-muted">{member.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-success text-white">
        <div className="container text-center">
          <h2 className="display-6 fw-bold mb-3">Ready to Make Better Decisions?</h2>
          <p className="lead mb-4 opacity-75">Stop second-guessing. Let AI-TWIN guide you to clarity and confidence.</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <button className="btn btn-light btn-lg" onClick={() => navigate('/signup')}>
              Create Account
            </button>
            <button className="btn btn-outline-light btn-lg" onClick={() => navigate('/contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
