import { MemoryRouter } from 'react-router-dom';
import { CountryExplorer } from '../organisms/CountryExplorer';

const MOCK_COUNTRIES = [
  {
    cca3: 'MEX',
    name: { common: 'México' },
    region: 'Americas',
    capital: ['Ciudad de México'],
    population: 128932753,
    flags: { svg: 'https://flagcdn.com/mx.svg' },
  },
  {
    cca3: 'JPN',
    name: { common: 'Japón' },
    region: 'Asia',
    capital: ['Tokio'],
    population: 125836021,
    flags: { svg: 'https://flagcdn.com/jp.svg' },
  },
  {
    cca3: 'DEU',
    name: { common: 'Alemania' },
    region: 'Europe',
    capital: ['Berlín'],
    population: 83240525,
    flags: { svg: 'https://flagcdn.com/de.svg' },
  },
];

export default {
  title: 'Organisms/CountryExplorer',
  component: CountryExplorer,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export const ConDatos = {
  args: {
    countries: MOCK_COUNTRIES,
    loading: false,
    error: null,
  },
};

export const Cargando = {
  args: {
    countries: [],
    loading: true,
    error: null,
  },
};