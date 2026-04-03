import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import CameraModal from '../components/CameraModal';
import PortionSlider from '../components/PortionSlider';
import ProgressRing from '../components/ProgressRing';
import { useAuth } from '../context/AuthContext';
import { useMealHistory } from '../hooks/useMealHistory';
import { authAPI } from '../services/api';
import LevelUpModal from '../components/LevelUpModal';
import SettingsModal from '../components/SettingsModal';
import { Settings as SettingsIcon } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, currentUser, addXp, userSettings } = useAuth();
  const { todayMeals, todayCalories, addMeal, deleteMeal } = useMealHistory();

  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [multiplier, setMultiplier] = useState(1.0);
  
  // View states
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [mode, setMode] = useState('scan');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCapture = async (dataUrl) => {
    setImage(dataUrl);
    await analyzePayload('image', dataUrl);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if(searchQuery.trim().length > 0) {
      await analyzePayload('text', searchQuery);
    }
  };

  const deferPayloadOffline = (type, payload) => {
    const queue = JSON.parse(localStorage.getItem('nutrisnap-offline-queue') || '[]');
    queue.push({ type, payload, timestamp: Date.now() });
    localStorage.setItem('nutrisnap-offline-queue', JSON.stringify(queue));
    alert('You are currently offline. Your meal data has been securely saved locally and will automatically sync and analyze once the internet connection is restored!');
    setImage(null);
    setSearchQuery('');
  };

  const analyzePayload = async (type, payload) => {
    if (!navigator.onLine) {
      deferPayloadOffline(type, payload);
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      let data;
      if (type === 'image') {
        data = await authAPI.scanImage(payload);
      } else {
        data = await authAPI.searchFood(payload);
      }
      setResult(data);
      setMultiplier(1.0);
      setSearchQuery('');
    } catch (err) {
      if (err.message === 'AI_UNCERTAINTY') {
        alert("We couldn't quite identify that food cleanly! Please type out what you ate instead.");
        setMode('search');
      } else {
        alert(`Analysis Failed: ${err.message}`);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveToDiary = () => {
    if (!isAuthenticated) {
      alert("Please login first to save meals!");
      return;
    }
    
    // Save to Meal History Database
    addMeal(result, multiplier);
    
    // Trigger Gamification Logic (50 XP Per Log)
    addXp(50);
    
    // Reset scanner UI after logging successfully
    setResult(null);
    setImage(null);
    setSearchQuery('');
    setMultiplier(1.0);
  };

  const chartData = result ? [
    { name: 'Protein', value: Math.round(result.protein * multiplier) },
    { name: 'Carbs', value: Math.round(result.carbs * multiplier) },
    { name: 'Fat', value: Math.round(result.fat * multiplier) }
  ] : [];

  return (
    <div style={styles.container}>
      
      {/* HEADER RENDERING: DASHBOARD vs. HERO */}
      {!result && !image && !isAnalyzing && (
        <>
          {isAuthenticated ? (
            <section className="glass-card" style={styles.dashboardCard}>
              <div style={styles.dashboardGrid}>
                
                {/* Visual Ring */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0, opacity: 0.8 }}>Daily Intake</h3>
                    <button 
                      onClick={() => setIsSettingsOpen(true)}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                    >
                      <SettingsIcon size={20} />
                    </button>
                  </div>
                  <ProgressRing current={todayCalories} max={userSettings.dailyCalorieGoal} size={180} />
                </div>

                {/* Vertical Divider (Desktop) */}
                <div style={styles.vDivider}></div>

                {/* Logged Meals List */}
                <div style={styles.mealListContainer}>
                  <h3 style={{ margin: '0 0 15px 0', opacity: 0.8 }}>Today's Log ({todayMeals.length})</h3>
                  
                  {todayMeals.length === 0 ? (
                    <p style={{ opacity: 0.6, fontStyle: 'italic' }}>Nothing logged yet! Scan a meal below to start.</p>
                  ) : (
                    <div style={styles.mealListScroll}>
                      {todayMeals.map(meal => (
                        <div key={meal.id} className="glass-panel" style={styles.mealListItem}>
                          <div>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>{meal.title}</p>
                            <p style={{ margin: '4px 0 0', fontSize: '0.8rem', opacity: 0.8 }}>
                              {meal.protein}g P · {meal.carbs}g C · {meal.fat}g F
                            </p>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span className="clay-badge" style={{ padding: '0 10px', height: '24px', fontSize: '0.8rem', backgroundColor: 'var(--primary-coral)' }}>
                              {meal.calories} kcal
                            </span>
                            <button onClick={()=>deleteMeal(meal.id)} style={styles.deleteBtn}>✕</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </section>
          ) : (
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
        </>
      )}


      {/* INPUT SECTION */}
      <section className="glass-panel" style={styles.scanSection}>
        
        {/* Toggle Controls */}
        <div style={styles.segmentedControl}>
          <button 
            style={{ ...styles.segmentBtn, background: mode === 'scan' ? 'var(--glass-border)' : 'transparent' }}
            onClick={() => { setMode('scan'); }}
          >
            📸 Scan
          </button>
          <button 
            style={{ ...styles.segmentBtn, background: mode === 'search' ? 'var(--glass-border)' : 'transparent' }}
            onClick={() => { setMode('search'); }}
          >
            🔍 Search
          </button>
        </div>
        
        {mode === 'scan' ? (
          <div style={styles.actionsBox}>
            {image ? (
              <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                <img src={image} style={{ ...styles.previewImage, filter: isAnalyzing ? 'blur(4px)' : 'none' }} alt="Food captured" />
                {!isAnalyzing && (
                  <button 
                    className="clay-btn" 
                    style={{ position: 'absolute', top: 10, right: 10, padding: '5px 10px', fontSize: '0.8rem' }}
                    onClick={() => { setImage(null); setResult(null); }}
                  >
                    Clear
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '20px', flexDirection: 'column', width: '100%', maxWidth: '300px' }}>
                <button className="clay-btn" disabled={isAnalyzing} style={{ padding: '20px', fontSize: '1.2rem' }} onClick={() => setIsCameraOpen(true)}>
                  Take Photo
                </button>
                
                <label className="clay-btn" style={{ cursor: 'pointer', textAlign: 'center', background: 'transparent', color: 'var(--text)', border: '2px solid var(--primary-amber)' }}>
                  Upload File
                  <input 
                    type="file" 
                    accept="image/*"
                    style={{ display: 'none' }}
                    disabled={isAnalyzing}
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
            {image && (
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                <img src={image} style={{ width: '100px', borderRadius: '10px' }} alt="Reference" />
                <button type="button" onClick={()=>setImage(null)} style={{ display: 'block', margin: '5px auto', background: 'transparent', border: 'none', color: '#FF6B5A', cursor: 'pointer' }}>Remove Image</button>
              </div>
            )}

            <input 
              type="text" 
              placeholder="e.g., 2 Scrambled Eggs..." 
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={isAnalyzing}
            />
            <button type="submit" className="clay-btn" disabled={isAnalyzing || !searchQuery.trim()} style={{ background: '#3ECFA0' }}>
              {isAnalyzing ? 'Searching API...' : 'Log Food'}
            </button>
          </form>
        )}

        {isAnalyzing && (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h3 className="text-gradient">🤖 AI is analyzing your food...</h3>
          </div>
        )}

        {/* RESULTS Glass Card */}
        {result && !isAnalyzing && (
          <div className="glass-card" style={styles.resultsCard}>
            <h3 className="text-gradient">{result.title}</h3>
            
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

            <button onClick={handleSaveToDiary} className="clay-btn" style={{ width: '100%', marginTop: '20px', background: '#6B3FA0' }}>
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

      <LevelUpModal />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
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
  dashboardCard: {
    width: '100%',
    maxWidth: '900px',
    margin: '20px 0',
    padding: '30px'
  },
  dashboardGrid: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  vDivider: {
    width: '1px',
    height: '180px',
    background: 'var(--border)',
    opacity: 0.5,
    '@media (max-width: 768px)': {
      display: 'none'
    }
  },
  mealListContainer: {
    flex: 1,
    minWidth: '300px',
    maxWidth: '450px',
    display: 'flex',
    flexDirection: 'column'
  },
  mealListScroll: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxHeight: '200px',
    overflowY: 'auto',
    paddingRight: '10px'
  },
  mealListItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 15px',
    borderBottom: 'none'
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: '1.2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px'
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
    objectFit: 'cover',
    transition: 'filter 0.3s'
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
