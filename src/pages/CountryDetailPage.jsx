import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';
import { MainLayout } from '../templates/MainLayout';
import { CountryMap } from '../organisms/CountryMap';
import { StatItem } from '../molecules/StatItem';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Spinner } from '../atoms/Spinner';
import { FALLBACK_COUNTRIES } from '../hooks/useCountries';
import { formatNumber, formatCurrencies, formatLanguages } from '../utils/formatters';

const SITE_URL = 'https://atlas-mundial.vercel.app';

export function CountryDetailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const titleRef = useRef(null);
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function fetchCountry() {
      try {
        setLoading(true);
        const { data } = await axios.get('https://restcountries.com/v3.1/alpha/' + code);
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

  useEffect(() => {
    if (!loading && country) {
      const timer = setTimeout(() => titleRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [loading, country]);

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
  const pageTitle = country.name.common + ' - Atlas Mundial';
  const pageDesc =
    'Información sobre ' +
    country.name.common +
    ': capital ' +
    capital +
    ', población ' +
    formatNumber(country.population) +
    '.';
  const pageUrl = SITE_URL + '/pais/' + country.cca3;
  const flagImg = country.flags?.png || country.flags?.svg;

  return (
    <MainLayout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={flagImg} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:image" content={flagImg} />
      </Helmet>
      <div style={{ marginBottom: '1.25rem' }}>
        <Button variant="secondary" onClick={() => navigate('/')}>
          ← Volver al catálogo
        </Button>
      </div>
      <article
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
          alt={'Bandera de ' + country.name.common}
          width={600}
          height={360}
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h1 ref={titleRef} tabIndex={-1} style={{ fontSize: '2rem' }}>
              {country.name.common}
            </h1>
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
            <StatItem label="Superficie" value={formatNumber(country.area) + ' km²'} />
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
                  <Link key={borderCode} to={'/pais/' + borderCode}>
                    <Badge label={borderCode} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
      <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Ubicación geográfica</h2>
      <CountryMap latlng={country.latlng} name={country.name.common} capital={capital} />
    </MainLayout>
  );
}
