import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import India from '@react-map/india';
import Pin from '../components/Pin';

// ── DATA ──────────────────────────────────────────────────────────────────────
const highlightedStates = {
  Odisha: { color: '#1565c0', glowColor: 'rgba(21,101,192,0.45)', ring: true, small: false },
};

const statePinPositions = {
  Odisha: { x: '50%', y: '54%' },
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
    .pin-pulse {
      position: absolute; inset: 0;
      border-radius: 50%;
      border: 2px solid currentColor;
      animation: pulse-ring 2s ease-out infinite;
    }
    .pin-pulse-2 { animation-delay: 0.6s; }
  `;
  document.head.appendChild(style);
};
injectStyles();

export default function IndiaMapDashboard({ onSelectOdisha, isNavigatingProp, setIsNavigatingProp }) {
  const navigate = useNavigate();
  const [selected] = useState('Odisha');
  const [localIsNavigating, setLocalIsNavigating] = useState(false);
  
  const isNavigating = isNavigatingProp !== undefined ? isNavigatingProp : localIsNavigating;
  const setIsNavigating = setIsNavigatingProp !== undefined ? setIsNavigatingProp : setLocalIsNavigating;

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const handleMapSelect = (name) => {
    if (name === 'Odisha') {
      setIsNavigating(true);
      setTimeout(() => {
        if (onSelectOdisha) {
          onSelectOdisha();
        } else {
          navigate('/odisha');
        }
      }, 750);
    }
  };

  const handlePinClick = (state) => {
    if (state === 'Odisha') {
      handleMapSelect('Odisha');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'lightseagreen',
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
        animate={isNavigating ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ textAlign: 'center', marginBottom: 24 }}
      >
        <div style={{ color: '#0d1b2a', fontSize: 40, letterSpacing: '0.35em', marginBottom: 4 }}>INTERACTIVE REGIONAL MAP</div>
        <div style={{ color: 'white', fontSize: 28, fontWeight: 700, letterSpacing: '0.15em', fontFamily: "'Teko', sans-serif" }}>
          🇮🇳 INDIA
        </div>
      </motion.div>

      {/* Body: map only */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>

        {/* ── MAP (completely untouched structure except zoom animation integration) ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={
            isNavigating
              ? { scale: 2.8, x: '-5%', y: '-10%', opacity: 0 }
              : inView
                ? { opacity: 1, scale: 1, x: 0, y: 0 }
                : {}
          }
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: 'relative' }}
        >
          {/* Glow Odisha */}
          <motion.div 
            animate={isNavigating ? { scale: 0, opacity: 0 } : { scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }} 
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ 
              position: 'absolute', 
              width: 240, 
              height: 240, 
              borderRadius: '50%', 
              background: 'radial-gradient(circle, rgba(21,101,192,0.38) 0%, transparent 70%)', 
              top: '44%', 
              left: '57%', 
              transform: 'translate(-50%, -50%)', 
              pointerEvents: 'none', 
              zIndex: 1 
            }} 
          />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <India 
              type="select-single" 
              size={800} 
              mapColor="#b8cfe0" 
              strokeColor="#0d1b2a" 
              strokeWidth={1} 
              hoverColor="#7fb3d3" 
              selectColor="#1565c0" 
              hints={false} 
              onSelect={handleMapSelect} 
            />
          </div>

          {Object.entries(statePinPositions).map(([state, pos], i) => {
            const cfg = highlightedStates[state];
            if (!cfg) return null;
            return (
              <motion.div 
                key={state} 
                initial={{ opacity: 0, scale: 0.3 }} 
                animate={isNavigating ? { opacity: 0, scale: 0 } : inView ? { opacity: 1, scale: 1 } : {}} 
                transition={{ delay: isNavigating ? 0 : 0.4 + i * 0.12, type: 'spring', stiffness: 280, damping: 20 }}
                style={{ position: 'absolute', top: pos.y, left: pos.x, transform: 'translate(-50%, -50%)', zIndex: 10 }}
              >
                <Pin 
                  color= 'rgb(126, 147, 20)' 
                  label={state} 
                  subLabel={state === 'Odisha' ? 'Click here to know more' : undefined}
                  ring={cfg.ring} 
                  small={cfg.small} 
                  isActive={selected === state} 
                  onClick={() => handlePinClick(state)} 
                />
              </motion.div>
            );
          })}
        </motion.div>
        {/* ── END MAP ── */}
      </div>
    </div>
  );
}
