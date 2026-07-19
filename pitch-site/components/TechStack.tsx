const STACK = [
  "FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js 15", "React Native / Expo",
  "Kubernetes", "Terraform", "Docker", "Redis", "MongoDB",
  "FHIR R4B", "HL7 v2", "DICOM", "WebRTC",
];

export function TechStack() {
  return (
    <div className="flex flex-wrap gap-2.5">
      {STACK.map((t) => (
        <span
          key={t}
          className="font-mono text-xs text-ink/80 border border-line bg-panel px-3 py-1.5 rounded-md"
        >
          {t}
        </span>
      ))}
    </div>
  );
}
