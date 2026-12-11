export function Spinner({ text = 'Cargando datos...' }) {
  return (
    <div className="spinner-wrap" role="status">
      <div className="spinner" />
      <span>{text}</span>
    </div>
  );
}