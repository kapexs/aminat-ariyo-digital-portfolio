import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Virtual Assistance",
    category: "ADMINISTRATIVE SUPPORT",
    description:
      "Organized administrative and operational support that helps individuals and businesses stay productive.",
    skills: ["Email Management", "Calendar Management", "Task Coordination"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    alt: "Modern digital workspace with a laptop",
    icon: "✦",
  },
  {
    number: "02",
    title: "Data Entry",
    category: "DATA MANAGEMENT",
    description:
      "Accurate data input, organization and record management with attention to detail.",
    skills: ["Data Processing", "Microsoft Excel", "Data Organization"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    alt: "Data analytics and business dashboard",
    icon: "▦",
  },
  {
    number: "03",
    title: "YouTube & Content Script Writing",
    category: "DIGITAL CONTENT CREATION",
    description:
      "Creating engaging, well-structured scripts for YouTube videos, social media content, educational videos and other digital platforms.",
    skills: [
      "YouTube Script Writing",
      "Content Research",
      "Video Storytelling",
      "Audience Engagement",
    ],
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=85",
    alt: "Video production and digital content creation",
    icon: "✎",
  },
  {
    number: "04",
    title: "AI Data Annotation",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "Structured data labeling and annotation to support the development of artificial intelligence systems.",
    skills: ["Text Annotation", "Image Labeling", "Data Classification"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    alt: "Artificial intelligence technology visualization",
    icon: "✧",
  },
  {
    number: "05",
    title: "AI Data Evaluation",
    category: "AI QUALITY REVIEW",
    description:
      "Reviewing and evaluating AI-generated outputs for relevance, accuracy and quality.",
    skills: ["Response Evaluation", "Quality Review", "AI Output Assessment"],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    alt: "Professional using digital technology for collaboration",
    icon: "◎",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#f5f7fc] py-24 sm:py-28"
    >
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-[110px]"
      />

      <div className="section-container relative z-10">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="section-label justify-center">What I focus on</div>

          <h2
            id="services-heading"
            className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Skills that create <span className="gradient-text">value.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            Combining digital productivity, communication and AI-related skills
            to support smarter and more effective ways of working.
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-7 h-1.5 w-20 rounded-full bg-linear-to-r from-blue-600 to-cyan-400"
          />
        </div>

        {/* SERVICE CARDS */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="premium-card group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(15,23,42,0.04)]"
            >
              {/* IMAGE AREA */}
              <div className="relative h-56 overflow-hidden bg-slate-200">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark gradient overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/10 to-transparent"
                />

                {/* Number badge */}
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-sm font-extrabold text-white backdrop-blur-xl">
                  {service.number}
                </div>

                {/* Category label */}
                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-2 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-xl">
                    {service.category}
                  </span>
                </div>

                {/* Floating icon */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-950/20 transition duration-300 group-hover:-translate-y-2 group-hover:rotate-6"
                >
                  {service.icon}
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="p-7">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-900 transition duration-300 group-hover:text-blue-600 sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-21 text-sm leading-7 text-slate-500">
                  {service.description}
                </p>

                {/* SKILL TAGS */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-600 transition duration-300 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* CARD FOOTER */}
                <div className="mt-7 border-t border-slate-100 pt-5">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-blue-600 transition duration-300 hover:gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  >
                    Discuss this service
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 overflow-hidden rounded-[28px] bg-linear-to-r from-[#142d72] via-[#244fc7] to-[#4f46e5] px-7 py-10 text-center shadow-xl shadow-blue-900/15 sm:px-12 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
            Let&apos;s work together
          </p>

          <h3 className="mx-auto mt-4 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
            Looking for reliable digital support?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Let&apos;s discuss how my developing digital and AI-related skills
            can support your projects and business goals.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get in Touch
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
