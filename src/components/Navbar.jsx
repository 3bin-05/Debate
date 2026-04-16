import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Bell, MessageSquare, User, LogOut } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav style={{
      padding: '1.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid var(--glass-border)',
      background: 'rgba(11, 12, 16, 0.8)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <Link to="/home" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'white', textDecoration: 'none' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--bg-main)'
        }}>
          <Shield size={20} />
        </div>
        <span style={{ fontWeight: '800', fontSize: '1.2rem', letterSpacing: '1px' }}>PROOFPOINT</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={20} color="var(--text-main)" />
          <div style={{ 
            position: 'absolute', 
            top: '-2px', 
            right: '-2px', 
            width: '8px', 
            height: '8px', 
            background: 'var(--primary)', 
            borderRadius: '50%',
            border: '2px solid var(--bg-main)'
          }} />
        </div>
        <MessageSquare size={20} color="var(--text-main)" style={{ cursor: 'pointer' }} />
        
        <div style={{ height: '24px', width: '1px', background: 'var(--glass-border)' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right', display: 'none' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{user?.displayName || 'Elite Debater'}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>Level 15</div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            onClick={() => navigate('/profile')}
            style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--secondary)', border: '2px solid var(--primary)', cursor: 'pointer' }} 
          />
          <button onClick={handleLogout} className="secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
