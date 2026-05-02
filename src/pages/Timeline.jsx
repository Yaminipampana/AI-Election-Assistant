import { timelineData } from '../data/electionContent';
import { Users, Calendar, FileText, Megaphone, CheckSquare, Trophy } from 'lucide-react';

const iconMap = {
  Users: Users,
  Calendar: Calendar,
  FileText: FileText,
  Megaphone: Megaphone,
  CheckSquare: CheckSquare,
  Trophy: Trophy
};

export default function Timeline() {
  return (
    <div className="fade-in">
      <header className="page-header">
        <h1 className="page-title">The Election <span>Timeline</span></h1>
        <p className="page-subtitle">
          Follow the step-by-step journey of how an Indian election is conducted from start to finish.
        </p>
      </header>

      <div className="timeline-container">
        {timelineData.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <div 
              key={item.id} 
              className="timeline-item"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="timeline-item-content">
                <div className="timeline-icon-wrapper">
                  {Icon && <Icon className="timeline-icon" size={24} />}
                </div>
                <h3 className="timeline-title" style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', fontSize: '1.4rem' }}>{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
