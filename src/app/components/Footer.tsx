const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[110px]" />

      <div className="section-container relative z-10">
        {/* Main footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 text-lg font-black text-white shadow-lg shadow-blue-500/20">
                AA
              </span>

              <span className="text-2xl font-black tracking-tight">
                AMINAT<span className="text-blue-400">.</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-8 text-slate-400">
              Remote Digital Support & AI Operations Professional. Passionate
              about organized work, digital solutions, continuous learning and
              creating meaningful results.
            </p>

            <a
              href="mailto:aminatariyo.digital@gmail.com"
              className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-blue-300 transition duration-300 hover:gap-5 hover:text-white"
            >
              aminatariyo.digital@gmail.com
              <span>↗</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-white">
              Explore
            </h3>

            <ul className="mt-7 space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition duration-300 hover:translate-x-1 hover:text-blue-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 opacity-0 transition group-hover:opacity-100" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Professional focus */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-white">
              What I Do
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-slate-400">
              <li>Virtual Assistance</li>
              <li>Data Entry & Organization</li>
              <li>YouTube & Content Writing</li>
              <li>AI Data Annotation</li>
              <li>AI Data Evaluation</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-slate-500">
            © {new Date().getFullYear()} Aminat Ariyo. All rights reserved.
          </p>

          <p className="text-xs font-medium text-slate-500">
            Built with purpose. Designed for progress.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white sm:self-auto"
          >
            Back to top
            <span className="text-blue-400">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
