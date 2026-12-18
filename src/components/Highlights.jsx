function Highlights() {
  const stats = [
    { value: "4+", label: "Major Projects" },
    { value: "10+", label: "Technologies" },
    { value: "1000+", label: "Hours Learning" },
    { value: "2", label: "Domains (Java + ML)" },
  ];

  // Rendered twice so the marquee loops seamlessly
  const row = (hidden) =>
    stats.map((item, index) => (
      <span key={`${hidden}-${index}`} aria-hidden={hidden} className="flex items-baseline gap-2 shrink-0 pr-12">
        <span className="font-medium text-ink">{item.value}</span>
        <span className="text-ink/50">{item.label}</span>
      </span>
    ));

  return (
    <section className="bg-paper border-y border-line py-5 overflow-hidden">
      <div className="flex items-center">
        <span aria-hidden="true" className="shrink-0 pl-5 md:pl-6 pr-8 text-ink/40 text-lg">✱</span>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-marquee text-[15px]">
            {row(false)}
            {row(true)}
            {row(true)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
