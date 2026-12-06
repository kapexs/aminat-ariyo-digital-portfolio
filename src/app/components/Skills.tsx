const skills = [
  {
    category: "Virtual Assistance",
    items: ["Email Management", "Calendar Management", "Task Coordination"],
  },
  {
    category: "Data Entry",
    items: ["Microsoft Excel", "Data Processing", "Data Organization"],
  },
  {
    category: "Script Writing",
    items: ["Content Writing", "Research", "Script Development"],
  },
  {
    category: "AI Data Annotation",
    items: ["Text Annotation", "Image Labeling", "Data Classification"],
  },
  {
    category: "AI Data Evaluation",
    items: ["Response Evaluation", "Quality Review", "AI Output Assessment"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#eef1f6] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Skills & capabilities
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Tools and skills I&apos;m developing.
          </h2>

          <p className="mt-5 leading-8 text-slate-500">
            A growing collection of practical skills that support remote
            administration, digital operations and AI-related workflows.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <article
              key={skill.category}
              className="rounded-3xl border border-slate-200 bg-white p-7"
            >
              <span className="text-sm font-bold text-blue-600">
                0{index + 1}
              </span>

              <h3 className="mt-5 text-xl font-bold">{skill.category}</h3>

              <ul className="mt-6 space-y-3">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
