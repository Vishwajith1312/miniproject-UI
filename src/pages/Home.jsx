import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import CameraModal from '../components/CameraModal';
import PortionSlider from '../components/PortionSlider';

export default function Home() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null); // baseNutrition object
  const [multiplier, setMultiplier] = useState(1.0);
  
  // View states
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [mode, setMode] = useState('scan'); // 'scan' | 'search'
  const [searchQuery, setSearchQuery] = useState('');

  const handleCapture = (dataUrl) => {
    setImage(dataUrl);
    // Automatically trigger mock analysis
    handleAnalyze();
  };

  const handleAnalyze = () => {
    // Mock Data simulating AI analysis for Phase 3
    const data = {
      calories: Math.floor(Math.random()*300)+150,
      protein: Math.floor(Math.random()*20),
      carbs: Math.floor(Math.random()*60),
      fat: Math.floor(Math.random()*20)
    };
    setResult(data);
    setMultiplier(1.0); // Reset multiplier
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim().length > 0) {
      handleAnalyze(); // Mock triggering backend text search
      setSearchQuery('');
    }
  };

  const chartData = result ? [
    { name: 'Protein', value: Math.round(result.protein * multiplier) },
    { name: 'Carbs', value: Math.round(result.carbs * multiplier) },
    { name: 'Fat', value: Math.round(result.fat * multiplier) }
  ] : [];

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      {!result && !image && (
        <section style={styles.heroSection}>
          <div className="glass-card" style={styles.heroContent}>
            <h1 style={{ fontSize: '3rem', margin: '0 0 20px 0' }}>
              Eat Better,<br/>
              <span className="text-gradient">Feel Better</span>
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
              AI-powered nutrition tracking made simple
            </p>
          </div>
        </section>
      )}

      {/* INPUT SECTION */}
      <section className="glass-panel" style={styles.scanSection}>
        
        {/* Toggle Controls */}
        <div style={styles.segmentedControl}>
          <button 
            style={{ ...styles.segmentBtn, background: mode === 'scan' ? 'var(--glass-border)' : 'transparent' }}
            onClick={() => { setMode('scan'); setImage(null); setResult(null); }}
          >
            📸 Scan
          </button>
          <button 
            style={{ ...styles.segmentBtn, background: mode === 'search' ? 'var(--glass-border)' : 'transparent' }}
            onClick={() => { setMode('search'); setImage(null); setResult(null); }}
          >
            🔍 Search
          </button>
        </div>
        
        {mode === 'scan' ? (
          <div style={styles.actionsBox}>
            {image ? (
              <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                <img src={image} style={styles.previewImage} alt="Food captured" />
                <button 
                  className="clay-btn" 
                  style={{ position: 'absolute', top: 10, right: 10, padding: '5px 10px', fontSize: '0.8rem' }}
                  onClick={() => { setImage(null); setResult(null); }}
                >
                  Clear
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '20px', flexDirection: 'column', width: '100%', maxWidth: '300px' }}>
                <button className="clay-btn" style={{ padding: '20px', fontSize: '1.2rem' }} onClick={() => setIsCameraOpen(true)}>
                  Take Photo
                </button>
                
                <label className="clay-btn" style={{ cursor: 'pointer', textAlign: 'center', background: 'transparent', color: 'var(--text)', border: '2px solid var(--primary-amber)' }}>
                  Upload File
                  <input 
                    type="file" 
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e)=>{
                      if(e.target.files && e.target.files[0]) {
                        handleCapture(URL.createObjectURL(e.target.files[0]));
                      }
                    }} 
                  />
                </label>
              </div>
            )}
          </div>
        ) : (
          <form style={styles.searchBox} onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="e.g., 2 Scrambled Eggs..." 
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="clay-btn" style={{ background: '#3ECFA0' }}>Log Food</button>
          </form>
        )}

        {/* RESULTS Glass Card */}
        {result && (
          <div className="glass-card" style={styles.resultsCard}>
            <h3 className="text-gradient">Nutrition Info</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-around', margin: '20px 0' }}>
              <div className="clay-badge" style={{ backgroundColor: '#FF6B5A', width: 'auto', padding: '0 15px' }}>
                🔥 {Math.round(result.calories * multiplier)} Cal
              </div>
            </div>
            
            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="var(--text)" />
                  <YAxis stroke="var(--text)" />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg)', borderRadius: '8px' }} />
                  <Bar dataKey="value" fill="url(#barGradient)" radius={[4,4,0,0]} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF6B5A" />
                      <stop offset="100%" stopColor="#FFB347" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <PortionSlider 
              baseNutrition={result} 
              onMultiplierChange={(val) => setMultiplier(val)} 
            />

            <button className="clay-btn" style={{ width: '100%', marginTop: '20px', background: '#6B3FA0' }}>
              Save to Diary
            </button>
          </div>
        )}
      </section>

      {/* Fullscreen Camera Overlay */}
      <CameraModal 
        isOpen={isCameraOpen} 
        onClose={() => setIsCameraOpen(false)} 
        onCapture={handleCapture}
      />
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  heroSection: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 0'
  },
  heroContent: {
    maxWidth: '600px',
    textAlign: 'center'
  },
  scanSection: {
    width: '100%',
    maxWidth: '650px',
    padding: '30px',
    margin: '20px 0',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  segmentedControl: {
    display: 'flex',
    background: 'var(--bg)',
    borderRadius: '12px',
    padding: '5px',
    marginBottom: '30px',
    width: '100%',
    maxWidth: '300px',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
  },
  segmentBtn: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    color: 'var(--text)',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  actionsBox: {
    display: 'flex',
    width: '100%',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  previewImage: {
    width: '100%',
    borderRadius: '16px',
    objectFit: 'cover'
  },
  searchBox: {
    display: 'flex',
    gap: '10px',
    width: '100%',
    maxWidth: '400px',
    flexDirection: 'column'
  },
  searchInput: {
    padding: '15px',
    borderRadius: '12px',
    border: '1px solid var(--border)',
    background: 'var(--bg)',
    color: 'var(--text)',
    fontSize: '1.1rem',
    outline: 'none',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
  },
  resultsCard: {
    width: '100%',
    marginTop: '20px'
  }
};
