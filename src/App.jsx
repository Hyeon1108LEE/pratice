import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import DownloadPage from './components/DownloadPage';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('k_student_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('k_student_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('k_student_user');
  };

  return (
    <>
      {user ? (
        <DownloadPage user={user} onLogout={handleLogout} />
      ) : (
        <LandingPage onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;
