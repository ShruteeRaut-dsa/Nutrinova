import React from 'react';
import { motion } from 'framer-motion';

export default function Pin({ color, label, subLabel, ring, small, isActive, onClick }) {
  const size = small ? 18 : 24;
  return (
    <motion.div 
      onClick={onClick} 
      style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }} 
      whileHover={{ scale: 1.15 }} 
      whileTap={{ scale: 0.95 }}
    >
      <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {ring && (
          <>
            <div className="pin-pulse" style={{ color, borderColor: color }} />
            <div className="pin-pulse pin-pulse-2" style={{ color, borderColor: color }} />
          </>
        )}
        {small && <div className="orbit-dot" />}
        <motion.div
          animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 1 }}
          transition={{ duration: 0.4 }}
          style={{ 
            width: size * 0.75, 
            height: size * 0.75, 
            borderRadius: '50%', 
            background: color, 
            border: '2.5px solid white', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            zIndex: 2, 
            boxShadow: isActive ? `0 0 18px ${color}, 0 0 6px ${color}` : `0 0 8px ${color}88` 
          }}
        >
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />
        </motion.div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
        <motion.span 
          animate={{ opacity: isActive ? 1 : 0.85, x: isActive ? 2 : 0 }} 
          style={{ 
            color: isActive ? 'white' : '#cbd5e0', 
            fontSize: small ? 10 : 12, 
            fontFamily: "'Rajdhani', sans-serif", 
            fontWeight: 700, 
            letterSpacing: '0.06em', 
            textShadow: '0 1px 6px rgba(0,0,0,0.9)', 
            whiteSpace: 'nowrap' 
          }}
        >
          {label}
        </motion.span>
        {subLabel && (
          <span style={{ 
            color: 'black', 
            fontSize: 9, 
            fontFamily: "'Rajdhani', sans-serif", 
            fontWeight: 600, 
            letterSpacing: '0.04em', 
            textShadow: '0 1px 4px rgba(0,0,0,0.9)', 
            whiteSpace: 'nowrap',
            marginTop: 2
          }}>
            {subLabel}
          </span>
        )}
      </div>
    </motion.div>
  );
}
