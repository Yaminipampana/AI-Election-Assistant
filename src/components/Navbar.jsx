import { Link, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Sparkles size={24} strokeWidth={2.5} />
          <span>Election Assistant AI</span>
        </Link>
        <div className="nav-links">
          <Link to="/timeline" className={`nav-link ${isActive('/timeline') ? 'active' : ''}`}>Timeline</Link>
          <Link to="/flashcards" className={`nav-link ${isActive('/flashcards') ? 'active' : ''}`}>Flashcards</Link>
          <Link to="/quiz" className={`nav-link ${isActive('/quiz') ? 'active' : ''}`}>Quiz</Link>
          <Link to="/assistant" className={`nav-link ${isActive('/assistant') ? 'active' : ''}`}>Assistant</Link>
        </div>
      </div>
    </nav>
  );
}