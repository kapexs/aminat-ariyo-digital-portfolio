import Image from "next/image";
import { projects } from "../data/projects";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#f6f8fc] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-[110px]" />

      <div className="section-container relative z-10">
        {/* Section heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="section-label">Selected work</div>

            <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
              Ideas into
              <br />
              <span className="gradient-text">meaningful work.</span>
            </h2>

            <div className="mt-7 h-1.5 w-20 rounded-full bg-linear-to-r from-blue-600 to-cyan-400" />

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              A growing collection of practical exercises, creative work,
              professional assignments and digital projects that demonstrate my
              skills and continuous development.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-500/20">
              ✦
            </div>

            <div>
              <p className="text-2xl font-black text-slate-900">
                {String(projects.length).padStart(2, "0")}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Featured projects
              </p>
            </div>
          </div>
        </div>

        {/* Project cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="premium-card group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
            >
              {/* Project image */}
              <div className="relative aspect-16/11 overflow-hidden bg-slate-200">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-110"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                {/* Project number */}
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-sm font-black text-white shadow-lg backdrop-blur-xl">
                  {String(project.id).padStart(2, "0")}
                </div>

                {/* Status */}
                <div className="absolute right-5 top-5 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  {project.status}
                </div>

                {/* Image bottom category */}
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Project information */}
              <div className="p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {project.type}
                  </span>

                  <span className="text-xs font-semibold text-slate-400">
                    Project {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {project.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-xs font-semibold text-slate-400">
                    Portfolio showcase
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    ↗
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-slate-950 px-8 py-12 shadow-2xl shadow-blue-950/10 sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-600/30 blur-[90px]" />

          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              More coming soon
            </p>

            <h3 className="mt-4 text-2xl font-black text-white sm:text-3xl">
              Every project is another step forward.
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              My portfolio will continue to grow with new practical projects,
              experiences and professional achievements.
            </p>
          </div>

          <div className="relative z-10 mt-8 lg:mt-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
            >
              Let&apos;s Connect
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
