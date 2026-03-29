const positions = [
  {
    title: 'Executive Member – Event Organizing Team',
    context: 'College',
    description:
      'Organized events, managed end-to-end logistics, and coordinated between student teams and faculty to ensure smooth execution of large-scale college events.',
  },
  {
    title: 'Class Representative',
    context: 'College',
    description:
      'Acted as a key bridge between students and faculty, coordinating communication, addressing student concerns, and facilitating academic and administrative activities.',
  },
];

export default function Positions() {
  return (
    <section className="section positions" id="positions">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Positions of Responsibility
          </h2>
          <p className="section-subtitle">Leadership &amp; community involvement</p>
        </div>

        <div className="positions-grid">
          {positions.map((pos, i) => (
            <div
              key={pos.title}
              className="position-card fade-in"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div className="position-title">{pos.title}</div>
              </div>
              <div
                style={{
                  display: 'inline-block',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: 'var(--accent)',
                  background: 'var(--accent-light)',
                  padding: '2px 10px',
                  borderRadius: '100px',
                  marginBottom: '10px',
                  letterSpacing: '0.04em',
                }}
              >
                {pos.context}
              </div>
              <p className="position-desc">{pos.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
