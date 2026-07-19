import { ReactNode } from "react";

/**
 * Wraps a content section with a labeled tick on the vitals spine — the
 * page's signature element, a continuous monitor trace running down the
 * left margin. Each section is a "reading" on the same monitor, echoing
 * the product's own patient-monitoring subject matter instead of a
 * generic numbered step.
 */
export function VitalsSection({
  id,
  label,
  title,
  children,
  dark = false,
}: {
  id?: string;
  label: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <section id={id} className={`relative ${dark ? "bg-ink text-white" : "bg-canvas text-ink"}`}>
      <div className="vitals-spine hidden md:block" style={{ left: "calc(50% - 640px + 24px)" }} />
      <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
        <div className="flex items-center gap-3 mb-4">
          <span className="vitals-tick" />
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-pulse">{label}</span>
        </div>
        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-10 max-w-2xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
