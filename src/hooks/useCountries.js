import { useState, useEffect } from 'react';
import axios from 'axios';

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export const FALLBACK_COUNTRIES = [
  {
    cca3: 'MEX',
    name: { common: 'México', official: 'Estados Unidos Mexicanos' },
    region: 'Americas',
    subregion: 'North America',
    capital: ['Ciudad de México'],
    population: 128932753,
    area: 1964375,
    latlng: [23, -102],
    borders: ['BLZ', 'GTM', 'USA'],
    languages: { spa: 'Español' },
    currencies: { MXN: { name: 'Peso mexicano', symbol: '$' } },
    flags: { svg: 'https://flagcdn.com/mx.svg', png: 'https://flagcdn.com/w320/mx.png' },
  },
  {
    cca3: 'USA',
    name: { common: 'Estados Unidos', official: 'United States of America' },
    region: 'Americas',
    subregion: 'North America',
    capital: ['Washington D. C.'],
    population: 331893745,
    area: 9372610,
    latlng: [38, -97],
    borders: ['CAN', 'MEX'],
    languages: { eng: 'Inglés' },
    currencies: { USD: { name: 'Dólar estadounidense', symbol: '$' } },
    flags: { svg: 'https://flagcdn.com/us.svg', png: 'https://flagcdn.com/w320/us.png' },
  },
  {
    cca3: 'JPN',
    name: { common: 'Japón', official: 'Japan' },
    region: 'Asia',
    subregion: 'Eastern Asia',
    capital: ['Tokio'],
    population: 125836021,
    area: 377930,
    latlng: [36, 138],
    borders: [],
    languages: { jpn: 'Japonés' },
    currencies: { JPY: { name: 'Yen japonés', symbol: '¥' } },
    flags: { svg: 'https://flagcdn.com/jp.svg', png: 'https://flagcdn.com/w320/jp.png' },
  },
  {
    cca3: 'DEU',
    name: { common: 'Alemania', official: 'Federal Republic of Germany' },
    region: 'Europe',
    subregion: 'Western Europe',
    capital: ['Berlín'],
    population: 83240525,
    area: 357114,
    latlng: [51, 9],
    borders: ['AUT', 'BEL', 'CZE', 'DNK', 'FRA', 'LUX', 'NLD', 'POL', 'CHE'],
    languages: { deu: 'Alemán' },
    currencies: { EUR: { name: 'Euro', symbol: '€' } },
    flags: { svg: 'https://flagcdn.com/de.svg', png: 'https://flagcdn.com/w320/de.png' },
  },
  {
    cca3: 'EGY',
    name: { common: 'Egipto', official: 'Arab Republic of Egypt' },
    region: 'Africa',
    subregion: 'Northern Africa',
    capital: ['El Cairo'],
    population: 102334403,
    area: 1002450,
    latlng: [27, 30],
    borders: ['ISR', 'LBY', 'PSE', 'SDN'],
    languages: { ara: 'Árabe' },
    currencies: { EGP: { name: 'Libra egipcia', symbol: '£' } },
    flags: { svg: 'https://flagcdn.com/eg.svg', png: 'https://flagcdn.com/w320/eg.png' },
  },
  {
    cca3: 'AUS',
    name: { common: 'Australia', official: 'Commonwealth of Australia' },
    region: 'Oceania',
    subregion: 'Australia and New Zealand',
    capital: ['Canberra'],
    population: 25687041,
    area: 7692024,
    latlng: [-27, 133],
    borders: [],
    languages: { eng: 'Inglés' },
    currencies: { AUD: { name: 'Dólar australiano', symbol: '$' } },
    flags: { svg: 'https://flagcdn.com/au.svg', png: 'https://flagcdn.com/w320/au.png' },
  },
];

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchCountries() {
      try {
        setLoading(true);
        const responses = await Promise.all(
          REGIONS.map((region) =>
            axios.get(`https://restcountries.com/v3.1/region/${region}`)
          )
        );

        if (active) {
          const merged = responses.flatMap((res) => res.data || []);
          const unique = Array.from(
            new Map(merged.map((item) => [item.cca3, item])).values()
          ).sort((a, b) => a.name.common.localeCompare(b.name.common, 'es'));

          setCountries(unique.length > 0 ? unique : FALLBACK_COUNTRIES);
          setError(null);
        }
      } catch {
        if (active) {
          setCountries(FALLBACK_COUNTRIES);
          setError(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchCountries();
    return () => {
      active = false;
    };
  }, []);

  return { countries, loading, error };
}