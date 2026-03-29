import { Code2, Database, Zap, Brain, Layout, Settings } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    name: 'Languages & Databases',
    skills: ['Python', 'SQL', 'MySQL'],
  },
  {
    icon: Database,
    name: 'Data Platforms',
    skills: ['Snowflake', 'DBT', 'Databricks', 'PySpark'],
  },
  {
    icon: Zap,
    name: 'Orchestration & Streaming',
    skills: ['Airflow', 'Kafka', 'REST API'],
  },
  {
    icon: Brain,
    name: 'AI / ML',
    skills: ['RAG', 'Vector Databases', 'FAISS'],
  },
  {
    icon: Layout,
    name: 'Frameworks & Frontend',
    skills: ['FastAPI', 'React', 'Streamlit'],
  },
  {
    icon: Settings,
    name: 'DevOps & Tools',
    skills: ['GitHub', 'GitHub Actions', 'Docker'],
  },
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Skills &amp; Tech Stack
          </h2>
          <p className="section-subtitle">My technical toolkit</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.name}
              className="skill-category fade-in"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="skill-header">
                <cat.icon className="skill-cat-icon" size={24} strokeWidth={1.5} />
                <div className="skill-cat-name">{cat.name}</div>
              </div>
              <div className="skill-tags">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
