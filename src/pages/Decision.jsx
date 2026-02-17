import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Decision.css';

export default function Decision() {
  const [assessment, setAssessment] = useState(null);
  const [step, setStep] = useState('input'); // input, analyzing, results
  const [dilemma, setDilemma] = useState({
    situation: '',
    optionA: '',
    optionB: '',
    context: ''
  });
  const [analysis, setAnalysis] = useState(null);
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDilemma(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const analyzeDecision = () => {
    if (!dilemma.situation || !dilemma.optionA || !dilemma.optionB) {
      return;
    }

    setStep('analyzing');

    // Simulate AI analysis time
    setTimeout(() => {
      const result = generateAnalysis();
      setAnalysis(result);
      setStep('results');
      
      // Save decision analysis
      localStorage.setItem('decisionAnalysis', JSON.stringify({
        dilemma,
        analysis: result,
        analyzedAt: new Date().toISOString()
      }));
    }, 3000);
  };

  const generateAnalysis = () => {
    // Analyze user's mentality from their assessment answers
    const answers = assessment?.answers || {};
    
    // Determine personality traits from assessment
    const traits = analyzeMentality(answers);
    
    // Generate prediction and outcomes
    const prediction = generatePrediction(traits, dilemma);
    const outcomeA = generateOutcome('A', traits, dilemma);
    const outcomeB = generateOutcome('B', traits, dilemma);
    
    return {
      mentalityProfile: traits,
      prediction,
      outcomes: {
        optionA: outcomeA,
        optionB: outcomeB
      },
      recommendation: prediction.likelyChoice === 'A' ? outcomeA : outcomeB
    };
  };

  const analyzeMentality = (answers) => {
    // Analyze behavior patterns from assessment answers
    const traits = {
      riskTolerance: 'moderate',
      decisionStyle: 'analytical',
      motivation: 'growth',
      stressResponse: 'adaptive',
      values: [],
      strengths: [],
      tendencies: []
    };

    // Check answer patterns to determine traits
    if (answers[0] === 'Stay calm and analyze' || answers[0] === 'Problem-solve immediately') {
      traits.decisionStyle = 'analytical';
      traits.strengths.push('Logical thinking');
    } else if (answers[0] === 'Seek support from others') {
      traits.decisionStyle = 'collaborative';
      traits.strengths.push('Building consensus');
    } else {
      traits.decisionStyle = 'intuitive';
      traits.strengths.push('Quick adaptation');
    }

    if (answers[3] === 'Achievement and recognition' || answers[3] === 'Personal growth') {
      traits.motivation = 'growth';
      traits.values.push('Self-improvement');
      traits.riskTolerance = 'high';
    } else if (answers[3] === 'Financial rewards') {
      traits.motivation = 'security';
      traits.values.push('Stability');
      traits.riskTolerance = 'low';
    } else {
      traits.motivation = 'purpose';
      traits.values.push('Making a difference');
      traits.riskTolerance = 'moderate';
    }

    if (answers[4] === 'Jump in and experiment') {
      traits.riskTolerance = 'high';
      traits.tendencies.push('Action-oriented');
    } else if (answers[4] === 'Research thoroughly first') {
      traits.riskTolerance = 'low';
      traits.tendencies.push('Thorough planner');
    } else if (answers[4] === 'Plan strategically') {
      traits.riskTolerance = 'moderate';
      traits.tendencies.push('Strategic thinker');
    }

    if (answers[5] === 'Direct and concise') {
      traits.tendencies.push('Values efficiency');
    } else if (answers[5] === 'Warm and empathetic') {
      traits.tendencies.push('People-focused');
      traits.values.push('Relationships');
    }

    // Add default traits if not enough data
    if (traits.strengths.length === 0) traits.strengths.push('Adaptability', 'Persistence');
    if (traits.values.length === 0) traits.values.push('Growth', 'Balance');
    if (traits.tendencies.length === 0) traits.tendencies.push('Thoughtful decision-maker');

    return traits;
  };

  const generatePrediction = (traits, dilemma) => {
    const { optionA, optionB } = dilemma;
    
    // Analyze option text for keywords
    const optionALower = optionA.toLowerCase();
    const optionBLower = optionB.toLowerCase();
    
    // Risk-related keywords
    const riskKeywords = ['new', 'change', 'risk', 'challenge', 'opportunity', 'start', 'try', 'different', 'quit', 'leave'];
    const safeKeywords = ['stay', 'keep', 'continue', 'same', 'safe', 'stable', 'current', 'secure'];
    
    const optionARisk = riskKeywords.some(k => optionALower.includes(k));
    const optionBRisk = riskKeywords.some(k => optionBLower.includes(k));
    const optionASafe = safeKeywords.some(k => optionALower.includes(k));
    const optionBSafe = safeKeywords.some(k => optionBLower.includes(k));
    
    let likelyChoice = 'A';
    let confidence = 70;
    let reasoning = [];

    // Predict based on risk tolerance
    if (traits.riskTolerance === 'high') {
      if (optionARisk && !optionBRisk) {
        likelyChoice = 'A';
        reasoning.push('Your action-oriented nature gravitates toward new opportunities');
      } else if (optionBRisk && !optionARisk) {
        likelyChoice = 'B';
        reasoning.push('Your high risk tolerance aligns with the bolder option');
      }
      confidence = 75;
    } else if (traits.riskTolerance === 'low') {
      if (optionASafe && !optionBSafe) {
        likelyChoice = 'A';
        reasoning.push('Your preference for stability aligns with this choice');
      } else if (optionBSafe && !optionASafe) {
        likelyChoice = 'B';
        reasoning.push('Your cautious approach favors the more predictable path');
      }
      confidence = 72;
    }

    // Adjust based on motivation
    if (traits.motivation === 'growth') {
      reasoning.push('Your drive for personal growth influences your decisions');
      if (optionARisk) confidence += 5;
    } else if (traits.motivation === 'security') {
      reasoning.push('Financial security is a key factor in your decisions');
      if (optionASafe) confidence += 5;
    } else if (traits.motivation === 'purpose') {
      reasoning.push('Finding meaning drives your choices');
    }

    // Add decision style reasoning
    if (traits.decisionStyle === 'analytical') {
      reasoning.push('You tend to weigh pros and cons methodically');
    } else if (traits.decisionStyle === 'collaborative') {
      reasoning.push('You value input from others when deciding');
    } else {
      reasoning.push('You often trust your gut instincts');
    }

    return {
      likelyChoice,
      confidence: Math.min(confidence, 85), // Cap at 85% - we don't claim to read minds
      reasoning,
      disclaimer: 'This prediction is based on behavioral patterns from your assessment. Only you can make the final decision.'
    };
  };

  const generateOutcome = (option, traits, dilemma) => {
    const optionText = option === 'A' ? dilemma.optionA : dilemma.optionB;
    const optionLower = optionText.toLowerCase();
    
    const isRisky = ['new', 'change', 'risk', 'challenge', 'start', 'quit', 'leave'].some(k => optionLower.includes(k));
    const isSafe = ['stay', 'keep', 'continue', 'same', 'stable', 'secure'].some(k => optionLower.includes(k));
    
    let positives = [];
    let negatives = [];
    let shortTerm = '';
    let longTerm = '';
    let emotionalImpact = '';

    if (isRisky) {
      positives = [
        'Potential for significant growth and new experiences',
        'Breaking out of comfort zone builds resilience',
        'Opens doors to unexpected opportunities',
        'Aligns with desire for change and progress'
      ];
      negatives = [
        'Initial uncertainty and adjustment period',
        'Possible financial or emotional instability short-term',
        'Requires stepping away from familiar ground',
        'Risk of things not going as planned'
      ];
      shortTerm = 'Expect a period of adjustment. The first 1-3 months may feel challenging as you adapt to the new situation.';
      longTerm = 'If successful, this path could lead to significant personal and professional growth within 6-12 months.';
      emotionalImpact = traits.riskTolerance === 'high' 
        ? 'Given your adventurous nature, you may feel excited and energized by this choice.'
        : 'This choice may initially cause anxiety, but could lead to greater fulfillment once you adapt.';
    } else if (isSafe) {
      positives = [
        'Maintains current stability and predictability',
        'Less stress from major life changes',
        'Preserves existing relationships and routines',
        'Lower immediate risk and uncertainty'
      ];
      negatives = [
        'May lead to feelings of "what if" or regret',
        'Potential for stagnation if comfort becomes complacency',
        'The underlying issue may resurface later',
        'Missed opportunity for growth'
      ];
      shortTerm = 'Immediate relief from decision pressure. Life continues with minimal disruption.';
      longTerm = 'Stability is maintained, but evaluate in 6 months if this still serves your goals.';
      emotionalImpact = traits.riskTolerance === 'low'
        ? 'This choice aligns with your preference for stability and should feel comfortable.'
        : 'You may feel safe but potentially restless if growth opportunities are important to you.';
    } else {
      // Neutral/unclear option
      positives = [
        'Addresses the current situation',
        'Represents a conscious choice',
        'Allows for future flexibility',
        'Balances multiple considerations'
      ];
      negatives = [
        'May not fully resolve the underlying issue',
        'Requires continued evaluation',
        'Outcome depends on execution',
        'Commitment level will determine success'
      ];
      shortTerm = 'The initial period will reveal more about whether this is the right direction.';
      longTerm = 'Long-term success depends on your commitment and how circumstances evolve.';
      emotionalImpact = 'This choice may feel balanced, giving you room to adjust as you learn more.';
    }

    // Personalize based on their values
    const personalizedAdvice = traits.values.includes('Relationships')
      ? 'Consider how this affects your important relationships.'
      : traits.values.includes('Stability')
      ? 'Weigh the financial and practical implications carefully.'
      : 'Trust the option that aligns with your personal growth goals.';

    return {
      option,
      optionText,
      positives: positives.slice(0, 3),
      negatives: negatives.slice(0, 3),
      shortTerm,
      longTerm,
      emotionalImpact,
      personalizedAdvice,
      successProbability: isRisky 
        ? (traits.riskTolerance === 'high' ? 72 : 58)
        : (traits.riskTolerance === 'low' ? 75 : 65)
    };
  };

  const resetAnalysis = () => {
    setStep('input');
    setDilemma({ situation: '', optionA: '', optionB: '', context: '' });
    setAnalysis(null);
  };

  // Input Form
  if (step === 'input') {
    return (
      <div className="decision-page py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {/* Header */}
              <div className="text-center mb-5">
                <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 mb-3">
                  🧠 AI Decision Intelligence
                </span>
                <h1 className="display-5 fw-bold mb-3">What Decision Are You Facing?</h1>
                <p className="text-muted lead">
                  Describe your situation and options. Your AI Twin will analyze possible outcomes 
                  and predict which choice aligns with your mentality.
                </p>
              </div>

              <div className="card shadow-lg border-0 rounded-4">
                <div className="card-body p-4 p-md-5">
                  {/* Situation */}
                  <div className="mb-4">
                    <label className="form-label fw-bold fs-5">
                      📋 Describe Your Situation
                    </label>
                    <p className="text-muted small mb-2">
                      What's the difficult situation you're facing? Be specific.
                    </p>
                    <textarea
                      className="form-control form-control-lg"
                      name="situation"
                      value={dilemma.situation}
                      onChange={handleChange}
                      rows={3}
                      placeholder="e.g., I've been offered a new job, but it means relocating to a different city..."
                    />
                  </div>

                  {/* Options */}
                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <div className="option-input-card p-4 rounded-4 h-100">
                        <label className="form-label fw-bold text-primary">
                          🅰️ Option A
                        </label>
                        <textarea
                          className="form-control"
                          name="optionA"
                          value={dilemma.optionA}
                          onChange={handleChange}
                          rows={3}
                          placeholder="e.g., Accept the job and move to the new city"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="option-input-card p-4 rounded-4 h-100">
                        <label className="form-label fw-bold text-danger">
                          🅱️ Option B
                        </label>
                        <textarea
                          className="form-control"
                          name="optionB"
                          value={dilemma.optionB}
                          onChange={handleChange}
                          rows={3}
                          placeholder="e.g., Stay at my current job and city"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Additional Context */}
                  <div className="mb-4">
                    <label className="form-label fw-medium">
                      💭 Additional Context (Optional)
                    </label>
                    <textarea
                      className="form-control"
                      name="context"
                      value={dilemma.context}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Any other relevant details, concerns, or factors to consider..."
                    />
                  </div>

                  {/* How it works */}
                  <div className="bg-light rounded-4 p-4 mb-4">
                    <h6 className="fw-bold mb-3">🔮 How Your AI Twin Analyzes</h6>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <div className="d-flex gap-2">
                          <span>1️⃣</span>
                          <small>Understands your mentality from assessment patterns</small>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="d-flex gap-2">
                          <span>2️⃣</span>
                          <small>Predicts which option aligns with your behavior</small>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="d-flex gap-2">
                          <span>3️⃣</span>
                          <small>Shows possible outcomes for each choice</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    className="btn btn-success btn-lg w-100"
                    onClick={analyzeDecision}
                    disabled={!dilemma.situation || !dilemma.optionA || !dilemma.optionB}
                  >
                    🧠 Analyze My Decision
                  </button>
                </div>
              </div>

              <p className="text-center text-muted mt-4 small">
                ⚠️ AI Twin infers mentality from behavior patterns, not mind reading. 
                Final decisions are always yours.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Analyzing State
  if (step === 'analyzing') {
    return (
      <div className="decision-page min-vh-100 d-flex align-items-center justify-content-center py-5">
        <div className="text-center">
          <div className="analyzing-animation mb-4">
            <span className="display-1">🧠</span>
          </div>
          <h2 className="fw-bold mb-3">Your AI Twin is Analyzing...</h2>
          <div className="text-muted mb-4">
            <p className="mb-1">📊 Reading your behavior patterns...</p>
            <p className="mb-1">🔮 Predicting likely choice...</p>
            <p className="mb-1">📈 Calculating possible outcomes...</p>
          </div>
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  // Results
  if (step === 'results' && analysis) {
    const { mentalityProfile, prediction, outcomes } = analysis;
    
    return (
      <div className="decision-page py-5">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 mb-3">
              🧠 Decision Analysis Complete
            </span>
            <h1 className="display-5 fw-bold mb-2">Your AI Twin's Analysis</h1>
            <p className="text-muted">Based on your behavioral patterns and situation</p>
          </div>

          {/* Your Mentality Profile */}
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">👤 Your Mentality Profile</h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-muted text-uppercase">Decision Style</small>
                    <h6 className="fw-bold mb-0 mt-1 text-capitalize">{mentalityProfile.decisionStyle}</h6>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-muted text-uppercase">Risk Tolerance</small>
                    <h6 className="fw-bold mb-0 mt-1 text-capitalize">{mentalityProfile.riskTolerance}</h6>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-muted text-uppercase">Primary Motivation</small>
                    <h6 className="fw-bold mb-0 mt-1 text-capitalize">{mentalityProfile.motivation}</h6>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <small className="text-muted">
                  <strong>Key Tendencies:</strong> {mentalityProfile.tendencies.join(' • ')}
                </small>
              </div>
            </div>
          </div>

          {/* AI Prediction */}
          <div className="card shadow-lg border-0 rounded-4 mb-4 prediction-card">
            <div className="card-body p-4 p-md-5 text-center">
              <h4 className="fw-bold mb-4">🔮 AI Twin Prediction</h4>
              <div className="mb-4">
                <span className="display-4 fw-bold text-success">
                  Option {prediction.likelyChoice}
                </span>
                <p className="lead mt-2 mb-1">
                  {prediction.likelyChoice === 'A' ? dilemma.optionA : dilemma.optionB}
                </p>
                <div className="progress mx-auto mt-3" style={{ maxWidth: '300px', height: '8px' }}>
                  <div 
                    className="progress-bar bg-success" 
                    style={{ width: `${prediction.confidence}%` }}
                  ></div>
                </div>
                <small className="text-muted">{prediction.confidence}% alignment with your behavioral patterns</small>
              </div>
              <div className="bg-white bg-opacity-50 rounded-3 p-3 text-start">
                <h6 className="fw-medium mb-2">Why this prediction:</h6>
                <ul className="mb-0 ps-3">
                  {prediction.reasoning.map((reason, i) => (
                    <li key={i} className="text-muted small">{reason}</li>
                  ))}
                </ul>
              </div>
              <p className="small text-muted mt-3 mb-0">
                ⚠️ {prediction.disclaimer}
              </p>
            </div>
          </div>

          {/* Outcome Comparison */}
          <h4 className="fw-bold mb-4">📊 Possible Outcomes</h4>
          <div className="row g-4 mb-5">
            {/* Option A */}
            <div className="col-md-6">
              <div className={`card shadow-sm border-0 rounded-4 h-100 ${prediction.likelyChoice === 'A' ? 'border-success border-2' : ''}`}>
                <div className="card-header bg-primary text-white rounded-top-4 py-3">
                  <h5 className="mb-0 fw-bold">🅰️ Option A</h5>
                  <small className="opacity-75">{outcomes.optionA.optionText}</small>
                </div>
                <div className="card-body p-4">
                  <div className="mb-4">
                    <h6 className="fw-bold text-success mb-2">✅ Potential Positives</h6>
                    <ul className="small text-muted ps-3 mb-0">
                      {outcomes.optionA.positives.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-4">
                    <h6 className="fw-bold text-danger mb-2">⚠️ Potential Challenges</h6>
                    <ul className="small text-muted ps-3 mb-0">
                      {outcomes.optionA.negatives.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-light rounded-3 p-3 mb-3">
                    <small className="text-muted">
                      <strong>Short-term:</strong> {outcomes.optionA.shortTerm}
                    </small>
                  </div>
                  <div className="bg-light rounded-3 p-3 mb-3">
                    <small className="text-muted">
                      <strong>Long-term:</strong> {outcomes.optionA.longTerm}
                    </small>
                  </div>
                  <div className="border-top pt-3">
                    <small className="text-muted">
                      <strong>💭 For You:</strong> {outcomes.optionA.emotionalImpact}
                    </small>
                  </div>
                </div>
              </div>
            </div>

            {/* Option B */}
            <div className="col-md-6">
              <div className={`card shadow-sm border-0 rounded-4 h-100 ${prediction.likelyChoice === 'B' ? 'border-success border-2' : ''}`}>
                <div className="card-header bg-danger text-white rounded-top-4 py-3">
                  <h5 className="mb-0 fw-bold">🅱️ Option B</h5>
                  <small className="opacity-75">{outcomes.optionB.optionText}</small>
                </div>
                <div className="card-body p-4">
                  <div className="mb-4">
                    <h6 className="fw-bold text-success mb-2">✅ Potential Positives</h6>
                    <ul className="small text-muted ps-3 mb-0">
                      {outcomes.optionB.positives.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-4">
                    <h6 className="fw-bold text-danger mb-2">⚠️ Potential Challenges</h6>
                    <ul className="small text-muted ps-3 mb-0">
                      {outcomes.optionB.negatives.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-light rounded-3 p-3 mb-3">
                    <small className="text-muted">
                      <strong>Short-term:</strong> {outcomes.optionB.shortTerm}
                    </small>
                  </div>
                  <div className="bg-light rounded-3 p-3 mb-3">
                    <small className="text-muted">
                      <strong>Long-term:</strong> {outcomes.optionB.longTerm}
                    </small>
                  </div>
                  <div className="border-top pt-3">
                    <small className="text-muted">
                      <strong>💭 For You:</strong> {outcomes.optionB.emotionalImpact}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Final Advice */}
          <div className="card shadow-sm border-0 rounded-4 bg-success bg-opacity-10 mb-4">
            <div className="card-body p-4 text-center">
              <h5 className="fw-bold mb-3">💡 Personalized Advice for You</h5>
              <p className="mb-0">{outcomes.optionA.personalizedAdvice}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <button className="btn btn-success btn-lg" onClick={resetAnalysis}>
              🔄 Analyze Another Decision
            </button>
            <button className="btn btn-outline-success btn-lg" onClick={() => navigate('/profile')}>
              Back to Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
