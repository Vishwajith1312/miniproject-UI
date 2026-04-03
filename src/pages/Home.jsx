import { useState, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Home() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const videoRef = useRef(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      alert("Camera access denied or unavailable");
    }
  };

  const handleScan = () => {
    // Mock Data simulating AI analysis for Phase 1
    const data = {
      calories: Math.floor(Math.random()*300)+150,
      protein: Math.floor(Math.random()*20),
      carbs: Math.floor(Math.random()*60),
      fat: Math.floor(Math.random()*20)
    };
    setResult(data);
  };

  const chartData = result ? [
    { name: 'Protein', value: result.protein },
    { name: 'Carbs', value: result.carbs },
    { name: 'Fat', value: result.fat }
  ] : [];

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <section style={styles.heroSection}>
        <div className="glass-card" style={styles.heroContent}>
          <h1 style={{ fontSize: '3rem', margin: '0 0 20px 0' }}>
            Eat Better,<br/>
            <span className="text-gradient">Feel Better</span>
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
            AI-powered nutrition tracking made simple
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button className="clay-btn">Start Scanning</button>
          </div>
        </div>
      </section>

      {/* SCANNER SECTION */}
      <section className="glass-panel" style={styles.scanSection}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Scan Food 📸</h2>
        
        <div style={styles.cameraBox}>
          {image ? (
            <img src={image} style={styles.previewImage} alt="Food to scan" />
          ) : (
            <video ref={videoRef} autoPlay playsInline style={styles.videoStream}></video>
          )}
        </div>

        <div style={styles.actionsBox}>
          <button className="clay-btn" onClick={startCamera}>Open Camera</button>
          
          <label className="clay-btn" style={{ cursor: 'pointer', textAlign: 'center' }}>
            Upload Image
            <input 
              type="file" 
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e)=>{
                if(e.target.files && e.target.files[0]) {
                  setImage(URL.createObjectURL(e.target.files[0]));
                }
              }} 
            />
          </label>

          <button className="clay-btn" style={{ background: '#3ECFA0' }} onClick={handleScan}>
            Analyze Data
          </button>
        </div>

        {/* RESULTS Glass Card */}
        {result && (
          <div className="glass-card" style={styles.resultsCard}>
            <h3 className="text-gradient">Nutrition Info</h3>
            <div style={{ display: 'flex', justifyContent: 'space-around', margin: '20px 0' }}>
              <div className="clay-badge" style={{ backgroundColor: '#FF6B5A' }}>🔥 {result.calories} Cal</div>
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
          </div>
        )}
      </section>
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
    minHeight: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: '40px 0'
  },
  heroContent: {
    maxWidth: '500px',
    textAlign: 'left'
  },
  scanSection: {
    width: '100%',
    padding: '40px',
    margin: '40px 0',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  cameraBox: {
    width: '100%',
    maxWidth: '600px',
    height: '350px',
    backgroundColor: 'var(--border)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative'
  },
  videoStream: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  previewImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  actionsBox: {
    display: 'flex',
    gap: '20px',
    margin: '30px 0',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  resultsCard: {
    width: '100%',
    maxWidth: '600px',
    marginTop: '20px'
  }
};
