import { Navbar } from '../organisms/Navbar';

export function MainLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '1.5rem' }}>
        {children}
      </main>
    </div>
  );
}