import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, TrendingUp, BookOpen, User as UserIcon, Settings } from 'lucide-react';
import Navbar from '../components/Navbar';
import { auth } from '../firebase';

const Profile = () => {
  const user = auth.currentUser;

  const stats = [
    { label: 'CredPoints', value: '4,250', icon: <Star size={20} color="var(--primary)" /> },
    { label: 'Debates Won', value: '18', icon: <TrendingUp size={20} color="#FFD700" /> },
    { label: 'Logic Badges', value: '7', icon: <Award size={20} color="var(--secondary)" /> },
    { label: 'Posts', value: '31', icon: <BookOpen size={20} color="#FFF" /> },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Navbar />
      
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
        {/* Profile Header */}
        <section className="glass-card" style={{ padding: '3rem', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100px', background: 'linear-gradient(90deg, var(--primary-glow), transparent)', opacity: 0.2 }} />
            
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '30px', background: 'var(--secondary)', border: '4px solid var(--primary)', boxShadow: '0 0 30px var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UserIcon size={64} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>{user?.displayName || 'Elite Thinker'}</h1>
                            <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1rem' }}>RANK: LOGIC MASTER (Top 5%)</p>
                        </div>
                        <button className="secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Settings size={18} /> Edit Profile
                        </button>
                    </div>
                    <p style={{ marginTop: '1.2rem', color: 'var(--text-main)', maxWidth: '500px' }}>
                        Specializing in Cognitive Science and Economic Policy. I believe in evidence-based discourse and the elimination of logical fallacies.
                    </p>
                </div>
            </div>
        </section>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {stats.map((stat, i) => (
                <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card" 
                    style={{ padding: '1.5rem', textAlign: 'center' }}
                >
                    <div style={{ marginBottom: '1rem', display: 'inline-block' }}>{stat.icon}</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#FFF' }}>{stat.value}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
                </motion.div>
            ))}
        </div>

        {/* Achievement Badges */}
        <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Achievements</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                {['Logic Master', 'Data Warrior', 'Respectful Debater', 'Fallacy Hunter', 'Zero Toxicity'].map((badge) => (
                    <motion.div 
                        key={badge}
                        whileHover={{ scale: 1.05 }}
                        className="glass-card"
                        style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(102, 252, 241, 0.05)' }}
                    >
                        <Award size={24} color="var(--primary)" />
                        <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{badge}</span>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* History / Activity */}
        <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Recent Debates</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {[1,2].map(i => (
                    <div key={i} className="glass-card" style={{ padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.3rem' }}>The Ethics of Neuralink in 2026</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>Participated 2 days ago • +45 CredPoints</div>
                        </div>
                        <button className="secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>View Transcript</button>
                    </div>
                ))}
            </div>
        </section>
      </main>
    </div>
  );
};

export default Profile;
