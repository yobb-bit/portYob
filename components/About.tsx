const FOCUS = [
  { num: "01", title: "Full-Stack & APIs" },
  { num: "02", title: "SEO & AI Search" },
  { num: "03", title: "IT & Networking" },
  { num: "04", title: "Live Ops & DBs" },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2
            id="about-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            07 — about
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            learning by doing
          </span>
        </div>

        <h3 className="text-[1.85rem] sm:text-[2.35rem] font-bold tracking-[-0.025em] text-ink leading-tight mb-6">
          A little about me.
        </h3>

        {/* Bold high-contrast editorial statement with warm terracotta highlights */}
        <p className="text-[20px] sm:text-[25px] font-medium leading-[1.42] tracking-[-0.015em] text-ink mb-9 max-w-2xl">
          I&apos;m a 3rd-year BSIT student in the Philippines focused on building{" "}
          <span className="text-accent font-semibold">full-stack web apps</span>,
          engineering{" "}
          <span className="text-accent font-semibold">search &amp; AI visibility</span>,
          and executing{" "}
          <span className="text-accent font-semibold">live digital operations</span>.
          I learn fastest by shipping{" "}
          <span className="text-accent font-semibold">hands-on projects</span> — growing
          deeper into IT support, networking, and{" "}
          <span className="text-accent font-semibold">backend API engineering</span>.
        </p>

        {/* Divided 4-column career direction strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 border-y border-gray-200">
          {FOCUS.map((item, idx) => (
            <div
              key={item.num}
              className={`py-4 ${idx % 2 === 1 ? "pl-4 sm:pl-4" : "pr-3"} ${
                idx >= 2 ? "sm:pl-4" : ""
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 tabular mb-1">
                {item.num}
              </p>
              <p className="text-[14.5px] font-semibold text-ink leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
