import { Star, Lightbulb, Medal, Zap } from 'lucide-react';

const achievements = [
  { icon: Star, text: '5-Star SQL Badge on HackerRank' },
  { icon: Lightbulb, text: 'Solved 300+ Coding Problems' },
  { icon: Medal, text: 'Top 6.9% Globally on LeetCode' },
  { icon: Zap, text: 'Participated in 24-Hour Hackathon at Relanto' },
];

export default function Achievements() {
  return (
    <section className="section" id="achievements" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Achievements
          </h2>
          <p className="section-subtitle">Coding milestones & highlights</p>
        </div>

        <div className="awards-grid">
          {achievements.map((item, i) => (
            <div
              key={item.text}
              className="award-card fade-in"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <item.icon size={20} strokeWidth={1.5} className="award-icon-mono" />
              <span className="award-text">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
