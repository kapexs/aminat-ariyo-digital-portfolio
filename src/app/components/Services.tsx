const services = [
  {
    number: "01",
    title: "Virtual Assistance",
    description:
      "Organized administrative and operational support that helps individuals and businesses stay productive.",
    skills: ["Email Management", "Calendar Management", "Task Coordination"],
  },
  {
    number: "02",
    title: "Data Entry",
    description:
      "Accurate data input, organization and record management with attention to detail.",
    skills: ["Data Processing", "Microsoft Excel", "Data Organization"],
  },
  {
    number: "03",
    title: "Script Writing",
    description:
      "Clear, engaging and purposeful written scripts for digital content and communication.",
    skills: ["Content Writing", "Research", "Script Development"],
  },
  {
    number: "04",
    title: "AI Data Annotation",
    description:
      "Structured data labeling and annotation to support the development of artificial intelligence systems.",
    skills: ["Text Annotation", "Image Labeling", "Data Classification"],
  },
  {
    number: "05",
    title: "AI Data Evaluation",
    description:
      "Reviewing and evaluating AI-generated outputs for relevance, accuracy and quality.",
    skills: ["Response Evaluation", "Quality Review", "AI Output Assessment"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f0f3f8] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            What I focus on
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Skills and services.
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Five areas of professional development, bringing together digital
            productivity, communication and AI-related skills.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <p className="text-sm font-bold text-blue-600">
                {service.number}
              </p>

              <h3 className="mt-7 text-2xl font-bold">{service.title}</h3>

              <p className="mt-4 min-h-24 leading-7 text-slate-500">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600"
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
