import { useState } from 'react';
import { Info, ExternalLink } from 'lucide-react';
import ProjectModal from './ProjectModal';

// Simple SVG Component for GitHub since brand icons were removed in modern Lucide
const GithubIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectGroups = [
  {
    company: 'RELANTO',
    projects: [
      {
        title: 'Stock Market Forecasting',
        description:
          'Built an end-to-end automated data pipeline to collect end-of-day stock market data using REST APIs and stream it through Kafka for real-time ingestion.',
        details: [
          'Built an end-to-end automated data pipeline to collect end-of-day stock market data using REST APIs and stream it through Kafka for real-time ingestion.',
          'Implemented scalable storage using Google Cloud Bigtable and transformed structured data into BigQuery for analytics and historical tracking.',
          'Orchestrated the entire workflow with Apache Airflow, scheduling daily DAGs after market close with task dependencies, retries, and logging for reliability.',
          'Automated build and deployment using GitHub Actions (CI/CD) and exposed insights through a Streamlit-based frontend for user interaction.',
        ],
        tech: ['Python', 'Kafka', 'Bigtable', 'BigQuery', 'Airflow', 'Streamlit', 'GitHub Actions'],
        github: 'https://github.com/harinee-md/stock_prediction_project',
      },
      {
        title: 'AI powered Document QA system',
        description:
          'Developed an AI-powered Retrieval-Augmented Generation (RAG) system to answer queries using PDF documents as knowledge sources.',
        details: [
          'Developed an AI-powered Retrieval-Augmented Generation (RAG) system to answer queries using PDF documents as knowledge sources.',
          'Built a vector database with Chroma to store and retrieve document embeddings, using HuggingFace sentence-transformers for semantic search.',
          'Implemented question paraphrasing and embedding pipelines to improve retrieval accuracy for varied user queries.',
          'Integrated Google’s Generative AI (Gemini-1.5) via LangChain to generate answers and return source context for transparency.',
          'Exposed functionality through a FastAPI-based service and leveraged CI/CD-ready Python tooling for seamless deployment.',
        ],
        tech: ['Python', 'LangChain', 'ChromaDB', 'Gemini API', 'FastAPI', 'HuggingFace', 'RAG'],
        github: null,
      },
      {
        title: 'Azure Data bricks lakehouse',
        description:
          'Currently building an Azure-based Data Lakehouse solution using Databricks and Delta Lake following the Medallion architecture.',
        details: [
          'Currently building an Azure-based Data Lakehouse solution using Databricks and Delta Lake following the Medallion (Bronze–Silver–Gold) architecture for scalable data processing and analytics.',
          'Working on data ingestion from APIs, web services, and databases into Azure Data Lake Storage Gen2 using Azure Data Factory and Databricks workflows, supporting batch and incremental loads.',
          'Implementing transformations using PySpark and Spark SQL to clean, standardize, and structure data across Bronze and Silver layers using Delta tables.',
          'Designing curated datasets in the Gold layer to support reporting and analytics use cases with basic dimensional modeling concepts.',
        ],
        tech: ['Azure', 'Databricks', 'PySpark', 'Delta Lake', 'ADF', 'SQL', 'Gen2'],
        github: 'https://github.com/harinee-md/DataBricks',
      },
      {
        title: 'Enterprise Document Intelligence platform',
        description:
          'Built an AI-powered document intelligence system enabling users to upload and query multiple document formats using RAG.',
        details: [
          'Built an AI-powered document intelligence system enabling users to upload and query multiple document formats (PDF, DOCX, PPT, images) using Retrieval-Augmented Generation (RAG).',
          'Designed to support presales and marketing teams by enabling fast search and Q&A over technical and proposal documents.',
          'Implemented semantic search using embeddings and FAISS vector database to retrieve the most relevant document chunks for accurate, context-aware responses.',
          'Designed a scalable FastAPI backend for document ingestion, text extraction, chunking, embedding generation, and LLM-based answer generation.',
          'Integrated OCR pipelines to extract text from scanned documents and images, ensuring full coverage of unstructured enterprise content.',
          'Implemented reference tracking and answer attribution, allowing users to view source content and verify response accuracy.',
          'Added RAG evaluation workflows (RAGAS) with configurable metrics and model comparisons to measure retrieval quality and answer performance.',
          'Developed a React-based frontend with secure API communication, document management, and interactive chat experience.',
        ],
        tech: ['FastAPI', 'React', 'GenAI', 'FAISS', 'OCR', 'Python', 'LangChain', 'RAGAS'],
        github: null,
      },
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="accent-dot" />
            Projects
          </h2>
          <p className="section-subtitle">Things I&apos;ve built</p>
        </div>

        {projectGroups.map((group) => (
          <div key={group.company} className="project-group fade-in">
            <h3 className="company-tag">{group.company}</h3>
            <div className="projects-grid">
              {group.projects.map((project, i) => (
                <div
                  key={project.title}
                  className="project-card"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-actions">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-icon"
                          title="View Code on GitHub"
                        >
                          <GithubIcon size={18} />
                        </a>
                      )}
                      <button
                        className="action-icon"
                        onClick={() => openModal(project)}
                        title="View Full Details"
                      >
                        <Info size={18} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="tech-badge">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="tech-badge">+{project.tech.length - 4}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
