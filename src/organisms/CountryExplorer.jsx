import { useState, useMemo } from 'react';
import { SearchBar } from '../molecules/SearchBar';
import { RegionFilter } from '../molecules/RegionFilter';
import { CountryCard } from '../molecules/CountryCard';
import { Button } from '../atoms/Button';
import { Spinner } from '../atoms/Spinner';

const PAGE_SIZE = 12;

export function CountryExplorer({ countries = [], loading = false, error = null }) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter((c) => {
      const matchesRegion = region === 'ALL' || c.region === region;
      const nameMatch = c.name.common.toLowerCase().includes(q);
      const capitalMatch = (c.capital?.[0] || '').toLowerCase().includes(q);
      return matchesRegion && (nameMatch || capitalMatch);
    });
  }, [countries, query, region]);

  const handleQueryChange = (val) => {
    setQuery(val);
    setVisibleCount(PAGE_SIZE);
  };

  const handleRegionChange = (val) => {
    setRegion(val);
    setVisibleCount(PAGE_SIZE);
  };

  if (loading) return <Spinner text="Cargando países del mundo..." />;
  if (error) {
    return (
      <div role="alert" style={{ textAlign: 'center', padding: '2rem', color: 'var(--danger)' }}>
        <p>{error}</p>
      </div>
    );
  }

  const visibleCountries = filtered.slice(0, visibleCount);
  const liveMessage =
    filtered.length === 0
      ? 'No se encontraron países con esos criterios.'
      : 'Mostrando ' + visibleCountries.length + ' de ' + filtered.length + ' países.';

  return (
    <section aria-label="Explorador de países" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <SearchBar
          query={query}
          onQueryChange={handleQueryChange}
          onClear={() => handleQueryChange('')}
        />
        <RegionFilter region={region} onRegionChange={handleRegionChange} />
      </div>
      <div role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
        Mostrando <strong>{visibleCountries.length}</strong> de <strong>{filtered.length}</strong> países
      </p>
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--muted)' }}>
          No se encontraron países con esos criterios.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {visibleCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
      {visibleCount < filtered.length && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem' }}>
          <Button variant="secondary" onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}>
            Cargar más países
          </Button>
        </div>
      )}
    </section>
  );
}
