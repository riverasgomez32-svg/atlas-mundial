export function StatItem({ label, value }) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '0.85rem 1rem',
      }}
    >
      <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--muted)' }}>{label}</span>
      <strong style={{ fontSize: '1rem' }}>{value}</strong>
    </div>
  );
}