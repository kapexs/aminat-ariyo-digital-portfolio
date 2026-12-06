import { projects } from "../data/projects";

export default function Portfolio() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      {/* Section heading */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Selected work
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            My portfolio.
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-slate-500">
            A growing collection of practical exercises, sample assignments and
            future professional projects.
          </p>
        </div>

        <span className="text-sm text-slate-500">
          Projects will be updated as I grow.
        </span>
      </div>

      {/* Project cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Project visual */}
            <div className="flex aspect-16/10 items-center justify-center bg-[#e9edf5]">
              <span className="text-5xl font-bold text-blue-200">
                {String(project.id).padStart(2, "0")}
              </span>
            </div>

            {/* Project information */}
            <div className="p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {project.category}
              </p>

              <h3 className="mt-3 text-xl font-bold">{project.title}</h3>

              <p className="mt-3 leading-7 text-slate-500">
                {project.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
                  {project.type}
                </span>

                <span className="text-xs font-semibold text-slate-400">
                  {project.status}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
