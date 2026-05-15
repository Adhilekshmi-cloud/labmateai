'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

const features = [
  { icon: '📄', title: 'PDF Upload', desc: 'Upload lab manuals and auto-extract experiments, code, and algorithms.', color: '#7c3aed' },
  { icon: '🧠', title: 'Memory Skeletons', desc: 'Compress 50-line programs into 5-step recall structures.', color: '#06b6d4' },
  { icon: '✏️', title: 'Fill-in-the-Blank', desc: 'Train syntax recall with intelligent gap exercises.', color: '#10b981' },
  { icon: '🔧', title: 'Code Reconstruction', desc: 'Rebuild programs from shuffled blocks to train structural memory.', color: '#f59e0b' },
  { icon: '🐛', title: 'Debug Trainer', desc: 'Find and fix intentional bugs to sharpen debugging speed.', color: '#f43f5e' },
  { icon: '🎤', title: 'Viva Prep', desc: 'Practice AI-generated viva questions with instant answers.', color: '#8b5cf6' },
  { icon: '🔌', title: 'Hardware Trainer', desc: 'Learn Arduino wiring and circuit connections interactively.', color: '#14b8a6' },
  { icon: '⏱️', title: 'Exam Simulation', desc: 'Timed mock exams with random experiments and scoring.', color: '#ec4899' },
];

const stats = [
  { value: '4+', label: 'Lab Domains' },
  { value: '8', label: 'Practice Modes' },
  { value: '100%', label: 'Interactive' },
  { value: '∞', label: 'Practice Sessions' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }),
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(rgba(124,58,237,0.08) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      {/* Hero Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)' }} />

      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-16 sm:pt-28 sm:pb-24 max-w-6xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa' }}>
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            AI-Powered Lab Exam Preparation
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          Stop Memorizing.{' '}
          <span className="gradient-text">Start Mastering.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: '#94a3b8' }}>
          Transform static lab manuals into interactive exam practice. Recall code, debug faster,
          ace your viva — all powered by AI.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/upload" className="btn-primary text-center no-underline text-base">
            🚀 Upload Lab Manual
          </Link>
          <Link href="/practice" className="btn-secondary text-center no-underline text-base">
            ✨ Try Demo Practice
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">{s.value}</div>
              <div className="text-sm mt-1" style={{ color: '#64748b' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* How it Works */}
      <section className="px-4 py-16 sm:py-24 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
          <p style={{ color: '#94a3b8' }} className="text-lg max-w-xl mx-auto">
            From PDF to exam-ready in four simple steps
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', icon: '📤', title: 'Upload', desc: 'Drop your lab manual PDF' },
            { step: '02', icon: '🤖', title: 'AI Extracts', desc: 'Code, algorithms & viva detected' },
            { step: '03', icon: '🎯', title: 'Practice', desc: 'Fill blanks, debug, reconstruct' },
            { step: '04', icon: '🏆', title: 'Master', desc: 'Ace your lab exam confidently' },
          ].map((item, i) => (
            <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative p-6 rounded-2xl text-center card-hover"
              style={{ background: 'rgba(16,17,42,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-xs font-bold mb-4" style={{ color: '#7c3aed' }}>{item.step}</div>
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm" style={{ color: '#94a3b8' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-16 sm:py-24 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Need to <span className="gradient-text">Ace Lab Exams</span>
          </h2>
          <p style={{ color: '#94a3b8' }} className="text-lg max-w-xl mx-auto">
            Eight powerful modes designed for active recall and exam performance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="group p-5 rounded-2xl card-hover cursor-pointer"
              style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${f.color}15` }}>
                {f.icon}
              </div>
              <h3 className="text-base font-semibold mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:py-24 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative p-8 sm:p-14 rounded-3xl text-center overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1))', border: '1px solid rgba(124,58,237,0.2)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `radial-gradient(rgba(124,58,237,0.1) 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }} />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 relative z-10">
            Ready to Transform Your Lab Prep?
          </h2>
          <p className="text-lg mb-8 relative z-10" style={{ color: '#94a3b8' }}>
            Join thousands of students who stopped memorizing and started mastering.
          </p>
          <Link href="/upload" className="btn-primary text-center no-underline text-base relative z-10 inline-block">
            Get Started Free →
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-sm" style={{ color: '#64748b' }}>
          © 2026 LabMate AI — Built for students, by students. 🧪
        </p>
      </footer>
    </div>
  );
}
