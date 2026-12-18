import SectionWrapper from "./SectionWrapper";

const journey = [
  {
    year: "Jun 2025 – Jul 2026",
    title: "Operations Manager – Data, Reporting & Process Optimization",
    company: "Herway Coffee",
    description:
      "Managed inventory, billing, vendor coordination, and operational reporting using structured sales and stock data. Prepared recurring reports, analyzed stock movement trends, and improved day-to-day operational visibility through data-backed reporting workflows.",
  },
  {
    year: "2025 – Present",
    title: "Machine Learning & AI Projects",
    company: "Independent Projects",
    description:
      "Built end-to-end AI and ML systems across Retrieval-Augmented Generation (RAG), semantic search, job-matching, churn prediction, and predictive modeling using Python, FastAPI, FAISS, MLflow, Docker, and Scikit-Learn.",
  },
];
function Experience() {
  return (
    <SectionWrapper>
      <section id="experience" className="bg-white text-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Section Header */}
          <p className="text-sm text-ink/50 mb-3">03 // Career Progression</p>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight mb-14">
            Professional Journey
          </h2>

          <div className="border-b border-line">
            {journey.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[3.5rem_1fr_14rem] gap-x-4 md:gap-x-8 gap-y-2 py-8 border-t border-line"
              >
                <span className="text-ink/40 text-[15px] pt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight">{item.title}</h3>
                  <p className="text-[15px] text-ink/50 mt-1">{item.company}</p>
                  <p className="text-ink/60 text-sm mt-4 leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>

                {/* Year */}
                <span className="col-start-2 md:col-start-3 row-start-2 md:row-start-1 md:text-right text-sm text-ink/50 pt-1">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export default Experience;
