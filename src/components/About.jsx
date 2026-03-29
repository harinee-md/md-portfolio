const stats = [
  { number: '1+', label: 'Years Experience' },
  { number: '4+', label: 'Projects Built' },
  { number: '9.4', label: 'CGPA' },
  { number: '300+', label: 'Coding Problems' },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-text fade-in">
            <div className="section-header">
              <h2 className="section-title">
                <span className="accent-dot" />
                About Me
              </h2>
              <p className="section-subtitle">Who I am & what I do</p>
            </div>
            <p>
              I am an <strong>Associate Data Engineer</strong> with a strong focus on the <strong>AI domain</strong>.
              I have experience building intelligent systems, including <strong>chatbot-based applications, 
              RAG (Retrieval-Augmented Generation), and NL2SQL solutions</strong>.
            </p>
            <p>
              Beyond AI, I am proficient in <strong>SQL and Python</strong> for data analysis, automation, 
              and API-based integrations. I have hands-on experience building <strong>ELT pipelines</strong> 
              and transforming data in cloud data warehouses using <strong>DBT and Airflow</strong> for 
              orchestration.
            </p>
            <p>
              I am skilled in working with cloud services for scalable data storage and processing, 
              familiar with <strong>CI/CD pipelines</strong>, and basic frontend development to 
              support end-to-end data solutions.
            </p>
            <p>
              I am highly <strong>adaptable, willing to learn and grow</strong>, and adept at 
              collaborating with cross-functional teams to deliver data-driven insights and 
              master new tools quickly.
            </p>
          </div>

          <div className="about-stats fade-in">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
