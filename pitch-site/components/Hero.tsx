export function Hero() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 pt-28 pb-24 md:pt-36 md:pb-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-pulse mb-6">
          AI Doctor Assistant — Clinical Copilot Platform
        </p>

        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.05] tracking-tight max-w-3xl">
          Built. Tested.
          <br />
          <span className="text-pulse">Proven.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg text-white/70 leading-relaxed">
          Most healthcare AI decks show mockups. This one shows a 10-phase, 7-app
          platform — backend, three web portals, two mobile apps, and a deployment
          pipeline — with every claim backed by a real test run against a live
          database, not a slide.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="bg-warning text-ink font-display font-semibold px-6 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            Request the data room
          </a>
          <a
            href="#proof"
            className="border border-white/20 text-white font-display font-semibold px-6 py-3.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            See the proof log ↓
          </a>
        </div>

        <svg
          className="hero-trace mt-16 w-full max-w-2xl"
          viewBox="0 0 700 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,30 L260,30 L280,8 L305,52 L325,30 L700,30" />
        </svg>
      </div>
    </section>
  );
}
