export function Input({
  value,
  onChange,
  placeholder = 'Escribe aquí...',
  type = 'text',
  ariaLabel = 'Campo de texto',
}) {
  return (
    <input
      type={type}
      className="input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-label={ariaLabel}
    />
  );
}