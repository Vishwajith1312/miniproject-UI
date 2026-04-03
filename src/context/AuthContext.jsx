import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const XP_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 4000, 8000, 15000, 30000];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // Gamification Flags
  const [justLeveledUp, setJustLeveledUp] = useState(false);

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
    // Initialize gamification elements if missing
    const enrichedUser = {
      ...userProfile,
      xp: userProfile.xp || 0,
      level: userProfile.level || 1
    };
    setCurrentUser(enrichedUser);
    localStorage.setItem('nutrisnap-token', jwtToken);
    localStorage.setItem('nutrisnap-user', JSON.stringify(enrichedUser));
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

  // Gamification Engine
  const addXp = (amount) => {
    if (!currentUser) return;
    
    setCurrentUser(prevUser => {
      const newXp = prevUser.xp + amount;
      let newLevel = prevUser.level;
      let didLevelUp = false;

      // Calculate if XP pushed us over the next threshold
      if (newLevel < XP_THRESHOLDS.length && newXp >= XP_THRESHOLDS[newLevel]) {
        newLevel += 1;
        didLevelUp = true;
      }

      const updatedUser = { ...prevUser, xp: newXp, level: newLevel };
      
      // Save global persistence
      localStorage.setItem('nutrisnap-user', JSON.stringify(updatedUser));
      
      if (didLevelUp) {
        setJustLeveledUp(true);
      }

      return updatedUser;
    });
  };

  const clearLevelUp = () => setJustLeveledUp(false);

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      token, 
      isAuthenticated: !!token,
      loginSession, 
      logoutSession,
      isAuthModalOpen,
      toggleAuthModal,
      addXp,
      justLeveledUp,
      clearLevelUp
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
