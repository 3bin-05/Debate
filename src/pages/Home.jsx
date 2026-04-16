import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, TrendingUp, Users, MessageSquare } from 'lucide-react';
import Navbar from '../components/Navbar';

const MOCK_DEBATES = [
  {
    id: 1,
    title: "Is Artificial General Intelligence achievable by 2030?",
    author: "Dr. Aris",
    participants: 12,
    topic: "Technology",
    points: 1250,
  },
  {
    id: 2,
    title: "Universal Basic Income: Solution or Sustainability Trap?",
    author: "EconMaster",
    participants: 45,
    topic: "Economy",
    points: 3400,
  },
  {
    id: 3,
    title: "Should Mars colonization be a global effort or private?",
    author: "SpaceXFan",
    participants: 8,
    topic: "Science",
    points: 980,
  }
];

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '5rem' }}>
      <Navbar />
      
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem' }}>Arena <span style={{ color: 'var(--primary)' }}>Feed</span></h1>
            <p style={{ color: 'var(--text-main)' }}>Engage in trending intellectual battles.</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> New Post
          </button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
          {/* Main Feed */}
          <section style={{ display: 'grid', gap: '1.5rem' }}>
            {MOCK_DEBATES.map((debate, i) => (
              <DebateCard key={debate.id} debate={debate} index={i} />
            ))}
          </section>

          {/* Sidebar */}
          <aside style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={18} color="var(--primary)" /> Trending Topics
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['#AI', '#Ethics', '#Space', '#Economy', '#Web3'].map(tag => (
                  <span key={tag} style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '0.8rem',
                    border: '1px solid var(--glass-border)',
                    cursor: 'pointer'
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Top Debaters</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--secondary)' }} />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Expert_User_{i}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>Cred: {5000 - i * 500}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

const DebateCard = ({ debate, index }) => {
  const navigate = useNavigate();
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card"
      style={{ padding: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s ease' }}
      whileHover={{ scale: 1.01 }}
      onClick={() => navigate(`/room/${debate.id}`)}
    >
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
      <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>{debate.topic}</span>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-main)' }}>5 min ago</span>
    </div>
    <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', lineHeight: '1.3' }}>{debate.title}</h2>
    
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-accent)' }} />
        <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{debate.author}</span>
      </div>
      
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-main)', fontSize: '0.85rem' }}>
          <Users size={16} /> {debate.participants}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-main)', fontSize: '0.85rem' }}>
          <MessageSquare size={16} /> Join Debate
        </div>
      </div>
    </div>
  </motion.div>
  );
};

export default Home;
