'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const { uploadedExperiments } = useApp();
  const router = useRouter();
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = useCallback((f) => {
    if (!f) return;
    setFile(f);
    setProcessing(true);
    setProgress(0);
    // Simulate AI processing
    const steps = [10, 25, 40, 55, 70, 85, 95, 100];
    steps.forEach((p, i) => {
      setTimeout(() => {
        setProgress(p);
        if (p === 100) {
          setTimeout(() => { setProcessing(false); setDone(true); }, 500);
        }
      }, (i + 1) * 400);
    });
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer?.files?.[0];
    if (f && (f.type === 'application/pdf' || f.name.endsWith('.pdf'))) handleFile(f);
  }, [handleFile]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">
          📄 Upload Lab Manual
        </h1>
        <p className="text-lg mb-10" style={{ color: '#94a3b8' }}>
          Upload your lab manual PDF and let AI extract experiments, code, and algorithms automatically.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!file && !done && (
          <motion.div key="upload" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => document.getElementById('fileInput').click()}
              className="relative rounded-2xl p-12 sm:p-16 text-center cursor-pointer transition-all duration-300"
              style={{
                background: dragOver ? 'rgba(124,58,237,0.1)' : 'rgba(16,17,42,0.5)',
                border: `2px dashed ${dragOver ? '#7c3aed' : 'rgba(255,255,255,0.1)'}`,
                boxShadow: dragOver ? '0 0 40px rgba(124,58,237,0.2)' : 'none',
              }}>
              <input id="fileInput" type="file" accept=".pdf" className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])} />
              <div className="text-6xl mb-6">{dragOver ? '📥' : '📄'}</div>
              <h3 className="text-xl font-semibold mb-3">
                {dragOver ? 'Drop your PDF here!' : 'Drag & Drop your Lab Manual'}
              </h3>
              <p className="text-sm mb-6" style={{ color: '#64748b' }}>
                Supports PDF files • Max 50MB • Lab manuals, experiment sheets
              </p>
              <button className="btn-primary">Browse Files</button>
            </div>

            {/* Quick Start */}
            <div className="mt-8 p-6 rounded-2xl" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-lg font-semibold mb-4">🚀 Quick Start — Try with Demo Data</h3>
              <p className="text-sm mb-4" style={{ color: '#94a3b8' }}>
                Don&apos;t have a PDF? We have {uploadedExperiments.length} demo experiments ready to practice with.
              </p>
              <button className="btn-secondary" onClick={() => router.push('/experiments')}>
                View Demo Experiments →
              </button>
            </div>
          </motion.div>
        )}

        {processing && (
          <motion.div key="processing" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-5xl mb-6 animate-pulse">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI is Processing Your Manual</h3>
            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>
              Extracting experiments, code blocks, algorithms...
            </p>
            <div className="max-w-md mx-auto mb-3 h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <motion.div className="h-full rounded-full" animate={{ width: `${progress}%` }}
                style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
                transition={{ duration: 0.3 }} />
            </div>
            <p className="text-sm font-medium" style={{ color: '#a78bfa' }}>{progress}%</p>
            <div className="mt-6 flex flex-col gap-2 max-w-sm mx-auto text-left">
              {['Parsing PDF structure', 'Detecting code blocks', 'Extracting algorithms', 'Generating exercises'].map((step, i) => (
                <div key={i} className="flex items-center gap-3 text-sm" style={{ color: progress > (i + 1) * 25 ? '#10b981' : '#64748b' }}>
                  <span>{progress > (i + 1) * 25 ? '✅' : progress > i * 25 ? '⏳' : '⏸️'}</span>
                  {step}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {done && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#10b981' }}>Extraction Complete!</h3>
            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>
              Found {uploadedExperiments.length} experiments with code, algorithms, and viva questions.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 max-w-lg mx-auto">
              {[
                { label: 'Experiments', value: uploadedExperiments.length, icon: '🔬' },
                { label: 'Programs', value: uploadedExperiments.length, icon: '💻' },
                { label: 'Viva Q&As', value: uploadedExperiments.reduce((a, e) => a + e.vivaQuestions.length, 0), icon: '🎤' },
                { label: 'Exercises', value: uploadedExperiments.reduce((a, e) => a + e.fillBlanks.length, 0), icon: '✏️' },
              ].map((s, i) => (
                <div key={i} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-xl font-bold">{s.value}</div>
                  <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="btn-primary" onClick={() => router.push('/experiments')}>View Experiments</button>
              <button className="btn-secondary" onClick={() => router.push('/practice')}>Start Practicing</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
