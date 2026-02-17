import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Settings.css';

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    assessmentReminders: true,
    weeklyReports: false,
    darkMode: false,
    language: 'en',
    timezone: 'America/Los_Angeles'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
      return;
    }

    // Load saved settings
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, [navigate]);

  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSelect = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSave = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      localStorage.removeItem('user');
      localStorage.removeItem('assessment');
      localStorage.removeItem('userSettings');
      navigate('/');
    }
  };

  const handleClearData = () => {
    if (window.confirm('This will clear all your assessment history. Continue?')) {
      localStorage.removeItem('assessment');
      alert('Assessment data cleared successfully.');
    }
  };

  return (
    <div className="settings-page py-5">
      <div className="container">
        {/* Header */}
        <div className="mb-5">
          <h1 className="display-5 fw-bold mb-2">Settings</h1>
          <p className="text-muted">Manage your preferences and account settings</p>
        </div>

        {saved && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            ✅ Settings saved successfully!
            <button type="button" className="btn-close" onClick={() => setSaved(false)}></button>
          </div>
        )}

        <div className="row g-4">
          <div className="col-lg-8">
            {/* Notifications */}
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">🔔 Notifications</h5>
              </div>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 className="mb-1">Email Notifications</h6>
                    <small className="text-muted">Receive updates about your account via email</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      checked={settings.emailNotifications}
                      onChange={() => handleToggle('emailNotifications')}
                      style={{ width: '3rem', height: '1.5rem' }}
                    />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 className="mb-1">Assessment Reminders</h6>
                    <small className="text-muted">Get reminded to take periodic assessments</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      checked={settings.assessmentReminders}
                      onChange={() => handleToggle('assessmentReminders')}
                      style={{ width: '3rem', height: '1.5rem' }}
                    />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center py-3">
                  <div>
                    <h6 className="mb-1">Weekly Progress Reports</h6>
                    <small className="text-muted">Receive a weekly summary of your progress</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      checked={settings.weeklyReports}
                      onChange={() => handleToggle('weeklyReports')}
                      style={{ width: '3rem', height: '1.5rem' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Appearance */}
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">🎨 Appearance</h5>
              </div>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 className="mb-1">Dark Mode</h6>
                    <small className="text-muted">Use dark theme for the interface</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      checked={settings.darkMode}
                      onChange={() => handleToggle('darkMode')}
                      style={{ width: '3rem', height: '1.5rem' }}
                    />
                  </div>
                </div>
                <div className="py-3">
                  <h6 className="mb-2">Language</h6>
                  <select 
                    className="form-select" 
                    value={settings.language}
                    onChange={(e) => handleSelect('language', e.target.value)}
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="zh">中文</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Privacy & Data */}
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">🔒 Privacy & Data</h5>
              </div>
              <div className="card-body p-4">
                <div className="py-3 border-bottom">
                  <h6 className="mb-2">Timezone</h6>
                  <select 
                    className="form-select" 
                    value={settings.timezone}
                    onChange={(e) => handleSelect('timezone', e.target.value)}
                  >
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="Europe/London">London (GMT)</option>
                    <option value="Asia/Tokyo">Tokyo (JST)</option>
                  </select>
                </div>
                <div className="py-3">
                  <h6 className="mb-2">Data Management</h6>
                  <div className="d-flex gap-2 flex-wrap">
                    <button className="btn btn-outline-secondary" onClick={handleClearData}>
                      Clear Assessment History
                    </button>
                    <button className="btn btn-outline-secondary">
                      Download My Data
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="card shadow-sm border-0 rounded-4 border-danger">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold text-danger mb-0">⚠️ Danger Zone</h5>
              </div>
              <div className="card-body p-4">
                <p className="text-muted mb-3">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button className="btn btn-danger" onClick={handleDeleteAccount}>
                  Delete Account
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4 bg-success text-white mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">💡 Pro Tip</h5>
                <p className="mb-0 opacity-75">
                  Enable weekly progress reports to stay motivated and track your personal growth journey!
                </p>
              </div>
            </div>

            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">Quick Links</h6>
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-secondary text-start" onClick={() => navigate('/profile')}>
                    👤 Edit Profile
                  </button>
                  <button className="btn btn-outline-secondary text-start" onClick={() => navigate('/history')}>
                    📊 View History
                  </button>
                  <button className="btn btn-outline-secondary text-start" onClick={() => navigate('/contact')}>
                    📧 Contact Support
                  </button>
                </div>
              </div>
            </div>

            <div className="d-grid">
              <button className="btn btn-success btn-lg" onClick={handleSave}>
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
