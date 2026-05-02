import { useState } from 'react';
import { flashcardsData } from '../data/electionContent';

function Flashcard({ term, definition }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`flashcard ${isFlipped ? 'flipped' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="flashcard-inner">
        <div className="flashcard-face flashcard-front">
          {term}
        </div>
        <div className="flashcard-face flashcard-back">
          <p className="flashcard-back-text">{definition}</p>
        </div>
      </div>
    </div>
  );
}

export default function Flashcards() {
  return (
    <div className="fade-in">
      <header className="page-header">
        <h1 className="page-title">Study <span>Flashcards</span></h1>
        <p className="page-subtitle">
          Test your knowledge of key electoral terms. Click any card to flip it.
        </p>
      </header>

      <div className="flashcards-grid">
        {flashcardsData.map((card) => (
          <Flashcard key={card.id} term={card.term} definition={card.definition} />
        ))}
      </div>
    </div>
  );
}
