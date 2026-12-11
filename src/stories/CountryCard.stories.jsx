import { MemoryRouter } from 'react-router-dom';
import { CountryCard } from '../molecules/CountryCard';

export default {
  title: 'Molecules/CountryCard',
  component: CountryCard,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ maxWidth: '300px' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export const Mexico = {
  args: {
    country: {
      cca3: 'MEX',
      name: { common: 'México', official: 'Estados Unidos Mexicanos' },
      region: 'Americas',
      capital: ['Ciudad de México'],
      population: 128932753,
      flags: { svg: 'https://flagcdn.com/mx.svg' },
    },
  },
};