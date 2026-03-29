import { MapPin, Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Associate Data Engineer',
    company: 'Relanto.ai',
    period: 'Feb 2025 – Present',
    type: 'Full-time',
    location: 'Bengaluru, Karnataka',
    paragraphs: [
      'Built and maintained data pipelines and analytics workflows using SQL and Python, working with cloud platforms like Snowflake to design and manage analytical datasets. Performed data transformation migration from PySpark to DBT using AI-assisted prompt-based workflows.',
      'Developed GenAI-based solutions including RAG pipelines, document QA systems, and NL2SQL interfaces. Integrated FastAPI backends with React and Streamlit frontends to deliver full-stack data applications.',
      'Migrated application infrastructure from AWS EC2 to AWS Lightsail, improving deployment efficiency and reducing complexity. Implemented CI/CD pipelines using GitHub Actions for automated testing and deployment.',
      'Participated in KT sessions to understand real-world data architectures and collaborated with cross-functional teams to deliver end-to-end data and AI solutions. Led training sessions on data engineering concepts and conducted assessments to track progress of junior members.',
    ],
  },
];

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Experience
          </h2>
          <p className="section-subtitle">My professional journey</p>
        </div>

        <div className="timeline fade-in">
          {experiences.map((exp) => (
            <div key={exp.company} className="timeline-item">
              <div className="timeline-dot" />
              <div className="exp-card">
                <div className="exp-header">
                  <div>
                    <div className="exp-title">{exp.title}</div>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-meta">
                      <span className="exp-meta-badge">
                        <MapPin size={12} strokeWidth={2} style={{ marginRight: '4px' }} />
                        {exp.location}
                      </span>
                      <span className="exp-meta-badge">
                        <Briefcase size={12} strokeWidth={2} style={{ marginRight: '4px' }} />
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <div className="exp-paras">
                  {exp.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
