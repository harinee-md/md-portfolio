import { Trophy } from 'lucide-react';

const awards = [
  {
    title: 'Academic Excellence Award 2023',
    issuer: 'Sri Krishna College of Engineering and Technology',
  },
  {
    title: 'Academic Excellence Award 2024',
    issuer: 'Sri Krishna College of Engineering and Technology',
  },
  {
    title: 'Academic Excellence Award 2025',
    issuer: 'Sri Krishna College of Engineering and Technology',
  },
];

export default function Awards() {
  return (
    <section className="section awards" id="awards">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Awards
          </h2>
          <p className="section-subtitle">Recognition for academic excellence</p>
        </div>

        <div className="certs-grid">
          {awards.map((award, i) => (
            <div
              key={award.title}
              className="cert-card fade-in"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Trophy size={20} strokeWidth={1.5} className="cert-icon-mono" />
              <div>
                <div className="cert-name">{award.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {award.issuer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
