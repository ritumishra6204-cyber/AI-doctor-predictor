export function CTAFooter() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-pulse mb-5">Next reading</p>
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight max-w-2xl mx-auto leading-tight">
          Ask for the deck. We&apos;ll send the test log too.
        </h2>
        <p className="mt-6 text-white/60 max-w-lg mx-auto">
          Full source, the phase-by-phase proof log, and a live walkthrough —
          available on request for funding and partnership conversations.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:founders@example.com"
            className="bg-warning text-ink font-display font-semibold px-6 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            Email the team
          </a>
          <a
            href="#proof"
            className="border border-white/20 text-white font-display font-semibold px-6 py-3.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            Re-read the proof log
          </a>
        </div>

        <p className="mt-16 font-mono text-xs text-white/30">
          AI Doctor Assistant — Clinical Decision Support Only. Final diagnosis, prescription,
          and treatment decisions remain the responsibility of the licensed healthcare professional.
        </p>
      </div>
    </footer>
  );
}
