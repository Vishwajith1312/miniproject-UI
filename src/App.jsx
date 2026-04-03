import './App.css';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AuthModal from './components/AuthModal';

// Replace with real client ID when backend is ready
const GOOGLE_CLIENT_ID = "123456789-placeholder.apps.googleusercontent.com";

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <ThemeProvider>
        <AuthProvider>
          <div id="app-container">
            <Navbar />
            <main>
              <Home />
            </main>
            <Footer />
            <AuthModal />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
}

export default App;