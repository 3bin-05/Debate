import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, MessageCircle, ChevronRight } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div className="splash-container" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Ambient Glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '40%',
        height: '40%',
        background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '40%',
        height: '40%',
        background: 'radial-gradient(circle, rgba(69, 162, 158, 0.2) 0%, transparent 70%)',
        zIndex: 0
      }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-card"
        style={{
          maxWidth: '500px',
          width: '100%',
          padding: '3rem 2rem',
          textAlign: 'center',
          zIndex: 1
        }}
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginBottom: '1.5rem', display: 'inline-block' }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--bg-main)',
            boxShadow: '0 0 30px var(--primary-glow)'
          }}>
            <Shield size={42} strokeWidth={2.5} />
          </div>
        </motion.div>

        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          PROOF<span style={{ color: 'var(--primary)' }}>POINT</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '2.5rem' }}>
          Master the art of discourse. Challenge reasoning, earn credibility, and build a smarter network.
        </p>

        <div style={{ display: 'grid', gap: '1rem', textAlign: 'left', marginBottom: '3rem' }}>
          <FeatureItem icon={<Zap size={20} />} text="AI-Powered Fallacy Detection" />
          <FeatureItem icon={<MessageCircle size={20} />} text="Real-time Argument Circles" />
          <FeatureItem icon={<Shield size={20} />} text="Trust-based CredPoint System" />
        </div>

        <button 
          onClick={() => navigate('/login')}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1.1rem' }}
        >
          Enter the Arena <ChevronRight size={20} />
        </button>
      </motion.div>
    </div>
  );
};

const FeatureItem = ({ icon, text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#FFFFFF' }}>
    <div style={{ color: 'var(--primary)' }}>{icon}</div>
    <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{text}</span>
  </div>
);

export default Splash;
