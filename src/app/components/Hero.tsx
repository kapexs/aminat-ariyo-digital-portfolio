import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#f8faff]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-300/20 blur-[110px]" />
        <div className="absolute -right-40 top-10 h-125 w-125 rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-200/20 blur-[100px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#64748b0a_1px,transparent_1px),linear-gradient(to_bottom,#64748b0a_1px,transparent_1px)] bg-size-[60px_60px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-36">
        {/* LEFT: Introduction */}
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-200/70 bg-white/80 px-5 py-3 shadow-lg shadow-blue-900/5 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
            </span>

            <span className="text-sm font-semibold tracking-wide text-blue-700">
              Digital Support & AI Operations
            </span>
          </div>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-blue-700 sm:text-sm">
            Hello, I&apos;m
          </p>

          <h1 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-[-0.06em] text-slate-950 min-[420px]:text-6xl sm:text-7xl lg:text-8xl">
            Aminat
            <br />
            <span className="relative inline-block bg-linear-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Ariyo.
              <span className="absolute -bottom-2 left-1 h-1.5 w-2/3 rounded-full bg-linear-to-r from-blue-600 to-cyan-400 opacity-70" />
            </span>
          </h1>

          <h2 className="mt-10 max-w-xl text-xl font-bold leading-snug tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
            Helping businesses work smarter through{" "}
            <span className="text-blue-600">digital support</span> and AI.
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            A developing digital professional focused on virtual assistance,
            data management, creative writing and AI data operations. Bringing
            organization, curiosity and attention to detail to every task.
          </p>

          {/* Action buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#portfolio"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-xl shadow-blue-600/25 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 active:translate-y-0"
            >
              <span className="absolute inset-0 translate-x-[-110%] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[110%]" />

              <span className="relative">Explore My Work</span>
              <span className="relative text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white/70 px-8 py-4 font-bold text-slate-800 shadow-sm backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-white hover:text-blue-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Get in Touch
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Professional qualities */}
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-slate-200/80 pt-7 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-2 transition-colors hover:text-blue-600">
              <span className="text-blue-600">✦</span>
              Organized
            </span>

            <span className="flex items-center gap-2 transition-colors hover:text-blue-600">
              <span className="text-blue-600">✦</span>
              Detail-oriented
            </span>

            <span className="flex items-center gap-2 transition-colors hover:text-blue-600">
              <span className="text-blue-600">✦</span>
              Growth-minded
            </span>
          </div>
        </div>

        {/* RIGHT: Aminat's Profile Showcase */}
        <div className="relative mx-auto w-full max-w-lg">
          {/* Background glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-[3rem] bg-linear-to-br from-blue-400/20 via-indigo-300/10 to-cyan-300/20 blur-3xl"
          />

          {/* Decorative circles */}
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-blue-300/40 transition-transform duration-700 hover:rotate-45"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full border border-indigo-300/40"
          />

          {/* Main profile card */}
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 p-3 shadow-[0_30px_100px_-30px_rgba(37,99,235,0.25)] backdrop-blur-2xl transition duration-700 hover:-translate-y-2 hover:shadow-[0_40px_100px_-25px_rgba(37,99,235,0.35)]">
            <div className="relative aspect-4/5 overflow-hidden rounded-4xl bg-blue-50">
              <Image
                src="/images/aminat-ariyo.jpg"
                alt="Aminat Ariyo - Digital Support and AI Operations Professional"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-top transition-transform duration-1000 group-hover:scale-105 motion-reduce:transition-none"
              />

              {/* Bottom image gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Image identification */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />

                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">
                    Digital Portfolio
                  </span>
                </div>

                <h3 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  Aminat Ariyo
                </h3>

                <p className="mt-2 text-sm font-medium tracking-wide text-blue-100 sm:text-base">
                  Digital Professional
                </p>

                <div className="mt-5 h-1 w-14 rounded-full bg-linear-to-r from-blue-400 to-cyan-300" />
              </div>

              {/* Subtle image border */}
              <div className="pointer-events-none absolute inset-0 rounded-4xl ring-1 ring-inset ring-white/30" />
            </div>
          </div>

          {/* Floating professional focus card */}
          <div className="absolute -bottom-7 right-0 rounded-2xl border border-white/80 bg-white/90 px-4 py-4 shadow-2xl shadow-slate-900/10 backdrop-blur-xl transition duration-500 hover:-translate-y-2 sm:-right-8 sm:px-6">
            <p className="text-xs font-medium text-slate-500">
              Professional focus
            </p>

            <p className="mt-1.5 flex items-center gap-2 font-extrabold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Digital + AI
            </p>
          </div>

          {/* Floating work approach card */}
          <div className="absolute -left-2 top-12 rounded-2xl border border-white/80 bg-white/90 px-3 py-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl transition duration-500 hover:-translate-y-2 sm:-left-10 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                ✦
              </div>

              <div>
                <p className="text-xs text-slate-500">Work approach</p>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  Organized & Focused
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
