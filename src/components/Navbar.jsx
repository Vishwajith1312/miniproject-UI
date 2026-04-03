import { useTheme } from '../context/ThemeContext';
import { useAuth, XP_THRESHOLDS } from '../context/AuthContext';

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const { isAuthenticated, currentUser, logoutSession, toggleAuthModal } = useAuth();

  const getNextThreshold = () => {
    if (!currentUser) return 0;
    const currentLvl = currentUser.level || 1;
    return XP_THRESHOLDS[currentLvl] || 'MAX';
  };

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

        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {/* Gamification Badge */}
            <span className="clay-badge" style={{ backgroundColor: 'var(--primary-amber)', padding: '5px 12px', fontSize: '0.85rem' }}>
              🔥 Lv. {currentUser?.level} ({currentUser?.xp} / {getNextThreshold()} XP)
            </span>
            
            <span style={{ fontWeight: '600' }}>Hey, {currentUser?.name}!</span>
            <button className="clay-btn" onClick={logoutSession} style={{ padding: '8px 16px', fontSize: '0.9rem', background: '#6B3FA0' }}>
              Logout
            </button>
          </div>
        ) : (
          <button className="clay-btn" onClick={() => toggleAuthModal(true)} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            Get Started
          </button>
        )}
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
