export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32"
    >
      {/* Introduction */}
      <div>
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Digital Support & AI Operations
        </div>

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
          Hello, I&apos;m
        </p>

        <h1 className="max-w-2xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          Aminat
          <br />
          <span className="text-blue-600">Ariyo.</span>
        </h1>

        <h2 className="mt-7 max-w-xl text-2xl font-semibold leading-snug text-slate-700 sm:text-3xl">
          Helping businesses work smarter through digital support and AI.
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
          A developing digital professional focused on virtual assistance, data
          management, creative writing and AI data operations. Bringing
          organization, curiosity and attention to detail to every task.
        </p>

        {/* Action buttons */}
        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#portfolio"
            className="rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore My Work ↗
          </a>

          <a
            href="#contact"
            className="rounded-full border border-slate-300 px-7 py-4 font-semibold transition hover:border-blue-600 hover:text-blue-600"
          >
            Get in Touch
          </a>
        </div>

        {/* Professional qualities */}
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-500">
          <span>✦ Organized</span>
          <span>✦ Detail-oriented</span>
          <span>✦ Growth-minded</span>
        </div>
      </div>

      {/* Profile placeholder */}
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-200/60 blur-2xl" />

        <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-amber-100 blur-2xl" />

        <div className="relative flex aspect-4/5 items-center justify-center overflow-hidden rounded-4xl border border-slate-200 bg-[#e9edf5] shadow-xl">
          <div className="text-center">
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-white text-5xl font-bold text-blue-600 shadow-lg">
              AA
            </div>

            <p className="mt-7 text-xl font-semibold">Aminat Ariyo</p>

            <p className="mt-2 text-sm text-slate-500">Digital Portfolio</p>

            <p className="mt-6 text-xs text-slate-400">
              Professional photo coming soon
            </p>
          </div>
        </div>

        <div className="absolute -bottom-6 -right-4 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-lg">
          <p className="text-xs text-slate-500">Professional focus</p>

          <p className="mt-1 font-bold text-blue-700">Digital + AI</p>
        </div>
      </div>
    </section>
  );
}
