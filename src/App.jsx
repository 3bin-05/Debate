import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';

import Profile from './pages/Profile';
import DebateRoom from './pages/DebateRoom';

function App() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        background: '#0B0C10',
        color: '#66FCF1'
      }}>
        <div className="glow-text" style={{ fontSize: '2rem', fontWeight: '800' }}>PROOFPOINT</div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/room/:roomId" element={user ? <DebateRoom /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
