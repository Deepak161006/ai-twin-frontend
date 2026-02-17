import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Situation.css';

export default function Situation() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);
  const navigate = useNavigate();

  const questions = [
    {
      id: 1,
      question: 'How do you handle stressful situations?',
      options: ['Stay calm and analyze', 'Seek support from others', 'Take a break', 'Problem-solve immediately']
    },
    {
      id: 2,
      question: 'What is your preferred learning style?',
      options: ['Visual (diagrams, charts)', 'Auditory (listening)', 'Reading/Writing', 'Hands-on practice']
    },
    {
      id: 3,
      question: 'How do you work best in a team?',
      options: ['Lead and organize', 'Support team members', 'Focus on tasks', 'Facilitate discussions']
    },
    {
      id: 4,
      question: 'What motivates you the most?',
      options: ['Achievement and recognition', 'Helping others', 'Financial rewards', 'Personal growth']
    },
    {
      id: 5,
      question: 'How do you approach new challenges?',
      options: ['Research thoroughly first', 'Jump in and experiment', 'Ask for advice', 'Plan strategically']
    },
    {
      id: 6,
      question: 'What is your communication style?',
      options: ['Direct and concise', 'Detailed and thorough', 'Warm and empathetic', 'Analytical']
    },
    {
      id: 7,
      question: 'How do you prefer to receive feedback?',
      options: ['Constructive criticism', 'Positive reinforcement', 'Data-driven insights', 'One-on-one discussion']
    },
    {
      id: 8,
      question: 'What describes your work pace?',
      options: ['Fast and deadline-driven', 'Steady and methodical', 'Flexible and adaptive', 'Collaborative']
    }
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
    }
  }, [navigate]);

  const handleAnswer = (selectedOption) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: selectedOption
    }));

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
      saveResults();
    }
  };

  const saveResults = () => {
    const assessmentResults = {
      completedAt: new Date().toISOString(),
      answers: answers,
      questions: questions
    };
    localStorage.setItem('assessment', JSON.stringify(assessmentResults));
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (answers[currentQuestion] && currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToResults = () => {
    navigate('/decision');
  };

  if (completed) {
    return (
      <div className="situation-page min-vh-100 d-flex align-items-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="card shadow-lg border-0 rounded-4 text-center">
                <div className="card-body p-5">
                  <div className="success-check mb-4">
                    <span className="display-1 text-success">✓</span>
                  </div>
                  <h1 className="h2 fw-bold mb-3">Your AI Twin is Ready!</h1>
                  <p className="text-muted mb-2">We've analyzed your behavior patterns and decision-making style.</p>
                  <p className="text-muted mb-4">Now, tell us about the decision you're facing, and your AI Twin will predict outcomes.</p>
                  <button className="btn btn-success btn-lg px-5" onClick={goToResults}>🧠 Analyze My Decision</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);

  return (
    <div className="situation-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header */}
            <div className="text-center mb-4">
              <h1 className="h3 fw-bold mb-3">AI-TWIN Assessment</h1>
              <div className="progress mb-2" style={{ height: '8px' }}>
                <div 
                  className="progress-bar bg-success" 
                  role="progressbar" 
                  style={{ width: `${progress}%` }}
                  aria-valuenow={progress} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></div>
              </div>
              <small className="text-muted">Question {currentQuestion + 1} of {questions.length}</small>
            </div>

            {/* Question Card */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h2 className="h4 fw-bold mb-4 text-center">{currentQ.question}</h2>
                
                <div className="d-grid gap-3 mb-4">
                  {currentQ.options.map((option, idx) => (
                    <button
                      key={idx}
                      className={`btn btn-lg text-start p-3 rounded-3 ${
                        answers[currentQuestion] === option 
                          ? 'btn-success' 
                          : 'btn-outline-secondary'
                      }`}
                      onClick={() => handleAnswer(option)}
                    >
                      <span className="me-2">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                    </button>
                  ))}
                </div>

                <div className="d-flex justify-content-between">
                  <button 
                    className="btn btn-outline-secondary px-4" 
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                  >
                    ← Previous
                  </button>
                  <button 
                    className="btn btn-success px-4" 
                    onClick={handleNext}
                    disabled={!answers[currentQuestion] || currentQuestion === questions.length - 1}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
