import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize data from localStorage on component mount
  useEffect(() => {
    // Check authentication status
    const authStatus = localStorage.getItem('isAuthenticated');
    const userData = localStorage.getItem('currentUser');
    const theme = localStorage.getItem('theme');

    if (authStatus === 'true' && userData) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(userData));
    }

    // Set theme from localStorage or default to light
    const shouldBeDark = theme === 'dark';
    setIsDarkMode(shouldBeDark);
    
    // Force clean slate for theme classes
    document.documentElement.classList.remove('dark');
    
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Handle login
  const handleLogin = (credentials) => {
    // Simulate login validation (accept any email/password for demo)
    if (credentials.email && credentials.password) {
      const user = {
        id: Date.now(),
        name: credentials.email.split('@')[0].replace(/[._]/g, ' ').toUpperCase(),
        email: credentials.email,
        role: 'Administrator',
        loginTime: new Date().toISOString()
      };
      
      setCurrentUser(user);
      setIsAuthenticated(true);
      
      // Save to localStorage
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      return { success: true };
    }
    return { success: false, error: 'Please enter valid credentials' };
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    
    // Clear localStorage
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
  };

  // Handle theme toggle
  const setIsDarkModeWithStorage = (newMode) => {
    setIsDarkMode(newMode);
    
    // Update document theme immediately
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  // Apply theme on mount and changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="app">
      {isAuthenticated ? (
        <Dashboard 
          currentUser={currentUser}
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkModeWithStorage}
        />
      ) : (
        <LoginForm 
          onLogin={handleLogin}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkModeWithStorage}
        />
      )}
    </div>
  );
};

export default App;