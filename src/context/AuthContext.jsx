import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    // Load session from persistence
    const savedToken = localStorage.getItem('nutrisnap-token');
    const savedUser = localStorage.getItem('nutrisnap-user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse user profile', e);
      }
    }
  }, []);

  const loginSession = (jwtToken, userProfile) => {
    setToken(jwtToken);
    setCurrentUser(userProfile);
    localStorage.setItem('nutrisnap-token', jwtToken);
    localStorage.setItem('nutrisnap-user', JSON.stringify(userProfile));
    setIsAuthModalOpen(false);
  };

  const logoutSession = () => {
    setToken(null);
    setCurrentUser(null);
    localStorage.removeItem('nutrisnap-token');
    localStorage.removeItem('nutrisnap-user');
  };

  const toggleAuthModal = (isOpen) => {
    setIsAuthModalOpen(isOpen);
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      token, 
      isAuthenticated: !!token,
      loginSession, 
      logoutSession,
      isAuthModalOpen,
      toggleAuthModal
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
