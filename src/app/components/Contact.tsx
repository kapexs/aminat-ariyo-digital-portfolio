export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="overflow-hidden rounded-4x1 bg-[#17243a] px-8 py-14 text-white sm:px-14 lg:px-20 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
            Get in touch
          </p>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s work together.
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-slate-300">
            I&apos;m open to remote opportunities, professional connections and
            projects where I can contribute, learn and grow.
          </p>

          <a
            href="mailto:aminatariyo.digital@gmail.com"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#17243a] transition hover:bg-blue-100"
          >
            Send me an email
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-14 border-t border-white/15 pt-7">
          <p className="text-sm text-slate-400">Professional enquiries</p>

          <a
            href="mailto:aminatariyo.digital@gmail.com"
            className="mt-2 inline-block text-base font-medium text-white transition hover:text-blue-300"
          >
            aminatariyo.digital@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
