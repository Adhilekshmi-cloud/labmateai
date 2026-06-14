'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const { uploadedExperiments, setUploadedExperiments } = useApp();
  const router = useRouter();
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [phase, setPhase] = useState('upload');
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState('');
  const [extractedExperiments, setExtractedExperiments] = useState([]);
  const [error, setError] = useState('');
  const [pageCount, setPageCount] = useState(0);

  const processFile = useCallback(async (pdfFile) => {
    setFile(pdfFile);
    setPhase('extracting');
    setProgress(10);
    setProgressMsg('Uploading PDF...');

    try {
      setProgress(20);
      setProgressMsg('Extracting text from PDF...');

      const formData = new FormData();
      formData.append('pdf', pdfFile);

      setProgress(35);
      setProgressMsg('AI is reading your lab manual...');

      const res = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      setProgress(60);
      setProgressMsg('Analyzing experiments and generating exercises...');

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Processing failed');
      }

      setProgress(80);
      setProgressMsg('Building practice modes...');

      const data = await res.json();

      if (!data.experiments || data.experiments.length === 0) {
        throw new Error('No experiments could be extracted from this PDF');
      }

      setPageCount(data.pageCount || 0);
      setProgress(95);
      setProgressMsg('Finalizing...');

      setExtractedExperiments(data.experiments);
      setUploadedExperiments(data.experiments);

      setProgress(100);
      setProgressMsg('Complete!');
      setTimeout(() => setPhase('done'), 500);

    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message);
      setPhase('error');
    }
  }, [setUploadedExperiments]);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer?.files?.[0];
    if (f && (f.type === 'application/pdf' || f.name.endsWith('.pdf'))) processFile(f);
  }, [processFile]);

  const reset = () => {
    setFile(null);
    setPhase('upload');
    setProgress(0);
    setError('');
    setExtractedExperiments([]);
  };

  const exps = extractedExperiments.length > 0 ? extractedExperiments : uploadedExperiments;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">📄 Upload Lab Manual</h1>
        <p className="text-lg mb-10" style={{ color: '#94a3b8' }}>
          Upload your lab manual PDF — AI will automatically extract experiments, generate exercises, and prepare everything.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* ─── UPLOAD ZONE ─── */}
        {phase === 'upload' && (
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
                onChange={(e) => { const f = e.target.files?.[0]; if (f) processFile(f); }} />
              <div className="text-6xl mb-6">{dragOver ? '📥' : '📄'}</div>
              <h3 className="text-xl font-semibold mb-3">
                {dragOver ? 'Drop your PDF here!' : 'Drag & Drop your Lab Manual'}
              </h3>
              <p className="text-sm mb-6" style={{ color: '#64748b' }}>
                Supports PDF files • Powered by Groq AI • No API key needed
              </p>
              <button className="btn-primary">Browse Files</button>
            </div>

            {/* How it works */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: '📄', title: 'Upload PDF', desc: 'Drop your lab manual' },
                { icon: '🤖', title: 'AI Extracts', desc: 'Code, algorithms, viva Q&As' },
                { icon: '✏️', title: 'Practice', desc: 'Interactive exercises ready' },
              ].map((s, i) => (
                <div key={i} className="p-4 rounded-xl text-center" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <h4 className="text-sm font-semibold">{s.title}</h4>
                  <p className="text-xs mt-1" style={{ color: '#64748b' }}>{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Demo data */}
            <div className="mt-6 p-5 rounded-2xl" style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-base font-semibold mb-2">🚀 Or try with Demo Data</h3>
              <p className="text-sm mb-3" style={{ color: '#94a3b8' }}>
                We have {uploadedExperiments.length} demo experiments (C, Python, Arduino, Java) ready to explore.
              </p>
              <button className="btn-secondary" onClick={() => router.push('/experiments')}>
                View Demo Experiments →
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── EXTRACTING ─── */}
        {phase === 'extracting' && (
          <motion.div key="extracting" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-5xl mb-6 animate-pulse">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI is Processing Your Manual</h3>
            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>{progressMsg}</p>

            <div className="max-w-md mx-auto mb-3 h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <motion.div className="h-full rounded-full"
                animate={{ width: `${progress}%` }}
                style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
                transition={{ duration: 0.5 }} />
            </div>
            <p className="text-sm font-medium" style={{ color: '#a78bfa' }}>{progress}%</p>

            {file && (
              <p className="text-xs mt-4" style={{ color: '#64748b' }}>
                📎 {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </p>
            )}
            <p className="text-xs mt-2" style={{ color: '#475569' }}>This may take 15-30 seconds...</p>
          </motion.div>
        )}

        {/* ─── DONE ─── */}
        {phase === 'done' && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#10b981' }}>Extraction Complete!</h3>
            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>
              AI extracted {exps.length} experiments from your lab manual ({pageCount} pages).
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 max-w-lg mx-auto">
              {[
                { label: 'Experiments', value: exps.length, icon: '🔬' },
                { label: 'Programs', value: exps.length, icon: '💻' },
                { label: 'Viva Q&As', value: exps.reduce((a, e) => a + (e.vivaQuestions?.length || 0), 0), icon: '🎤' },
                { label: 'Exercises', value: exps.reduce((a, e) => a + (e.fillBlanks?.length || 0), 0), icon: '✏️' },
              ].map((s, i) => (
                <div key={i} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-xl font-bold">{s.value}</div>
                  <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mb-6 text-left max-w-lg mx-auto">
              {exps.map((exp, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg mb-2"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{ background: 'rgba(124,58,237,0.12)', color: '#a78bfa' }}>
                    {exp.experimentNumber}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{exp.title}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>{exp.language?.toUpperCase()} • {exp.difficulty}</p>
                  </div>
                  <span className="text-xs" style={{ color: '#10b981' }}>✓</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center flex-wrap">
              <button className="btn-primary" onClick={() => router.push('/practice')}>🚀 Start Practicing</button>
              <button className="btn-secondary" onClick={() => router.push('/experiments')}>View Experiments</button>
              <button className="btn-secondary" onClick={reset}>Upload Another</button>
            </div>
          </motion.div>
        )}

        {/* ─── ERROR ─── */}
        {phase === 'error' && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(244,63,94,0.05)', border: '1px solid rgba(244,63,94,0.2)' }}>
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: '#f43f5e' }}>Processing Failed</h3>
            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>{error}</p>
            <button className="btn-primary" onClick={reset}>Try Again</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
