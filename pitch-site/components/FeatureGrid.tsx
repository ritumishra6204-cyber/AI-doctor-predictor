const PHASES = [
  { n: "01", title: "Foundation", items: ["JWT + MFA auth", "RBAC across 7 roles", "Multi-tenant schema"] },
  { n: "02", title: "Doctor Web Platform", items: ["AI Medical Scribe", "Prescription Assistant", "Drug Safety Engine"] },
  { n: "03", title: "Patient Mobile App", items: ["AI Health Assistant", "Health tracking", "Emergency Medical ID"] },
  { n: "04", title: "Doctor Mobile App", items: ["Real-time dashboard", "Patient chart", "Mobile Scribe + Rx"] },
  { n: "05", title: "Hospital Admin Portal", items: ["Staff & departments", "Pharmacy inventory", "Audit log"] },
  { n: "06", title: "Super Admin Portal", items: ["Hospital onboarding", "Platform analytics", "AI model management"] },
  { n: "07", title: "Telemedicine", items: ["Real WebRTC video", "Live chat", "Screen sharing"] },
  { n: "08", title: "Advanced AI", items: ["Radiology AI", "6 explainable risk models", "Literature search"] },
  { n: "09", title: "Integrations", items: ["FHIR R4B + HL7 v2", "Valid DICOM export", "Payments & notifications"] },
  { n: "10", title: "Cloud & DevOps", items: ["Kubernetes, multi-cloud", "Terraform (AWS)", "CI/CD + real DR drill"] },
];

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {PHASES.map((p) => (
        <div key={p.n} className="border border-line rounded-xl2 bg-panel p-5">
          <div className="font-mono text-xs text-muted mb-2">{p.n}</div>
          <h3 className="font-display font-semibold text-ink mb-3">{p.title}</h3>
          <ul className="space-y-1.5">
            {p.items.map((item) => (
              <li key={item} className="text-sm text-muted flex gap-2">
                <span className="text-accent">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
