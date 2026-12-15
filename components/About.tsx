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
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="about-title"
            className="font-pixel text-sm text-gray-400 lowercase"
          >
            07 — about
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            learning by doing
          </span>
        </div>

        {/* Source Serif 4 editorial note */}
        <blockquote className="font-serif text-[17px] sm:text-[18.5px] leading-[1.68] text-gray-700 mb-6">
          &ldquo;3rd-year BSIT student in the Philippines combining shipped full-stack web apps, technical SEO &amp; AI search visibility (AEO/GEO), and time-critical digital order fulfillment — growing deeper into IT support, networking, and backend API engineering.&rdquo;
        </blockquote>

        {/* Divided 4-column career direction strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 border-y border-gray-200">
          {FOCUS.map((item, idx) => (
            <div
              key={item.num}
              className={`py-4 ${idx % 2 === 1 ? "pl-4 sm:pl-4" : "pr-3"} ${
                idx >= 2 ? "sm:pl-4" : ""
              }`}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 tabular mb-1">
                {item.num}
              </p>
              <p className="font-pixel text-[14px] text-ink leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
