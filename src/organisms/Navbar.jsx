import { Link } from 'react-router-dom';
import { Badge } from '../atoms/Badge';

export function Navbar() {
  return (
    <header
      style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 1.5rem',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent)' }}>
          Atlas Mundial
        </Link>
        <Badge label="Atomic Design + Storybook" />
      </div>
    </header>
  );
}