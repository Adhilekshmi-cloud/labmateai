'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StreakBadge({ streak, show }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (streak > 0 && show) {
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 2500);
      return () => clearTimeout(t);
    }
  }, [streak, show]);

  const getMessage = () => {
    if (streak >= 10) return { text: '🔥 UNSTOPPABLE!', color: '#f43f5e' };
    if (streak >= 7) return { text: '🔥 On Fire!', color: '#f59e0b' };
    if (streak >= 5) return { text: '⚡ Amazing!', color: '#8b5cf6' };
    if (streak >= 3) return { text: '✨ Great Streak!', color: '#06b6d4' };
    return { text: '✓ Correct!', color: '#10b981' };
  };

  const msg = getMessage();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-50 px-6 py-3 rounded-2xl font-bold text-lg"
          style={{
            background: `${msg.color}20`,
            border: `2px solid ${msg.color}50`,
            color: msg.color,
            boxShadow: `0 0 30px ${msg.color}30`,
          }}
        >
          {msg.text} <span className="ml-1 text-sm opacity-70">×{streak}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Confetti({ active }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!active) return;
    const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e', '#a78bfa', '#22d3ee'];
    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
      size: 4 + Math.random() * 8,
      duration: 1.5 + Math.random() * 2,
    }));
    setParticles(newParticles);
    const t = setTimeout(() => setParticles([]), 4000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', opacity: 0, rotate: 360 + Math.random() * 360 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            background: p.color,
          }}
        />
      ))}
    </div>
  );
}

export function XPToast({ xp }) {
  return (
    <AnimatePresence>
      {xp > 0 && (
        <motion.div
          key={xp}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold"
          style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}
        >
          +{xp} XP
        </motion.div>
      )}
    </AnimatePresence>
  );
}
