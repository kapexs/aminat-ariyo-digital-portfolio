/* eslint-disable @next/next/no-img-element */
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-100/50 blur-[110px]" />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* LEFT: IMAGE AREA */}
          <div className="relative mx-auto w-full max-w-130">
            {/* Decorative background shape */}
            <div className="absolute -left-5 -top-5 h-40 w-40 rounded-tl-[60px] border-l-2 border-t-2 border-blue-400/60" />

            <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-br-[60px] border-b-2 border-r-2 border-indigo-400/60" />

            {/* Main image */}
            <div className="group relative aspect-4/5 overflow-hidden rounded-4xl bg-slate-100 shadow-2xl shadow-blue-900/10">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1100&q=85"
                alt="Illustrative professional workspace with colleagues collaborating"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                  Professional mindset
                </p>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Purpose. Precision. Progress.
                </h3>
              </div>
            </div>

            {/* Floating experience card */}
            <div className="glass-panel float-animation absolute -right-4 top-10 rounded-2xl p-4 shadow-xl sm:-right-10 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-500/30">
                  ✦
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    Growth-minded
                  </p>
                  <p className="text-xs text-slate-500">Always learning</p>
                </div>
              </div>
            </div>

            {/* Floating skills card */}
            <div className="glass-panel absolute -bottom-7 -left-4 rounded-2xl p-4 shadow-xl sm:-left-10 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white shadow-lg shadow-indigo-500/30">
                  ✧
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    Digital + AI
                  </p>
                  <p className="text-xs text-slate-500">
                    Building practical skills
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: ABOUT CONTENT */}
          <div className="pt-8 lg:pt-0">
            <div className="section-label">Get to know me</div>

            <h2 className="mt-6 text-4xl font-black leading-[1.15] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
              Thoughtful work.
              <br />
              <span className="gradient-text">Meaningful results.</span>
            </h2>

            <div className="mt-7 h-1.5 w-20 rounded-full bg-linear-to-r from-blue-600 to-cyan-400" />

            <div className="mt-8 space-y-5 text-[15px] leading-8 text-slate-600 sm:text-base">
              <p>
                I&apos;m{" "}
                <strong className="font-bold text-slate-900">
                  Aminat Ariyo
                </strong>
                , a developing digital support and AI operations professional
                building practical skills across administrative support, data
                management, writing and artificial intelligence.
              </p>

              <p>
                I believe good work begins with understanding the task, paying
                attention to the details and delivering with consistency. My
                goal is to help people and businesses manage their work more
                effectively.
              </p>

              <p>
                This portfolio documents my learning journey, practical
                assignments, sample projects and professional growth.
              </p>
            </div>

            {/* Professional qualities */}
            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: "✓", title: "Organized", detail: "Structured work" },
                { icon: "◎", title: "Focused", detail: "Attention to detail" },
                { icon: "↗", title: "Ambitious", detail: "Continuous growth" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="premium-card rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                    {item.icon}
                  </span>

                  <h3 className="mt-3 text-sm font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30"
              >
                Explore My Work
                <span>↗</span>
              </a>

              <a
                href="#contact"
                className="text-sm font-bold text-slate-700 transition hover:text-blue-600"
              >
                Get in touch →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
