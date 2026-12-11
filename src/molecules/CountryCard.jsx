import { Link } from 'react-router-dom';
import { Badge } from '../atoms/Badge';
import { formatNumber } from '../utils/formatters';

export function CountryCard({ country }) {
  const capital = country.capital?.[0] || 'Sin capital';

  return (
    <Link
      to={`/pais/${country.cca3}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        transition: 'transform 0.2s ease, border-color 0.2s ease',
      }}
    >
      <img
        src={country.flags?.svg || country.flags?.png}
        alt={`Bandera de ${country.name.common}`}
        style={{ width: '100%', height: '160px', objectFit: 'cover' }}
        loading="lazy"
      />
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '1.05rem' }}>{country.name.common}</h3>
          <Badge label={country.region} />
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
          <strong>Capital:</strong> {capital}
        </p>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
          <strong>Población:</strong> {formatNumber(country.population)}
        </p>
      </div>
    </Link>
  );
}