import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CountryDetailPage } from './pages/CountryDetailPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pais/:code" element={<CountryDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}