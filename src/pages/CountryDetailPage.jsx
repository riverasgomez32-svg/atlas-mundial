import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { MainLayout } from '../templates/MainLayout';
import { CountryMap } from '../organisms/CountryMap';
import { StatItem } from '../molecules/StatItem';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Spinner } from '../atoms/Spinner';
import { FALLBACK_COUNTRIES } from '../hooks/useCountries';
import { formatNumber, formatCurrencies, formatLanguages } from '../utils/formatters';

export function CountryDetailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchCountry() {
      try {
        setLoading(true);
        const { data } = await axios.get(`https://restcountries.com/v3.1/alpha/${code}`);
        if (active) {
          setCountry(Array.isArray(data) ? data[0] : data);
          setError(null);
        }
      } catch {
        const localMatch = FALLBACK_COUNTRIES.find(
          (c) => c.cca3 === code?.toUpperCase()
        );
        if (active) {
          if (localMatch) {
            setCountry(localMatch);
            setError(null);
          } else {
            setError('País no encontrado.');
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (code) fetchCountry();
    return () => {
      active = false;
    };
  }, [code]);

  if (loading) {
    return (
      <MainLayout>
        <Spinner text="Cargando ficha del país..." />
      </MainLayout>
    );
  }

  if (error || !country) {
    return (
      <MainLayout>
        <p style={{ marginBottom: '1rem' }}>{error || 'País no encontrado.'}</p>
        <Button onClick={() => navigate('/')}>Volver al inicio</Button>
      </MainLayout>
    );
  }

  const capital = country.capital?.[0] || 'N/D';

  return (
    <MainLayout>
      <div style={{ marginBottom: '1.25rem' }}>
        <Button variant="secondary" onClick={() => navigate('/')}>
          ← Volver al catálogo
        </Button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
          marginBottom: '2rem',
        }}
      >
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`Bandera de ${country.name.common}`}
          style={{
            width: '100%',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '2rem' }}>{country.name.common}</h1>
            <Badge label={country.region} />
          </div>
          <p style={{ color: 'var(--muted)' }}>
            Nombre oficial: <strong>{country.name.official}</strong>
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.75rem',
            }}
          >
            <StatItem label="Capital" value={capital} />
            <StatItem label="Subregión" value={country.subregion || 'N/D'} />
            <StatItem label="Población" value={formatNumber(country.population)} />
            <StatItem label="Superficie" value={`${formatNumber(country.area)} km²`} />
            <StatItem label="Idiomas" value={formatLanguages(country.languages)} />
            <StatItem label="Monedas" value={formatCurrencies(country.currencies)} />
          </div>

          {country.borders?.length > 0 && (
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                Países fronterizos:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {country.borders.map((borderCode) => (
                  <Link key={borderCode} to={`/pais/${borderCode}`}>
                    <Badge label={borderCode} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Ubicación geográfica</h2>
      <CountryMap latlng={country.latlng} name={country.name.common} capital={capital} />
    </MainLayout>
  );
}