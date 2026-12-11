import { MainLayout } from '../templates/MainLayout';
import { CountryExplorer } from '../organisms/CountryExplorer';
import { useCountries } from '../hooks/useCountries';

export function HomePage() {
  const { countries, loading, error } = useCountries();

  return (
    <MainLayout>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Explora el Mundo</h1>
        <p style={{ color: 'var(--muted)' }}>
          Consulta datos demográficos, idiomas, monedas y ubicación geográfica de cada país.
        </p>
      </div>
      <CountryExplorer countries={countries} loading={loading} error={error} />
    </MainLayout>
  );
}