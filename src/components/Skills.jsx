import SectionWrapper from "./SectionWrapper";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "SQL", "Java"],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-Learn",
      "XGBoost",
      "Random Forest",
      "Logistic Regression",
      "Feature Engineering",
      "Model Evaluation",
      "ROC-AUC",
      "Cross-Validation",
    ],
  },
  {
    title: "NLP / GenAI / RAG",
    skills: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Sentence Transformers",
      "Semantic Search",
      "Dense Embeddings",
      "FAISS",
      "Information Retrieval",
    ],
  },
  {
    title: "Backend / MLOps / Tools",
    skills: [
      "FastAPI",
      "Pydantic",
      "PostgreSQL",
      "MySQL",
      "SQLAlchemy",
      "MLflow",
      "Docker",
      "Streamlit",
      "Git",
      "pytest",
    ],
  },
];

const letters = ["A", "B", "C", "D"];
const chips = ["bg-chip-orange", "bg-chip-green", "bg-chip-pink", "bg-chip-blue"];

function Skills() {
  return (
    <SectionWrapper>
      <section id="skills" className="bg-white text-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Section Header */}
          <p className="text-sm text-ink/50 mb-3">03 // Technical Expertise</p>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight mb-14">
            Technology Stack
          </h2>

          {/* Joined panel, one cell per group */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 bg-paper border border-line rounded-2xl overflow-hidden">
            {skillGroups.map((group, index) => (
              <div
                key={index}
                className="relative p-6 md:p-7 flex flex-col gap-8 border-line border-b md:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-sm">
                    {letters[index]}
                  </span>
                  <span className={`h-2 w-2 ${chips[index]}`} />
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-white text-ink text-xs px-3 py-1.5 rounded-full hover:bg-ink hover:text-white transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Category Title */}
                <h3 className="mt-auto text-ink/60 text-[15px]">{group.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export default Skills;
