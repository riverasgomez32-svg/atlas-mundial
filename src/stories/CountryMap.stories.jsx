import 'leaflet/dist/leaflet.css';
import { CountryMap } from '../organisms/CountryMap';

export default {
  title: 'Organisms/CountryMap',
  component: CountryMap,
};

export const CiudadDeMexico = {
  args: {
    latlng: [23, -102],
    name: 'México',
    capital: 'Ciudad de México',
  },
};