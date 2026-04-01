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

export default function ClaimsHistory({ data }: Props) {
  return (
    <div className="space-y-4">
      {data.summary && (
        <p className="text-sm text-ink-300 leading-relaxed border-l-2 border-accent-400 pl-3">
          {data.summary}
        </p>
      )}
      <div className="space-y-2">
        <Section label="Litigation Cases" value={data.litigation_cases} />
        <Section label="Settlements & Judgments" value={data.settlements} />
        <Section label="Regulatory Actions" value={data.regulatory_actions} />
        <Section label="Court Filings" value={data.court_filings} />
      </div>
    </div>
  );
}
