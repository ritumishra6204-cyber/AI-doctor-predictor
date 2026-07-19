const STATS = [
  { value: "10", label: "Phases shipped", detail: "Foundation through cloud deployment" },
  { value: "7", label: "Deployable apps", detail: "1 backend, 3 web portals, 2 mobile apps" },
  { value: "93", label: "API endpoints", detail: "Loaded and route-checked on every build" },
  { value: "1", label: "Full DR drill", detail: "Backup → drop the database → restore → verified" },
];

const PROOF_LOG = [
  "Registered a doctor + patient, booked an appointment, signed a clinical note — verified against live Postgres",
  "AI Scribe drafted a SOAP note from a transcript; doctor edited and signed it; signed notes confirmed immutable",
  "Drug Safety Engine correctly flagged the known warfarin + aspirin interaction before a doctor could approve it",
  "Real WebRTC signaling tested with two simultaneous clients — offer/answer/ICE relay and live chat all confirmed",
  "A DICOM file was generated, downloaded, and independently re-read with pydicom — every tag verified",
  "A FHIR $everything Bundle was built and schema-validated — 6 correctly-typed resources for one patient",
  "Full disaster-recovery cycle actually run: backup taken, database dropped, restored, all data verified byte-for-byte",
];

export function ProofStats() {
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
        {STATS.map((s) => (
          <div key={s.label} className="border border-line rounded-xl2 bg-panel p-5">
            <div className="font-mono font-semibold text-4xl text-accent tabular">{s.value}</div>
            <div className="font-display font-semibold text-sm mt-2 text-ink">{s.label}</div>
            <div className="text-xs text-muted mt-1 leading-snug">{s.detail}</div>
          </div>
        ))}
      </div>

      <div className="border border-line rounded-xl2 bg-panel p-6 md:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted mb-5">Proof log — a sample, not the whole thing</p>
        <ul className="space-y-4">
          {PROOF_LOG.map((entry, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed">
              <span className="text-pulse font-mono shrink-0">✓</span>
              <span className="text-ink/90">{entry}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
