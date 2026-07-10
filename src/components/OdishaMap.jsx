import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import India from '@react-map/india';

// ── DATA ──────────────────────────────────────────────────────────────────────
const highlightedStates = {
  Odisha:       { color: '#74e770', glowColor: 'rgba(26, 243, 91, 0.45)',  ring: true,  small: false },
};

const statePinPositions = {
  Odisha:       { x: '50%', y: '54%' },
};

// ── STYLES ────────────────────────────────────────────────────────────────────
const injectStyles = () => {
  if (document.getElementById('india-map-styles')) return;
  const style = document.createElement('style');
  style.id = 'india-map-styles';
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Teko:wght@300;400;500&display=swap');
    @keyframes pulse-ring {
      0%   { transform: scale(1);   opacity: 0.9; }
      70%  { transform: scale(2.6); opacity: 0;   }
      100% { transform: scale(2.6); opacity: 0;   }
    }
    @keyframes spin-orbit {
      from { transform: rotate(0deg) translateX(14px) rotate(0deg); }
      to   { transform: rotate(360deg) translateX(14px) rotate(-360deg); }
    }
    .pin-pulse {
      position: absolute; inset: 0;
      border-radius: 50%;
      border: 2px solid currentColor;
      animation: pulse-ring 2s ease-out infinite;
    }
    .pin-pulse-2 { animation-delay: 0.6s; }
    .orbit-dot {
      position: absolute;
      width: 5px; height: 5px;
      border-radius: 50%;
      background: #f9a825;
      top: 50%; left: 50%;
      margin-top: -2.5px; margin-left: -2.5px;
      animation: spin-orbit 2.5s linear infinite;
    }
  `;
  document.head.appendChild(style);
};
injectStyles();

// ── PIN COMPONENT (map — untouched logic) ─────────────────────────────────────
function Pin({ color, label, ring, small, isActive, onClick }) {
  const size = small ? 18 : 24;
  return (
    <motion.div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.95 }}>
      <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {ring && (<><div className="pin-pulse" style={{ color, borderColor: color }} /><div className="pin-pulse pin-pulse-2" style={{ color, borderColor: color }} /></>)}
        {small && <div className="orbit-dot" />}
        <motion.div
          animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 1 }}
          transition={{ duration: 0.4 }}
          style={{ width: size * 0.75, height: size * 0.75, borderRadius: '50%', background: color, border: '2.5px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, boxShadow: isActive ? `0 0 18px ${color}, 0 0 6px ${color}` : `0 0 8px ${color}88` }}
        >
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />
        </motion.div>
      </div>
      <motion.span animate={{ opacity: isActive ? 1 : 0.85, x: isActive ? 2 : 0 }} style={{ color: isActive ? 'white' : '#cbd5e0', fontSize: small ? 10 : 12, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: '0.06em', textShadow: '0 1px 6px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>
        {label}
      </motion.span>
    </motion.div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function IndiaMapDashboard() {
  const [selected, setSelected] = useState('Odisha');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const handlePinClick  = (state) => setSelected(prev => prev === state ? null : state);
  const handleMapSelect = (name)  => { if (highlightedStates[name]) setSelected(prev => prev === name ? null : name); };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#256f38',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Rajdhani', sans-serif",
      padding: 24,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ textAlign: 'center', marginBottom: 24 }}
      >
        <div style={{ color: '#0d1b2a', fontSize: 10, letterSpacing: '0.35em', marginBottom: 4 }}>INTERACTIVE REGIONAL MAP</div>
        <div style={{ color: 'white', fontSize: 28, fontWeight: 700, letterSpacing: '0.15em', fontFamily: "'Teko', sans-serif" }}>
          🇮🇳 INDIA
        </div>
      </motion.div>

      {/* Body: map only */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>

        {/* ── MAP (completely untouched) ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative' }}
        >
          {/* Glow Odisha */}
          <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(21,101,192,0.38) 0%, transparent 70%)', top: '44%', left: '57%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 1 }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <India type="select-single" size={800} mapColor="#b8cfe0" strokeColor="#0d1b2a" strokeWidth={1} hoverColor="#7fb3d3" selectColor="#1565c0" hints={false} onSelect={handleMapSelect} />
          </div>

          {Object.entries(statePinPositions).map(([state, pos], i) => {
            const cfg = highlightedStates[state];
            if (!cfg) return null;
            return (
              <motion.div key={state} initial={{ opacity: 0, scale: 0.3 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.12, type: 'spring', stiffness: 280, damping: 20 }}
                style={{ position: 'absolute', top: pos.y, left: pos.x, transform: 'translate(-50%, -50%)', zIndex: 10 }}>
                <Pin color={cfg.color} label={state} ring={cfg.ring} small={cfg.small} isActive={selected === state} onClick={() => handlePinClick(state)} />
              </motion.div>
            );
          })}
        </motion.div>
        {/* ── END MAP ── */}
      </div>
    </div>
  );
}