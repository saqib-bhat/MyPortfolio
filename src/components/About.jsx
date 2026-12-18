import React from "react";
import SectionWrapper from "./SectionWrapper";

function About() {
  return (
    <SectionWrapper>
      <section id="about" className="relative bg-white text-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Section Header */}
          <div className="mb-14">
            <p className="text-sm text-ink/50 mb-3">01 // About</p>
            <h2 className="max-w-4xl text-3xl md:text-5xl font-normal tracking-tight">
              Building intelligent systems with an engineering mindset
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            {/* Block 1 */}
            <div className="bg-paper border border-line rounded-2xl p-8 md:p-10">
              <span className="flex items-center gap-2 text-sm text-ink/50 mb-8">
                <span className="h-2 w-2 bg-chip-orange" />
                Foundation
              </span>
              <h3 className="text-2xl md:text-3xl font-medium mb-5 tracking-tight">
                Software engineering first
              </h3>
              <p className="text-ink/70 leading-relaxed text-sm md:text-base">
                My background started with software engineering and backend
                development, where I worked with Java, object-oriented design,
                REST APIs, databases, and structured application development.
                That foundation shaped how I approach problem solving today:
                I care about maintainability, clean system design, reproducible
                workflows, and building applications that are useful beyond a notebook.
              </p>
            </div>

            {/* Block 2 */}
            <div className="bg-paper border border-line rounded-2xl p-8 md:p-10">
              <span className="flex items-center gap-2 text-sm text-ink/50 mb-8">
                <span className="h-2 w-2 bg-chip-green" />
                Current Direction
              </span>
              <h3 className="text-2xl md:text-3xl font-medium mb-5 tracking-tight">
                Machine learning, RAG, and deployable AI systems
              </h3>
              <p className="text-ink/70 leading-relaxed text-sm md:text-base">
                I’m now focused on Machine Learning Engineering and AI systems —
                building projects in predictive modeling, semantic search,
                Retrieval-Augmented Generation (RAG), and intelligent backend services.
                My recent work combines Python, Scikit-Learn, FastAPI, FAISS,
                MLflow, Docker, and LLM-based pipelines to move from data processing
                and experimentation to deployable ML applications with measurable outputs.
              </p>
            </div>
          </div>

          {/* Bottom summary strip */}
          <div className="mt-4 bg-paper border border-line rounded-2xl p-8 md:p-10">
            <p className="text-ink/70 leading-relaxed text-sm md:text-base max-w-5xl">
              My goal is to work at the intersection of software engineering and machine learning:
              designing systems that not only train models, but also serve predictions, manage data
              pipelines, expose APIs, support experimentation, and solve real business problems in a
              production-oriented way.
            </p>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export default About;
