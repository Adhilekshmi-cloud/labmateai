'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/context';

export default function RevisionPage() {
  const { uploadedExperiments, stats } = useApp();
  const [expandedExp, setExpandedExp] = useState(null);
  const [tab, setTab] = useState('skeletons');

  const tabs = [
    { id: 'skeletons', label: '🧠 Memory Skeletons', color: '#10b981' },
    { id: 'mistakes', label: '⚠️ Common Mistakes', color: '#f43f5e' },
    { id: 'viva', label: '🎤 Key Viva Q&As', color: '#8b5cf6' },
    { id: 'summaries', label: '📝 One-Line Summaries', color: '#06b6d4' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl sm:text-4xl font-bold">📋 Night Before Exam</h1>
          <span className="px-3 py-1 rounded-full text-xs font-bold animate-pulse"
            style={{ background: 'rgba(244,63,94,0.15)', color: '#f43f5e' }}>
            RAPID REVISION
          </span>
        </div>
        <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
          Compressed revision of all experiments. Focus on what matters most.
        </p>
      </motion.div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Experiments', value: uploadedExperiments.length, icon: '🔬', color: '#7c3aed' },
          { label: 'Fill-Blanks Done', value: stats.fillBlanksTotal, icon: '✏️', color: '#10b981' },
          { label: 'Bugs Found', value: stats.bugsFound, icon: '🐛', color: '#f43f5e' },
          { label: 'Viva Practiced', value: stats.vivaAnswered, icon: '🎤', color: '#8b5cf6' },
        ].map((s, i) => (
          <div key={i} className="p-4 rounded-xl text-center" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Revision tips */}
      <div className="p-5 rounded-xl mb-8" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: '#f59e0b' }}>💡 Quick Revision Tips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm" style={{ color: '#94a3b8' }}>
          <p>• Focus on memory skeletons, not full code</p>
          <p>• Review common mistakes for each experiment</p>
          <p>• Test yourself with fill-in-the-blank exercises</p>
          <p>• Go through viva questions once</p>
        </div>
      </div>

      {/* Tab selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer"
            style={{
              background: tab === t.id ? `${t.color}15` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${tab === t.id ? `${t.color}40` : 'rgba(255,255,255,0.06)'}`,
              color: tab === t.id ? t.color : '#94a3b8',
            }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-4">
        {uploadedExperiments.map((exp, i) => (
          <motion.div key={exp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              {/* Header */}
              <button onClick={() => setExpandedExp(expandedExp === exp.id ? null : exp.id)}
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer transition-colors hover:bg-white/[0.02]"
                style={{ background: 'none', border: 'none', color: 'inherit' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{ background: 'rgba(124,58,237,0.12)', color: '#a78bfa' }}>
                    {exp.experimentNumber}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">{exp.title}</h3>
                    <span className="text-xs" style={{ color: '#64748b' }}>{exp.language.toUpperCase()} • {exp.difficulty}</span>
                  </div>
                </div>
                <span className="text-lg" style={{ color: '#64748b', transform: expandedExp === exp.id ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>▼</span>
              </button>

              {/* Expanded Content */}
              {expandedExp === exp.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  className="px-5 pb-5" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>

                  {tab === 'skeletons' && (
                    <div className="pt-4 space-y-2">
                      {exp.memorySkeleton.map((step, j) => (
                        <div key={j} className="flex items-center gap-3 p-3 rounded-lg text-sm"
                          style={{ background: 'rgba(16,185,129,0.05)' }}>
                          <span className="text-xs font-bold" style={{ color: '#10b981', minWidth: '20px' }}>{j + 1}.</span>
                          <span style={{ color: '#e2e8f0' }}>{step}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'mistakes' && (
                    <div className="pt-4 space-y-2">
                      {exp.commonMistakes.map((m, j) => (
                        <div key={j} className="flex items-start gap-3 p-3 rounded-lg text-sm"
                          style={{ background: 'rgba(244,63,94,0.05)' }}>
                          <span style={{ color: '#f43f5e' }}>⚠️</span>
                          <span style={{ color: '#e2e8f0' }}>{m}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'viva' && (
                    <div className="pt-4 space-y-3">
                      {exp.vivaQuestions.map((vq, j) => (
                        <div key={j} className="p-3 rounded-lg" style={{ background: 'rgba(139,92,246,0.05)' }}>
                          <p className="text-sm font-medium mb-1" style={{ color: '#a78bfa' }}>Q: {vq.q}</p>
                          <p className="text-sm" style={{ color: '#94a3b8' }}>A: {vq.a}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'summaries' && (
                    <div className="pt-4">
                      <div className="p-4 rounded-lg" style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.1)' }}>
                        <p className="text-sm font-medium" style={{ color: '#22d3ee' }}>📝 One-Line Summary</p>
                        <p className="text-base mt-2" style={{ color: '#e2e8f0' }}>{exp.revisionSummary}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
