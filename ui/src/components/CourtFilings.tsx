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

export default function CourtFilings({ data }: Props) {
  return (
    <div className="space-y-4">
      {data.summary && (
        <p className="text-sm text-ink-300 leading-relaxed border-l-2 border-accent-400 pl-3">
          {data.summary}
        </p>
      )}
      <div className="space-y-2">
        <Section label="Federal Court Filings" value={data.federal_filings} />
        <Section label="State Court Filings" value={data.state_filings} />
        <Section label="Class Actions & MDL" value={data.class_actions_mdl} />
        <Section label="Bankruptcy Filings" value={data.bankruptcy_filings} />
        <Section label="Notable Motions & Orders" value={data.notable_motions} />
      </div>
    </div>
  );
}
