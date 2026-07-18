import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import OdishaSVG, { districtsData } from '../components/OdishaSVG';
import Pin from '../components/Pin';
import DistrictCard, { getDistrictInfo } from '../components/DistrictCard';

const HIGHLIGHTED_DISTRICTS = [
  { name: 'Kalahandi', label: 'Kalahandi', x: 172.2, y: 320.3, color: '#4a148c' },
  { name: 'Kendujhar', label: 'Keonjhar', x: 430.4, y: 123.2, color: '#1565c0' },
  { name: 'Balangir', label: 'Balangir', x: 180.1, y: 222.9, color: '#f9a825' }
];

export default function OdishaMapDashboard({ onBackToIndia, isHomePage = false }) {
  const navigate = useNavigate();
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Get selected district details if any
  const selectedDistrictData = districtsData.find(d => d.name === selectedDistrict);
  const selectedDistrictInfo = selectedDistrict 
    ? { 
        ...selectedDistrictData, 
        ...getDistrictInfo(selectedDistrict) 
      } 
    : null;

  const handleSelectDistrict = (name) => {
    setSelectedDistrict(prev => prev === name ? null : name);
  };

  const handleBackToIndia = () => {
    if (onBackToIndia) {
      onBackToIndia();
    } else {
      navigate('/');
    }
  };

  return (
    <div style={{
      minHeight: isHomePage ? 'auto' : '100vh',
      background: 'lightseagreen',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: isHomePage ? 'flex-start' : 'center',
      fontFamily: "'Rajdhani', sans-serif",
      padding: 24,
      paddingTop: isHomePage ? 40 : 110,
      paddingBottom: isHomePage ? 40 : 24,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ textAlign: 'center', marginBottom: 24, position: 'relative', width: '100%', maxWidth: 600 }}
      >
        <button 
          onClick={handleBackToIndia}
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(13, 27, 42, 0.15)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            borderRadius: 20,
            padding: '4px 14px',
            color: '#0d1b2a',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'Rajdhani', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transition: 'background 0.2s, color 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#0d1b2a';
            e.currentTarget.style.color = '#white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(13, 27, 42, 0.15)';
            e.currentTarget.style.color = '#0d1b2a';
          }}
        >
          ← India Map
        </button>
        
        <div style={{ color: '#0d1b2a', fontSize: 10, letterSpacing: '0.35em', marginBottom: 4 }}>INTERACTIVE REGIONAL MAP</div>
        <div style={{ color: 'white', fontSize: 28, fontWeight: 700, letterSpacing: '0.15em', fontFamily: "'Teko', sans-serif" }}>
          ODISHA
        </div>
      </motion.div>

      {/* Body: map container */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        width: '100%', 
        maxWidth: 600,
        position: 'relative'
      }}>
        
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            selectedDistrictInfo
              ? { 
                  opacity: 1,
                  scale: 1.25, 
                  x: (300 - selectedDistrictInfo.centroid.x) * 0.25, 
                  y: (275 - selectedDistrictInfo.centroid.y) * 0.25 
                }
              : inView
                ? { opacity: 1, scale: 1, x: 0, y: 0 }
                : {}
          }
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: 'relative', width: '100%' }}
        >
          {/* Dynamic pulsing Glow behind selected district */}
          {selectedDistrictInfo && (
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{
                repeat: Infinity,
                duration: 4
              }}
              style={{
                position: 'absolute',
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${selectedDistrictInfo.color}55 0%, transparent 70%)`,
                top: selectedDistrictInfo.centroid.y,
                left: selectedDistrictInfo.centroid.x,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                zIndex: 1
              }}
            />
          )}

          {/* Permanent pulsing Glows behind highlighted districts (only when not selected) */}
          {HIGHLIGHTED_DISTRICTS.map((district) => {
            if (selectedDistrict === district.name) return null;
            return (
              <motion.div
                key={`glow-${district.name}`}
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.6, 0.35]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4
                }}
                style={{
                  position: 'absolute',
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${district.color}44 0%, transparent 70%)`,
                  top: district.y,
                  left: district.x,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              />
            );
          })}

          {/* Interactive Odisha District Map SVG */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <OdishaSVG 
              selectedDistrict={selectedDistrict}
              hoveredDistrict={hoveredDistrict}
              onSelectDistrict={handleSelectDistrict}
              onHoverDistrict={setHoveredDistrict}
            />
          </div>

          {/* Permanent interactive Pins for highlighted districts */}
          {HIGHLIGHTED_DISTRICTS.map((district) => (
            <motion.div
              key={`pin-${district.name}`}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              style={{
                position: 'absolute',
                top: district.y,
                left: district.x,
                transform: 'translate(-50%, -50%)',
                zIndex: 10
              }}
            >
              <Pin
                color={district.color}
                label={district.label}
                ring={true}
                small={false}
                isActive={selectedDistrict === district.name}
                onClick={() => handleSelectDistrict(district.name)}
              />
            </motion.div>
          ))}

          {/* Interactive Pin component displayed at selected district centroid (only for non-highlighted districts) */}
          {selectedDistrictInfo && !HIGHLIGHTED_DISTRICTS.some(d => d.name === selectedDistrict) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              style={{
                position: 'absolute',
                top: selectedDistrictInfo.centroid.y,
                left: selectedDistrictInfo.centroid.x,
                transform: 'translate(-50%, -50%)',
                zIndex: 10
              }}
            >
              <Pin
                color={selectedDistrictInfo.color}
                label={selectedDistrict === 'Kendujhar' ? 'Keonjhar' : selectedDistrict}
                ring={true}
                small={false}
                isActive={true}
                onClick={() => handleSelectDistrict(selectedDistrict)}
              />
            </motion.div>
          )}

          {/* Centered District Details Popup Card */}
          <AnimatePresence mode="wait">
            {selectedDistrict && (
              <DistrictCard 
                district={selectedDistrict} 
                onClose={() => setSelectedDistrict(null)} 
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
