export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-6 py-24 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-4xl bg-slate-950 px-8 py-14 text-white shadow-2xl shadow-blue-950/15 sm:px-12 lg:px-20 lg:py-20">
          {/* Background effects */}
          <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-600/30 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-[110px]" />

          <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
            <div className="grid-background h-full w-full" />
          </div>

          <div className="relative z-10">
            {/* Heading */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Get in touch
              </div>

              <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Have a project
                <br />
                or opportunity?
                <br />
                <span className="bg-linear-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  Let&apos;s talk.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                I&apos;m open to remote opportunities, professional connections
                and meaningful projects where I can contribute, learn and grow.
                I&apos;d love to hear from you.
              </p>

              {/* Email CTA */}
              <a
                href="mailto:aminatariyo.digital@gmail.com?subject=Professional%20Enquiry"
                className="group mt-9 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-slate-950 shadow-xl shadow-blue-950/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-blue-500/20"
              >
                Start a Conversation
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-lg text-white transition duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>

            {/* Contact information */}
            <div className="mt-16 grid gap-5 border-t border-white/15 pt-10 md:grid-cols-2">
              {/* Email card */}
              <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:border-blue-400/40 hover:bg-white/9">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-2xl text-blue-300">
                    ✉
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email address
                    </p>

                    <a
                      href="mailto:aminatariyo.digital@gmail.com"
                      className="mt-2 block break-all text-base font-bold text-white transition hover:text-blue-300 sm:text-lg"
                    >
                      aminatariyo.digital@gmail.com
                    </a>

                    <p className="mt-2 text-xs text-slate-400">
                      For enquiries and opportunities
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional availability card */}
              <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:border-cyan-400/40 hover:bg-white/9">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-2xl text-cyan-300">
                    ✦
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Professional interests
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      Remote Opportunities
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      Administrative support, digital operations, content
                      writing and AI-related work.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Closing message */}
            <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
              <p className="text-sm font-medium text-slate-400">
                Good connections begin with a conversation.
              </p>

              <a
                href="#home"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-300 transition hover:text-white"
              >
                Back to top
                <span>↑</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
