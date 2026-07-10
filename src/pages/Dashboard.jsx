import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, MapPin, Award, Shield, ArrowRight, Activity, Calendar, Heart, VolumeX, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = parseInt(target.replace(/[^0-9]/g, ""), 10);
          if (isNaN(end)) {
            setCount(target);
            return;
          }
          const startTime = performance.now();

          const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress); // easeOutQuad
            setCount(Math.floor(easeProgress * end));

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(updateCounter);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  const hasPlus = target.includes("+");
  return <span ref={elementRef}>{count.toLocaleString()}{hasPlus ? "+" : ""}{suffix}</span>;
}

// Custom structured mock analytics data for charts
const analyticsData = {
  Kendujhar: {
    donut: [
      { name: 'Sensory & Cognitive', value: 38, color: 'var(--color-emerald)' },
      { name: 'Language & Literacy', value: 28, color: 'var(--color-cyan)' },
      { name: 'Motor Skills', value: 18, color: 'var(--color-indigo)' },
      { name: 'Social & Emotional', value: 16, color: 'var(--color-rose)' }
    ],
    bars: [
      { label: 'Nutrition', achieved: 950, target: 1000, unit: 'Baskets' },
      { label: 'Caregivers', achieved: 320, target: 350, unit: 'Workers' },
      { label: 'Children', achieved: 2400, target: 2500, unit: 'Impacted' }
    ],
    trend: [
      { label: 'Q1', value: 450 },
      { label: 'Q2', value: 680 },
      { label: 'Q3', value: 850 },
      { label: 'Q4', value: 950 }
    ],
    summary: {
      baskets: "950",
      workers: "320",
      children: "2,400",
      highlights: "Strong Q4 growth with 94% compliance; IoT sensory boards expanded to 10 classrooms."
    }
  },
  Balangir: {
    donut: [
      { name: 'Sensory & Cognitive', value: 34, color: 'var(--color-emerald)' },
      { name: 'Language & Literacy', value: 24, color: 'var(--color-cyan)' },
      { name: 'Motor Skills', value: 22, color: 'var(--color-indigo)' },
      { name: 'Social & Emotional', value: 20, color: 'var(--color-rose)' }
    ],
    bars: [
      { label: 'Nutrition', achieved: 800, target: 900, unit: 'Baskets' },
      { label: 'Caregivers', achieved: 280, target: 300, unit: 'Workers' },
      { label: 'Children', achieved: 2100, target: 2200, unit: 'Impacted' }
    ],
    trend: [
      { label: 'Q1', value: 380 },
      { label: 'Q2', value: 520 },
      { label: 'Q3', value: 710 },
      { label: 'Q4', value: 800 }
    ],
    summary: {
      baskets: "800",
      workers: "280",
      children: "2,100",
      highlights: "Weekly food basket distribution achieved 88% coverage; Sevika training expanded by 3 new blocks."
    }
  },
  Kalahandi: {
    donut: [
      { name: 'Sensory & Cognitive', value: 32, color: 'var(--color-emerald)' },
      { name: 'Language & Literacy', value: 22, color: 'var(--color-cyan)' },
      { name: 'Motor Skills', value: 26, color: 'var(--color-indigo)' },
      { name: 'Social & Emotional', value: 20, color: 'var(--color-rose)' }
    ],
    bars: [
      { label: 'Nutrition', achieved: 600, target: 800, unit: 'Baskets' },
      { label: 'Caregivers', achieved: 240, target: 300, unit: 'Workers' },
      { label: 'Children', achieved: 1700, target: 2000, unit: 'Impacted' }
    ],
    trend: [
      { label: 'Q1', value: 290 },
      { label: 'Q2', value: 410 },
      { label: 'Q3', value: 540 },
      { label: 'Q4', value: 600 }
    ],
    summary: {
      baskets: "600",
      workers: "240",
      children: "1,700",
      highlights: "Growth monitoring tools deployed to all 240 Anganwadis; BMI tracking coverage reached 90%."
    }
  },
  General: {
    donut: [
      { name: 'Sensory & Cognitive', value: 35, color: 'var(--color-emerald)' },
      { name: 'Language & Literacy', value: 25, color: 'var(--color-cyan)' },
      { name: 'Motor Skills', value: 21, color: 'var(--color-indigo)' },
      { name: 'Social & Emotional', value: 19, color: 'var(--color-rose)' }
    ],
    bars: [
      { label: 'Nutrition', achieved: 2350, target: 2700, unit: 'Baskets' },
      { label: 'Caregivers', achieved: 840, target: 950, unit: 'Workers' },
      { label: 'Children', achieved: 6200, target: 6700, unit: 'Impacted' }
    ],
    trend: [
      { label: 'Q1', value: 1120 },
      { label: 'Q2', value: 1610 },
      { label: 'Q3', value: 2100 },
      { label: 'Q4', value: 2350 }
    ],
    summary: {
      baskets: "2,350",
      workers: "840",
      children: "6,200",
      highlights: "Statewide capacity building and nutrition initiatives successfully serving rural Odisha focus zones."
    }
  }
};

export default function Dashboard() {
  const [hoveredState, setHoveredState] = useState(null);
  const [selectedState, setSelectedState] = useState('General');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeChartTab, setActiveChartTab] = useState('donut');
  const [hoveredDonutSlice, setHoveredDonutSlice] = useState(null);
  const [hoveredTrendPoint, setHoveredTrendPoint] = useState(null);

  const overallKpis = [
    { label: "Baskets Delivered", value: "3,200+", desc: "Supplemental TB support packs", icon: Shield, color: "emerald" },
    { label: "Workers Certified", value: "1,040+", desc: "Anganwadi Sevikas trained", icon: Award, color: "emerald" },
    { label: "Children Impacted", value: "8,500+", desc: "Active digital beneficiaries", icon: Users, color: "cyan" },
    { label: "Districts Reached", value: "3 Districts", desc: "Active healthcare zones", icon: MapPin, color: "cyan" }
  ];

  const stateDetails = {
    Kendujhar: {
      name: "Kendujhar",
      status: "Active District Focus",
      workers: "320 Sevikas Certified",
      baskets: "950 TB Baskets Delivered",
      children: "2,400 Children Impacted",
      districts: "North-Central Odisha",
      color: "var(--color-emerald)",
      highlights: "94% BMI reporting compliance; IoT voice board pilots live in 10 Keonjhar classrooms."
    },
    Balangir: {
      name: "Balangir",
      status: "Active District Focus",
      workers: "280 Sevikas Certified",
      baskets: "800 TB Baskets Delivered",
      children: "2,100 Children Impacted",
      districts: "Western Odisha",
      color: "var(--color-cyan)",
      highlights: "Delivered monthly supplemental Nutrition Baskets directly to enrolled TB patients in rural blocks."
    },
    Kalahandi: {
      name: "Kalahandi",
      status: "Active District Focus",
      workers: "240 Sevikas Certified",
      baskets: "600 TB Baskets Delivered",
      children: "1,700 Children Impacted",
      districts: "South-Western Odisha",
      color: "var(--color-indigo)",
      highlights: "Growth monitoring and clinical child nutrition Sevika certification successfully completed."
    },
    General: {
      name: "Odisha Footprint",
      status: "Project Scope",
      workers: "840 Sevikas Certified",
      baskets: "2,350 TB Baskets Delivered",
      children: "6,200 Children Impacted",
      districts: "Kendujhar, Balangir, Kalahandi",
      color: "var(--color-emerald)",
      highlights: "Systemic healthcare and education capacity building scaled across focus districts of Odisha."
    }
  };

  const activeStateData = stateDetails[hoveredState] || stateDetails[selectedState] || stateDetails.General;

  const programs = [
    {
      title: "Nutrition Basket",
      desc: "High-protein supplementation directly delivered to TB patients to reverse wasting and support medication compliance.",
      route: "/what-we-do/nutrition-basket",
      videoSrc: "/WhatsApp Video 2026-06-24 at 01.16.44.mp4",
      poster: "/basket.png",
      color: "var(--color-emerald)",
      icon: Shield,
      stat: "3,200+ Distributed"
    },
    {
      title: "Anganwadi Training",
      desc: "Empowering rural child caregivers and teachers with growth monitoring, cognitive toys, and modern child pedagogy.",
      route: "/what-we-do/anganwadi-training",
      videoSrc: "/aganwadi.mp4",
      poster: "/training.png",
      color: "var(--color-emerald)",
      icon: Award,
      stat: "1,040+ Workers Certified"
    },
    {
      title: "AI Anganwadi Project",
      desc: "Immersive cognitive learning using voice AI boards, Augmented Reality sensory decks, and offline digital screens.",
      route: "/what-we-do/ai-anganwadi",
      videoSrc: "/ai aganwadi.mp4",
      poster: "/ai aganwadi.png",
      color: "var(--color-cyan)",
      icon: Activity,
      stat: "8,500+ Children Impacted"
    }
  ];

  const activities = [
    {
      date: "June 2026",
      title: "IoT Sensory Board Deployed",
      location: "Keonjhar, Odisha",
      desc: "10 new digital Anganwadi centers equipped with offline sensory game boards, tracking cognitive scores for 240+ preschoolers.",
      tag: "AI Anganwadi",
      color: "cyan"
    },
    {
      date: "May 2026",
      title: "Sevika Certification Completed",
      location: "Kalahandi, Odisha",
      desc: "240 Anganwadi workers successfully completed the clinical child nutrition and BMI tracking certification curriculum.",
      tag: "Training",
      color: "emerald"
    },
    {
      date: "April 2026",
      title: "1,200 TB Baskets Distributed",
      location: "Balangir, Odisha",
      desc: "Delivered monthly high-protein supplemental Nutrition Baskets directly to enrolled tuberculosis patients in rural blocks.",
      tag: "Nutrition Basket",
      color: "emerald"
    },
    {
      date: "March 2026",
      title: "AR Flashcards Launch",
      location: "Purulia, West Bengal",
      desc: "Distributed interactive 3D augmented reality sensory flashcard decks to 12 rural preschool classrooms.",
      tag: "AI Anganwadi",
      color: "cyan"
    }
  ];

  const partners = [
    { name: "National Health Mission", logo: "🏥 NHM India" },
    { name: "Ministry of Women & Child Development", logo: "🏛️ MWCD" },
    { name: "Odisha State Health Society", logo: "🌾 OSHS" },
    { name: "Tata Trusts", logo: "🤝 TATA TRUSTS" },
    { name: "Cognitive Health Foundation", logo: "🧠 CHF" }
  ];

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '100px', backgroundColor: 'var(--bg-primary)' }}>
      {/* Header section with glassmorphism glow */}
      <section style={{
        position: 'relative',
        padding: '130px 0 60px 0',
        background: 'linear-gradient(180deg, rgba(46, 125, 50, 0.05) 0%, transparent 100%)',
        overflow: 'hidden',
        textAlign: 'center'
      }}>
        <div className="glow-blur-emerald" style={{ top: '-10%', left: '30%', opacity: 0.15 }} />
        <div className="container">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', display: 'inline-block' }}
          >
            REAL-TIME DATA DASHBOARD
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, color: 'var(--text-light)', marginTop: '8px', letterSpacing: '-0.02em' }}
          >
            NutriNova <span className="gradient-text">Interactive Dashboard</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ maxWidth: '750px', margin: '16px auto 0 auto', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.6 }}
          >
            Verifiable healthcare indices, digital learning metrics, and nutritional distribution statistics tracked live across active rural zones.
          </motion.p>
        </div>
      </section>

      {/* KPI Counters Section */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="kpi-grid">
          <style>{`
            @media (max-width: 1024px) {
              .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
            }
            @media (max-width: 520px) {
              .kpi-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
          {overallKpis.map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel" 
                style={{ 
                  padding: '28px 24px', 
                  position: 'relative', 
                  backgroundColor: 'var(--bg-card)', 
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '24px',
                  right: '24px',
                  color: kpi.color === 'emerald' ? 'var(--color-emerald)' : 'var(--color-cyan)',
                  opacity: 0.8
                }}>
                  <KpiIcon size={22} />
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{kpi.label}</span>
                <h3 style={{ fontSize: '36px', color: 'var(--text-light)', fontWeight: 800, margin: '8px 0 4px 0', fontFamily: 'var(--font-heading)' }}>
                  <AnimatedCounter target={kpi.value} />
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{kpi.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Main Interactive Split Section (Interactive Charts & Analytics) */}
      <section className="container" style={{ marginBottom: '80px' }}>
        {/* District Filter Selector Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '40px',
          padding: '6px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-full)',
          maxWidth: '650px',
          margin: '0 auto 40px auto',
          border: '1px solid var(--border-light)'
        }}>
          {[
            { key: 'General', label: 'All Districts' },
            { key: 'Kendujhar', label: 'Kendujhar' },
            { key: 'Balangir', label: 'Balangir' },
            { key: 'Kalahandi', label: 'Kalahandi' }
          ].map((tab) => {
            const isSelected = selectedState === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedState(tab.key)}
                style={{
                  padding: '10px 24px',
                  borderRadius: 'var(--radius-full)',
                  border: 'none',
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'transparent',
                  color: isSelected ? 'var(--color-emerald)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  boxShadow: isSelected ? 'var(--shadow-sm)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <MapPin size={14} style={{ color: isSelected ? 'var(--color-emerald)' : 'var(--text-muted)' }} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '40px', alignItems: 'stretch' }} className="map-split-grid">
          <style>{`
            @media (max-width: 990px) {
              .map-split-grid { grid-template-columns: 1fr !important; gap: 30px !important; }
            }
          `}</style>

          {/* Left Panel: Dynamic SVG Charts */}
          <div className="glass-panel" style={{ padding: '36px 30px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            <div className="glow-blur-cyan" style={{ bottom: '-10%', right: '-10%', opacity: 0.08 }} />
            
            {/* Chart Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Activity size={20} style={{ color: 'var(--color-emerald)' }} /> Interactive Analytics Hub
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Real-time indicators for {stateDetails[selectedState].name}
                </p>
              </div>

              {/* Chart Selector Tabs */}
              <div style={{ display: 'flex', gap: '6px', backgroundColor: 'rgba(46, 125, 50, 0.05)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
                <button
                  onClick={() => setActiveChartTab('donut')}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: activeChartTab === 'donut' ? 'var(--bg-card)' : 'transparent',
                    color: activeChartTab === 'donut' ? 'var(--color-emerald)' : 'var(--text-secondary)',
                    boxShadow: activeChartTab === 'donut' ? 'var(--shadow-sm)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  🍩 Cognitive Growth
                </button>
                <button
                  onClick={() => setActiveChartTab('trend')}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: activeChartTab === 'trend' ? 'var(--bg-card)' : 'transparent',
                    color: activeChartTab === 'trend' ? 'var(--color-emerald)' : 'var(--text-secondary)',
                    boxShadow: activeChartTab === 'trend' ? 'var(--shadow-sm)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  📈 Progress Trend
                </button>
              </div>
            </div>

            {/* Chart Wrapper Container */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '320px' }}>
              {activeChartTab === 'donut' ? (
                /* DONUT CHART: COGNITIVE MILESTONES */
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px', width: '100%', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: '280px', height: '280px' }}>
                    <svg viewBox="0 0 280 280" width="100%" height="100%">
                      <defs>
                        <radialGradient id="donut-center-glow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="rgba(46, 125, 50, 0.05)" />
                          <stop offset="100%" stopColor="transparent" />
                        </radialGradient>
                      </defs>
                      <circle cx="140" cy="140" r="80" fill="url(#donut-center-glow)" />
                      {(() => {
                        const R = 80;
                        const C = 2 * Math.PI * R; // ~502.65
                        let accumulatedPct = 0;
                        const data = analyticsData[selectedState].donut;
                        
                        return data.map((item, idx) => {
                          const pct = item.value;
                          const length = (pct / 100) * C;
                          const offset = C - (accumulatedPct / 100) * C;
                          accumulatedPct += pct;
                          const isHovered = hoveredDonutSlice === idx;

                          return (
                            <circle
                              key={idx}
                              cx="140"
                              cy="140"
                              r={R}
                              fill="transparent"
                              stroke={item.color}
                              strokeWidth={isHovered ? 24 : 16}
                              strokeDasharray={`${length} ${C}`}
                              strokeDashoffset={offset}
                              transform="rotate(-90 140 140)"
                              style={{
                                cursor: 'pointer',
                                transition: 'stroke-width 0.3s, filter 0.3s',
                                filter: isHovered ? 'drop-shadow(0 0 8px rgba(0,0,0,0.15))' : 'none'
                              }}
                              onMouseEnter={() => setHoveredDonutSlice(idx)}
                              onMouseLeave={() => setHoveredDonutSlice(null)}
                            />
                          );
                        });
                      })()}

                      {/* Donut Center Label */}
                      {hoveredDonutSlice !== null ? (
                        <g pointerEvents="none">
                          <text x="140" y="130" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            {analyticsData[selectedState].donut[hoveredDonutSlice].name}
                          </text>
                          <text x="140" y="162" textAnchor="middle" fill="var(--text-light)" fontSize="32" fontWeight="800">
                            {analyticsData[selectedState].donut[hoveredDonutSlice].value}%
                          </text>
                        </g>
                      ) : (
                        <g pointerEvents="none">
                          <text x="140" y="130" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Sensory Focus
                          </text>
                          <text x="140" y="162" textAnchor="middle" fill="var(--text-light)" fontSize="28" fontWeight="800">
                            Milestones
                          </text>
                        </g>
                      )}
                    </svg>
                  </div>

                  {/* Donut Legend */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, minWidth: '200px' }}>
                    {analyticsData[selectedState].donut.map((item, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setHoveredDonutSlice(idx)}
                        onMouseLeave={() => setHoveredDonutSlice(null)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 14px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: hoveredDonutSlice === idx ? 'rgba(46, 125, 50, 0.05)' : 'transparent',
                          transition: 'all 0.2s',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: item.color, flexShrink: 0 }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{item.name}</span>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-light)' }}>{item.value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* AREA TREND CHART: PROGRESS OVER QUARTERS */
                <div style={{ width: '100%' }}>
                  {(() => {
                    const data = analyticsData[selectedState].trend;
                    const trendValues = data.map(t => t.value);
                    const maxVal = Math.max(...trendValues) * 1.1; // headroom
                    
                    const points = data.map((t, idx) => {
                      const x = 60 + idx * 125; // x range: 60 to 435
                      const y = 220 - (t.value / maxVal) * 150; // max height = 150px, bottom offset = 220
                      return { x, y, val: t.value, label: t.label };
                    });

                    const pathD = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;
                    const areaD = `M ${points[0].x} 220 L ${points.map(p => `${p.x} ${p.y}`).join(' L ')} L ${points[points.length - 1].x} 220 Z`;

                    return (
                      <div style={{ position: 'relative', width: '100%' }}>
                        <svg viewBox="0 0 500 260" width="100%" height="100%" style={{ overflow: 'visible' }}>
                          <defs>
                            <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="var(--color-emerald)" stopOpacity="0.25" />
                              <stop offset="100%" stopColor="var(--color-emerald)" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>

                          {/* Chart Grid Lines */}
                          <line x1="50" y1="70" x2="450" y2="70" stroke="rgba(0,0,0,0.04)" strokeDasharray="4 4" />
                          <line x1="50" y1="145" x2="450" y2="145" stroke="rgba(0,0,0,0.04)" strokeDasharray="4 4" />
                          <line x1="50" y1="220" x2="450" y2="220" stroke="rgba(0,0,0,0.08)" />

                          {/* Area Path */}
                          <path d={areaD} fill="url(#area-gradient)" style={{ transition: 'all 0.5s' }} />

                          {/* Line Path */}
                          <path d={pathD} fill="none" stroke="var(--color-emerald)" strokeWidth="3" strokeLinecap="round" style={{ transition: 'all 0.5s' }} />

                          {/* Interactive Points */}
                          {points.map((p, idx) => {
                            const isHovered = hoveredTrendPoint === idx;
                            return (
                              <g key={idx}>
                                <circle
                                  cx={p.x}
                                  cy={p.y}
                                  r={isHovered ? 8 : 5}
                                  fill="var(--bg-card)"
                                  stroke="var(--color-emerald)"
                                  strokeWidth="3.5"
                                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                  onMouseEnter={() => setHoveredTrendPoint(idx)}
                                  onMouseLeave={() => setHoveredTrendPoint(null)}
                                />
                                {/* Label values */}
                                <text x={p.x} y="242" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="600">
                                  {p.label}
                                </text>

                                {/* Tooltip display on hover */}
                                {isHovered && (
                                  <g>
                                    <rect x={p.x - 36} y={p.y - 34} width="72" height="24" rx="6" fill="var(--text-light)" />
                                    <text x={p.x} y={p.y - 18} textAnchor="middle" fill="var(--bg-card)" fontSize="11" fontWeight="700">
                                      {p.val} units
                                    </text>
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: KPI Target Comparison & Metrics Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Target Alignment Bar Chart Card */}
            <div className="glass-panel" style={{ padding: '30px 24px', position: 'relative', overflow: 'hidden' }}>
              <h4 style={{ fontSize: '15px', color: 'var(--text-light)', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <TrendingUp size={16} style={{ color: 'var(--color-emerald)' }} /> Goal Alignment (Achieved vs Target)
              </h4>

              {/* Custom SVG Bar Chart */}
              <div style={{ width: '100%', height: '180px', marginTop: '10px' }}>
                <svg viewBox="0 0 320 180" width="100%" height="100%">
                  {/* Grid Lines */}
                  <line x1="40" y1="30" x2="300" y2="30" stroke="rgba(0,0,0,0.03)" />
                  <line x1="40" y1="85" x2="300" y2="85" stroke="rgba(0,0,0,0.03)" />
                  <line x1="40" y1="140" x2="300" y2="140" stroke="rgba(0,0,0,0.08)" />

                  {/* Render dynamic columns */}
                  {analyticsData[selectedState].bars.map((bar, idx) => {
                    const x = 50 + idx * 90;
                    // Scale values so that target is 100% height (max height = 110px)
                    const targetH = 100;
                    const achievedRatio = bar.achieved / bar.target;
                    const achievedH = Math.min(1.1, achievedRatio) * targetH;

                    // Set visual colors
                    const color = idx === 0 ? 'var(--color-emerald)' : (idx === 1 ? 'var(--color-cyan)' : 'var(--color-indigo)');

                    return (
                      <g key={idx}>
                        {/* Target Bar (Shadow/Outline Backer) */}
                        <rect
                          x={x}
                          y={140 - targetH}
                          width="16"
                          height={targetH}
                          fill="rgba(31, 41, 55, 0.05)"
                          rx="4"
                        />
                        {/* Achieved Bar (Animated) */}
                        <motion.rect
                          x={x}
                          y={140 - achievedH}
                          width="16"
                          initial={{ height: 0, y: 140 }}
                          animate={{ height: achievedH, y: 140 - achievedH }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          fill={color}
                          rx="4"
                        />
                        {/* Label */}
                        <text x={x + 8} y="156" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontWeight="700">
                          {bar.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Bar Legend */}
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginTop: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: 'rgba(31, 41, 55, 0.05)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>Target</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: 'var(--color-emerald)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>Achieved</span>
                </div>
              </div>
            </div>

            {/* Selected District Stats Card */}
            <motion.div
              key={selectedState}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel"
              style={{
                padding: '28px 24px',
                borderLeft: `4px solid ${stateDetails[selectedState].color || 'var(--color-emerald)'}`,
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                justifyContent: 'space-between'
              }}
            >
              <div>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: stateDetails[selectedState].color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  backgroundColor: `${stateDetails[selectedState].color}12`,
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  alignSelf: 'flex-start',
                  display: 'inline-block',
                  marginBottom: '10px'
                }}>
                  {stateDetails[selectedState].status}
                </span>

                <h3 style={{ fontSize: '22px', color: 'var(--text-light)', fontWeight: 800 }}>
                  {stateDetails[selectedState].name === "Odisha Footprint" ? "Statewide Focus" : stateDetails[selectedState].name + " Region"}
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', marginBottom: '20px' }}>
                  Districts Covered: <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>{stateDetails[selectedState].districts}</span>
                </p>

                {/* Micro Stats List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Basket Support</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-light)' }}>{stateDetails[selectedState].baskets}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Workers Trained</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-light)' }}>{stateDetails[selectedState].workers}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Preschoolers Impacted</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-light)' }}>{stateDetails[selectedState].children}</span>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '12px 16px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                fontSize: '12px',
                lineHeight: 1.5,
                color: 'var(--text-secondary)',
                fontStyle: 'italic',
                border: '1px solid var(--border-light)'
              }}>
                <strong>Focus Highlight:</strong> {stateDetails[selectedState].highlights}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clickable Program Cards Grid with Video Background Hover */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>EXPLORE FOCAL PROGRAMS</span>
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Initiatives Driving Change</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Click any program below to open its dedicated metrics page.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }} className="program-hover-grid">
          <style>{`
            @media (max-width: 900px) {
              .program-hover-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
          {programs.map((prog, idx) => {
            const ProgIcon = prog.icon;
            const isHovered = hoveredCard === idx;
            return (
              <Link to={prog.route} key={idx}>
                <motion.div
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{ y: -8 }}
                  className="glass-panel"
                  style={{
                    height: '380px',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '36px',
                    cursor: 'pointer',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {/* Standard Static Card Image Cover */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `url(${prog.poster})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.15,
                    zIndex: 1,
                    transition: 'all 0.5s ease'
                  }} />

                  {/* HTML5 Looping Background Video */}
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: isHovered ? 0.35 : 0,
                      zIndex: 2,
                      transition: 'opacity 0.6s ease'
                    }}
                  >
                    <source src={prog.videoSrc} type="video/mp4" />
                  </video>

                  {/* Gradient Card Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: isHovered
                      ? 'linear-gradient(180deg, rgba(7, 9, 14, 0.1) 0%, rgba(7, 9, 14, 0.85) 100%)'
                      : 'linear-gradient(180deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.85) 90%)',
                    zIndex: 3,
                    transition: 'all 0.5s ease'
                  }} />

                  {/* Card Main Text Content */}
                  <div style={{
                    position: 'relative',
                    zIndex: 4,
                    color: isHovered ? 'var(--text-bright)' : 'var(--text-primary)',
                    transition: 'color 0.4s ease'
                  }}>
                    {/* Animated Icon Container */}
                    <motion.div
                      animate={isHovered ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] } : {}}
                      transition={{ duration: 0.6 }}
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: isHovered ? 'rgba(255,255,255,0.15)' : 'rgba(46, 125, 50, 0.08)',
                        border: isHovered ? '1px solid rgba(255,255,255,0.25)' : '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isHovered ? 'var(--text-bright)' : 'var(--color-emerald)',
                        marginBottom: '20px',
                        transition: 'all 0.4s ease'
                      }}
                    >
                      <ProgIcon size={22} />
                    </motion.div>

                    <span style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: isHovered ? 'var(--color-cyan)' : 'var(--color-emerald)',
                      transition: 'color 0.4s ease'
                    }}>
                      {prog.stat}
                    </span>
                    
                    <h3 style={{
                      fontSize: '24px',
                      fontWeight: 800,
                      margin: '6px 0 12px 0',
                      lineHeight: 1.25
                    }}>
                      {prog.title}
                    </h3>
                    
                    <p style={{
                      fontSize: '14px',
                      lineHeight: 1.6,
                      color: isHovered ? 'rgba(255, 255, 255, 0.8)' : 'var(--text-secondary)',
                      marginBottom: '16px',
                      transition: 'color 0.4s ease'
                    }}>
                      {prog.desc}
                    </p>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 700,
                      fontSize: '13px',
                      color: isHovered ? 'var(--text-bright)' : 'var(--color-emerald)',
                      transition: 'color 0.4s ease'
                    }}>
                      Open Live Dashboard <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Activities Vertical Timeline */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>CHRONOLOGICAL UPDATE FEED</span>
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Recent Activity & Field Logs</h2>
        </div>

        <div className="timeline-container">
          <div className="timeline-line" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'relative', zIndex: 2 }}>
            {activities.map((act, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: isEven ? 'flex-start' : 'flex-end',
                    width: '100%',
                    position: 'relative'
                  }}
                  className="timeline-item-row"
                >
                  <style>{`
                    .timeline-item-row {
                      display: flex !important;
                    }
                    @media (max-width: 768px) {
                      .timeline-item-row {
                        justify-content: flex-start !important;
                        padding-left: 50px !important;
                      }
                      .timeline-item-card {
                        width: 100% !important;
                      }
                      .timeline-node {
                        left: 24px !important;
                        transform: translate(-50%, -50%) !important;
                      }
                    }
                  `}</style>

                  {/* Pulsing Timeline Node */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="timeline-node"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '28px',
                      transform: 'translate(-50%, -50%)',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: act.color === 'emerald' ? 'var(--color-emerald)' : 'var(--color-cyan)',
                      border: '4px solid var(--bg-primary)',
                      zIndex: 3,
                      boxShadow: '0 0 10px rgba(46,125,50,0.3)'
                    }}
                  />

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="glass-panel timeline-item-card"
                    style={{
                      width: '45%',
                      padding: '30px',
                      backgroundColor: 'var(--bg-card)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-light)',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: act.color === 'emerald' ? 'var(--color-emerald)' : 'var(--color-cyan)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        backgroundColor: act.color === 'emerald' ? 'rgba(46,125,50,0.06)' : 'rgba(102,187,106,0.06)',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)'
                      }}>
                        {act.tag}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        <Calendar size={13} />
                        <span>{act.date}</span>
                      </div>
                    </div>

                    <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>{act.title}</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                      <MapPin size={12} style={{ color: 'var(--color-emerald)' }} /> {act.location}
                    </p>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>{act.desc}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Logos Marquee */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '60px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Institutional Backers & Supporting Agencies</span>
          </div>

          <div className="marquee-container">
            <div className="marquee-content">
              {partners.concat(partners).map((partner, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px 28px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    fontSize: '15px',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.3s ease',
                    cursor: 'default'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.color = 'var(--color-emerald)';
                    e.currentTarget.style.borderColor = 'var(--border-medium)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.borderColor = 'var(--border-light)';
                  }}
                >
                  {partner.logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="container" style={{ marginTop: '80px', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '60px 40px', position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-card)' }}>
          <div className="glow-blur-emerald" style={{ top: '-40%', left: '40%', opacity: 0.15 }} />
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800 }}>Explore Our Vision in Full</h2>
          <p style={{ maxWidth: '600px', margin: '14px auto 30px auto', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Understand the holistic program strategies, clinical protocols, and hardware integrations driving NutriNova.
          </p>
          <Link to="/what-we-do" className="btn btn-primary" style={{ padding: '14px 36px' }}>
            View All Programs &nbsp; <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
