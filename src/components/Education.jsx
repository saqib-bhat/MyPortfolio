import SectionWrapper from "./SectionWrapper";

const education = [
  {
    years: "2020 — 2024",
    title: "Bachelor of Engineering in Computer Science",
    place: "Cambridge Institute of Technology, Bangalore",
    description:
      "Built core foundations in programming, data structures, object-oriented design, databases, and software engineering principles.",
    chip: "bg-chip-blue",
  },
  {
    years: "2024 — 2025",
    title: "Full Stack Java Development",
    place: "XWorkz ODC",
    description:
      "Trained in Core Java, Spring Boot, REST APIs, Hibernate/JPA, MySQL, and backend application development fundamentals.",
    chip: "bg-chip-orange",
  },
  {
    years: "2025 — 2026",
    title: "Minor in Artificial Intelligence & Data Science",
    place: "IIT Mandi × Masai School",
    description:
      "Studied Machine Learning, NLP, Deep Learning, Probability & Statistics, Linear Algebra, and practical AI/ML workflows.",
    chip: "bg-chip-green",
  },
];

function Education() {
  return (
    <SectionWrapper>
      <section id="education" className="bg-white text-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Section Header */}
          <p className="text-sm text-ink/50 mb-3">05 // Education & Training</p>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight mb-14">
            Academic Background
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {education.map((item) => (
              <div key={item.title} className="flex flex-col">
                <div className="bg-paper border border-line rounded-2xl p-7 flex-1 flex flex-col justify-between gap-10 hover:border-ink/20 transition-colors duration-300">
                  <span className={`h-2 w-2 ${item.chip}`} />
                  <p className="text-ink/60 text-sm leading-relaxed">{item.description}</p>
                </div>
                <h3 className="text-lg font-medium tracking-tight mt-4">{item.title}</h3>
                <p className="text-sm text-ink/50 mt-0.5">{item.place}</p>
                <span className="text-sm text-ink/40 mt-0.5">{item.years}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export default Education;
