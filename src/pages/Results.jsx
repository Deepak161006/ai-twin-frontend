import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Results.css';

export default function Results() {
  const [assessment, setAssessment] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const assessmentData = localStorage.getItem('assessment');
    
    if (!userData) {
      navigate('/signin');
      return;
    }
    
    setUser(JSON.parse(userData));
    
    if (assessmentData) {
      setAssessment(JSON.parse(assessmentData));
    }
  }, [navigate]);

  const getPersonalityTraits = () => {
    if (!assessment) return [];
    
    const traits = [
      { name: 'Analytical Thinking', score: Math.floor(Math.random() * 30) + 70, color: '#10b981' },
      { name: 'Communication', score: Math.floor(Math.random() * 30) + 65, color: '#3b82f6' },
      { name: 'Leadership', score: Math.floor(Math.random() * 30) + 60, color: '#8b5cf6' },
      { name: 'Adaptability', score: Math.floor(Math.random() * 30) + 70, color: '#f59e0b' },
      { name: 'Problem Solving', score: Math.floor(Math.random() * 30) + 75, color: '#ef4444' },
      { name: 'Teamwork', score: Math.floor(Math.random() * 30) + 65, color: '#06b6d4' }
    ];
    
    return traits;
  };

  const getInsights = () => {
    return [
      {
        icon: '🎯',
        title: 'Your Strength',
        description: 'You excel at analytical thinking and problem-solving. Consider roles that leverage these skills.'
      },
      {
        icon: '📈',
        title: 'Growth Area',
        description: 'Focus on enhancing your communication skills to better articulate your ideas.'
      },
      {
        icon: '💡',
        title: 'Recommendation',
        description: 'Your profile suggests you would thrive in strategic planning or technical leadership roles.'
      }
    ];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!assessment) {
    return (
      <div className="results-page py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6 text-center">
              <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body p-5">
                  <span className="display-1 mb-4 d-block">📋</span>
                  <h2 className="fw-bold mb-3">No Assessment Found</h2>
                  <p className="text-muted mb-4">You haven't completed an assessment yet. Take one to see your personalized results!</p>
                  <button className="btn btn-success btn-lg" onClick={() => navigate('/situation')}>
                    Start Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const traits = getPersonalityTraits();
  const insights = getInsights();

  return (
    <div className="results-page py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2">Your AI-TWIN Results</h1>
          <p className="text-muted">Completed on {formatDate(assessment.completedAt)}</p>
        </div>

        <div className="row g-4">
          {/* Personality Traits */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">📊 Personality Traits Analysis</h5>
              </div>
              <div className="card-body p-4">
                {traits.map((trait, index) => (
                  <div key={index} className="mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="fw-medium">{trait.name}</span>
                      <span className="fw-bold" style={{ color: trait.color }}>{trait.score}%</span>
                    </div>
                    <div className="progress" style={{ height: '10px' }}>
                      <div 
                        className="progress-bar" 
                        role="progressbar" 
                        style={{ width: `${trait.score}%`, backgroundColor: trait.color }}
                        aria-valuenow={trait.score} 
                        aria-valuemin="0" 
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Answers Summary */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">📝 Your Responses</h5>
              </div>
              <div className="card-body p-4">
                {assessment.questions.map((q, index) => (
                  <div key={index} className={`pb-3 ${index < assessment.questions.length - 1 ? 'mb-3 border-bottom' : ''}`}>
                    <p className="fw-medium mb-1">{index + 1}. {q.question}</p>
                    <p className="text-success mb-0">
                      <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                        ✓ {assessment.answers[index] || 'Not answered'}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Insights Sidebar */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4 bg-success text-white mb-4">
              <div className="card-body p-4 text-center">
                <span className="display-3 d-block mb-3">🏆</span>
                <h4 className="fw-bold">Overall Score</h4>
                <p className="display-4 fw-bold mb-0">85%</p>
                <p className="opacity-75">Excellent Performance</p>
              </div>
            </div>

            {insights.map((insight, index) => (
              <div key={index} className="card shadow-sm border-0 rounded-4 mb-3">
                <div className="card-body p-4">
                  <span className="fs-3 d-block mb-2">{insight.icon}</span>
                  <h6 className="fw-bold mb-2">{insight.title}</h6>
                  <p className="text-muted small mb-0">{insight.description}</p>
                </div>
              </div>
            ))}

            <div className="d-grid gap-2">
              <button className="btn btn-outline-success" onClick={() => navigate('/history')}>
                View History
              </button>
              <button className="btn btn-success" onClick={() => navigate('/situation')}>
                Retake Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
