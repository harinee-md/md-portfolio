import fs from 'fs';
import PDFDocument from 'pdfkit';

const doc = new PDFDocument({ margin: 50 });
doc.pipe(fs.createWriteStream('public/resume.pdf'));

// Add standard ATS font
doc.font('Helvetica');

// HEADER
doc.fontSize(24).font('Helvetica-Bold').text('Harinee M D', { align: 'center' });
doc.moveDown(0.2);
doc.fontSize(10).font('Helvetica').text('mdharineeee@gmail.com | +91 93842 98954 | Bengaluru, Karnataka', { align: 'center' });
doc.text('LinkedIn: linkedin.com/in/harinee-m-d-4ba621225/ | GitHub: github.com/harinee-md', { align: 'center' });
doc.moveDown(1);

function addSection(title) {
  doc.fontSize(14).font('Helvetica-Bold').text(title.toUpperCase());
  doc.moveTo(50, doc.y + 2).lineTo(560, doc.y + 2).stroke();
  doc.moveDown(0.5);
}

// SUMMARY
addSection('Professional Summary');
doc.fontSize(10).font('Helvetica').text('Associate Data Engineer specialized in Data Pipelines, GenAI, RAG Systems, and Cloud Platforms. Experienced in building intelligent systems, automated ELT workflows using Python, SQL, Kafka, Bigtable, and Snowflake, and designing scalable architectures via Databricks.');
doc.moveDown(1);

// EXPERIENCE
addSection('Professional Experience');
doc.fontSize(12).font('Helvetica-Bold').text('Relanto.ai', { continued: true }).font('Helvetica').text(' | Bengaluru, Karnataka', { align: 'right' });
doc.fontSize(11).font('Helvetica-Oblique').text('Associate Data Engineer', { continued: true }).font('Helvetica').text(' | Feb 2025 - Present', { align: 'right' });
doc.moveDown(0.2);
doc.fontSize(10).font('Helvetica');
doc.text('• Built and maintained data pipelines and analytics workflows using SQL and Python, working with cloud platforms like Snowflake to design and manage analytical datasets.');
doc.text('• Performed data transformation migration from PySpark to DBT using AI-assisted prompt-based workflows.');
doc.text('• Developed GenAI-based solutions including RAG pipelines, document QA systems, and NL2SQL interfaces.');
doc.text('• Migrated application infrastructure from AWS EC2 to AWS Lightsail, improving deployment efficiency and reducing complexity.');
doc.text('• Participated in KT sessions to understand real-world data architectures and collaborated with cross-functional teams to deliver end-to-end data and AI solutions.');
doc.moveDown(1);

// SKILLS
addSection('Skills & Technologies');
doc.fontSize(10).font('Helvetica-Bold').text('Data Platforms & Orchestration: ', { continued: true }).font('Helvetica').text('Snowflake, Databricks, Bigtable, BigQuery, Airflow, Kafka');
doc.font('Helvetica-Bold').text('Languages & Frameworks: ', { continued: true }).font('Helvetica').text('Python, PySpark, SQL, FastAPI, React, Streamlit');
doc.font('Helvetica-Bold').text('AI / LLMs: ', { continued: true }).font('Helvetica').text('RAG, LangChain, HuggingFace, ChromaDB, FAISS, Gemini API');
doc.font('Helvetica-Bold').text('DevOps & Cloud: ', { continued: true }).font('Helvetica').text('AWS, Azure, GitHub Actions, Docker, CI/CD');
doc.moveDown(1);

// PROJECTS
addSection('Projects');
doc.fontSize(11).font('Helvetica-Bold').text('Stock Market Forecasting');
doc.fontSize(10).font('Helvetica').text('• Built an end-to-end automated data pipeline to collect end-of-day stock market data using REST APIs and stream it through Kafka for real-time ingestion.');
doc.text('• Implemented scalable storage using Google Cloud Bigtable and transformed structured data into BigQuery for analytics and historical tracking.');
doc.text('• Orchestrated the entire workflow with Apache Airflow, scheduling daily DAGs after market close with task dependencies, retries, and logging.');
doc.moveDown(0.5);

doc.fontSize(11).font('Helvetica-Bold').text('Enterprise Document Intelligence Platform using GenAI');
doc.fontSize(10).font('Helvetica').text('• Built an AI-powered document intelligence system enabling users to upload and query multiple document formats using Retrieval-Augmented Generation (RAG).');
doc.text('• Designed a scalable FastAPI backend for document ingestion, text extraction, chunking, embedding generation, and LLM-based answer generation.');
doc.text('• Integrated OCR pipelines to extract text from scanned documents and images, ensuring full coverage of unstructured enterprise content.');
doc.moveDown(0.5);

doc.fontSize(11).font('Helvetica-Bold').text('Azure Databricks Lakehouse Using Medallion Architecture');
doc.fontSize(10).font('Helvetica').text('• Currently building an Azure-based Data Lakehouse solution using Databricks and Delta Lake following the Bronze-Silver-Gold architecture.');
doc.text('• Implementing data ingestion from APIs and databases into Azure Data Lake Storage Gen2 using Azure Data Factory and Databricks workflows.');
doc.moveDown(0.5);

doc.fontSize(11).font('Helvetica-Bold').text('AI Powered Document QA System using RAG');
doc.fontSize(10).font('Helvetica').text('• Developed an RAG system with Chroma vector database and HuggingFace semantic search.');
doc.text('• Integrated Google\'s Generative AI (Gemini-1.5) via LangChain to generate answers and return source context.');
doc.moveDown(1);

// EDUCATION
addSection('Education');
doc.fontSize(11).font('Helvetica-Bold').text('Sri Krishna College of Engineering and Technology');
doc.fontSize(10).font('Helvetica').text('B.Tech - Computer Science and Business Systems | CGPA: 9.4/10 | Coimbatore, TN');
doc.moveDown(0.5);
doc.fontSize(11).font('Helvetica-Bold').text('Velammal Matriculation Higher Secondary School');
doc.fontSize(10).font('Helvetica').text('Higher Secondary Certificate (HSC) | Percentage: 94% | Madurai, TN');
doc.moveDown(1);

// CERTIFICATIONS
addSection('Certifications');
doc.fontSize(10).font('Helvetica').text('• Snowpro Core certification (Snowflake)');
doc.text('• Snowpro Associate certification (Snowflake)');
doc.text('• PCAP Programming Essentials in Python (OpenEDG)');
doc.text('• AWS Cloud Foundations (AWS)');

doc.end();
console.log('ATS resume generated successfully at public/resume.pdf');
