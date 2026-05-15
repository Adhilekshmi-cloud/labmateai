'use client';
import { motion } from 'framer-motion';

export default function LoadingSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
      {/* Title skeleton */}
      <div className="h-10 w-64 rounded-lg mb-3" style={{ background: 'rgba(255,255,255,0.05)' }} />
      <div className="h-5 w-96 rounded-lg mb-10" style={{ background: 'rgba(255,255,255,0.03)' }} />

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-28 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.04)' }} />
        ))}
      </div>

      {/* Content skeleton */}
      <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="h-6 w-48 rounded-lg mb-6" style={{ background: 'rgba(255,255,255,0.05)' }} />
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-4 rounded" style={{ background: 'rgba(255,255,255,0.03)', width: `${100 - i * 15}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProgressRing({ value, max, size = 60, strokeWidth = 5, color = '#7c3aed' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = max > 0 ? (value / max) * circumference : 0;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color }}>
        {max > 0 ? Math.round((value / max) * 100) : 0}%
      </span>
    </div>
  );
}

export function StatCard({ icon, label, value, color = '#7c3aed', subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl"
      style={{ background: 'rgba(16,17,42,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
          style={{ background: `${color}15` }}>
          {icon}
        </div>
        <div>
          <div className="text-xl font-bold" style={{ color }}>{value}</div>
          <div className="text-xs" style={{ color: '#64748b' }}>{label}</div>
          {subtitle && <div className="text-[10px] mt-0.5" style={{ color: '#475569' }}>{subtitle}</div>}
        </div>
      </div>
    </motion.div>
  );
}
