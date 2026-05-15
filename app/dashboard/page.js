'use client';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/context';
import Link from 'next/link';
import { ProgressRing, StatCard } from '@/components/UIComponents';

export default function DashboardPage() {
  const { uploadedExperiments, stats, practiceHistory } = useApp();

  const accuracy = stats.fillBlanksTotal > 0
    ? Math.round((stats.fillBlanksCorrect / stats.fillBlanksTotal) * 100)
    : 0;

  const totalPractice = stats.fillBlanksTotal + stats.reconstructionsCompleted + stats.bugsFound + stats.vivaAnswered;

  const recentActivity = practiceHistory.slice(-10).reverse();

  const quickActions = [
    { href: '/practice', icon: '✏️', label: 'Practice', desc: 'Fill blanks, reconstruct, debug', color: '#10b981' },
    { href: '/viva', icon: '🎤', label: 'Viva Prep', desc: 'Flashcard Q&A practice', color: '#8b5cf6' },
    { href: '/exam', icon: '⏱️', label: 'Mock Exam', desc: 'Timed simulation', color: '#f43f5e' },
    { href: '/revision', icon: '📋', label: 'Quick Revise', desc: 'Night before exam mode', color: '#f59e0b' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">📊 Your Dashboard</h1>
        <p className="text-lg mb-10" style={{ color: '#94a3b8' }}>
          Track your lab exam preparation progress.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <StatCard icon="🔬" label="Experiments" value={uploadedExperiments.length} color="#7c3aed" />
        <StatCard icon="✏️" label="Fill-Blanks Done" value={stats.fillBlanksTotal} color="#10b981"
          subtitle={`${stats.fillBlanksCorrect} correct`} />
        <StatCard icon="🐛" label="Bugs Found" value={stats.bugsFound} color="#f43f5e" />
        <StatCard icon="🔥" label="Current Streak" value={stats.streak} color="#f59e0b" />
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Accuracy Ring */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl text-center"
          style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold mb-6" style={{ color: '#94a3b8' }}>Fill-Blank Accuracy</h3>
          <ProgressRing value={stats.fillBlanksCorrect} max={stats.fillBlanksTotal || 1} size={100} strokeWidth={8} color="#10b981" />
          <p className="text-2xl font-bold mt-4" style={{ color: '#10b981' }}>{accuracy}%</p>
          <p className="text-xs mt-1" style={{ color: '#64748b' }}>{stats.fillBlanksCorrect} / {stats.fillBlanksTotal} correct</p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl lg:col-span-2"
          style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: '#94a3b8' }}>Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, i) => (
              <Link key={i} href={action.href} className="no-underline">
                <div className="p-4 rounded-xl card-hover cursor-pointer"
                  style={{ background: `${action.color}08`, border: `1px solid ${action.color}20` }}>
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <h4 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>{action.label}</h4>
                  <p className="text-xs mt-1" style={{ color: '#64748b' }}>{action.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl"
        style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#94a3b8' }}>Recent Activity</h3>
        {recentActivity.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">🚀</div>
            <p className="text-sm" style={{ color: '#64748b' }}>No practice sessions yet. Start practicing to see your progress!</p>
            <Link href="/practice" className="btn-primary inline-block mt-4 no-underline text-sm">
              Start Practicing →
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recentActivity.map((entry, i) => {
              const typeInfo = {
                'fill-blank': { icon: '✏️', label: 'Fill-in-the-Blank', color: '#10b981' },
                'reconstruction': { icon: '🔧', label: 'Reconstruction', color: '#06b6d4' },
                'debug': { icon: '🐛', label: 'Debug', color: '#f43f5e' },
                'viva': { icon: '🎤', label: 'Viva', color: '#8b5cf6' },
              }[entry.type] || { icon: '📝', label: entry.type, color: '#94a3b8' };

              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span className="text-lg">{typeInfo.icon}</span>
                  <div className="flex-1">
                    <span className="text-sm font-medium">{typeInfo.label}</span>
                    <span className="text-xs ml-2" style={{ color: '#64748b' }}>
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <span className={`text-sm font-bold`} style={{ color: entry.correct ? '#10b981' : '#f43f5e' }}>
                    {entry.correct ? '✓' : '✗'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Experiments Progress */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="mt-6 p-6 rounded-2xl"
        style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#94a3b8' }}>Experiments Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {uploadedExperiments.map((exp) => {
            const expPractice = practiceHistory.filter(p => p.experimentId === exp.id);
            const expCorrect = expPractice.filter(p => p.correct).length;
            return (
              <div key={exp.id} className="flex items-center gap-4 p-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
                  style={{ background: 'rgba(124,58,237,0.12)', color: '#a78bfa' }}>
                  {exp.experimentNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium truncate">{exp.title}</h4>
                  <p className="text-xs" style={{ color: '#64748b' }}>
                    {expPractice.length} attempts • {expCorrect} correct
                  </p>
                </div>
                <ProgressRing
                  value={expCorrect}
                  max={Math.max(expPractice.length, 1)}
                  size={40}
                  strokeWidth={4}
                  color={expCorrect === 0 ? '#334155' : '#7c3aed'}
                />
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
