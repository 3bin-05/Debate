import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Send, Cpu, ChevronLeft, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import { db, auth } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { analyzeArgument } from '../utils/ai';

const DebateRoom = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef();

  useEffect(() => {
    if (!roomId) return;
    const q = query(
      collection(db, `rooms/${roomId}/messages`),
      orderBy('timestamp', 'asc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });
    return () => unsubscribe();
  }, [roomId]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgText = newMessage;
    setNewMessage('');

    // Send to Firestore
    await addDoc(collection(db, `rooms/${roomId}/messages`), {
      text: msgText,
      senderId: auth.currentUser?.uid,
      senderName: auth.currentUser?.displayName || 'Anonymous',
      timestamp: serverTimestamp(),
      type: 'text'
    });

    // Trigger AI Analysis for every 3rd message or manually
    if (messages.length % 3 === 0) {
      setIsAnalyzing(true);
      const analysis = await analyzeArgument(msgText);
      setAiAnalysis({ text: msgText, critique: analysis });
      setIsAnalyzing(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />
      
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '350px 1fr 300px', gap: '1px', background: 'var(--glass-border)' }}>
        
        {/* Left Sidebar: Room Info & Stats */}
        <aside style={{ background: 'var(--bg-main)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <button 
            onClick={() => navigate('/home')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--primary)', padding: 0, boxShadow: 'none' }}
          >
            <ChevronLeft size={20} /> Back to Arena
          </button>
          
          <div className="glass-card" style={{ padding: '1.2rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}>Room Status</h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'grid', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Participants</span>
                <span style={{ color: 'var(--primary)' }}>12 Active</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Argument Density</span>
                <span style={{ color: 'var(--primary)' }}>High</span>
              </div>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--secondary)' }}>PARTICIPANTS</h4>
            <div style={{ display: 'grid', gap: '0.8rem' }}>
                {[1,2,3,4].map(i => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--secondary)' }} />
                        <span style={{ fontSize: '0.85rem' }}>User_{i}</span>
                    </div>
                ))}
            </div>
          </div>
        </aside>

        {/* Center: Argument Circle & Chat */}
        <main style={{ background: '#0D1117', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          {/* Visual Canvas Area */}
          <div style={{ height: '40%', borderBottom: '1px solid var(--glass-border)', position: 'relative' }}>
             <ArgumentCircle participants={messages.map(m => m.senderName).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6)} />
             <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.7rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }} />
                LIVE VISUALIZATION
             </div>
          </div>

          {/* Chat Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, i) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, x: msg.senderId === auth.currentUser?.uid ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  alignSelf: msg.senderId === auth.currentUser?.uid ? 'flex-end' : 'flex-start',
                  maxWidth: '70%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem'
                }}
              >
                <span style={{ fontSize: '0.7rem', color: 'var(--text-main)', marginLeft: '10px' }}>{msg.senderName}</span>
                <div className="glass-card" style={{ 
                    padding: '0.8rem 1.2rem', 
                    background: msg.senderId === auth.currentUser?.uid ? 'rgba(102, 252, 241, 0.1)' : 'var(--glass)',
                    borderColor: msg.senderId === auth.currentUser?.uid ? 'var(--primary)' : 'var(--glass-border)',
                    borderRadius: msg.senderId === auth.currentUser?.uid ? '20px 20px 0 20px' : '20px 20px 20px 0'
                }}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <div style={{ padding: '1.5rem', background: 'var(--bg-main)', borderTop: '1px solid var(--glass-border)' }}>
            <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '1rem' }}>
               <input 
                 value={newMessage}
                 onChange={(e) => setNewMessage(e.target.value)}
                 placeholder="Formulate your argument..." 
                 style={{ flex: 1 }}
               />
               <button type="submit" style={{ padding: '0 1.5rem' }}>
                 <Send size={20} />
               </button>
            </form>
          </div>
        </main>

        {/* Right Sidebar: AI Moderator */}
        <aside style={{ background: 'var(--bg-main)', padding: '1.5rem', borderLeft: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
              <Cpu size={20} />
            </div>
            <h3 style={{ fontSize: '1.2rem' }}>AI Moderator</h3>
          </div>

          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                style={{ textAlign: 'center', paddingTop: '3rem' }}
              >
                <div className="glow-text" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>ANALYZING REASONING...</div>
                <div style={{ width: '40px', height: '40px', border: '3px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
              </motion.div>
            ) : aiAnalysis ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card"
                style={{ padding: '1.2rem', borderColor: 'var(--secondary)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                    <AlertTriangle size={14} /> REASONING CHECK
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', fontStyle: 'italic', marginBottom: '1rem', borderLeft: '2px solid var(--primary)', paddingLeft: '0.8rem' }}>
                  "{aiAnalysis.text.substring(0, 60)}..."
                </p>
                <div style={{ fontSize: '0.9rem', color: '#FFF', lineHeight: '1.4' }}>
                  {aiAnalysis.critique}
                </div>
                <button className="secondary" style={{ width: '100%', marginTop: '1.5rem', fontSize: '0.8rem' }}>
                  View Full Theory
                </button>
              </motion.div>
            ) : (
              <div style={{ textAlign: 'center', paddingTop: '3rem', color: 'var(--text-main)', opacity: 0.5 }}>
                <Info size={32} style={{ marginBottom: '1rem' }} />
                <p style={{ fontSize: '0.85rem' }}>AI will analyze the arguments in real-time to flag fallacies and improve discourse.</p>
              </div>
            )}
          </AnimatePresence>
        </aside>
      </div>
      
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

// Sub-component for the Radical Argument Circle
const ArgumentCircle = ({ participants = [] }) => {
    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '250px', height: '250px' }}>
                {/* Central Node */}
                <div style={{ 
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    width: '80px', height: '80px', borderRadius: '50%', border: '2px dashed var(--primary-glow)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5
                }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 20px var(--primary-glow)' }} />
                </div>

                {/* Participant Nodes */}
                {participants.map((name, i) => {
                    const angle = (i * (360 / Math.max(participants.length, 1))) * (Math.PI / 180);
                    const x = Math.cos(angle) * 100;
                    const y = Math.sin(angle) * 100;
                    
                    return (
                        <motion.div 
                            key={name}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            style={{ 
                                position: 'absolute', 
                                top: `calc(50% + ${y}px)`, 
                                left: `calc(50% + ${x}px)`,
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center'
                            }}
                        >
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--secondary)', border: '2px solid var(--primary)', margin: '0 auto 4px' }} />
                            <div style={{ fontSize: '0.6rem', color: 'white' }}>{name}</div>
                        </motion.div>
                    );
                })}

                {/* Connection Lines (Visual Mock) */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.3 }}>
                    <circle cx="50%" cy="50%" r="100" fill="none" stroke="var(--primary)" strokeWidth="0.5" strokeDasharray="4 4" />
                </svg>
            </div>
        </div>
    );
};

export default DebateRoom;
