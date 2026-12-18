import SectionWrapper from "./SectionWrapper";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";

const links = [
  {
    label: "Email",
    value: "saqib.bhat.x@gmail.com",
    href: "mailto:saqib.bhat.x@gmail.com",
    Icon: FaEnvelope,
  },
  {
    label: "GitHub",
    value: "@saqib-bhat",
    href: "https://github.com/saqib-bhat",
    Icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "in/saqib-bhat-ai",
    href: "https://www.linkedin.com/in/saqib-bhat-ai/",
    Icon: FaLinkedin,
    external: true,
  },
];

function Contact() {
  return (
    <SectionWrapper>
      <section id="contact" className="bg-white text-ink py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          {/* Section Header */}
          <p className="text-sm text-ink/50 mb-3">05 // Contact</p>
          <h2 className="text-4xl md:text-6xl font-normal tracking-tight mb-14">
            Let's Connect
          </h2>

          <div className="border-b border-line">
            {links.map(({ label, value, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex items-center gap-5 py-6 border-t border-line"
              >
                <span className="h-11 w-11 shrink-0 rounded-full bg-paper flex items-center justify-center group-hover:bg-ink group-hover:text-white transition-colors duration-300">
                  <Icon size={18} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-lg md:text-xl font-medium">{label}</span>
                  <span className="block text-sm text-ink/50 truncate">{value}</span>
                </span>
                <FaArrowRight className="shrink-0 text-ink/30 group-hover:text-ink group-hover:translate-x-1 transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export default Contact;
