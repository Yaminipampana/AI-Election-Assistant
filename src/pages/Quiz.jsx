import { useState } from 'react';
import { quizData } from '../data/electionContent';
import { Trophy, RefreshCw, ChevronRight } from 'lucide-react';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="fade-in">
        <header className="page-header">
          <h1 className="page-title">Quiz <span>Results</span></h1>
        </header>
        <div className="quiz-card" style={{ textAlign: 'center' }}>
          <Trophy size={80} color="var(--accent-primary)" style={{ margin: '0 auto 2rem', filter: 'drop-shadow(0 0 15px rgba(250, 204, 21, 0.3))' }} />
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{score} / {quizData.length}</h2>
          <p style={{ margin: '1rem 0 2.5rem', color: 'var(--text-muted)', fontSize: '1.2rem' }}>
            {score === quizData.length 
              ? "Outstanding! You're an election expert." 
              : "Good effort! Keep learning to master the process."}
          </p>
          <button className="chat-send-btn" onClick={resetQuiz} style={{ width: 'auto', padding: '1rem 2.5rem', margin: '0 auto', fontSize: '1.1rem', fontWeight: '700' }}>
            <RefreshCw size={20} style={{ marginRight: '10px' }} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  const question = quizData[currentQuestion];

  return (
    <div className="fade-in">
      <header className="page-header">
        <h1 className="page-title">Knowledge <span>Quiz</span></h1>
        <p className="page-subtitle">Test your understanding of the Indian electoral system.</p>
      </header>

      <div className="quiz-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', color: 'var(--text-muted)', fontWeight: '600' }}>
          <span>Question {currentQuestion + 1} of {quizData.length}</span>
          <span style={{ color: 'var(--accent-primary)' }}>Score: {score}</span>
        </div>
        
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '2.5rem', lineHeight: '1.4' }}>{question.question}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {question.options.map((option, index) => {
            let className = "quiz-option";
            if (isAnswered) {
              if (index === question.answer) className += " correct";
              else if (index === selectedAnswer) className += " incorrect";
            }
            
            return (
              <button 
                key={index}
                className={className}
                onClick={() => handleOptionClick(index)}
                disabled={isAnswered}
              >
                {option}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '20px', borderLeft: '4px solid var(--accent-primary)', animation: 'fadeIn 0.5s ease' }}>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>{question.explanation}</p>
          </div>
        )}

        {isAnswered && (
          <button 
            className="chat-send-btn" 
            onClick={handleNext}
            style={{ width: 'auto', padding: '1rem 2.5rem', marginTop: '2.5rem', marginLeft: 'auto', fontSize: '1.1rem', fontWeight: '700' }}
          >
            {currentQuestion + 1 === quizData.length ? 'See Results' : 'Next Question'} <ChevronRight size={20} style={{ marginLeft: '8px' }} />
          </button>
        )}
      </div>
    </div>
  );
}
