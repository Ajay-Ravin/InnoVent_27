import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('telemetry');
  const [globalUnits, setGlobalUnits] = useState({
    temperature: 'C',
    pressure: 'PSI',
    distance: 'mm'
  });
  const [roleView, setRoleView] = useState('technician');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const login = (credentials) => {
    const validUsers = [
      { username: 'nitinmaran', password: '24022006' },
      { username: 'annacruze', password: '01082005' }
    ];

    const user = validUsers.find(
      u => u.username === credentials.username && u.password === credentials.password
    );

    if (user) {
      setUser({ username: user.username });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const loginWithPhone = (phone, otp) => {
    if (phone.length === 10 && otp.length === 6) {
      setUser({ phone, method: 'phone' });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setActiveTab('telemetry');
  };

  const value = {
    isAuthenticated,
    user,
    isDarkMode,
    setIsDarkMode,
    activeTab,
    setActiveTab,
    globalUnits,
    setGlobalUnits,
    roleView,
    setRoleView,
    login,
    loginWithPhone,
    logout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
