import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { MainLayout } from '../templates/MainLayout';
import { CountryExplorer } from '../organisms/CountryExplorer';
import { useCountries } from '../hooks/useCountries';

const SITE_URL = 'https://atlas-mundial.vercel.app';

export function HomePage() {
  const { countries, loading, error } = useCountries();
  const titleRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => titleRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MainLayout>
      <Helmet>
        <title>Atlas Mundial — Explora Países, Capitales y Mapas</title>
        <meta
          name="description"
          content="Consulta datos demográficos, idiomas, monedas y ubicación geográfica de países de todo el mundo."
        />
        <link rel="canonical" href={SITE_URL + '/'} />
        <meta property="og:title" content="Atlas Mundial — Explora el Mundo" />
        <meta
          property="og:description"
          content="Consulta población, capitales, monedas, idiomas y mapas interactivos."
        />
        <meta property="og:image" content={SITE_URL + '/og-image.jpg'} />
        <meta property="og:url" content={SITE_URL + '/'} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 ref={titleRef} tabIndex={-1} style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>
          Explora el Mundo
        </h1>
        <p style={{ color: 'var(--muted)' }}>
          Consulta datos demográficos, idiomas, monedas y ubicación geográfica de cada país.
        </p>
      </div>
      <CountryExplorer countries={countries} loading={loading} error={error} />
    </MainLayout>
  );
}
