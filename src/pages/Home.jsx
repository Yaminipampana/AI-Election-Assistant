import { Link } from 'react-router-dom';
import { Route, Layers, HelpCircle, MessageSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="home-container">
      <header className="page-header">
        <h1 className="page-title">
          <span> AI-Powered Election Assistant</span>
        </h1>
        <p className="page-subtitle">
          Master the Indian election process through interactive timelines,
          engaging flashcards, and a smart AI assistant.
        </p>
      </header>

      <div className="features-grid">
        <Link to="/timeline" className="feature-card">
          <Route className="feature-icon" />
          <h2 className="feature-title">Election Timeline</h2>
          <p className="feature-desc">
            Step-by-step interactive guide to how elections are conducted in India.
          </p>
        </Link>

        <Link to="/flashcards" className="feature-card">
          <Layers className="feature-icon" />
          <h2 className="feature-title">Study Flashcards</h2>
          <p className="feature-desc">
            Memorize key terms like EVM, VVPAT, and NOTA with interactive cards.
          </p>
        </Link>

        <Link to="/quiz" className="feature-card">
          <HelpCircle className="feature-icon" />
          <h2 className="feature-title">Knowledge Quiz</h2>
          <p className="feature-desc">
            Test your understanding of the Indian electoral system and rules.
          </p>
        </Link>

        <Link to="/assistant" className="feature-card">
          <MessageSquare className="feature-icon" />
          <h2 className="feature-title">AI Assistant</h2>
          <p className="feature-desc">
            Ask questions and get instant, intelligent answers about voting.
          </p>
        </Link>
      </div>
    </div>
  );
}