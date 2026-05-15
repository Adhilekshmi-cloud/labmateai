'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hardwareConnections } from '@/lib/data';

export default function HardwarePage() {
  const [circuitIdx, setCircuitIdx] = useState(0);
  const circuit = hardwareConnections[circuitIdx];

  const [userConns, setUserConns] = useState([]);
  const [selectedFrom, setSelectedFrom] = useState(null);
  const [result, setResult] = useState(null);
  const [showGuide, setShowGuide] = useState(false);

  const fromOptions = circuit.correctConnections.map(c => c.from);
  const [toOptions, setToOptions] = useState(circuit.correctConnections.map(c => c.to));

  useEffect(() => {
    setToOptions([...circuit.correctConnections.map(c => c.to)].sort(() => Math.random() - 0.5));
  }, [circuit]);

  const handleFrom = (from) => {
    if (result) return;
    setSelectedFrom(from === selectedFrom ? null : from);
  };

  const handleTo = (to) => {
    if (result || !selectedFrom) return;
    const alreadyConnected = userConns.some(c => c.from === selectedFrom || c.to === to);
    if (alreadyConnected) return;
    setUserConns(prev => [...prev, { from: selectedFrom, to }]);
    setSelectedFrom(null);
  };

  const checkConnections = () => {
    const allCorrect = circuit.correctConnections.every(correct =>
      userConns.some(u => u.from === correct.from && u.to === correct.to)
    );
    setResult(allCorrect);
  };

  const reset = () => {
    setUserConns([]);
    setSelectedFrom(null);
    setResult(null);
    setShowGuide(false);
  };

  const isConnCorrect = (conn) => {
    return circuit.correctConnections.some(c => c.from === conn.from && c.to === conn.to);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">🔌 Hardware Connection Trainer</h1>
        <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
          Practice wiring circuits. Match components on the left to their correct destinations on the right.
        </p>
      </motion.div>

      {/* Circuit selector */}
      <div className="flex gap-3 mb-8">
        {hardwareConnections.map((hw, i) => (
          <button key={hw.id} onClick={() => { setCircuitIdx(i); reset(); }}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
            style={{
              background: circuitIdx === i ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${circuitIdx === i ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)'}`,
              color: circuitIdx === i ? '#a78bfa' : '#94a3b8',
            }}>
            {hw.title}
          </button>
        ))}
      </div>

      {/* Components List */}
      <div className="mb-6 p-4 rounded-xl" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: '#22d3ee' }}>🧩 Components</h3>
        <div className="flex gap-3 flex-wrap">
          {circuit.components.map(comp => (
            <div key={comp.id} className="px-3 py-2 rounded-lg text-sm"
              style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', color: '#94a3b8' }}>
              {comp.name}
            </div>
          ))}
        </div>
      </div>

      {/* Connection matching */}
      <div className="p-6 rounded-2xl" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#a78bfa' }}>
          🔗 Match Connections (click FROM then TO)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* FROM */}
          <div>
            <h4 className="text-xs font-bold mb-3" style={{ color: '#f59e0b' }}>FROM</h4>
            <div className="space-y-2">
              {fromOptions.map((from, i) => {
                const isUsed = userConns.some(c => c.from === from);
                const isSelected = selectedFrom === from;
                return (
                  <button key={i} onClick={() => handleFrom(from)} disabled={isUsed}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer"
                    style={{
                      background: isSelected ? 'rgba(124,58,237,0.2)' : isUsed ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isSelected ? '#7c3aed' : isUsed ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.08)'}`,
                      color: isUsed ? '#10b981' : isSelected ? '#a78bfa' : '#e2e8f0',
                      opacity: isUsed ? 0.6 : 1,
                    }}>
                    {isUsed ? '✓ ' : '○ '}{from}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TO */}
          <div>
            <h4 className="text-xs font-bold mb-3" style={{ color: '#22d3ee' }}>TO</h4>
            <div className="space-y-2">
              {toOptions.map((to, i) => {
                const isUsed = userConns.some(c => c.to === to);
                return (
                  <button key={i} onClick={() => handleTo(to)} disabled={isUsed}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer"
                    style={{
                      background: isUsed ? 'rgba(16,185,129,0.08)' : selectedFrom ? 'rgba(6,182,212,0.05)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isUsed ? 'rgba(16,185,129,0.2)' : selectedFrom ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.08)'}`,
                      color: isUsed ? '#10b981' : '#e2e8f0',
                      opacity: isUsed ? 0.6 : 1,
                    }}>
                    {isUsed ? '✓ ' : '○ '}{to}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* User connections */}
        {userConns.length > 0 && (
          <div className="mt-6 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <h4 className="text-xs font-bold mb-3" style={{ color: '#10b981' }}>Your Connections</h4>
            <div className="space-y-2">
              {userConns.map((conn, i) => (
                <div key={i} className="flex items-center gap-3 text-sm px-3 py-2 rounded-lg"
                  style={{
                    background: result !== null
                      ? (isConnCorrect(conn) ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.08)')
                      : 'rgba(255,255,255,0.03)',
                    border: result !== null
                      ? `1px solid ${isConnCorrect(conn) ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`
                      : '1px solid rgba(255,255,255,0.06)',
                  }}>
                  <span style={{ color: '#f59e0b' }}>{conn.from}</span>
                  <span style={{ color: '#64748b' }}>→</span>
                  <span style={{ color: '#22d3ee' }}>{conn.to}</span>
                  {result !== null && (
                    <span className="ml-auto">{isConnCorrect(conn) ? '✅' : '❌'}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex gap-3 flex-wrap">
          {userConns.length === circuit.correctConnections.length && result === null && (
            <button className="btn-primary" onClick={checkConnections}>✓ Check Connections</button>
          )}
          <button className="btn-secondary" onClick={reset}>🔄 Reset</button>
          <button className="btn-secondary" onClick={() => setShowGuide(!showGuide)}>
            {showGuide ? '🙈 Hide' : '📖 Show'} Guide
          </button>
        </div>

        {/* Result */}
        <AnimatePresence>
          {result !== null && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-xl"
              style={{
                background: result ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                border: `1px solid ${result ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`,
              }}>
              <p className="font-semibold" style={{ color: result ? '#10b981' : '#f43f5e' }}>
                {result ? '🎉 Perfect! All connections are correct!' : '❌ Some connections are wrong. Check the highlighted items.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guide */}
        {showGuide && (
          <div className="mt-4 p-4 rounded-xl" style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.15)' }}>
            <h4 className="text-sm font-semibold mb-3" style={{ color: '#a78bfa' }}>📖 Connection Guide</h4>
            {circuit.correctConnections.map((conn, i) => (
              <div key={i} className="flex items-center gap-2 text-sm py-1" style={{ color: '#94a3b8' }}>
                <span style={{ color: '#10b981' }}>•</span>
                <span>{conn.label}: {conn.from} → {conn.to}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Common Errors */}
      <div className="mt-8 p-6 rounded-2xl" style={{ background: 'rgba(244,63,94,0.05)', border: '1px solid rgba(244,63,94,0.1)' }}>
        <h3 className="text-lg font-semibold mb-4" style={{ color: '#f43f5e' }}>⚠️ Common Hardware Errors</h3>
        <div className="space-y-3">
          {circuit.errors.map((err, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <span className="text-base">🔴</span>
              <div>
                <span className="font-medium" style={{ color: '#e2e8f0' }}>{err.type.replace(/-/g, ' ').toUpperCase()}: </span>
                <span style={{ color: '#94a3b8' }}>{err.message}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
