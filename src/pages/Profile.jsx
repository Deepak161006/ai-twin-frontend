import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Profile.css';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    bio: '',
    age: '',
    occupation: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setFormData(prev => ({
      ...prev,
      fullName: parsedUser.fullName || '',
      email: parsedUser.email || ''
    }));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      ...formData
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
  };

  if (!user) return <div className="d-flex justify-content-center align-items-center min-vh-100"><div className="spinner-border text-success" role="status"></div></div>;

  return (
    <div className="profile-page py-5">
      <div className="container">
        <h1 className="text-center mb-4 fw-bold">My Profile</h1>

        <div className="row g-4">
          {/* Profile Card */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <div className="avatar-circle bg-success text-white mx-auto mb-3">
                    {user.fullName?.charAt(0) || 'U'}
                  </div>
                </div>

                {!isEditing ? (
                  <div className="profile-info">
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <div className="info-card p-3 bg-light rounded-3">
                          <small className="text-muted d-block">Full Name</small>
                          <span className="fw-medium">{formData.fullName || 'Not provided'}</span>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="info-card p-3 bg-light rounded-3">
                          <small className="text-muted d-block">Email</small>
                          <span className="fw-medium">{formData.email || 'Not provided'}</span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="info-card p-3 bg-light rounded-3">
                          <small className="text-muted d-block">Bio</small>
                          <span className="fw-medium">{formData.bio || 'Not provided'}</span>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="info-card p-3 bg-light rounded-3">
                          <small className="text-muted d-block">Age</small>
                          <span className="fw-medium">{formData.age || 'Not provided'}</span>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="info-card p-3 bg-light rounded-3">
                          <small className="text-muted d-block">Occupation</small>
                          <span className="fw-medium">{formData.occupation || 'Not provided'}</span>
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-success w-100 mt-4" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <label htmlFor="fullName" className="form-label">Full Name</label>
                        <input type="text" className="form-control" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} />
                      </div>
                      <div className="col-sm-6">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleChange} />
                      </div>
                      <div className="col-12">
                        <label htmlFor="bio" className="form-label">Bio</label>
                        <textarea className="form-control" id="bio" name="bio" rows="3" value={formData.bio} onChange={handleChange} placeholder="Tell us about yourself"></textarea>
                      </div>
                      <div className="col-sm-6">
                        <label htmlFor="age" className="form-label">Age</label>
                        <input type="number" className="form-control" id="age" name="age" value={formData.age} onChange={handleChange} />
                      </div>
                      <div className="col-sm-6">
                        <label htmlFor="occupation" className="form-label">Occupation</label>
                        <input type="text" className="form-control" id="occupation" name="occupation" value={formData.occupation} onChange={handleChange} placeholder="Enter your occupation" />
                      </div>
                    </div>
                    <div className="d-flex gap-2 mt-4">
                      <button type="submit" className="btn btn-success flex-grow-1">Save Changes</button>
                      <button type="button" className="btn btn-outline-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Decision Analysis Card */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4 h-100 bg-success text-white">
              <div className="card-body p-4 d-flex flex-column justify-content-center text-center">
                <h4 className="fw-bold mb-3">🧠 Analyze a Decision</h4>
                <p className="mb-4 opacity-75">Stuck between options? Your AI Twin will predict outcomes and help you choose the best path.</p>
                <button className="btn btn-light fw-medium" onClick={() => navigate('/decision')}>
                  Analyze Decision
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
