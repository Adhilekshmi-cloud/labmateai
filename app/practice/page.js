'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';
import StreakBadge, { Confetti } from '@/components/Gamification';

const modes = [
  { id: 'fill', icon: '✏️', title: 'Fill-in-the-Blank', desc: 'Complete missing syntax', color: '#10b981' },
  { id: 'reconstruct', icon: '🔧', title: 'Code Reconstruction', desc: 'Arrange shuffled blocks', color: '#06b6d4' },
  { id: 'debug', icon: '🐛', title: 'Debug Trainer', desc: 'Find and fix bugs', color: '#f43f5e' },
];

/* ─── Fill-in-the-Blank ─── */
function FillBlankMode({ experiment }) {
  const { addPracticeResult } = useApp();
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const blanks = experiment.fillBlanks;
  const q = blanks[current];

  const check = () => {
    const correct = answer.trim() === q.answer;
    setResult(correct ? 'correct' : 'wrong');
    setScore(p => ({ correct: p.correct + (correct ? 1 : 0), total: p.total + 1 }));
    addPracticeResult({ type: 'fill-blank', correct, experimentId: experiment.id });
  };

  const next = () => {
    if (current < blanks.length - 1) {
      setCurrent(c => c + 1);
      setAnswer('');
      setResult(null);
    }
  };

  if (!q) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm" style={{ color: '#64748b' }}>Question {current + 1} of {blanks.length}</div>
        <div className="flex items-center gap-4">
          <span className="text-sm" style={{ color: '#10b981' }}>✓ {score.correct}</span>
          <span className="text-sm" style={{ color: '#f43f5e' }}>✗ {score.total - score.correct}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full mb-8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="h-full rounded-full transition-all duration-500"
          style={{ width: `${((current + 1) / blanks.length) * 100}%`, background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }} />
      </div>

      <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        {/* Difficulty badge */}
        <span className="text-xs px-2 py-1 rounded-full mb-4 inline-block" style={{
          background: q.difficulty === 'easy' ? 'rgba(16,185,129,0.12)' : q.difficulty === 'medium' ? 'rgba(245,158,11,0.12)' : 'rgba(244,63,94,0.12)',
          color: q.difficulty === 'easy' ? '#10b981' : q.difficulty === 'medium' ? '#f59e0b' : '#f43f5e',
        }}>{q.difficulty}</span>

        {/* Code template */}
        <div className="code-block p-5 mb-6 text-base" style={{ color: '#e2e8f0' }}>
          <code>{q.template.split('____').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <input
                  className={`fill-blank-input ${result === 'correct' ? 'fill-blank-correct' : result === 'wrong' ? 'fill-blank-wrong' : ''}`}
                  value={answer}
                  onChange={(e) => { if (!result) setAnswer(e.target.value); }}
                  onKeyDown={(e) => e.key === 'Enter' && !result && check()}
                  placeholder="???"
                  autoFocus
                />
              )}
            </span>
          ))}</code>
        </div>

        {/* Hint */}
        <p className="text-sm mb-6" style={{ color: '#64748b' }}>💡 Hint: {q.hint}</p>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl mb-6"
              style={{
                background: result === 'correct' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                border: `1px solid ${result === 'correct' ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`,
              }}>
              <p className="font-semibold" style={{ color: result === 'correct' ? '#10b981' : '#f43f5e' }}>
                {result === 'correct' ? '✅ Correct!' : `❌ Wrong! Answer: ${q.answer}`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons */}
        <div className="flex gap-3">
          {!result && <button className="btn-primary" onClick={check}>Check Answer</button>}
          {result && current < blanks.length - 1 && <button className="btn-primary" onClick={next}>Next →</button>}
          {result && current === blanks.length - 1 && (
            <div className="p-4 rounded-xl" style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}>
              <p className="font-semibold">🎉 Complete! Score: {score.correct}/{score.total}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Code Reconstruction ─── */
function ReconstructMode({ experiment }) {
  const { addPracticeResult } = useApp();
  const shuffled = useMemo(() => [...experiment.codeBlocks].sort(() => Math.random() - 0.5), [experiment]);
  const [available, setAvailable] = useState(shuffled);
  const [placed, setPlaced] = useState([]);
  const [result, setResult] = useState(null);

  const addBlock = (block) => {
    setPlaced(p => [...p, block]);
    setAvailable(a => a.filter(b => b.id !== block.id));
  };

  const removeBlock = (block) => {
    setAvailable(a => [...a, block]);
    setPlaced(p => p.filter(b => b.id !== block.id));
  };

  const checkOrder = () => {
    const correct = placed.every((b, i) => b.correctOrder === i + 1);
    setResult(correct);
    addPracticeResult({ type: 'reconstruction', correct, experimentId: experiment.id });
  };

  const reset = () => {
    setAvailable([...shuffled].sort(() => Math.random() - 0.5));
    setPlaced([]);
    setResult(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm" style={{ color: '#64748b' }}>
          Placed: {placed.length} / {experiment.codeBlocks.length}
        </div>
        <button className="text-sm px-3 py-1 rounded-lg" onClick={reset}
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: 'pointer' }}>
          🔄 Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available blocks */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#f59e0b' }}>📦 Available Blocks (click to place)</h4>
          <div className="space-y-2 min-h-[200px]">
            {available.map(block => (
              <motion.div key={block.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="drag-block" onClick={() => addBlock(block)}>
                <pre className="whitespace-pre-wrap text-sm" style={{ margin: 0 }}>{block.code}</pre>
              </motion.div>
            ))}
            {available.length === 0 && (
              <div className="text-center py-8 text-sm" style={{ color: '#64748b' }}>All blocks placed!</div>
            )}
          </div>
        </div>

        {/* Placed blocks */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#10b981' }}>📄 Your Program (click to remove)</h4>
          <div className="space-y-2 min-h-[200px] p-4 rounded-xl" style={{ background: 'rgba(0,0,0,0.2)', border: '1px dashed rgba(255,255,255,0.1)' }}>
            {placed.map((block, i) => (
              <motion.div key={block.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="drag-block selected" onClick={() => removeBlock(block)}>
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold mt-1" style={{ color: '#7c3aed' }}>{i + 1}</span>
                  <pre className="whitespace-pre-wrap text-sm" style={{ margin: 0 }}>{block.code}</pre>
                </div>
              </motion.div>
            ))}
            {placed.length === 0 && (
              <div className="text-center py-8 text-sm" style={{ color: '#64748b' }}>Click blocks on the left to build your program</div>
            )}
          </div>
        </div>
      </div>

      {/* Check / Result */}
      <div className="mt-6 flex gap-3 items-center">
        {placed.length === experiment.codeBlocks.length && result === null && (
          <button className="btn-primary" onClick={checkOrder}>✓ Check Order</button>
        )}
        <AnimatePresence>
          {result !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="p-4 rounded-xl flex-1"
              style={{
                background: result ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                border: `1px solid ${result ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`,
              }}>
              <p className="font-semibold" style={{ color: result ? '#10b981' : '#f43f5e' }}>
                {result ? '🎉 Perfect reconstruction!' : '❌ Incorrect order. Try again!'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Debug Trainer ─── */
function DebugMode({ experiment }) {
  const { addPracticeResult } = useApp();
  const bugs = experiment.buggyCode.bugs;
  const [found, setFound] = useState([]);
  const [selectedLine, setSelectedLine] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const lines = experiment.buggyCode.code.split('\n');

  const toggleLine = (lineNum) => {
    const bugOnLine = bugs.find(b => b.line === lineNum);
    if (bugOnLine && !found.includes(lineNum)) {
      setFound(p => [...p, lineNum]);
      setSelectedLine(lineNum);
    } else {
      setSelectedLine(lineNum);
    }
  };

  const allFound = found.length === bugs.length;

  if (allFound && found.length > 0) {
    addPracticeResult({ type: 'debug', found: found.length, total: bugs.length, experimentId: experiment.id, correct: true });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm" style={{ color: '#64748b' }}>
          Bugs found: <span style={{ color: '#10b981' }}>{found.length}</span> / {bugs.length}
        </div>
        <button className="text-sm px-3 py-1 rounded-lg" onClick={() => setShowHints(!showHints)}
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#f59e0b', cursor: 'pointer' }}>
          {showHints ? '🙈 Hide' : '💡 Show'} Hints
        </button>
      </div>

      {/* Progress */}
      <div className="h-1.5 rounded-full mb-6 overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="h-full rounded-full transition-all" style={{
          width: `${(found.length / bugs.length) * 100}%`,
          background: allFound ? '#10b981' : 'linear-gradient(90deg, #f43f5e, #f59e0b)',
        }} />
      </div>

      <p className="text-sm mb-4" style={{ color: '#94a3b8' }}>
        🔍 Click on lines that contain bugs. Find all {bugs.length} bugs!
      </p>

      {/* Code with clickable lines */}
      <div className="code-block overflow-x-auto">
        {lines.map((line, i) => {
          const lineNum = i + 1;
          const isBug = bugs.some(b => b.line === lineNum);
          const isFound = found.includes(lineNum);
          const isSelected = selectedLine === lineNum;
          return (
            <div key={i} className="flex items-stretch cursor-pointer transition-colors hover:bg-white/5"
              onClick={() => toggleLine(lineNum)}
              style={{
                background: isFound ? 'rgba(16,185,129,0.08)' : isSelected && !isBug ? 'rgba(244,63,94,0.05)' : 'transparent',
                borderLeft: isFound ? '3px solid #10b981' : isSelected ? '3px solid #f43f5e' : '3px solid transparent',
              }}>
              <span className="px-3 py-0.5 text-xs select-none text-right" style={{ color: '#64748b', minWidth: '40px' }}>{lineNum}</span>
              <span className="py-0.5 pr-4 text-sm flex-1" style={{ color: isFound ? '#10b981' : '#e2e8f0' }}>
                {line || ' '}
                {isFound && <span className="ml-2 text-xs">✓ Bug found!</span>}
              </span>
            </div>
          );
        })}
      </div>

      {/* Selected line info */}
      <AnimatePresence>
        {selectedLine && (() => {
          const bug = bugs.find(b => b.line === selectedLine);
          return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mt-4 p-4 rounded-xl"
              style={{
                background: bug ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.05)',
                border: `1px solid ${bug ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}`,
              }}>
              {bug ? (
                <>
                  <p className="font-semibold text-sm" style={{ color: '#10b981' }}>🐛 Bug: {bug.description}</p>
                  <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>Fix: <code style={{ color: '#22d3ee' }}>{bug.fix}</code></p>
                </>
              ) : (
                <p className="text-sm" style={{ color: '#f43f5e' }}>No bug on this line. Keep looking!</p>
              )}
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Hints */}
      {showHints && (
        <div className="mt-4 p-4 rounded-xl" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h4 className="text-sm font-semibold mb-2" style={{ color: '#f59e0b' }}>💡 Hints</h4>
          {bugs.filter(b => !found.includes(b.line)).map((b, i) => (
            <p key={i} className="text-sm" style={{ color: '#94a3b8' }}>• Check line {b.line}</p>
          ))}
          {found.length === bugs.length && <p className="text-sm" style={{ color: '#10b981' }}>All bugs found! 🎉</p>}
        </div>
      )}

      {allFound && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 p-4 rounded-xl text-center"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
          <p className="text-xl font-bold" style={{ color: '#10b981' }}>🎉 All bugs found! Great debugging!</p>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Main Practice Page ─── */
export default function PracticePage() {
  const { uploadedExperiments, stats } = useApp();
  const [mode, setMode] = useState('fill');
  const [expIdx, setExpIdx] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const exp = uploadedExperiments[expIdx];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <StreakBadge streak={stats.streak} show={stats.streak > 0} />
      <Confetti active={showConfetti} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">✏️ Practice Mode</h1>
        <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
          Train your recall with interactive exercises. Choose a mode and experiment.
        </p>
      </motion.div>

      {/* Mode Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {modes.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className="p-4 rounded-xl text-left transition-all cursor-pointer"
            style={{
              background: mode === m.id ? `${m.color}15` : 'rgba(16,17,42,0.5)',
              border: `1px solid ${mode === m.id ? `${m.color}40` : 'rgba(255,255,255,0.06)'}`,
            }}>
            <div className="text-2xl mb-2">{m.icon}</div>
            <h3 className="text-sm font-semibold">{m.title}</h3>
            <p className="text-xs mt-1" style={{ color: '#64748b' }}>{m.desc}</p>
          </button>
        ))}
      </div>

      {/* Experiment Selection */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {uploadedExperiments.map((e, i) => (
          <button key={e.id} onClick={() => setExpIdx(i)}
            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer"
            style={{
              background: expIdx === i ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${expIdx === i ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)'}`,
              color: expIdx === i ? '#a78bfa' : '#94a3b8',
            }}>
            Exp {e.experimentNumber}: {e.title}
          </button>
        ))}
      </div>

      {/* Practice Area */}
      <div className="p-6 rounded-2xl" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span className="text-2xl">{modes.find(m => m.id === mode)?.icon}</span>
          <div>
            <h3 className="font-semibold">{modes.find(m => m.id === mode)?.title}</h3>
            <p className="text-xs" style={{ color: '#64748b' }}>{exp.title} • {exp.language.toUpperCase()}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${mode}-${expIdx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {mode === 'fill' && <FillBlankMode experiment={exp} />}
            {mode === 'reconstruct' && <ReconstructMode experiment={exp} />}
            {mode === 'debug' && <DebugMode experiment={exp} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
