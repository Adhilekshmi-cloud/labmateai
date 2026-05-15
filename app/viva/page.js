'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';

export default function VivaPage() {
  const { uploadedExperiments, addPracticeResult } = useApp();
  const [expIdx, setExpIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [confidence, setConfidence] = useState({});

  const exp = uploadedExperiments[expIdx];
  const questions = exp.vivaQuestions;
  const q = questions[qIdx];
  const total = questions.length;

  const rate = (level) => {
    setConfidence(p => ({ ...p, [`${exp.id}-${qIdx}`]: level }));
    addPracticeResult({ type: 'viva', correct: level !== 'hard', experimentId: exp.id });
    next();
  };

  const next = () => {
    setShowAnswer(false);
    if (qIdx < total - 1) setQIdx(qIdx + 1);
  };

  const prev = () => {
    setShowAnswer(false);
    if (qIdx > 0) setQIdx(qIdx - 1);
  };

  const reset = () => {
    setQIdx(0);
    setShowAnswer(false);
  };

  const confidenceStats = {
    easy: Object.values(confidence).filter(v => v === 'easy').length,
    medium: Object.values(confidence).filter(v => v === 'medium').length,
    hard: Object.values(confidence).filter(v => v === 'hard').length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">🎤 Viva Preparation</h1>
        <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
          Practice likely viva questions. Flip cards to reveal answers and rate your confidence.
        </p>
      </motion.div>

      {/* Experiment selector */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {uploadedExperiments.map((e, i) => (
          <button key={e.id} onClick={() => { setExpIdx(i); setQIdx(0); setShowAnswer(false); }}
            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer"
            style={{
              background: expIdx === i ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${expIdx === i ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.06)'}`,
              color: expIdx === i ? '#a78bfa' : '#94a3b8',
            }}>
            {e.title}
          </button>
        ))}
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm" style={{ color: '#64748b' }}>Question {qIdx + 1} of {total}</span>
        <div className="flex gap-3 text-xs">
          <span style={{ color: '#10b981' }}>Easy: {confidenceStats.easy}</span>
          <span style={{ color: '#f59e0b' }}>Medium: {confidenceStats.medium}</span>
          <span style={{ color: '#f43f5e' }}>Hard: {confidenceStats.hard}</span>
        </div>
      </div>
      <div className="h-1.5 rounded-full mb-8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="h-full rounded-full transition-all duration-500"
          style={{ width: `${((qIdx + 1) / total) * 100}%`, background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }} />
      </div>

      {/* Flashcard */}
      <AnimatePresence mode="wait">
        <motion.div key={`${expIdx}-${qIdx}`} initial={{ opacity: 0, rotateY: -10 }} animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0, rotateY: 10 }} transition={{ duration: 0.3 }}>
          <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(16,17,42,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {/* Question */}
            <div className="p-8">
              <div className="text-xs font-semibold mb-4" style={{ color: '#8b5cf6' }}>VIVA QUESTION</div>
              <h2 className="text-xl sm:text-2xl font-semibold leading-relaxed">{q.q}</h2>
            </div>

            {/* Answer */}
            {!showAnswer ? (
              <div className="p-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button className="btn-primary" onClick={() => setShowAnswer(true)}>
                  👁️ Reveal Answer
                </button>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <div className="p-8" style={{ background: 'rgba(16,185,129,0.05)', borderTop: '1px solid rgba(16,185,129,0.15)' }}>
                  <div className="text-xs font-semibold mb-3" style={{ color: '#10b981' }}>ANSWER</div>
                  <p className="text-base leading-relaxed" style={{ color: '#e2e8f0' }}>{q.a}</p>
                </div>

                {/* Confidence rating */}
                <div className="p-6 flex flex-col items-center gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <p className="text-sm" style={{ color: '#64748b' }}>How well did you know this?</p>
                  <div className="flex gap-3">
                    {[
                      { level: 'easy', label: '😎 Easy', color: '#10b981' },
                      { level: 'medium', label: '🤔 Okay', color: '#f59e0b' },
                      { level: 'hard', label: '😰 Hard', color: '#f43f5e' },
                    ].map(opt => (
                      <button key={opt.level} onClick={() => rate(opt.level)}
                        className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:scale-105 cursor-pointer"
                        style={{ background: `${opt.color}15`, border: `1px solid ${opt.color}30`, color: opt.color }}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button onClick={prev} disabled={qIdx === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: qIdx === 0 ? '#334155' : '#94a3b8' }}>
          ← Previous
        </button>
        <button onClick={reset} className="text-sm cursor-pointer" style={{ color: '#64748b', background: 'none', border: 'none' }}>
          🔄 Restart
        </button>
        <button onClick={next} disabled={qIdx === total - 1}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: qIdx === total - 1 ? '#334155' : '#94a3b8' }}>
          Next →
        </button>
      </div>

      {/* Question dots */}
      <div className="flex justify-center gap-1.5 mt-6 flex-wrap">
        {questions.map((_, i) => {
          const key = `${exp.id}-${i}`;
          const conf = confidence[key];
          return (
            <button key={i} onClick={() => { setQIdx(i); setShowAnswer(false); }}
              className="w-3 h-3 rounded-full transition-all cursor-pointer"
              style={{
                background: conf === 'easy' ? '#10b981' : conf === 'medium' ? '#f59e0b' : conf === 'hard' ? '#f43f5e'
                  : i === qIdx ? '#7c3aed' : 'rgba(255,255,255,0.1)',
                border: 'none',
                transform: i === qIdx ? 'scale(1.3)' : 'scale(1)',
              }} />
          );
        })}
      </div>
    </div>
  );
}
