import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();

  return (
    <nav className="navbar" style={styles.navbar}>
      <h2 className="logo" style={styles.logo}>
        <span className="text-gradient">NutriSnap</span>
      </h2>

      <div className="nav-links" style={styles.links}>
        <a style={styles.link}>Features</a>
        <a style={styles.link}>How it Works</a>
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button 
          onClick={toggleTheme} 
          style={styles.themeToggle}
          title="Toggle Dark Mode"
        >
          {dark ? '☀️' : '🌙'}
        </button>
        <button className="clay-btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    borderBottom: '1px solid var(--border)'
  },
  logo: {
    margin: 0,
    fontSize: '1.8rem'
  },
  links: {
    display: 'flex',
    gap: '24px'
  },
  link: {
    cursor: 'pointer',
    opacity: 0.8,
    fontWeight: '600'
  },
  themeToggle: {
    background: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer'
  }
};
