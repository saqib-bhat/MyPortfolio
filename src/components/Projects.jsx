import React from "react";
import { motion } from "framer-motion";

const mlProjects = [
  {
    title: "BCITS Consumer Assistant",
    description:
      "AI agent chatbot built as an internship project for BCITS, Bengaluru, that answers electricity consumers' questions in English and Kannada, by text or voice. A LangChain agent combines RAG over 14 policy PDFs with SQL tools for bills, payments, and complaints, and streams answers that cite their sources. Working prototype running on fully synthetic data.",
    tech: [
      "Python",
      "LangChain",
      "Google Gemini",
      "FastAPI",
      "RAG",
      "ChromaDB",
      "PostgreSQL",
      "Sentence Transformers",
    ],
  },
  {
    title: "Enterprise AI Operations Agent",
    description:
      "AI assistant for operations teams that answers questions about sales, inventory, vendors, and company policy, shows the evidence behind each answer, and refuses when it cannot verify one. Questions become typed queries that run as read-only SQL, while RAG cites the exact policy sentences. It also spots low stock and drafts purchase orders that a second person must approve. Includes role-based access and answer-quality checks in CI on 358 labelled questions, using sample data.",
    tech: [
      "Python",
      "LangGraph",
      "FastAPI",
      "RAG",
      "FAISS",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "GitHub Actions",
    ],
    github:
      "https://github.com/saqib-bhat/Enterprise-AI-Operation-Agent",
    demo:
      "https://entopsaiagent-musf.onrender.com",
    video: "/operations-agent-demo.mp4",
    poster: "/operations-agent-demo.jpg",
  },
  {
    title: "Intelligent Document Q&A Assistant",
    description:
      "Retrieval-Augmented Generation (RAG) system that ingests PDF, DOCX, and TXT documents and answers user questions using semantic retrieval, LLM generation, and source-grounded responses. Built with FastAPI, FAISS, PostgreSQL, MLflow, Streamlit, and Docker.",
    tech: ["Python", "FastAPI", "RAG", "FAISS", "Sentence Transformers", "MLflow", "Docker"],
    github: "https://github.com/saqib-bhat/Intelligent-Document-Q-A-RAG-Assistant-",
    demo: "#",
  },
  {
    title: "AI Resume & Job-Match Assistant",
    description:
      "AI-powered job-matching assistant that parses resumes, extracts skills, ranks jobs using embeddings and cosine similarity, and generates ATS-style resume improvement suggestions with an LLM-powered workflow.",
    tech: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "SQLAlchemy", "Docker"],
    github: "https://github.com/saqib-bhat/AI_Resume_Match",
    demo: "#",
  },
  {
    title: "Customer Churn Prediction",
    description:
      "Built an end-to-end Customer Churn Prediction System using Python, Scikit-Learn, and FastAPI. The project includes data preprocessing, feature engineering, model training, evaluation, artifact persistence, and a REST API for real-time predictions. (docs: https://customerchurn-ui.onrender.com/docs)",
    tech: ["Python", "Jupyter", "Docker", "Machine Learning"],
    github: "https://github.com/saqib-bhat/CustomerChurn",
    demo: "https://customerchurn-frontend.onrender.com/",
  },
  {
    title: "House Price Prediction",
    description:
      "Machine learning application that predicts property values using preprocessing pipelines, categorical encoding techniques, and ensemble regression models integrated into an interactive dashboard.",
    tech: ["Python", "Scikit-Learn", "Streamlit", "Pandas"],
    github: "https://github.com/saqib-bhat/Project_HousePricePrediction",
  },
  {
    title: "Student Performance Prediction",
    description:
      "An end-to-end predictive analytics platform engineered to forecast student academic outcomes based on metrics like study tracking, attendance, and historical marks. Built around a robust Random Forest pipeline with advanced preprocessing, it features an interactive Streamlit dashboard designed to deliver real-time, actionable insights for educational stakeholders.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Machine Learning"],
    github: "https://github.com/saqib-bhat/StudentPerformancePridiction",
  },
];

const javaProjects = [
  {
    title: "Healthcare Appointment Platform",
    description:
      "Full-stack healthcare management platform enabling appointment scheduling, patient management, doctor availability tracking, and streamlined healthcare operations.",
    tech: ["Java", "Spring Boot", "MySQL", "REST API", "HTML", "CSS"],
    github: "https://github.com/saqib-bhat/Healthcare-Appointment-Platform",
  },
  {
    title: "Banking Management System",
    description:
      "Secure banking application supporting account creation, deposits, withdrawals, transaction tracking, and customer account management.",
    tech: ["Java", "OOP", "Collections", "File Handling"],
    github: "https://github.com/saqib-bhat/Banking-Management-System",
  },
];

const chipColors = [
  "bg-chip-orange",
  "bg-chip-green",
  "bg-chip-blue",
  "bg-chip-pink",
  "bg-chip-red",
];

function ProjectRow({ project, index, scope }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="group grid grid-cols-[2.5rem_1fr] md:grid-cols-[3.5rem_1fr_1fr] gap-x-4 md:gap-x-8 gap-y-5 py-8 border-t border-line"
    >
      {/* Number */}
      <span className="text-ink/40 text-[15px] pt-1">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Title + description */}
      <div>
        <span className="text-xs text-ink/40 block mb-2 uppercase tracking-[0.2em]">
          {scope} // System_0{index + 1}
        </span>
        <h4 className="text-xl md:text-2xl font-medium tracking-tight mb-3">
          {project.title}
        </h4>
        <p className="text-ink/60 text-sm leading-relaxed">{project.description}</p>
      </div>

      {/* Tech + links */}
      <div className="col-start-2 md:col-start-3 flex flex-col justify-between gap-6">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {project.tech.map((tech, idx) => (
            <span key={idx} className="flex items-center gap-1.5 text-sm text-ink/70">
              <span className={`h-1.5 w-1.5 ${chipColors[idx % chipColors.length]}`} />
              {tech}
            </span>
          ))}
        </div>

        {project.video && (
          <video
            src={project.video}
            poster={project.poster}
            controls
            playsInline
            preload="none"
            aria-label={`${project.title} demo video`}
            className="w-full aspect-video rounded-lg border border-line"
          />
        )}

        <div className="flex gap-3">
          {/* Render Source Code button only if the repository is public */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink text-white text-sm px-5 py-2.5 rounded-full hover:bg-black"
            >
              Source Code
            </a>
          )}

          {/* Render Live Demo button only if demo property exists */}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-line text-ink text-sm px-5 py-2.5 rounded-full hover:border-ink"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative bg-white text-ink py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        {/* Section Header */}
        <div className="mb-14">
          <p className="text-sm text-ink/50 mb-3">02 // Featured Work</p>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
            Engineering Case Studies
          </h2>
        </div>

        <div className="space-y-20">
          {/* ML Projects Category */}
          <div>
            <h3 className="flex items-center gap-2 text-[15px] text-ink/60 mb-4">
              <span className="h-2 w-2 bg-chip-green" />
              Machine Learning & AI Systems
            </h3>
            <div className="border-b border-line">
              {mlProjects.map((project, index) => (
                <ProjectRow key={`ml-${index}`} project={project} index={index} scope="ML_ARCH" />
              ))}
            </div>
          </div>

          {/* Java Projects Category */}
          <div>
            <h3 className="flex items-center gap-2 text-[15px] text-ink/60 mb-4">
              <span className="h-2 w-2 bg-chip-orange" />
              Software Engineering Projects
            </h3>
            <div className="border-b border-line">
              {javaProjects.map((project, index) => (
                <ProjectRow key={`java-${index}`} project={project} index={index} scope="PRJ_SYS" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
