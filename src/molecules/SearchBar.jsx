import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';

export function SearchBar({ query, onQueryChange, onClear }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '240px' }}>
      <Input
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Buscar país por nombre o capital..."
        ariaLabel="Buscar país"
      />
      {query && (
        <Button variant="secondary" onClick={onClear}>
          Limpiar
        </Button>
      )}
    </div>
  );
}