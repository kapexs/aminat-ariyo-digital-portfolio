export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#faf9f6]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* Brand */}
        <a href="#home" className="text-xl font-bold tracking-tight">
          AMINAT<span className="text-blue-600">.</span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#about" className="transition hover:text-blue-600">
            About
          </a>

          <a href="#services" className="transition hover:text-blue-600">
            Services
          </a>

          <a href="#portfolio" className="transition hover:text-blue-600">
            Portfolio
          </a>

          <a href="#skills" className="transition hover:text-blue-600">
            Skills
          </a>
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          className="rounded-full bg-[#17243a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Let`s Connect <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
