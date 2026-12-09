const skillGroups = [
  {
    number: "01",
    category: "Virtual Assistance",
    subtitle: "Administrative & Remote Support",
    icon: "✧",
    accent: "from-blue-600 to-cyan-500",
    iconBg: "bg-blue-50 text-blue-600",
    description:
      "Supporting everyday business operations through organized administrative and remote assistance.",
    items: [
      "Email Management",
      "Calendar Management",
      "Task Coordination",
      "Administrative Support",
    ],
  },
  {
    number: "02",
    category: "Data Entry",
    subtitle: "Data Management & Organization",
    icon: "▤",
    accent: "from-violet-600 to-indigo-500",
    iconBg: "bg-violet-50 text-violet-600",
    description:
      "Working with information carefully to maintain accurate, structured and accessible records.",
    items: [
      "Microsoft Excel",
      "Data Processing",
      "Data Organization",
      "Record Management",
    ],
  },
  {
    number: "03",
    category: "YouTube & Content Writing",
    subtitle: "Digital Content Creation",
    icon: "▶",
    accent: "from-rose-500 to-orange-400",
    iconBg: "bg-rose-50 text-rose-600",
    description:
      "Developing engaging scripts and written content for videos, digital platforms and online audiences.",
    items: [
      "YouTube Script Writing",
      "Content Research",
      "Video Storytelling",
      "Audience Engagement",
    ],
  },
  {
    number: "04",
    category: "AI Data Annotation",
    subtitle: "Data Labelling & Classification",
    icon: "◎",
    accent: "from-emerald-600 to-teal-400",
    iconBg: "bg-emerald-50 text-emerald-600",
    description:
      "Learning to label, categorize and structure information for artificial intelligence workflows.",
    items: [
      "Text Annotation",
      "Image Labeling",
      "Data Classification",
      "Data Categorization",
    ],
  },
  {
    number: "05",
    category: "AI Data Evaluation",
    subtitle: "AI Quality & Assessment",
    icon: "✳",
    accent: "from-amber-500 to-orange-400",
    iconBg: "bg-amber-50 text-amber-600",
    description:
      "Developing the ability to assess AI-generated responses for relevance, accuracy and quality.",
    items: [
      "Response Evaluation",
      "Quality Review",
      "AI Output Assessment",
      "Content Relevance",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/60 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-100/50 blur-[110px]" />

      <div className="section-container relative z-10">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="section-label">Skills & capabilities</div>

          <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
            Skills that make
            <br />
            <span className="gradient-text">a difference.</span>
          </h2>

          <div className="mx-auto mt-7 h-1.5 w-20 rounded-full bg-linear-to-r from-blue-600 to-cyan-400" />

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            A growing collection of practical capabilities across administrative
            support, digital content, data management and artificial
            intelligence.
          </p>
        </div>

        {/* Skills overview */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "05", label: "Skill Categories" },
            { value: "20", label: "Skill Areas" },
            { value: "AI", label: "Digital Operations" },
            { value: "∞", label: "Room to Grow" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 text-center shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-2xl font-black text-blue-600 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Skill category cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((skill) => (
            <article
              key={skill.number}
              className="premium-card group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
            >
              {/* Hover background glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-100/50 opacity-0 blur-3xl transition duration-700 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Card top */}
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${skill.iconBg} transition duration-500 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    {skill.icon}
                  </div>

                  <span className="text-sm font-black tracking-widest text-slate-300">
                    {skill.number}
                  </span>
                </div>

                {/* Category information */}
                <p
                  className={`mt-7 bg-linear-to-r ${skill.accent} bg-clip-text text-[10px] font-extrabold uppercase tracking-[0.16em] text-transparent`}
                >
                  {skill.subtitle}
                </p>

                <h3 className="mt-3 text-xl font-extrabold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                  {skill.category}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-slate-500">
                  {skill.description}
                </p>

                {/* Skill tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Bottom accent */}
                <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full w-1/3 rounded-full bg-linear-to-r ${skill.accent} transition-all duration-700 group-hover:w-full`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Learning mindset banner */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-slate-950 px-8 py-12 shadow-2xl shadow-blue-950/10 sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-indigo-600/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                The learning journey
              </p>

              <h3 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">
                Learning today.
                <span className="text-blue-400"> Creating value tomorrow.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Every new skill is an opportunity to improve, solve problems and
                deliver meaningful digital support. I&apos;m committed to
                continuous learning and professional development.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
            >
              Work With Me
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
