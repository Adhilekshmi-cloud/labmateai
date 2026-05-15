'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';
import Link from 'next/link';

const langBadge = { c: 'badge-c', python: 'badge-python', java: 'badge-java', arduino: 'badge-arduino' };

export default function ExperimentsPage() {
  const { uploadedExperiments, setSelectedExperiment } = useApp();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? uploadedExperiments : uploadedExperiments.filter(e => e.language === filter);
  const langs = ['all', ...new Set(uploadedExperiments.map(e => e.language))];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">🔬 Experiments</h1>
        <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
          Browse extracted experiments. Click to view details, code, and practice options.
        </p>
      </motion.div>

      {/* Filter */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {langs.map(l => (
          <button key={l} onClick={() => setFilter(l)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === l ? 'text-white' : 'text-text-secondary hover:text-text-primary'}`}
            style={{
              background: filter === l ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${filter === l ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.06)'}`,
              cursor: 'pointer',
            }}>
            {l === 'all' ? '🌐 All' : l.charAt(0).toUpperCase() + l.slice(1)}
          </button>
        ))}
      </div>

      {/* Experiments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {filtered.map((exp, i) => (
          <motion.div key={exp.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => { setSelected(exp.id === selected ? null : exp.id); setSelectedExperiment(exp); }}
            className="p-5 rounded-2xl cursor-pointer card-hover"
            style={{
              background: selected === exp.id ? 'rgba(124,58,237,0.08)' : 'rgba(16,17,42,0.5)',
              border: `1px solid ${selected === exp.id ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)'}`,
            }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                  style={{ background: 'rgba(124,58,237,0.12)', color: '#a78bfa' }}>
                  {exp.experimentNumber}
                </div>
                <div>
                  <h3 className="text-base font-semibold">{exp.title}</h3>
                  <span className={`badge ${langBadge[exp.language] || 'badge-c'}`}>{exp.language}</span>
                </div>
              </div>
              <span className="text-xs px-2 py-1 rounded-full" style={{
                background: exp.difficulty === 'easy' ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)',
                color: exp.difficulty === 'easy' ? '#10b981' : '#f59e0b',
              }}>{exp.difficulty}</span>
            </div>
            <p className="text-sm mb-3" style={{ color: '#94a3b8' }}>{exp.aim}</p>
            <div className="flex gap-4 text-xs" style={{ color: '#64748b' }}>
              <span>📝 {exp.fillBlanks.length} exercises</span>
              <span>🎤 {exp.vivaQuestions.length} viva Qs</span>
              <span>🐛 {exp.buggyCode.bugs.length} bugs</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Detail */}
      <AnimatePresence>
        {selected && (() => {
          const exp = uploadedExperiments.find(e => e.id === selected);
          if (!exp) return null;
          return (
            <motion.div key="detail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="p-6 rounded-2xl mb-6" style={{ background: 'rgba(16,17,42,0.7)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Code */}
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: '#a78bfa' }}>
                      💻 Program Code
                    </h4>
                    <pre className="code-block p-4 text-sm overflow-x-auto" style={{ color: '#e2e8f0' }}>
                      <code>{exp.code}</code>
                    </pre>
                  </div>

                  {/* Sidebar */}
                  <div className="lg:w-80 space-y-5">
                    {/* Algorithm */}
                    <div>
                      <h4 className="text-sm font-semibold mb-3" style={{ color: '#22d3ee' }}>📋 Algorithm</h4>
                      <ol className="space-y-1.5 text-sm" style={{ color: '#94a3b8' }}>
                        {exp.algorithm.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-xs font-bold mt-0.5" style={{ color: '#7c3aed', minWidth: '18px' }}>{i + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Memory Skeleton */}
                    <div>
                      <h4 className="text-sm font-semibold mb-3" style={{ color: '#10b981' }}>🧠 Memory Skeleton</h4>
                      <div className="space-y-2">
                        {exp.memorySkeleton.map((s, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm p-2 rounded-lg"
                            style={{ background: 'rgba(16,185,129,0.06)', color: '#94a3b8' }}>
                            <span style={{ color: '#10b981' }}>→</span> {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Practice Links */}
                    <div className="flex flex-col gap-2">
                      <Link href="/practice" className="btn-primary text-center text-sm no-underline">Start Practicing →</Link>
                      <Link href="/viva" className="btn-secondary text-center text-sm no-underline">Viva Mode →</Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
