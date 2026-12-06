export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Section heading */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Get to know me
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Thoughtful work.
            <br />
            Meaningful results.
          </h2>
        </div>

        {/* About content */}
        <div className="space-y-5 text-lg leading-8 text-slate-600">
          <p>
            I&apos;m Aminat Ariyo, a developing digital support and AI
            operations professional building practical skills across
            administrative support, data management, writing and artificial
            intelligence.
          </p>

          <p>
            I believe good work begins with understanding the task, paying
            attention to the details and delivering with consistency. My goal is
            to help people and businesses manage their work more effectively.
          </p>

          <p>
            This portfolio documents my learning journey, practical assignments,
            sample projects and professional growth.
          </p>
        </div>
      </div>
    </section>
  );
}
