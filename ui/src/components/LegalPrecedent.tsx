interface Props {
  data: Record<string, any>;
}

function Section({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="p-3 rounded-lg glass-subtle">
      <p className="text-[11px] text-ink-500 uppercase tracking-wider font-medium mb-1">
        {label}
      </p>
      <p className="text-sm text-ink-200 leading-relaxed">{value}</p>
    </div>
  );
}

export default function LegalPrecedent({ data }: Props) {
  return (
    <div className="space-y-4">
      {data.summary && (
        <p className="text-sm text-ink-300 leading-relaxed border-l-2 border-accent-400 pl-3">
          {data.summary}
        </p>
      )}
      <div className="space-y-2">
        <Section label="Key Rulings" value={data.key_rulings} />
        <Section label="Industry Precedent" value={data.industry_precedent} />
        <Section label="Appellate Decisions" value={data.appellate_decisions} />
        <Section label="Regulatory Decisions" value={data.regulatory_decisions} />
        <Section label="Legal Theories & Doctrines" value={data.legal_theories} />
      </div>
    </div>
  );
}
