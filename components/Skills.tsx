const SKILL_GROUPS = [
  {
    label: "Support & Operations",
    note: "Customer-facing execution & dependable fulfillment",
    skills: [
      "Customer Support",
      "Technical Support",
      "Digital Product Delivery",
      "Order Fulfillment",
      "E-Commerce Operations",
      "Virtual Assistance",
      "Troubleshooting",
      "Problem Solving",
      "Online Operations",
    ],
  },
  {
    label: "IT, Technical & SEO",
    note: "Systems, APIs, and Google / AI search visibility",
    skills: [
      "Technical SEO (AEO / GEO)",
      "Keyword Clustering",
      "JSON-LD Schema & llms.txt",
      "Computer Networking",
      "Network Troubleshooting",
      "API Development",
      "Database Management",
      "REST APIs",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="skills-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            05 — skills
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            practice &amp; operations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((group) => (
            <article key={group.label} className="bryl-card p-5">
              <h3 className="text-[15.5px] font-semibold text-ink mb-1">
                {group.label}
              </h3>
              <p className="text-[12px] text-gray-500 mb-4 pb-3 border-b border-gray-200">
                {group.note}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-gray-200 bg-bg px-2.5 py-0.5 text-[11.5px] text-gray-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
