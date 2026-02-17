import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/History.css';

export default function History() {
  const [assessments, setAssessments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
      return;
    }

    // Get assessment history (simulated with current assessment + mock history)
    const currentAssessment = localStorage.getItem('assessment');
    const mockHistory = generateMockHistory();
    
    if (currentAssessment) {
      const current = JSON.parse(currentAssessment);
      setAssessments([
        { ...current, id: 1, score: 85 },
        ...mockHistory
      ]);
    } else {
      setAssessments(mockHistory);
    }
  }, [navigate]);

  const generateMockHistory = () => {
    const now = new Date();
    return [
      {
        id: 2,
        completedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        score: 78,
        questionsCount: 8
      },
      {
        id: 3,
        completedAt: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        score: 72,
        questionsCount: 8
      },
      {
        id: 4,
        completedAt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        score: 65,
        questionsCount: 8
      }
    ];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  const calculateProgress = () => {
    if (assessments.length < 2) return 0;
    const latest = assessments[0]?.score || 0;
    const previous = assessments[1]?.score || 0;
    return latest - previous;
  };

  const progress = calculateProgress();

  return (
    <div className="history-page py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2">Assessment History</h1>
          <p className="text-muted">Track your progress over time</p>
        </div>

        {/* Stats Overview */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 text-center">
              <div className="card-body p-4">
                <span className="fs-1 d-block mb-2">📊</span>
                <h3 className="fw-bold text-success mb-0">{assessments.length}</h3>
                <p className="text-muted mb-0">Total Assessments</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 text-center">
              <div className="card-body p-4">
                <span className="fs-1 d-block mb-2">🏆</span>
                <h3 className="fw-bold text-success mb-0">{assessments[0]?.score || 0}%</h3>
                <p className="text-muted mb-0">Latest Score</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 text-center">
              <div className="card-body p-4">
                <span className="fs-1 d-block mb-2">{progress >= 0 ? '📈' : '📉'}</span>
                <h3 className={`fw-bold mb-0 ${progress >= 0 ? 'text-success' : 'text-danger'}`}>
                  {progress >= 0 ? '+' : ''}{progress}%
                </h3>
                <p className="text-muted mb-0">Progress</p>
              </div>
            </div>
          </div>
        </div>

        {/* History List */}
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h5 className="fw-bold mb-0">📋 Assessment Records</h5>
          </div>
          <div className="card-body p-4">
            {assessments.length === 0 ? (
              <div className="text-center py-5">
                <span className="display-1 d-block mb-3">📭</span>
                <h5 className="text-muted">No assessments yet</h5>
                <p className="text-muted mb-4">Start your first assessment to track your progress!</p>
                <button className="btn btn-success" onClick={() => navigate('/situation')}>
                  Take Assessment
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th className="border-0">Date</th>
                      <th className="border-0">Score</th>
                      <th className="border-0">Performance</th>
                      <th className="border-0">Questions</th>
                      <th className="border-0 text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assessments.map((assessment, index) => (
                      <tr key={assessment.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span className="badge bg-light text-dark">#{assessments.length - index}</span>
                            {formatDate(assessment.completedAt)}
                            {index === 0 && <span className="badge bg-success">Latest</span>}
                          </div>
                        </td>
                        <td>
                          <span className={`fw-bold text-${getScoreColor(assessment.score)}`}>
                            {assessment.score}%
                          </span>
                        </td>
                        <td>
                          <span className={`badge bg-${getScoreColor(assessment.score)} bg-opacity-10 text-${getScoreColor(assessment.score)}`}>
                            {getScoreLabel(assessment.score)}
                          </span>
                        </td>
                        <td>{assessment.questions?.length || assessment.questionsCount || 8} questions</td>
                        <td className="text-end">
                          {index === 0 && (
                            <button 
                              className="btn btn-sm btn-outline-success"
                              onClick={() => navigate('/results')}
                            >
                              View Details
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="text-center mt-4">
          <button className="btn btn-success btn-lg" onClick={() => navigate('/situation')}>
            Take New Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
