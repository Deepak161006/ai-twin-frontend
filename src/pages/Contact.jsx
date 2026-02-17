import { useState } from 'react';
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  const contactInfo = [
    { icon: '📧', title: 'Email', value: 'support@ai-twin.com', link: 'mailto:support@ai-twin.com' },
    { icon: '📱', title: 'Phone', value: '+1 (555) 123-4567', link: 'tel:+15551234567' },
    { icon: '📍', title: 'Address', value: 'San Francisco, CA 94102', link: null }
  ];

  const faqs = [
    { question: 'How accurate are the assessments?', answer: 'Our AI-powered assessments are based on proven psychological frameworks and have a 95% accuracy rate.' },
    { question: 'Is my data secure?', answer: 'Yes, all data is encrypted and stored securely. We never share your personal information with third parties.' },
    { question: 'Can I retake assessments?', answer: 'Absolutely! You can retake assessments as many times as you like to track your growth over time.' },
    { question: 'How long does an assessment take?', answer: 'Most assessments take about 5-10 minutes to complete.' }
  ];

  if (submitted) {
    return (
      <div className="contact-page py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6 text-center">
              <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body p-5">
                  <span className="display-1 d-block mb-4">✅</span>
                  <h2 className="fw-bold mb-3">Message Sent!</h2>
                  <p className="text-muted mb-4">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn btn-success" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2">Contact Us</h1>
          <p className="text-muted">Have questions? We'd love to hear from you.</p>
        </div>

        <div className="row g-4">
          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h4 className="fw-bold mb-4">Send us a message</h4>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">Your Name</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        required
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-success btn-lg w-100">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="col-lg-5">
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <div key={index} className="card shadow-sm border-0 rounded-4 mb-3">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3">
                    <span className="fs-2">{info.icon}</span>
                    <div>
                      <small className="text-muted d-block">{info.title}</small>
                      {info.link ? (
                        <a href={info.link} className="fw-medium text-decoration-none text-dark">
                          {info.value}
                        </a>
                      ) : (
                        <span className="fw-medium">{info.value}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="card shadow-sm border-0 rounded-4 mb-3">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">Follow Us</h6>
                <div className="d-flex gap-2">
                  <a href="#" className="btn btn-outline-secondary btn-sm">Twitter</a>
                  <a href="#" className="btn btn-outline-secondary btn-sm">LinkedIn</a>
                  <a href="#" className="btn btn-outline-secondary btn-sm">GitHub</a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">🕐 Business Hours</h6>
                <p className="mb-1">Monday - Friday: 9 AM - 6 PM PST</p>
                <p className="mb-0 text-muted small">Weekend support available via email</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-5">
          <h3 className="fw-bold text-center mb-4">Frequently Asked Questions</h3>
          <div className="row g-4">
            {faqs.map((faq, index) => (
              <div className="col-md-6" key={index}>
                <div className="card border-0 bg-light rounded-4 h-100">
                  <div className="card-body p-4">
                    <h6 className="fw-bold mb-2">{faq.question}</h6>
                    <p className="text-muted mb-0 small">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
