export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#faf9f6]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div>
          <a href="#home" className="text-lg font-bold tracking-tight">
            AMINAT<span className="text-blue-600">.</span>
          </a>

          <p className="mt-2 text-sm text-slate-500">
            Remote Digital Support & AI Operations Professional.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-500">
          <a href="#about" className="transition hover:text-blue-600">
            About
          </a>

          <a href="#services" className="transition hover:text-blue-600">
            Services
          </a>

          <a href="#portfolio" className="transition hover:text-blue-600">
            Portfolio
          </a>

          <a href="#contact" className="transition hover:text-blue-600">
            Contact
          </a>
        </div>

        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Aminat Ariyo.
        </p>
      </div>
    </footer>
  );
}
