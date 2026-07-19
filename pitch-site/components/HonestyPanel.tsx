const REAL = [
  "Auth, RBAC, appointments, prescriptions, drug safety — full flows, live database",
  "FHIR R4B — validated by the actual schema library, not hand-rolled JSON",
  "HL7 v2 messages — real segment format (ADT, ORU)",
  "DICOM files — genuinely valid, independently re-read to confirm",
  "WebRTC signaling + live chat — tested with two real simultaneous clients",
  "Backup & disaster recovery — an actual drill, not a runbook nobody ran",
];

const SIMULATED = [
  "Payment gateway (Stripe/Razorpay-shaped, real state machine, mocked call)",
  "SMS / WhatsApp / push notifications (real audit log, mocked delivery)",
  "Live PubMed search (curated offline corpus instead — documented why)",
  "Wearable OAuth (Apple Health / Google Fit / Fitbit contract, no device)",
  "Camera-dependent video calls (real WebRTC code, untested with hardware)",
  "Cloud deployment (Kubernetes/Terraform validated structurally, not applied to a live account)",
];

export function HonestyPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="border border-pulse/30 bg-pulse/5 rounded-xl2 p-6">
        <h3 className="font-display font-semibold text-ink mb-1">Actually real</h3>
        <p className="text-xs text-muted mb-5">Verified against a live system, not assumed correct</p>
        <ul className="space-y-3">
          {REAL.map((item) => (
            <li key={item} className="text-sm text-ink/90 flex gap-2">
              <span className="text-pulse shrink-0">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-line bg-panel rounded-xl2 p-6">
        <h3 className="font-display font-semibold text-ink mb-1">Honestly simulated</h3>
        <p className="text-xs text-muted mb-5">Real contracts and state machines; the external call is mocked</p>
        <ul className="space-y-3">
          {SIMULATED.map((item) => (
            <li key={item} className="text-sm text-muted flex gap-2">
              <span className="text-warning shrink-0">○</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
