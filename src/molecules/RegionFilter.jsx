import { Select } from '../atoms/Select';

const REGIONS = [
  { value: 'ALL', label: 'Todas las regiones' },
  { value: 'Africa', label: 'África' },
  { value: 'Americas', label: 'América' },
  { value: 'Asia', label: 'Asia' },
  { value: 'Europe', label: 'Europa' },
  { value: 'Oceania', label: 'Oceanía' },
];

export function RegionFilter({ region, onRegionChange }) {
  return (
    <div style={{ minWidth: '200px' }}>
      <Select
        value={region}
        onChange={(e) => onRegionChange(e.target.value)}
        options={REGIONS}
        ariaLabel="Filtrar por región"
      />
    </div>
  );
}