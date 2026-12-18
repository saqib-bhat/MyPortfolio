import React from "react";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";

const metrics = [
  { value: "4+", label: "ML / AI Projects", chip: "bg-chip-green" },
  { value: "2+", label: "Backend / Java Projects", chip: "bg-chip-orange" },
  { value: "10+", label: "ML & Engineering Tools", chip: "bg-chip-blue" },
  { value: "1000+", label: "Learning / Build Hours", chip: "bg-chip-pink" },
];

function Hero() {
  return (
    <section
      id="home"
      className="grid-paper relative min-h-screen flex items-center overflow-hidden text-ink"
    >
      {/* Oversized pale wordmark behind the content */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[28vw] font-bold leading-none tracking-tighter text-[#d4d4d4]/50 select-none pointer-events-none"
      >
        SAQIB
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 pt-32 pb-16 w-full">
        {/* Status */}
        <div className="inline-flex items-center gap-2.5 bg-white rounded-full px-4 py-2 mb-10">
          <span className="h-2 w-2 rounded-full bg-chip-green animate-pulse" />
          <span className="text-sm text-ink">
            Available for Machine Learning / AI Engineering roles
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-ink mb-8 leading-[1.1]">
          Saqib builds{" "}
          <strong className="font-medium">machine learning systems</strong>{" "}
          and production-grade backend applications that move from experimentation to deployment.
        </h1>

        {/* Description */}
        <p className="max-w-3xl text-base md:text-lg text-ink/60 leading-relaxed mb-12">
          Aspiring Machine Learning Engineer with hands-on experience building end-to-end
          AI and ML applications using Python, FastAPI, Scikit-Learn, FAISS, MLflow,
          Docker, and LLM-based workflows across RAG, semantic search, recommendation,
          and predictive modeling.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-20">
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 bg-ink hover:bg-black text-white text-[15px] px-7 py-3.5 rounded-full"
          >
            View Projects
            <FaArrowRight className="text-xs" />
          </a>

          <a
            href="/Saqib_Bhat_Resume_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              // Prevent the default link behavior (opening the tab) from blocking the download
              const link = document.createElement("a");
              link.href = "/Saqib_Bhat_Resume_Resume.pdf";
              link.download = "Saqib_Bhat_Resume.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="flex items-center justify-center bg-white text-ink text-[15px] px-7 py-3.5 rounded-full hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          >
            Download Resume
          </a>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="text-4xl md:text-5xl font-light tracking-tight">{m.value}</span>
              <span className="flex items-start gap-2 text-sm leading-snug">
                <span className={`mt-1.5 h-2 w-2 shrink-0 ${m.chip}`} />
                {m.label}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-6 pt-6 mt-14 border-t border-ink/10">
          <span className="text-sm text-ink/50">© 2026 // Saqib Bhat</span>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/saqib-bhat"
              target="_blank"
              rel="noreferrer"
              className="text-ink/50 hover:text-ink"
              aria-label="GitHub Profile"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/saqib-bhat-ai/"
              target="_blank"
              rel="noreferrer"
              className="text-ink/50 hover:text-ink"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
