type Props = {
  title: string;
  value: string | number;
  hint?: string;
};

export function StatCard({ title, value, hint }: Props) {
  return (
    <div className="card">
      <div className="muted" style={{ marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700 }}>{value}</div>
      {hint ? (
        <div className="badge" style={{ marginTop: 8 }}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}
