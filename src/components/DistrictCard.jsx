import React from 'react';
import { motion } from 'framer-motion';

// Mock details for Odisha districts
export const districtDetails = {
  Kendujhar: {
    hq: 'Kendujhar',
    population: '1.8M',
    area: '8,303 km²',
    region: 'North Odisha',
    beneficiaries: '12,400+',
    color: '#1565c0',
    programs: ['Nutrition Basket', 'Anganwadi Training', 'AI Anganwadi']
  },
  Balangir: {
    hq: 'Balangir',
    population: '1.6M',
    area: '6,575 km²',
    region: 'West Odisha',
    beneficiaries: '8,900+',
    color: '#f9a825',
    programs: ['Nutrition Basket', 'Capacity Building', 'Rural Connect']
  },
  Kalahandi: {
    hq: 'Bhawanipatna',
    population: '1.5M',
    area: '7,920 km²',
    region: 'South Odisha',
    beneficiaries: '7,200+',
    color: '#4a148c',
    programs: ['Nutrition Basket', 'Anganwadi Training', 'Dryland Farming']
  },
  Mayurbhanj: {
    hq: 'Baripada',
    population: '2.5M',
    area: '10,418 km²',
    region: 'North Odisha',
    beneficiaries: '18,200+',
    color: '#e65100',
    programs: ['Nutrition Basket', 'Sustainable Agriculture', 'River Delta Connect']
  },
  Sundargarh: {
    hq: 'Sundargarh',
    population: '2.1M',
    area: '9,712 km²',
    region: 'West Odisha',
    beneficiaries: '14,500+',
    color: '#4a148c',
    programs: ['Anganwadi Training', 'AI Anganwadi', 'Rural Health Link']
  },
  Puri: {
    hq: 'Puri',
    population: '1.7M',
    area: '3,479 km²',
    region: 'Coastal Odisha',
    beneficiaries: '9,800+',
    color: '#006064',
    programs: ['Coastal Nets', 'Sea Harvest', 'Pondy Fish']
  },
  Cuttack: {
    hq: 'Cuttack',
    population: '2.6M',
    area: '3,932 km²',
    region: 'Central Odisha',
    beneficiaries: '15,100+',
    color: '#f9a825',
    programs: ['Textile Hub', 'Weave Forward', 'Craft Link']
  },
  Khordha: {
    hq: 'Bhubaneswar',
    population: '2.2M',
    area: '2,813 km²',
    region: 'Central Odisha',
    beneficiaries: '22,000+',
    color: '#2e7d32',
    programs: ['CDR Park', 'HQ Admin', 'AI Anganwadi']
  }
};

// Helper to get fallback details for any district
export function getDistrictInfo(districtName) {
  if (districtDetails[districtName]) {
    return districtDetails[districtName];
  }
  
  // Hash function to generate consistent mock details for other districts
  let hash = 0;
  for (let i = 0; i < districtName.length; i++) {
    hash = districtName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const regions = ['North Odisha', 'South Odisha', 'East Odisha', 'West Odisha', 'Central Odisha'];
  const colors = ['#1565c0', '#e65100', '#4a148c', '#006064', '#f9a825', '#2e7d32'];
  const programsList = ['Nutrition Basket', 'Anganwadi Training', 'Sustainable Fisheries', 'Rural Health Connect', 'Weave Forward'];
  
  const region = regions[Math.abs(hash) % regions.length];
  const color = colors[Math.abs(hash) % colors.length];
  const popVal = ((Math.abs(hash) % 15) / 10 + 0.8).toFixed(1);
  const areaVal = (Math.abs(hash) % 8000 + 1500).toLocaleString();
  const benefVal = (Math.abs(hash) % 10000 + 2000).toLocaleString() + '+';
  
  const count = (Math.abs(hash) % 3) + 1;
  const programs = [];
  for (let i = 0; i < count; i++) {
    programs.push(programsList[(Math.abs(hash) + i) % programsList.length]);
  }

  return {
    hq: districtName,
    population: `${popVal}M`,
    area: `${areaVal} km²`,
    region,
    color,
    beneficiaries: benefVal,
    programs
  };
}

export default function DistrictCard({ district, onClose }) {
  const info = getDistrictInfo(district);
  const displayName = district === 'Kendujhar' ? 'Keonjhar' : district;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }} 
      animate={{ opacity: 1, y: 0, scale: 1 }} 
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      style={{ 
        position: 'absolute', 
        bottom: 24, 
        left: '50%', 
        transform: 'translateX(-50%)', 
        background: 'rgba(10,20,35,0.92)', 
        border: `1px solid ${info.color}55`, 
        borderLeft: `3px solid ${info.color}`, 
        borderRadius: 10, 
        padding: '14px 22px', 
        minWidth: 300, 
        zIndex: 30, 
        backdropFilter: 'blur(12px)', 
        boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${info.color}22`, 
        fontFamily: "'Rajdhani', sans-serif" 
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: info.color, boxShadow: `0 0 8px ${info.color}` }} />
          <span style={{ color: 'white', fontSize: 18, fontWeight: 700, letterSpacing: '0.08em' }}>{displayName.toUpperCase()}</span>
        </div>
        <motion.button 
          whileHover={{ scale: 1.2, rotate: 90 }} 
          whileTap={{ scale: 0.9 }} 
          onClick={onClose} 
          style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}
        >
          ✕
        </motion.button>
      </div>
      <div style={{ 
        display: 'inline-block', 
        background: `${info.color}22`, 
        border: `1px solid ${info.color}44`, 
        borderRadius: 4, 
        padding: '2px 8px', 
        color: info.color, 
        fontSize: 10, 
        fontWeight: 600, 
        letterSpacing: '0.12em', 
        marginBottom: 12 
      }}>
        {info.region.toUpperCase()}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 14 }}>
        {[
          { icon: '🏛', label: 'HQ', value: info.hq }, 
          { icon: '👥', label: 'Population', value: info.population }, 
          { icon: '📐', label: 'Area', value: info.area }
        ].map(({ icon, label, value }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 6, padding: '8px 10px', borderTop: `2px solid ${info.color}44` }}>
            <div style={{ fontSize: 14 }}>{icon}</div>
            <div style={{ color: '#64748b', fontSize: 9, letterSpacing: '0.10em', marginTop: 2 }}>{label.toUpperCase()}</div>
            <div style={{ color: 'white', fontSize: 12, fontWeight: 600, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ color: '#64748b', fontSize: 9, letterSpacing: '0.10em' }}>ACTIVE PROGRAMS</span>
          <span style={{ color: info.color, fontSize: 13, fontWeight: 700 }}>{info.beneficiaries} Beneficiaries</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {info.programs.map((prog) => (
            <span
              key={prog}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 20,
                padding: '4px 10px',
                color: '#cbd5e0',
                fontSize: 10,
                fontWeight: 500,
              }}
            >
              {prog}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
