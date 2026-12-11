export function Select({ value, onChange, options = [], ariaLabel = 'Selector' }) {
  return (
    <select className="select" value={value} onChange={onChange} aria-label={ariaLabel}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}