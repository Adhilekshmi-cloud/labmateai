'use client';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function ExamPage() {
  const { uploadedExperiments } = useApp();
  const [phase, setPhase] = useState('setup'); // setup | running | results
  const [duration, setDuration] = useState(15);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  // Generate random exam questions from all experiments
  const examQuestions = useMemo(() => {
    if (phase !== 'running' && phase !== 'results') return [];
    const questions = [];
    const exps = shuffleArray(uploadedExperiments);

    exps.forEach(exp => {
      // Add 1-2 fill-in-the-blank
      const blanks = shuffleArray(exp.fillBlanks).slice(0, 2);
      blanks.forEach(b => questions.push({ type: 'fill', experiment: exp.title, lang: exp.language, data: b }));

      // Add 1 viva question
      const viva = shuffleArray(exp.vivaQuestions).slice(0, 1);
      viva.forEach(v => questions.push({ type: 'viva', experiment: exp.title, lang: exp.language, data: v }));
    });

    return shuffleArray(questions).slice(0, 12);
  }, [phase, uploadedExperiments]);

  // Timer
  useEffect(() => {
    if (phase !== 'running' || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { setPhase('results'); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, timeLeft]);

  const startExam = useCallback(() => {
    setPhase('running');
    setTimeLeft(duration * 60);
    setCurrentQ(0);
    setAnswers({});
    setScore(null);
  }, [duration]);

  const submitAnswer = (qIdx, answer) => {
    setAnswers(p => ({ ...p, [qIdx]: answer }));
  };

  const finishExam = () => {
    let correct = 0;
    examQuestions.forEach((q, i) => {
      const userAns = answers[i]?.trim().toLowerCase();
      if (q.type === 'fill' && userAns === q.data.answer.toLowerCase()) correct++;
      if (q.type === 'viva' && userAns && userAns.length > 5) correct++;
    });
    setScore({ correct, total: examQuestions.length, percentage: Math.round((correct / examQuestions.length) * 100) });
    setPhase('results');
  };

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const timePercent = duration > 0 ? (timeLeft / (duration * 60)) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {/* ─── SETUP ─── */}
        {phase === 'setup' && (
          <motion.div key="setup" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">⏱️ Exam Simulation</h1>
            <p className="text-lg mb-10" style={{ color: '#94a3b8' }}>
              Simulate real lab exam conditions. Random questions, timed, no hints.
            </p>

            <div className="max-w-md mx-auto p-8 rounded-2xl text-center"
              style={{ background: 'rgba(16,17,42,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="text-6xl mb-6">🎯</div>
              <h2 className="text-2xl font-bold mb-2">Ready for the Challenge?</h2>
              <p className="text-sm mb-8" style={{ color: '#94a3b8' }}>
                You&apos;ll get {Math.min(12, uploadedExperiments.length * 3)} random questions from all experiments.
              </p>

              <div className="mb-8">
                <label className="text-sm font-medium block mb-3" style={{ color: '#64748b' }}>Duration (minutes)</label>
                <div className="flex justify-center gap-3">
                  {[5, 10, 15, 20, 30].map(d => (
                    <button key={d} onClick={() => setDuration(d)}
                      className="w-12 h-12 rounded-xl text-sm font-bold transition-all cursor-pointer"
                      style={{
                        background: duration === d ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${duration === d ? '#7c3aed' : 'rgba(255,255,255,0.08)'}`,
                        color: duration === d ? '#a78bfa' : '#94a3b8',
                      }}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button className="btn-primary w-full text-lg py-4" onClick={startExam}>
                🚀 Start Exam
              </button>
            </div>

            {/* Tips */}
            <div className="max-w-md mx-auto mt-6 p-5 rounded-xl" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.12)' }}>
              <h4 className="text-sm font-semibold mb-2" style={{ color: '#f59e0b' }}>📋 Exam Rules</h4>
              <ul className="text-sm space-y-1" style={{ color: '#94a3b8' }}>
                <li>• Questions are randomly selected</li>
                <li>• No hints or answers shown during exam</li>
                <li>• Timer counts down — manage your time</li>
                <li>• Results shown after completion</li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* ─── RUNNING ─── */}
        {phase === 'running' && (
          <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Timer bar */}
            <div className="sticky top-16 z-40 py-4" style={{ background: 'rgba(6,6,17,0.95)', backdropFilter: 'blur(10px)' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#94a3b8' }}>
                  Question {currentQ + 1} / {examQuestions.length}
                </span>
                <span className="text-lg font-bold font-mono" style={{ color: timePercent < 20 ? '#f43f5e' : timePercent < 50 ? '#f59e0b' : '#10b981' }}>
                  ⏱️ {formatTime(timeLeft)}
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${timePercent}%`,
                    background: timePercent < 20 ? '#f43f5e' : timePercent < 50 ? '#f59e0b' : 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                  }} />
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              {examQuestions[currentQ] && (() => {
                const q = examQuestions[currentQ];
                return (
                  <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="p-6 rounded-2xl mt-4" style={{ background: 'rgba(16,17,42,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs px-2 py-1 rounded-full" style={{
                          background: q.type === 'fill' ? 'rgba(16,185,129,0.12)' : 'rgba(139,92,246,0.12)',
                          color: q.type === 'fill' ? '#10b981' : '#a78bfa',
                        }}>
                          {q.type === 'fill' ? '✏️ Fill-in-the-Blank' : '🎤 Viva Question'}
                        </span>
                        <span className="text-xs" style={{ color: '#64748b' }}>{q.experiment}</span>
                      </div>

                      {q.type === 'fill' ? (
                        <div>
                          <div className="code-block p-5 mb-4 text-base" style={{ color: '#e2e8f0' }}>
                            <code>{q.data.template}</code>
                          </div>
                          <input
                            className="w-full p-3 rounded-lg text-base outline-none"
                            style={{
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#e2e8f0',
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                            placeholder="Your answer..."
                            value={answers[currentQ] || ''}
                            onChange={(e) => submitAnswer(currentQ, e.target.value)}
                          />
                        </div>
                      ) : (
                        <div>
                          <h3 className="text-xl font-semibold mb-4">{q.data.q}</h3>
                          <textarea
                            className="w-full p-3 rounded-lg text-sm outline-none resize-none"
                            rows={4}
                            style={{
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#e2e8f0',
                            }}
                            placeholder="Type your answer..."
                            value={answers[currentQ] || ''}
                            onChange={(e) => submitAnswer(currentQ, e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <button onClick={() => setCurrentQ(c => Math.max(0, c - 1))}
                disabled={currentQ === 0}
                className="btn-secondary" style={{ opacity: currentQ === 0 ? 0.4 : 1 }}>
                ← Previous
              </button>
              {currentQ < examQuestions.length - 1 ? (
                <button onClick={() => setCurrentQ(c => c + 1)} className="btn-primary">
                  Next →
                </button>
              ) : (
                <button onClick={finishExam} className="btn-primary"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  ✓ Submit Exam
                </button>
              )}
            </div>

            {/* Question dots */}
            <div className="flex justify-center gap-1.5 mt-6 flex-wrap">
              {examQuestions.map((_, i) => (
                <button key={i} onClick={() => setCurrentQ(i)}
                  className="w-3 h-3 rounded-full transition-all cursor-pointer"
                  style={{
                    background: answers[i] ? '#10b981' : i === currentQ ? '#7c3aed' : 'rgba(255,255,255,0.1)',
                    border: 'none',
                    transform: i === currentQ ? 'scale(1.4)' : 'scale(1)',
                  }} />
              ))}
            </div>
          </motion.div>
        )}

        {/* ─── RESULTS ─── */}
        {phase === 'results' && (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="max-w-lg mx-auto p-8 rounded-2xl text-center"
              style={{ background: 'rgba(16,17,42,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="text-6xl mb-4">
                {score && score.percentage >= 80 ? '🏆' : score && score.percentage >= 50 ? '👍' : '💪'}
              </div>
              <h2 className="text-3xl font-bold mb-2">Exam Complete!</h2>

              {score && (
                <>
                  <div className="text-6xl font-bold my-6" style={{
                    color: score.percentage >= 80 ? '#10b981' : score.percentage >= 50 ? '#f59e0b' : '#f43f5e'
                  }}>
                    {score.percentage}%
                  </div>
                  <p className="text-lg mb-2" style={{ color: '#94a3b8' }}>
                    {score.correct} / {score.total} correct
                  </p>
                  <p className="text-sm mb-8" style={{ color: '#64748b' }}>
                    {score.percentage >= 80 ? 'Excellent! You\'re exam-ready! 🎉' :
                     score.percentage >= 50 ? 'Good effort! Practice weak areas.' :
                     'Keep practicing! Focus on memory skeletons.'}
                  </p>
                </>
              )}

              <div className="flex gap-3 justify-center">
                <button className="btn-primary" onClick={() => setPhase('setup')}>
                  Try Again
                </button>
                <button className="btn-secondary" onClick={() => window.location.href = '/revision'}>
                  📋 Revise
                </button>
              </div>
            </div>

            {/* Detailed results */}
            {score && (
              <div className="mt-8 space-y-3">
                <h3 className="text-lg font-semibold mb-4">📊 Detailed Results</h3>
                {examQuestions.map((q, i) => {
                  const userAns = answers[i]?.trim() || '(empty)';
                  const isCorrect = q.type === 'fill'
                    ? userAns.toLowerCase() === q.data.answer.toLowerCase()
                    : userAns.length > 5;
                  return (
                    <div key={i} className="p-4 rounded-xl" style={{
                      background: isCorrect ? 'rgba(16,185,129,0.05)' : 'rgba(244,63,94,0.05)',
                      border: `1px solid ${isCorrect ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)'}`,
                    }}>
                      <div className="flex items-start gap-3">
                        <span className="text-lg">{isCorrect ? '✅' : '❌'}</span>
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">
                            {q.type === 'fill' ? q.data.template : q.data.q}
                          </p>
                          <p className="text-xs" style={{ color: '#64748b' }}>
                            Your answer: <span style={{ color: '#e2e8f0' }}>{userAns}</span>
                          </p>
                          {q.type === 'fill' && !isCorrect && (
                            <p className="text-xs mt-1" style={{ color: '#10b981' }}>
                              Correct: {q.data.answer}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
