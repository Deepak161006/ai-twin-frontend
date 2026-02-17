import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Insights.css';

export default function Insights() {
  const [assessment, setAssessment] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [followUpAnswers, setFollowUpAnswers] = useState({});
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const followUpQuestions = [
    {
      id: 'challenge',
      question: 'What type of decision are you struggling with?',
      options: [
        { value: 'career', label: '🎯 Career Decision', description: 'Job change, promotion, career switch, or starting something new' },
        { value: 'skills', label: '📚 Learning Path', description: 'What skills to learn, courses to take, or certifications to pursue' },
        { value: 'motivation', label: '🔥 Direction & Purpose', description: 'Feeling lost about what to do next or lacking motivation' },
        { value: 'relationships', label: '🤝 Professional Relationships', description: 'Team conflicts, networking decisions, or collaboration choices' },
        { value: 'balance', label: '⚖️ Life Priorities', description: 'Balancing career ambitions with personal life and well-being' },
        { value: 'confidence', label: '💪 Taking a Risk', description: 'Deciding whether to take a leap of faith or play it safe' }
      ]
    },
    {
      id: 'blocker',
      question: 'What\'s holding you back from making this decision?',
      options: [
        { value: 'fear', label: '😰 Fear of Failure', description: 'Worried about making the wrong choice' },
        { value: 'info', label: '❓ Lack of Information', description: 'Don\'t have enough data to decide confidently' },
        { value: 'options', label: '🔀 Too Many Options', description: 'Overwhelmed by choices and possibilities' },
        { value: 'conflict', label: '⚔️ Conflicting Priorities', description: 'Different goals pulling me in different directions' }
      ]
    },
    {
      id: 'outcome',
      question: 'What outcome matters most to you?',
      options: [
        { value: 'growth', label: '📈 Personal Growth', description: 'Learning, improving, and becoming better' },
        { value: 'stability', label: '🏠 Stability & Security', description: 'Financial security and predictable outcomes' },
        { value: 'fulfillment', label: '✨ Fulfillment & Purpose', description: 'Doing meaningful work that matters' },
        { value: 'success', label: '🏆 Achievement & Success', description: 'Recognition, advancement, and accomplishment' }
      ]
    }
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const assessmentData = localStorage.getItem('assessment');
    
    if (!userData) {
      navigate('/signin');
      return;
    }
    
    if (!assessmentData) {
      navigate('/situation');
      return;
    }
    
    setAssessment(JSON.parse(assessmentData));
  }, [navigate]);

  const handleOptionSelect = (questionId, value) => {
    setFollowUpAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < followUpQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateRecommendations();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const generateRecommendations = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis time
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowRecommendations(true);
      
      // Save insights to localStorage
      const insightsData = {
        followUpAnswers,
        generatedAt: new Date().toISOString(),
        recommendations: getRecommendations()
      };
      localStorage.setItem('insights', JSON.stringify(insightsData));
    }, 2500);
  };

  const getRecommendations = () => {
    const { challenge, blocker, outcome } = followUpAnswers;
    
    // Generate predictions based on decision type and desired outcome
    const predictions = {
      career: {
        growth: {
          prediction: 'If you take action on your career decision, you have a high probability of experiencing significant personal growth within 6-12 months.',
          recs: [
            { icon: '🚀', title: 'Predicted Outcome: Growth Trajectory', description: 'Taking the leap now positions you for 30% faster skill development compared to waiting.', action: 'Start applying to stretch opportunities this week' },
            { icon: '📈', title: 'Risk Analysis', description: 'The risk of staying stagnant outweighs the risk of trying something new. Your skills are transferable.', action: 'List your transferable skills' },
            { icon: '🎯', title: 'Next Best Move', description: 'Based on your profile, pursuing roles with more responsibility will accelerate your growth.', action: 'Target roles one level above your current position' }
          ]
        },
        stability: {
          prediction: 'You can make a strategic career move while maintaining stability by planning a 3-month transition.',
          recs: [
            { icon: '🛡️', title: 'Predicted Outcome: Controlled Transition', description: 'Building a financial buffer of 3-6 months allows you to make bold moves safely.', action: 'Start building your safety net now' },
            { icon: '📋', title: 'Risk Mitigation', description: 'Test your career change through side projects or freelancing before fully committing.', action: 'Start a side project in your target field' },
            { icon: '🎯', title: 'Next Best Move', description: 'Internal transfers or lateral moves in your company offer growth with lower risk.', action: 'Explore internal opportunities first' }
          ]
        },
        fulfillment: {
          prediction: 'Aligning your career with your values will likely increase your job satisfaction by 60% within a year.',
          recs: [
            { icon: '✨', title: 'Predicted Outcome: Purpose Alignment', description: 'Moving toward meaningful work correlates with higher long-term happiness and lower burnout.', action: 'Define what meaningful work looks like for you' },
            { icon: '🧭', title: 'Values Mapping', description: 'Your top values should drive your career decision. Money alone won\'t satisfy you.', action: 'Write down your top 3 non-negotiable values' },
            { icon: '🎯', title: 'Next Best Move', description: 'Consider mission-driven companies or roles where you can see direct impact.', action: 'Research purpose-driven organizations' }
          ]
        },
        success: {
          prediction: 'Strategic positioning now can accelerate your path to senior roles by 2-3 years.',
          recs: [
            { icon: '🏆', title: 'Predicted Outcome: Accelerated Advancement', description: 'Taking calculated risks early in your career compounds into greater success later.', action: 'Identify the fastest path to your target role' },
            { icon: '📊', title: 'Strategic Planning', description: 'Focus on high-visibility projects and building relationships with decision-makers.', action: 'Volunteer for a high-impact project' },
            { icon: '🎯', title: 'Next Best Move', description: 'Position yourself where growth is happening. Join fast-growing teams or companies.', action: 'Target growing industries and companies' }
          ]
        }
      },
      skills: {
        growth: {
          prediction: 'Committing to skill development now will make you 40% more competitive in your field within 6 months.',
          recs: [
            { icon: '📚', title: 'Predicted Outcome: Skill Mastery', description: 'Focused learning for 1 hour daily compounds into expertise within months.', action: 'Block 1 hour daily for learning' },
            { icon: '🛠️', title: 'Build to Learn', description: 'Projects teach faster than courses. Build something real with your new skills.', action: 'Start a portfolio project immediately' },
            { icon: '🎯', title: 'Next Best Move', description: 'Focus on one high-impact skill rather than spreading thin. Depth beats breadth.', action: 'Choose your #1 skill to master' }
          ]
        },
        stability: {
          prediction: 'Adding complementary skills to your existing expertise reduces career risk by 50%.',
          recs: [
            { icon: '🔗', title: 'Predicted Outcome: Enhanced Security', description: 'Combining skills makes you uniquely valuable and harder to replace.', action: 'Identify skills that complement yours' },
            { icon: '📜', title: 'Credentialing', description: 'Certifications provide proof of skills and increase stability in uncertain markets.', action: 'Research relevant certifications' },
            { icon: '🎯', title: 'Next Best Move', description: 'Learn skills that are always in demand, regardless of industry changes.', action: 'Focus on evergreen, transferable skills' }
          ]
        },
        fulfillment: {
          prediction: 'Learning skills aligned with your interests will increase engagement and reduce burnout.',
          recs: [
            { icon: '💡', title: 'Predicted Outcome: Passionate Learning', description: 'When skills align with interests, you\'ll naturally invest more time and progress faster.', action: 'List skills you\'re genuinely curious about' },
            { icon: '🎨', title: 'Creative Application', description: 'Find ways to apply new skills to projects you care about personally.', action: 'Start a passion project' },
            { icon: '🎯', title: 'Next Best Move', description: 'Bridge your interests with market needs for sustainable fulfillment.', action: 'Find the intersection of passion and demand' }
          ]
        },
        success: {
          prediction: 'Strategic skill acquisition can double your earning potential within 2 years.',
          recs: [
            { icon: '💰', title: 'Predicted Outcome: Market Value Increase', description: 'In-demand skills command premium compensation. Choose strategically.', action: 'Research highest-paying skills in your field' },
            { icon: '🎓', title: 'Credential Stacking', description: 'Advanced certifications position you for leadership and specialist roles.', action: 'Plan your certification roadmap' },
            { icon: '🎯', title: 'Next Best Move', description: 'Focus on skills that are hard to automate and require human judgment.', action: 'Prioritize strategic and creative skills' }
          ]
        }
      },
      motivation: {
        growth: {
          prediction: 'Reconnecting with your purpose will restore motivation within 2-4 weeks.',
          recs: [
            { icon: '🧭', title: 'Predicted Outcome: Renewed Energy', description: 'Clarity on direction eliminates the paralysis of indecision.', action: 'Write down what excites you about your future' },
            { icon: '✅', title: 'Small Wins Strategy', description: 'Momentum builds motivation. Start with one achievable goal today.', action: 'Complete one small task right now' },
            { icon: '🎯', title: 'Next Best Move', description: 'Break your big goal into weekly milestones to maintain consistent progress.', action: 'Create a 4-week action plan' }
          ]
        },
        stability: {
          prediction: 'Building consistent routines will stabilize your motivation within 3 weeks.',
          recs: [
            { icon: '📅', title: 'Predicted Outcome: Consistent Progress', description: 'Routines remove decision fatigue and make progress automatic.', action: 'Design your ideal daily routine' },
            { icon: '⚡', title: 'Energy Management', description: 'Protect your peak energy hours for important work.', action: 'Identify and block your best hours' },
            { icon: '🎯', title: 'Next Best Move', description: 'Start with a morning routine that sets a productive tone for the day.', action: 'Create a morning ritual' }
          ]
        },
        fulfillment: {
          prediction: 'Aligning daily activities with your values will increase motivation by 70%.',
          recs: [
            { icon: '✨', title: 'Predicted Outcome: Intrinsic Drive', description: 'When work feels meaningful, motivation becomes sustainable.', action: 'Connect your tasks to your bigger purpose' },
            { icon: '🌟', title: 'Purpose Clarity', description: 'Define your personal mission to guide your decisions and actions.', action: 'Write your personal mission statement' },
            { icon: '🎯', title: 'Next Best Move', description: 'Do one thing daily that directly contributes to something you care about.', action: 'Schedule meaningful activities daily' }
          ]
        },
        success: {
          prediction: 'Goal-focused motivation strategies can triple your output within 30 days.',
          recs: [
            { icon: '🏆', title: 'Predicted Outcome: Peak Performance', description: 'Clear goals with accountability dramatically increase follow-through.', action: 'Set 3 specific monthly goals' },
            { icon: '📊', title: 'Progress Tracking', description: 'What gets measured gets improved. Track your key metrics.', action: 'Start a daily progress log' },
            { icon: '🎯', title: 'Next Best Move', description: 'Find an accountability partner to keep you on track.', action: 'Recruit an accountability buddy' }
          ]
        }
      },
      relationships: {
        growth: {
          prediction: 'Investing in professional relationships will open 3x more opportunities within 6 months.',
          recs: [
            { icon: '🤝', title: 'Predicted Outcome: Expanded Network', description: 'Most opportunities come through connections, not applications.', action: 'Reach out to 3 people this week' },
            { icon: '☕', title: 'Relationship Building', description: 'Consistent small interactions build stronger bonds than occasional big gestures.', action: 'Schedule weekly coffee chats' },
            { icon: '🎯', title: 'Next Best Move', description: 'Focus on giving value first. Be known as someone who helps others.', action: 'Help one person this week without expecting anything' }
          ]
        },
        stability: {
          prediction: 'Resolving relationship tensions will reduce workplace stress by 50%.',
          recs: [
            { icon: '🕊️', title: 'Predicted Outcome: Harmonious Environment', description: 'Addressing conflicts directly prevents long-term resentment.', action: 'Have an honest conversation with someone' },
            { icon: '👂', title: 'Active Listening', description: 'Understanding others\' perspectives resolves 80% of conflicts.', action: 'Listen to understand, not to respond' },
            { icon: '🎯', title: 'Next Best Move', description: 'Address the most important relationship issue first.', action: 'Identify and address your top relationship concern' }
          ]
        },
        fulfillment: {
          prediction: 'Building deeper professional connections will increase job satisfaction by 45%.',
          recs: [
            { icon: '💬', title: 'Predicted Outcome: Meaningful Connections', description: 'Authentic relationships at work make every day more enjoyable.', action: 'Be more genuine in your interactions' },
            { icon: '🌟', title: 'Vulnerability Builds Trust', description: 'Sharing challenges openly creates stronger bonds.', action: 'Share something real with a colleague' },
            { icon: '🎯', title: 'Next Best Move', description: 'Find your work allies - people who share your values and goals.', action: 'Identify potential work friends' }
          ]
        },
        success: {
          prediction: 'Strategic networking can accelerate your career advancement by 2x.',
          recs: [
            { icon: '📈', title: 'Predicted Outcome: Career Leverage', description: 'The right connections can open doors that skills alone cannot.', action: 'Map your target network' },
            { icon: '🎯', title: 'Strategic Relationships', description: 'Build relationships with people 2-3 steps ahead of you.', action: 'Identify and connect with mentors' },
            { icon: '🏆', title: 'Next Best Move', description: 'Become known for something specific. Build your professional reputation.', action: 'Define your professional brand' }
          ]
        }
      },
      balance: {
        growth: {
          prediction: 'Setting boundaries now will prevent burnout and sustain your growth long-term.',
          recs: [
            { icon: '⚖️', title: 'Predicted Outcome: Sustainable Growth', description: 'Rest and recovery are essential for long-term high performance.', action: 'Schedule recovery time like meetings' },
            { icon: '🧘', title: 'Energy Management', description: 'Balance isn\'t about hours; it\'s about energy renewal.', action: 'Identify activities that recharge you' },
            { icon: '🎯', title: 'Next Best Move', description: 'Set one firm boundary this week and stick to it.', action: 'Define your non-negotiable' }
          ]
        },
        stability: {
          prediction: 'Achieving work-life balance will improve your focus and productivity by 35%.',
          recs: [
            { icon: '🏠', title: 'Predicted Outcome: Life Harmony', description: 'Balanced people perform better at work in the long run.', action: 'Separate work and personal spaces' },
            { icon: '📵', title: 'Digital Boundaries', description: 'Constant connectivity erodes both work quality and personal life.', action: 'Set device-free hours' },
            { icon: '🎯', title: 'Next Best Move', description: 'Create a clear end-of-work ritual to signal transition.', action: 'Design your shutdown routine' }
          ]
        },
        fulfillment: {
          prediction: 'Prioritizing what matters most will increase life satisfaction by 60%.',
          recs: [
            { icon: '✨', title: 'Predicted Outcome: Life Alignment', description: 'Time spent on priorities creates lasting fulfillment.', action: 'Define your top 3 life priorities' },
            { icon: '🎨', title: 'Meaningful Activities', description: 'Make time for activities that nourish your soul.', action: 'Schedule hobbies and passions weekly' },
            { icon: '🎯', title: 'Next Best Move', description: 'Say no to things that don\'t align with your priorities.', action: 'Practice saying no this week' }
          ]
        },
        success: {
          prediction: 'Strategic balance can actually accelerate your success by preventing burnout.',
          recs: [
            { icon: '🚀', title: 'Predicted Outcome: Peak Performance', description: 'Top performers prioritize recovery as much as work.', action: 'Schedule strategic rest periods' },
            { icon: '🎯', title: 'Focus on Impact', description: 'Work smarter by focusing on high-impact activities only.', action: 'Identify your highest-impact activities' },
            { icon: '💡', title: 'Next Best Move', description: 'Delegate or eliminate low-value tasks to focus on what matters.', action: 'List tasks to delegate or drop' }
          ]
        }
      },
      confidence: {
        growth: {
          prediction: 'Taking action despite fear will build lasting confidence within 30 days.',
          recs: [
            { icon: '💪', title: 'Predicted Outcome: Confidence Through Action', description: 'Confidence isn\'t built by waiting - it\'s built by doing.', action: 'Do one scary thing this week' },
            { icon: '📝', title: 'Evidence Collection', description: 'Document your wins to counter self-doubt.', action: 'Start a wins journal' },
            { icon: '🎯', title: 'Next Best Move', description: 'Take the smallest possible step toward your goal today.', action: 'Identify and take your first step' }
          ]
        },
        stability: {
          prediction: 'Building competence in your area will create unshakeable confidence.',
          recs: [
            { icon: '📚', title: 'Predicted Outcome: Competence-Based Confidence', description: 'True confidence comes from knowing you can handle challenges.', action: 'Deepen your expertise systematically' },
            { icon: '🎓', title: 'Skill Reinforcement', description: 'Master the fundamentals of your field.', action: 'Identify gaps in your knowledge' },
            { icon: '🎯', title: 'Next Best Move', description: 'Practice until your skills become automatic.', action: 'Commit to daily practice' }
          ]
        },
        fulfillment: {
          prediction: 'Aligning actions with values will create authentic confidence.',
          recs: [
            { icon: '✨', title: 'Predicted Outcome: Authentic Confidence', description: 'When you act according to your values, confidence follows naturally.', action: 'Define what integrity means to you' },
            { icon: '🌟', title: 'Be Yourself', description: 'Stop trying to be someone else. Your uniqueness is your strength.', action: 'Identify your unique strengths' },
            { icon: '🎯', title: 'Next Best Move', description: 'Make one decision based on your values, not others\' expectations.', action: 'Decide something true to yourself' }
          ]
        },
        success: {
          prediction: 'Projecting confidence will accelerate your recognition and advancement.',
          recs: [
            { icon: '🏆', title: 'Predicted Outcome: Perceived Leadership', description: 'Confident people are seen as more capable and are given more opportunities.', action: 'Practice confident body language' },
            { icon: '🎤', title: 'Visibility', description: 'Share your achievements. Modesty can hold you back.', action: 'Speak up in your next meeting' },
            { icon: '🎯', title: 'Next Best Move', description: 'Present yourself as your future self - confident and capable.', action: 'Adopt the posture of success' }
          ]
        }
      }
    };

    const defaultOutcome = outcome || 'growth';
    const result = predictions[challenge]?.[defaultOutcome];
    
    if (result) {
      return {
        prediction: result.prediction,
        recommendations: result.recs
      };
    }
    
    return {
      prediction: 'Based on your responses, taking action now will lead to positive outcomes.',
      recommendations: predictions.career.growth.recs
    };
  };

  const currentQuestion = followUpQuestions[currentStep];
  const progress = ((currentStep + 1) / followUpQuestions.length) * 100;

  if (isAnalyzing) {
    return (
      <div className="insights-page min-vh-100 d-flex align-items-center justify-content-center py-5">
        <div className="text-center">
          <div className="analyzing-animation mb-4">
            <span className="display-1">🔮</span>
          </div>
          <h2 className="fw-bold mb-3">AI is Predicting Your Outcome...</h2>
          <p className="text-muted mb-4">Analyzing your situation and finding the best path forward</p>
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (showRecommendations) {
    const result = getRecommendations();
    const challengeLabel = followUpQuestions[0].options.find(o => o.value === followUpAnswers.challenge)?.label || '';
    const outcomeLabel = followUpQuestions[2].options.find(o => o.value === followUpAnswers.outcome)?.label || '';
    
    return (
      <div className="insights-page py-5">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 mb-3">
              🔮 AI Outcome Prediction
            </span>
            <h1 className="display-5 fw-bold mb-2">Your Decision Analysis</h1>
            <p className="text-muted">Based on your situation and what you want to achieve</p>
          </div>

          {/* AI Prediction Card */}
          <div className="card shadow-lg border-0 rounded-4 bg-gradient mb-4 prediction-card">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="display-1">🔮</span>
              </div>
              <h4 className="text-center fw-bold text-success mb-3">AI Prediction</h4>
              <p className="lead text-center mb-0">{result.prediction}</p>
            </div>
          </div>

          {/* Decision Context */}
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="card shadow-sm border-0 rounded-4 h-100">
                <div className="card-body p-4">
                  <small className="text-muted text-uppercase">Your Decision Area</small>
                  <h5 className="fw-bold mb-0 mt-1">{challengeLabel}</h5>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card shadow-sm border-0 rounded-4 h-100">
                <div className="card-body p-4">
                  <small className="text-muted text-uppercase">What Matters Most</small>
                  <h5 className="fw-bold mb-0 mt-1">{outcomeLabel}</h5>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <h4 className="fw-bold mb-4">🎯 Your Recommended Next Moves</h4>
          <div className="row g-4 mb-5">
            {result.recommendations.map((rec, index) => (
              <div className="col-md-4" key={index}>
                <div className="card h-100 shadow-sm border-0 rounded-4 recommendation-card">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span className="fs-1">{rec.icon}</span>
                      <span className="badge bg-success text-white">Move {index + 1}</span>
                    </div>
                    <h5 className="fw-bold mb-2">{rec.title}</h5>
                    <p className="text-muted mb-3">{rec.description}</p>
                    <div className="bg-success bg-opacity-10 rounded-3 p-3">
                      <small className="text-success fw-medium">
                        ✅ Action: {rec.action}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Tips */}
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">💡 Decision-Making Tips</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="d-flex gap-3">
                    <span className="fs-4">⏰</span>
                    <div>
                      <h6 className="fw-medium mb-1">Don't Overthink</h6>
                      <small className="text-muted">Most decisions are reversible. Start taking action within 48 hours.</small>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex gap-3">
                    <span className="fs-4">📝</span>
                    <div>
                      <h6 className="fw-medium mb-1">Document Your Choice</h6>
                      <small className="text-muted">Write down why you made this decision to review later.</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <button className="btn btn-success btn-lg" onClick={() => navigate('/results')}>
              View Full Results
            </button>
            <button className="btn btn-outline-success btn-lg" onClick={() => navigate('/profile')}>
              Back to Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="insights-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header */}
            <div className="text-center mb-4">
              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 mb-3">
                🔮 Let's Predict Your Outcome
              </span>
              <h2 className="fw-bold mb-2">Tell Us More About Your Situation</h2>
              <p className="text-muted">Answer these questions so our AI can predict the best outcome for you</p>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <small className="text-muted">Question {currentStep + 1} of {followUpQuestions.length}</small>
                <small className="text-muted">{Math.round(progress)}% complete</small>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div 
                  className="progress-bar bg-success" 
                  role="progressbar" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h3 className="fw-bold mb-4 text-center">{currentQuestion.question}</h3>
                
                <div className="row g-3">
                  {currentQuestion.options.map((option) => (
                    <div className="col-md-6" key={option.value}>
                      <div 
                        className={`option-card p-4 rounded-4 cursor-pointer ${
                          followUpAnswers[currentQuestion.id] === option.value ? 'selected' : ''
                        }`}
                        onClick={() => handleOptionSelect(currentQuestion.id, option.value)}
                      >
                        <h6 className="fw-bold mb-1">{option.label}</h6>
                        <small className="text-muted">{option.description}</small>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation */}
                <div className="d-flex justify-content-between mt-5">
                  <button 
                    className="btn btn-outline-secondary px-4"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                  >
                    ← Back
                  </button>
                  <button 
                    className="btn btn-success px-4"
                    onClick={handleNext}
                    disabled={!followUpAnswers[currentQuestion.id]}
                  >
                    {currentStep === followUpQuestions.length - 1 ? 'Get My Recommendations' : 'Next →'}
                  </button>
                </div>
              </div>
            </div>

            {/* Skip Option */}
            <div className="text-center mt-4">
              <button 
                className="btn btn-link text-muted"
                onClick={() => navigate('/results')}
              >
                Skip and view basic results
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
