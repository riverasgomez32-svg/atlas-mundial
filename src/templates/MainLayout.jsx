import { SkipLink } from '../atoms/SkipLink';
import { Navbar } from '../organisms/Navbar';
export function MainLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '1.5rem' }}>
        {children}
      </main>
    </div>
  );
}
